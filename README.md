# React CRUD Product Management Application

Ứng dụng quản lý sản phẩm với đầy đủ chức năng CRUD và tìm kiếm nâng cao, được xây dựng bằng React + Vite và JSON Server.

## ✨ Tính năng chính

### CRUD Operations
- **Create**: Thêm sản phẩm mới với validation
- **Read**: Hiển thị danh sách sản phẩm với thông tin đầy đủ
- **Update**: Chỉnh sửa thông tin sản phẩm
- **Delete**: Xóa sản phẩm với xác nhận SweetAlert2

### Tìm kiếm nâng cao (25 điểm)
- **Fuzzy Name Search (5pts)**: Tìm kiếm theo tên không phân biệt hoa thường
- **Category Filter (5pts)**: Lọc theo loại sản phẩm
- **Combined Search (10pts)**: Kết hợp tìm kiếm tên + loại sản phẩm
- **No Results Message (5pts)**: Hiển thị thông báo khi không có kết quả

### Form Validation
- **Product Code**: Format 2 chữ cái + 3 số (VD: AB123)
- **Required Fields**: Tất cả trường bắt buộc
- **Date Validation**: Ngày nhập với date picker
- **Quantity**: Chỉ nhận số dương

## 🚀 Cài đặt và chạy

### Prerequisites
- Node.js (v18 trở lên)
- npm hoặc yarn

### Installation
```bash
# Clone repository
git clone <repository-url>
cd demo-thi-react

# Cài đặt dependencies
npm install

# Chạy JSON Server (Terminal 1)
npx json-server db.json --port 3001

# Chạy React app (Terminal 2)
npm run dev
```

### Truy cập ứng dụng
- React App: http://localhost:5174
- JSON Server: http://localhost:3001
- API Endpoints:
  - GET/POST `/products` - Quản lý sản phẩm
  - GET `/categories` - Danh sách loại sản phẩm

## 📁 Cấu trúc dự án

```
src/
├── component/
│   ├── List.jsx          # Danh sách sản phẩm + tìm kiếm
│   ├── SearchForm.jsx    # Component tìm kiếm tái sử dụng
│   ├── Creat.jsx         # Form tạo sản phẩm mới
│   └── Edit.jsx          # Form chỉnh sửa sản phẩm
├── App.jsx               # Router configuration
└── main.jsx              # Entry point
db.json                   # JSON Server database
```

## 🛠️ Công nghệ sử dụng

- **Frontend**: React 19, React Router DOM
- **Build Tool**: Vite
- **Backend**: JSON Server (Mock API)
- **Form Handling**: Formik + Yup
- **HTTP Client**: Axios
- **UI/UX**: SweetAlert2
- **Styling**: CSS thuần

## 📊 Dữ liệu mẫu

### Categories (Loại sản phẩm)
- Điện thoại
- Laptop  
- Phụ kiện

### Products (Sản phẩm)
- MacBook Air M3 (Laptop)
- Tai nghe AirPods Pro 2 (Phụ kiện)
- Samsung Galaxy S24 (Điện thoại)
- Asus ZenBook 14 OLED (Laptop)

## 🧪 Kiểm thử

### Test Scenarios
1. **Name Search**: Nhập "MacBook" → Highlight kết quả
2. **Category Filter**: Chọn "Laptop" → Lọc theo loại
3. **Combined Search**: "Air" + "Laptop" → Kết hợp cả 2 điều kiện
4. **Validation**: Nhập mã sản phẩm sai format → Hiển thị lỗi

## 📝 Git Configuration

Dự án đã được cấu hình `.gitignore` để loại trừ:
- `node_modules/` - Dependencies
- `dist/`, `build/` - Build outputs  
- `.env*` - Environment files
- `*.log` - Log files
- `.DS_Store` - macOS system files
- `coverage/` - Test coverage
- `TEST_RESULTS.md` - File test nội bộ
