import React from "react";

export default function SearchForm({
    searchName,
    setSearchName,
    searchCategory,
    setSearchCategory,
    categories,
    handleResetSearch
}) {
    return (
        <div style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ddd', borderRadius: '5px' }}>
            <h3>Tìm kiếm sản phẩm</h3>
            <div style={{ marginBottom: '10px' }}>
                <label>Tên sản phẩm: </label>
                <input
                    type="text"
                    placeholder="Nhập tên sản phẩm..."
                    value={searchName}
                    onChange={(e) => setSearchName(e.target.value)}
                    style={{ marginLeft: '10px', padding: '5px', width: '200px' }}
                />
            </div>
            <div style={{ marginBottom: '10px' }}>
                <label>Loại sản phẩm: </label>
                <select
                    value={searchCategory}
                    onChange={(e) => setSearchCategory(e.target.value)}
                    style={{ marginLeft: '10px', padding: '5px', width: '200px' }}
                >
                    <option value="">-- Tất cả loại sản phẩm --</option>
                    {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                            {category.tenLoai}
                        </option>
                    ))}
                </select>
            </div>
            <button onClick={handleResetSearch} style={{ padding: '5px 15px' }}>
                Xóa bộ lọc
            </button>
        </div>
    );
}
