import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import SearchForm from "./SearchForm";

export default function List() {
    const [sanPham, setSanPham] = useState([]);
    const [categories, setCategories] = useState([]);

    // State cho tìm kiếm
    const [searchName, setSearchName] = useState("");
    const [searchCategory, setSearchCategory] = useState("");
    const [filteredProducts, setFilteredProducts] = useState([]);

    useEffect(() => {
        // Fetch cả products và categories
        Promise.all([
            axios.get("http://localhost:3001/products"),
            axios.get("http://localhost:3001/categories")
        ]).then(([productsResponse, categoriesResponse]) => {
            setSanPham(productsResponse.data);
            setCategories(categoriesResponse.data);
            setFilteredProducts(productsResponse.data);
        })
            .catch((error) => {
                console.error("Error fetching data:", error);
            });
    }, []);

    // useEffect để lọc sản phẩm khi search thay đổi
    useEffect(() => {
        let filtered = sanPham;

        // Tìm kiếm theo tên sản phẩm (gần đúng)
        if (searchName.trim() !== "") {
            filtered = filtered.filter(sp =>
                sp.tenSanPham.toLowerCase().includes(searchName.toLowerCase().trim())
            );
        }

        // Tìm kiếm theo thể loại
        if (searchCategory !== "") {
            filtered = filtered.filter(sp =>
                sp.loaiSanPhamId.toString() === searchCategory
            );
        }

        setFilteredProducts(filtered);
    }, [sanPham, searchName, searchCategory]);

    // Hàm lấy tên loại sản phẩm theo ID
    const getTenLoai = (loaiSanPhamId) => {
        const category = categories.find(cat => cat.id == loaiSanPhamId);
        return category ? category.tenLoai : 'Chưa xác định';
    };

    // Hàm xóa sản phẩm với SweetAlert2
    const handleDelete = (product) => {
        Swal.fire({
            title: 'Xác nhận xóa',
            text: `Bạn có chắc chắn muốn xóa sản phẩm "${product.tenSanPham}" không?`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Xóa',
            cancelButtonText: 'Hủy'
        }).then((result) => {
            if (result.isConfirmed) {
                axios.delete(`http://localhost:3001/products/${product.id}`)
                    .then((response) => {
                        setSanPham(sanPham.filter(sp => sp.id.toString() !== product.id.toString()));
                        Swal.fire({
                            title: 'Đã xóa!',
                            text: `Sản phẩm "${product.tenSanPham}" đã được xóa thành công.`,
                            icon: 'success',
                            timer: 2000,
                            showConfirmButton: false
                        });
                    })
                    .catch((error) => {
                        Swal.fire({
                            title: 'Lỗi!',
                            text: `Có lỗi xảy ra khi xóa sản phẩm: ${error.message}`,
                            icon: 'error',
                            confirmButtonText: 'OK'
                        });
                    });
            }
        });
    };

    // Hàm reset tìm kiếm
    const handleResetSearch = () => {
        setSearchName("");
        setSearchCategory("");
    };

    return (
        <div>
            <h1>Danh sách sản phẩm</h1>

            {/* Form tìm kiếm */}
            <SearchForm
                searchName={searchName}
                setSearchName={setSearchName}
                searchCategory={searchCategory}
                setSearchCategory={setSearchCategory}
                categories={categories}
                handleResetSearch={handleResetSearch}
            />

            <Link to="/create">
                <button>Tạo sản phẩm mới</button>
            </Link>

            {/* Hiển thị danh sách sản phẩm */}
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Mã Sản Phẩm</th>
                        <th>Tên Sản Phẩm</th>
                        <th>Ngày Nhập</th>
                        <th>Số Lượng</th>
                        <th>Tên hãng</th>
                        <th>Chức năng</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredProducts.map((sp) => (
                        <tr key={sp.id}>
                            <td>{sp.id}</td>
                            <td>{sp.maSanPham}</td>
                            <td>
                                {searchName.trim() !== "" ? (
                                    <span dangerouslySetInnerHTML={{
                                        __html: sp.tenSanPham.replace(
                                            new RegExp(`(${searchName.trim()})`, 'gi'),
                                            '<mark>$1</mark>'
                                        )
                                    }} />
                                ) : (
                                    sp.tenSanPham
                                )}
                            </td>
                            <td>{sp.ngayNhap}</td>
                            <td>{sp.soLuong}</td>
                            <td>{getTenLoai(sp.loaiSanPhamId)}</td>
                            <td>
                                <Link to={`/edit/${sp.id}`}>
                                    <button>Sửa</button>
                                </Link>
                                {" | "}
                                <button onClick={() => handleDelete(sp)}>Xóa</button>
                            </td>
                        </tr>))}
                </tbody>
            </table>

            {/* Hiển thị thống kê */}
            <div style={{ marginTop: '20px', fontSize: '14px', color: '#666' }}>
                Hiển thị {filteredProducts.length} / {sanPham.length} sản phẩm
                {(searchName || searchCategory) && (
                    <span> (đã lọc)</span>
                )}
            </div>
        </div>
    );
}
