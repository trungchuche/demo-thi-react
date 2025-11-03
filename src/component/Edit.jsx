import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

export default function Edit() {
    const [categories, setCategories] = useState([]);
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const { id } = useParams(); // Lấy ID từ URL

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
    });    // Fetch categories và product data
    useEffect(() => {
        Promise.all([
            axios.get("http://localhost:3001/categories"),
            axios.get(`http://localhost:3001/products/${id}`)
        ])
            .then(([categoriesResponse, productResponse]) => {
                setCategories(categoriesResponse.data);
                setProduct(productResponse.data);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching data:", error);
                setLoading(false);
            });
    }, [id]);

    // Handle submit với Formik
    const handleSubmit = (values) => {
        const productData = {
            ...values,
            soLuong: parseInt(values.soLuong),
            loaiSanPhamId: parseInt(values.loaiSanPhamId)
        };

        axios.put(`http://localhost:3001/products/${id}`, productData)
            .then(() => {
                navigate("/");
            })
            .catch((error) => {
                console.error("Error updating product:", error);
            });
    };

    if (loading) {
        return <div>Đang tải dữ liệu...</div>;
    }

    if (!product) {
        return <div>Không tìm thấy sản phẩm!</div>;
    }

    // Initial values từ dữ liệu sản phẩm hiện tại
    const initialValues = {
        maSanPham: product.maSanPham || "",
        tenSanPham: product.tenSanPham || "",
        ngayNhap: product.ngayNhap || "",
        soLuong: product.soLuong || "",
        loaiSanPhamId: product.loaiSanPhamId?.toString() || ""
    };

    return (
        <div>
            <h1>Chỉnh Sửa Sản Phẩm</h1>
            <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
                enableReinitialize={true} // Quan trọng: cho phép reinitialize khi data thay đổi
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

                    <button type="submit">Cập Nhật Sản Phẩm</button>
                </Form>
            </Formik>
        </div>
    );
}