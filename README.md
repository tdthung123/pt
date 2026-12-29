# PT giảm cân

Web huấn luyện viên giảm cân bằng tiếng Việt, dành cho người mới chưa biết bắt đầu từ đâu.

## Có gì trong web

- **Bắt đầu:** hỏi từng bước về cơ thể, sức khoẻ, thói quen, tự gợi ý mục tiêu chặng đầu.
- **Hôm nay:** bốn vòng tiến độ (học, tập, ăn, đi bộ), mỗi ngày một bài học ngắn trong 14 ngày đầu, buổi tập, bữa ăn, cân nặng và số bước chân trong ngày.
- **Tập:** lịch theo tuần tại nhà hoặc phòng gym, hình động tác, bấm giờ nghỉ, hỏi thể trạng trước buổi tập, độ khó đổi theo phản hồi và số buổi đã tập.
- **Thư viện động tác:** hơn 40 động tác có hình chuyển động, chia theo nhóm cơ. Bài nào không hợp thì đổi sang bài cùng nhóm cơ. Cuối buổi có giãn cơ bấm giờ sẵn.
- **Ăn:** 80 lựa chọn món, xem trước 7 ngày, tự chọn món hoặc tìm theo nguyên liệu đang có. Mục tiêu calo và đạm, thực đơn món Việt cho người tự nấu hoặc ăn ngoài, danh sách đi chợ cho 3 ngày.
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
| `js/art.js` | Biểu tượng và hình món ăn vẽ từ nguyên liệu |
| `js/sheet.js` | Bảng chi tiết động tác, đổi bài, chọn món |
| `js/coach.js` | Câu trả lời của mục Hỏi PT |
| `js/store.js` | Lưu, sao lưu và khôi phục dữ liệu |
| `js/views.js` | Các màn hình |
| `js/app.js` | Xử lý thao tác |
| `sw.js` | Cho phép mở khi mất mạng |

## Lưu ý

Web đưa ra hướng dẫn chung cho người khoẻ mạnh, không thay thế bác sĩ. Calo tính theo công thức Mifflin-St Jeor, số liệu món ăn là ước tính. 

Các giới hạn an toàn, có kiểm tra tự động trong `tests/`:

- Không cắt calo cho người dưới 18 tuổi, thiếu cân, mang thai, cho con bú hoặc từng bị rối loạn ăn uống.
- Mức ăn không xuống dưới 1.200 kcal với nữ và 1.500 kcal với nam.
- Người có bệnh nền chỉ được xếp đi bộ nhẹ cho tới khi xác nhận bác sĩ đã đồng ý. Câu hỏi sàng lọc dựa theo nhóm câu hỏi của phiếu [PAR-Q+](https://southlake.ca/wp-content/uploads/2025/02/PARQPlus2025-Form-fillable.pdf).
- Tự bỏ động tác không hợp khi đau gối, lưng, vai, mang thai, dễ ngã, từ 65 tuổi hoặc BMI từ 35.
