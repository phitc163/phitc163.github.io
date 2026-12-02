# Phi Ta — Academic Portfolio (GitHub Pages)

Website portfolio học thuật chuẩn tĩnh (HTML + Tailwind CSS + Vanilla JS), không phụ thuộc backend hay ORCID API, toàn bộ dữ liệu tập trung trong `js/data.js` để cập nhật thủ công cực nhanh.

## Cấu trúc thư mục

```text
phi-ta-portfolio/
├── index.html               # Giao diện chính
├── css/
│   └── styles.css           # Màu sắc, typography và hiệu ứng tùy chỉnh
├── js/
│   ├── data.js              # Toàn bộ dữ liệu (Publications, Peer Review, Experience, Awards...)
│   └── main.js              # Logic hiển thị, lọc bài báo, tìm kiếm, sao chép trích dẫn
├── assets/
│   └── images/
│       └── avatar.jpg       # Đặt ảnh chân dung thật của bạn tại đây
├── .nojekyll                # Tắt Jekyll để GitHub Pages phục vụ file tĩnh trực tiếp
└── README.md
```

## Cách triển khai lên GitHub Pages (`<username>.github.io`)

1. Tạo một repository công khai trên GitHub có tên `<username>.github.io` (ví dụ `phita.github.io`).
2. Giải nén gói dự án và đẩy toàn bộ file bên trong thư mục `phi-ta-portfolio/` lên nhánh `main` của repository.
3. Thêm ảnh chân dung của bạn vào `assets/images/avatar.jpg`.
4. Vào **Settings → Pages**, ở mục **Build and deployment** chọn **Source: Deploy from a branch** → nhánh `main` / thư mục `/ (root)` → **Save**.
5. Sau khoảng 1 phút, website sẽ chạy tại `https://<username>.github.io`.

## Cách cập nhật dữ liệu mới (chỉ cần sửa `js/data.js`)

- **Thêm bài báo mới:** Thêm 1 object vào mảng `publications` (mọi số đếm `All`, `Journal Articles`, `Conference Proceedings`, và số `Q1` trên Hero card tự động cập nhật).
- **Cập nhật Peer Review:** Tăng `count` hoặc thêm 1 dòng `{ journal: 'Tên tạp chí', count: 1 }` vào mảng `peerReviews` (tổng số lượt review và số tạp chí tự động cộng lại).
- **Thêm kinh nghiệm / học vấn / giải thưởng / kỹ năng:** Chỉnh trực tiếp trong các mảng `experience`, `education`, `awards`, `skills`.
