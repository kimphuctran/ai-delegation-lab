# Ma sát nhận thức trong lớp học

[English](README.md) · [Français](README.fr.md) · [Nederlands](README.nl.md) · **Tiếng Việt**

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · Thi Anh Dao Nguyen

## Sau khi tắt trợ lý AI, sinh viên còn tự giải được những gì?

Sinh viên kỹ thuật dùng AI lập lịch công việc trên dây chuyền sản xuất. Một số kiểm tra lịch đề xuất theo các ràng buộc. Sau đó họ tự giải một bài cùng dạng và một bài lập lịch mới.

[Mở phòng thí nghiệm](https://kimphuctran.github.io/ai-delegation-lab/experiments/cognitive-friction-lab/?lang=vi) · [Tải bản chạy ngoại tuyến](https://github.com/kimphuctran/ai-delegation-lab/raw/refs/heads/master/experiments/cognitive-friction-lab/index.html) · [Xem cách tính](model.js) · [Kiểm tra ví dụ](model.test.js)

## Bản thảo liên quan

*Cognitive Friction as a Pedagogical Philosophy for Critical Thinking in the Age of Generative AI: A Human-Centered Framework for Engineering, Economics and Management Education*  
Kim Phuc Tran và Thi Anh Dao Nguyen · **Đang phản biện**

[![Kết quả luyện tập, ghi nhớ và vận dụng](preview.webp)](https://kimphuctran.github.io/ai-delegation-lab/experiments/cognitive-friction-lab/?lang=vi)

### Bối cảnh nghiên cứu

Năm **2021**, Kim Phuc Tran chủ trì hội đồng xây dựng chương trình đào tạo kỹ sư AI và khoa học dữ liệu tại Đại học Đông Á. Sinh viên nên dành bao nhiêu công sức kiểm tra gợi ý của AI nếu sau đó phải tự giải bài?

## Thí nghiệm đầu tiên

Khi dùng AI cho 100% số bài, so sánh chấp nhận ngay với kiểm tra 5 phút. Sau đó thử 10 phút. Cách phân bổ thời gian nào có lợi hơn khi tự làm bài kiểm tra và vì sao?

Chọn **Ghim để so sánh** trước khi thay đổi tham số. Đối chiếu giá trị đã lưu với giá trị hiện tại phía trên đồ thị. Chọn **Xem kết quả dạng số** để đọc từng điểm, **Xuất CSV** để lưu chuỗi hiện tại và **Lưu JSON** để lưu chi tiết so sánh.

| Kịch bản | Điểm luyện tập | Kiểm tra lại không trợ giúp | Vận dụng | Diễn giải |
|---|---:|---:|---:|---|
| Kiểm tra đề xuất | 92.0% | 71.7% | 57.7% | Kiểm tra giúp sinh viên tự luyện ngay cả khi bắt đầu bằng AI |
| Chấp nhận ngay | 85.0% | 25.0% | 25.0% | Các bài bắt đầu bằng AI không còn phần tự luyện |
| Tự luyện | 92.5% | 82.4% | 65.2% | Toàn bộ quá trình luyện tập là tự làm |

Sau 18 buổi, lớp còn giữ mức tăng 46.7 điểm trên mức ban đầu 25% ở bài quen thuộc. Với độ tương đồng 70%, có 32.7 điểm được chuyển sang bài mới.

## Câu hỏi nghiên cứu và giả định

Bài tập phân biệt kết quả tức thời khi có hỗ trợ với khả năng tự suy luận, ghi nhớ và vận dụng. Bài tập xem xét giới hạn thời gian có thể làm giảm lợi ích của việc kiểm tra gợi ý AI ra sao.

```text
g = 1 − a + a min(m/6, 1)(1 − m/12)   •   S′ = S + 0.12 g (1 − S)
```

| Tham số | Phạm vi | Giá trị ban đầu |
|---|---:|---:|
| Bài bắt đầu bằng AI | 0–100 % | 80 % |
| Thời gian kiểm tra mỗi bài | 0–10 min | 5 min |
| Thời gian đến khi kiểm tra lại | 0–42 days | 7 days |
| Mức tương đồng giữa hai bài | 0–100 % | 70 % |

Tỷ lệ tự giải đúng S ban đầu là 25%. Tỷ lệ bài bắt đầu bằng AI là a. Kiểm tra m phút hoàn thành tỷ lệ q = min(m/6, 1) số bước kiểm tra và để lại 1 − m/12 thời gian luyện tập. AI đúng 85% số lần. Sinh viên sửa tỷ lệ qS số lỗi còn lại. Điểm luyện tập là trung bình của hai loại bài.

Sau mỗi buổi, giả sử dừng luyện tập và kiểm tra không dùng AI. Phần tiến bộ trên mốc 25% giảm một nửa sau mỗi 30 ngày. Chỉ tỷ lệ đã chọn của phần còn giữ được chuyển sang bài mới. Các tỷ lệ dùng để minh họa, các đường mô tả nhóm giả định và không đánh giá cá nhân.

Các số liệu đến từ những kịch bản mô phỏng nhằm minh họa câu hỏi nghiên cứu. Chúng không phải là ước lượng thực nghiệm và chưa chứng minh hiệu quả trong thực tế.

## Chạy và kiểm tra

Lưu `index.html` và mở bằng trình duyệt. Mọi phép tính và thao tác xuất kết quả đều chạy trên máy. Sau khi tải tệp, bạn không cần cài đặt, tạo tài khoản, kết nối Internet hay tải dữ liệu lên máy chủ.

Dùng Node.js từ phiên bản 18 để kiểm tra mô hình, ba kịch bản có sẵn và 81 tổ hợp tham số.

```bash
node model.test.js
node scenarios.test.js
```

Trang ngoại tuyến dùng cùng phép tính với `model.js`. Sau khi sửa mô hình, chạy `node sync.js` để cập nhật bản nhúng. Bảng và ảnh giao diện trong README thể hiện cấu hình ban đầu.

[Khám phá bộ phần mềm nghiên cứu](https://sites.google.com/view/kim-phuc-tran#h.sgnovtza0enc)

[Xem cả 17 phòng thí nghiệm tương tác](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=vi)
