# PT giảm cân

Web huấn luyện viên giảm cân bằng tiếng Việt, dành cho người mới chưa biết bắt đầu từ đâu.

## Có gì trong web

- **Hôm nay:** buổi tập, bữa ăn, cân nặng và số bước chân trong ngày.
- **Tập:** lịch theo tuần tại nhà hoặc phòng gym, hình động tác, bấm giờ nghỉ, độ khó tăng giảm theo phản hồi sau mỗi buổi.
- **Ăn:** mục tiêu calo và đạm, thực đơn món Việt đổi được, danh sách đi chợ cho 3 ngày.
- **Tiến độ:** biểu đồ cân nặng, nhận xét xu hướng và đề xuất chỉnh mức ăn.
- **Hỏi PT:** trả lời câu hỏi thường gặp theo hướng dẫn soạn sẵn, không dùng AI.

Dữ liệu cá nhân chỉ nằm trong trình duyệt (`localStorage`). Mở **Hồ sơ** để tải bản sao lưu hoặc chuyển sang máy khác.

## Chạy trên máy

Không cần cài đặt hay build. Mở `index.html` bằng trình duyệt, hoặc chạy:

```bash
npm start    # mở http://localhost:8080
npm test     # cần Node.js 20 trở lên
```

## Đưa lên mạng bằng GitHub Pages

1. Vào **Settings > Pages** của kho mã này.
2. Ở **Source** chọn **Deploy from a branch**, chọn nhánh `main`, thư mục `/ (root)`, rồi bấm **Save**.

Với tài khoản GitHub miễn phí, kho mã phải ở chế độ công khai thì mới dùng được Pages.

## Cấu trúc

| Tệp | Nội dung |
| --- | --- |
| `js/exercises.js` | Động tác và hình minh hoạ |
| `js/foods.js` | Nguyên liệu, món ăn |
| `js/plan.js` | Tính calo, xếp lịch tập và thực đơn |
| `js/coach.js` | Câu trả lời của mục Hỏi PT |
| `js/store.js` | Lưu, sao lưu và khôi phục dữ liệu |
| `js/views.js` | Các màn hình |
| `js/app.js` | Xử lý thao tác |
| `sw.js` | Cho phép mở khi mất mạng |

## Lưu ý

Web đưa ra hướng dẫn chung cho người khoẻ mạnh, không thay thế bác sĩ. Calo tính theo công thức Mifflin-St Jeor, số liệu món ăn là ước tính. Web không cắt calo cho người dưới 18 tuổi, thiếu cân, mang thai hoặc từng bị rối loạn ăn uống.
