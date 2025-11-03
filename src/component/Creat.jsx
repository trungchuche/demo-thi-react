import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

export default function Creat() {
    const [categories, setCategories] = useState([]);
    const navigate = useNavigate();

    // Validation schema với Yup
    const validationSchema = Yup.object({
        maSanPham: Yup.string()
            .required("Mã sản phẩm là bắt buộc")
            .min(3, "Mã sản phẩm phải có ít nhất 3 ký tự")
            .matches(/^[A-Z]{2}\d{3}$/, "Mã sản phẩm phải có định dạng: 2 chữ cái hoa + 3 số (VD: SP001)"),
        tenSanPham: Yup.string()
            .required("Tên sản phẩm là bắt buộc")
            .min(2, "Tên sản phẩm phải có ít nhất 2 ký tự"),
        ngayNhap: Yup.date()
            .max(new Date(), "Ngày nhập không thể là tương lai"),
        soLuong: Yup.number()
            .required("Số lượng là bắt buộc")
            .min(1, "Số lượng phải lớn hơn 0")
            .integer("Số lượng phải là số nguyên"),
        loaiSanPhamId: Yup.string()
            .required("Vui lòng chọn loại sản phẩm")
    });

    // Initial values cho form
    const initialValues = {
        maSanPham: "",
        tenSanPham: "",
        ngayNhap: new Date().toISOString().split('T')[0], // Lấy ngày hôm nay
        soLuong: "",
        loaiSanPhamId: ""
    };

    // Fetch categories khi component mount
    useEffect(() => {
        axios.get("http://localhost:3001/categories")
            .then((response) => {
                setCategories(response.data);
            })
            .catch((error) => {
                console.error("Error fetching categories:", error);
            });
    }, []);

    // Handle submit với Formik
    const handleSubmit = (values) => {
        // Lấy danh sách products hiện tại để tính ID tiếp theo
        axios.get("http://localhost:3001/products")
            .then((response) => {
                const products = response.data;
                // Tìm ID cao nhất và tăng thêm 1
                const maxId = products.length > 0
                    ? Math.max(...products.map(p => parseInt(p.id) || 0))
                    : 0;
                const nextId = maxId + 1;

                // Convert số lượng thành number và thêm ID
                const productData = {
                    id: nextId,
                    ...values,
                    soLuong: parseInt(values.soLuong),
                    loaiSanPhamId: parseInt(values.loaiSanPhamId)
                };

                // Tạo sản phẩm mới
                return axios.post("http://localhost:3001/products", productData);
            })
            .then(() => {
                navigate("/");
            })
            .catch((error) => {
                console.error("Error creating product:", error);
            });
    };

    return (
        <div>
            <h1>Tạo Sản Phẩm Mới</h1>
            <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
            >
                <Form>
                    <div>
                        <label>Mã Sản Phẩm:</label>
                        <Field type="text" name="maSanPham" />
                        <ErrorMessage name="maSanPham" component="div" />
                    </div>

                    <div>
                        <label>Tên Sản Phẩm:</label>
                        <Field type="text" name="tenSanPham" />
                        <ErrorMessage name="tenSanPham" component="div" />
                    </div>

                    <div>
                        <label>Ngày Nhập:</label>
                        <Field type="date" name="ngayNhap" />
                        <ErrorMessage name="ngayNhap" component="div" />
                    </div>

                    <div>
                        <label>Số Lượng:</label>
                        <Field type="number" name="soLuong" min="1" />
                        <ErrorMessage name="soLuong" component="div" />
                    </div>

                    <div>
                        <label>Loại Sản Phẩm:</label>
                        <Field as="select" name="loaiSanPhamId">
                            <option value="">-- Chọn loại sản phẩm --</option>
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.tenLoai}
                                </option>
                            ))}
                        </Field>
                        <ErrorMessage name="loaiSanPhamId" component="div" />
                    </div>

                    <button type="submit">Tạo Sản Phẩm</button>
                </Form>
            </Formik>
        </div>
    );

}