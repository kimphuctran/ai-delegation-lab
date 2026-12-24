# Giá trị của việc giao việc cho AI

[English](README.md) · [Français](README.fr.md) · [Nederlands](README.nl.md) · **Tiếng Việt**

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Một dịch vụ AI có thể trở nên đáng giá hơn dù không cải thiện không?

Một nhóm lựa chọn cách lập đề xuất cho khách hàng. So sánh ba dịch vụ AI có tốc độ và mức độ kỹ lưỡng khác nhau khi nhóm thay đổi ưu tiên và học cách tự làm nhiều hơn.

[Mở phòng thí nghiệm](https://kimphuctran.github.io/ai-delegation-lab/?lang=vi) · [Tải bản chạy ngoại tuyến](https://github.com/kimphuctran/ai-delegation-lab/raw/refs/heads/master/index.html) · [Xem cách tính](model.js) · [Kiểm tra ví dụ](model.test.js)

## Bản thảo liên quan

*Adaptive Behavioural Economics: Endogenous Valuation and the Demand for AI Delegation*  
Kim Phuc Tran · **Đang phản biện**

[![Giá trị mỗi dịch vụ sau khi trả phí](preview.webp)](https://kimphuctran.github.io/ai-delegation-lab/?lang=vi)

### Bối cảnh nghiên cứu

Từ **2019**, chương trình AI và khoa học dữ liệu trong thời trang đã gắn mô hình dự báo với quyết định kinh doanh. Nghiên cứu này xem trải nghiệm với trợ lý thay đổi tiêu chí giao nhiệm vụ tiếp theo như thế nào.

## Thí nghiệm đầu tiên

So sánh hai kịch bản ưu tiên tốc độ và sự kỹ lưỡng. Dịch vụ nào giữ nguyên giá trị? Trong kịch bản đầu, tự luyện đến mức nào thì dịch vụ nhanh hơn mất lợi thế ròng?

Chọn **Ghim để so sánh** trước khi thay đổi tham số. Đối chiếu giá trị đã lưu với giá trị hiện tại phía trên đồ thị. Chọn **Xem kết quả dạng số** để đọc từng điểm, **Xuất CSV** để lưu chuỗi hiện tại và **Lưu JSON** để lưu chi tiết so sánh.

| Kịch bản | Trọng số tốc độ | Giá trị ròng cao nhất | Đề xuất đáng chọn | Diễn giải |
|---|---:|---:|---:|---|
| Ưu tiên tốc độ | 82.6% | +6.43 | 1 trên 3 | Dịch vụ nhanh hơn có giá trị cao nhất |
| Ưu tiên sự kỹ lưỡng | 17.4% | +6.43 | 1 trên 3 | Dịch vụ kỹ lưỡng hơn có giá trị cao nhất |
| Kỹ năng bắt kịp | 82.6% | -7.57 | 0 trên 3 | Tự làm có giá trị cao nhất |

Ở vòng 12, đề xuất tốt nhất tăng 10.43 tín chỉ so với 20 ban đầu. Trừ 3 do tự luyện và 21 tiền phí, chênh lệch so với tự làm là +6.43 tín chỉ.

## Câu hỏi nghiên cứu và giả định

Kinh tế học hành vi thích ứng nghiên cứu cách lựa chọn trước đây có thể thay đổi tiêu chí đánh giá hỗ trợ sau này. Cùng một thay đổi ưu tiên có thể làm tăng nhu cầu với dịch vụ này và giảm nhu cầu với dịch vụ khác.

```text
wₜ₊₁ = wₜ + a(q − wₜ)   ·   Net value = wₜs + (1 − wₜ)h − gt/12 − fee
```

| Tham số | Phạm vi | Giá trị ban đầu |
|---|---:|---:|
| Trọng số mục tiêu cho tốc độ | 0–100 % | 85 % |
| Điều chỉnh mỗi vòng | 0–60 % | 20 % |
| Mức tăng khi tự làm đến vòng 12 | 0–24 credits | 3 credits |
| Phí mỗi đề xuất | 0–40 credits | 21 credits |

Trọng số tốc độ w khởi đầu ở 50%. Mỗi vòng thu hẹp tỷ lệ a của khoảng cách đến mục tiêu q. Mức tăng về tốc độ và độ kỹ lưỡng (s, h) so với tự làm lần lượt là (36, 4), (4, 36) và (20, 20) tín chỉ. Cả ba dịch vụ ban đầu đều đáng giá 20 tín chỉ trước phí.

Sau 12 vòng, luyện tập cộng g tín chỉ cho phương án tự làm. Quỹ đạo điều chỉnh là giả định, hiệu năng dịch vụ giữ nguyên. Giá trị ròng dương ủng hộ giao việc. Nếu bằng nhau, cả hai lựa chọn đều được. Các sở thích giả định không chứng minh phúc lợi tăng.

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

## Các thí nghiệm liên quan trong kho này

- [Ma sát nhận thức trong lớp học](https://kimphuctran.github.io/ai-delegation-lab/experiments/cognitive-friction-lab/?lang=vi) · Sau khi tắt trợ lý AI, sinh viên còn tự giải được những gì? [Mã nguồn và giả định](https://github.com/kimphuctran/ai-delegation-lab/tree/master/experiments/cognitive-friction-lab)  
  Bản thảo liên quan · [*Cognitive Friction as a Pedagogical Philosophy for Critical Thinking in the Age of Generative AI: A Human-Centered Framework for Engineering, Economics and Management Education*](https://github.com/kimphuctran/ai-delegation-lab/tree/master/experiments/cognitive-friction-lab#related-manuscript)  
  Kim Phuc Tran và Thi Anh Dao Nguyen
- [Sản lượng sáng tạo khi có phản hồi AI](https://kimphuctran.github.io/ai-delegation-lab/experiments/creative-feedback-lab/?lang=vi) · Điểm cao hơn có nghĩa là nhóm tạo ra nhiều ý tưởng đạt chuẩn hơn không? [Mã nguồn và giả định](https://github.com/kimphuctran/ai-delegation-lab/tree/master/experiments/creative-feedback-lab)  
  Bản thảo liên quan · [*Evaluating creative output under AI feedback: Participation and rating uncertainty*](https://github.com/kimphuctran/ai-delegation-lab/tree/master/experiments/creative-feedback-lab#related-manuscript)

[Xem cả 17 phòng thí nghiệm tương tác](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=vi)
