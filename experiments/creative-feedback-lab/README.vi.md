# Sản lượng sáng tạo khi có phản hồi AI

[English](README.md) · [Français](README.fr.md) · [Nederlands](README.nl.md) · **Tiếng Việt**

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Điểm cao hơn có nghĩa là nhóm tạo ra nhiều ý tưởng đạt chuẩn hơn không?

Một xưởng thiết kế giao một đề bài cho mỗi người trong số 100 người. Một số người không nộp ý tưởng, giám khảo chỉ chấm một phần. So sánh kết quả khi có phản hồi AI với nhóm tham chiếu cùng quy mô được chấm đầy đủ.

[Mở phòng thí nghiệm](https://kimphuctran.github.io/ai-delegation-lab/experiments/creative-feedback-lab/?lang=vi) · [Tải bản chạy ngoại tuyến](https://github.com/kimphuctran/ai-delegation-lab/raw/refs/heads/master/experiments/creative-feedback-lab/index.html) · [Xem cách tính](model.js) · [Kiểm tra ví dụ](model.test.js)

## Bản thảo liên quan

*Evaluating creative output under AI feedback: Participation and rating uncertainty*  
Kim Phuc Tran · **Đang phản biện**

[![Sản lượng theo chất lượng ý tưởng chưa chấm](preview.webp)](https://kimphuctran.github.io/ai-delegation-lab/experiments/creative-feedback-lab/?lang=vi)

### Bối cảnh nghiên cứu

Chương trình AI và khoa học dữ liệu trong thời trang khởi đầu năm **2019**. Đánh giá sản lượng sáng tạo của nhóm thiết kế thế nào khi một số thành viên không nộp sản phẩm và giám khảo chỉ chấm một phần ý tưởng?

## Thí nghiệm đầu tiên

So sánh ba kịch bản với cùng tỷ lệ đạt trong nhóm đã chấm. Quay lại “Câu hỏi mở” và tăng tỷ lệ chấm. Khi nào cận dưới lần đầu vượt kết quả nhóm không hỗ trợ?

Chọn **Ghim để so sánh** trước khi thay đổi tham số. Đối chiếu giá trị đã lưu với giá trị hiện tại phía trên đồ thị. Chọn **Xem kết quả dạng số** để đọc từng điểm, **Xuất CSV** để lưu chuỗi hiện tại và **Lưu JSON** để lưu chi tiết so sánh.

| Kịch bản | Cận dưới | Cận trên | Ý tưởng chưa chấm | Diễn giải |
|---|---:|---:|---:|---|
| Câu hỏi mở | 29.4 | 57.4 | 28 | Điểm còn thiếu có thể đảo chiều kết quả so sánh. |
| Ít bài nộp hơn | 25.2 | 34.2 | 9 | Nhóm không hỗ trợ vẫn dẫn trước ngay cả ở cận trên. |
| Tham gia rộng hơn | 56.7 | 65.7 | 9 | Nhóm có phản hồi vẫn dẫn trước ngay cả ở cận dưới. |

Để đạt 40 ý tưởng đủ chuẩn, cần 10.6 trong 28 bài chưa chấm đạt (37.86%). Chỉ tỷ lệ được chấm chưa đủ để kết luận.

## Câu hỏi nghiên cứu và giả định

Đánh giá sáng tạo phụ thuộc vào người tham gia và ý tưởng được chấm. Kết luận về tổng số ý tưởng đạt chuẩn có đúng với mọi kết quả có thể của các bài chưa chấm không?

```text
Output = 100p[rq + (1 − r)u]    ·    Bounds = [100prq, 100prq + 100p(1 − r)]
```

| Tham số | Phạm vi | Giá trị ban đầu |
|---|---:|---:|
| Tỷ lệ nộp khi có phản hồi | 0–100 % | 70 % |
| Bài được chấm | 0–100 % | 60 % |
| Ý tưởng đạt trong số đã chấm | 0–100 % | 70 % |
| Kết quả nhóm không hỗ trợ | 0–100 ý tưởng | 40 ý tưởng |

Mỗi người có thể nộp một ý tưởng. Ý tưởng đạt nếu đáp ứng chuẩn độc đáo cố định. Dùng tỷ lệ nộp p, tỷ lệ được chấm r, tỷ lệ đạt trong nhóm đã chấm q và chưa chấm u. Không nộp tính bằng 0. Biểu đồ cho u chạy từ 0 đến 1.

Các số đếm là kỳ vọng trên 100 đề bài nên có thể là số lẻ. Khoảng chỉ phản ánh điểm còn thiếu, không giả định giám khảo chọn ngẫu nhiên. Nhóm tham chiếu được chấm đủ mọi bài. So sánh mô phỏng này không xác lập tác động của AI lên sáng tạo.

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
