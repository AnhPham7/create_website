# Website bài học Tin học 12 - Bài 23

Trang học sinh có thể được đăng công khai. Điểm danh và câu trả lời được ghi vào Google Sheet của giáo viên; website không có chức năng đọc danh sách hoặc bài làm. Hãy giữ quyền chia sẻ của Google Sheet ở chế độ riêng tư.

Trước khi điểm danh, học sinh chọn một trong hai bài học: **Chuẩn bị xây dựng trang web** hoặc **Tạo biểu mẫu HTML**. Mỗi bài có nội dung và câu hỏi riêng; cả hai đều có trình soạn thảo HTML và bản xem trước. Phần viết mã là tùy chọn; học sinh vẫn có thể nộp câu trả lời mà không chỉnh sửa mã mẫu. Khi cập nhật `google-apps-script/Code.gs`, hãy triển khai phiên bản mới để Sheet nhận diện lựa chọn bài học và câu trả lời của bài biểu mẫu.

## 1. Tạo bảng tính riêng của giáo viên

1. Tạo một Google Sheet mới bằng tài khoản của giáo viên.
2. Trong bảng tính, chọn **Tiện ích mở rộng → Apps Script**.
3. Thay nội dung `Code.gs` bằng mã trong [google-apps-script/Code.gs](google-apps-script/Code.gs), lưu dự án, rồi tải lại trang tính.
4. Chọn menu **Điểm danh bài học → Khởi tạo bảng điểm danh** và cấp quyền cho tài khoản giáo viên. Mã sẽ tạo hai tab: `DiemDanh_Bai23` cho bài chuẩn bị xây dựng trang web và `DiemDanh_TaoBieuMau` cho bài tạo biểu mẫu. Các cột mã phiên nội bộ được ẩn.
5. Không bật chia sẻ công khai cho bảng tính. Chỉ chủ sở hữu và những người được giáo viên chủ động chia sẻ mới xem được dữ liệu.

Mỗi lượt điểm danh và bài nộp được ghi vào tab tương ứng với bài học đã chọn. Điểm danh được ghi trước khi học sinh bắt đầu; câu trả lời được ghi vào cùng dòng khi nộp bài. Website không có API đọc dữ liệu từ bảng tính. Các lượt cũ trong `DiemDanh_Bai23` được giữ nguyên; bài tạo biểu mẫu mới được ghi riêng vào `DiemDanh_TaoBieuMau`.

Bài **Tạo biểu mẫu HTML** có 5 thẻ kiến thức, 3 câu khởi động, 4 câu khám phá, 4 câu luyện tập và bài kiểm tra 5 câu (giữ nội dung câu 2–6 theo yêu cầu). Mỗi câu kiểm tra được 2 điểm, tổng điểm tối đa là 10. Học sinh phải hoàn thành các câu hỏi và nộp bài kiểm tra trước khi nộp bài học. Điểm được tính lại ở Apps Script từ 5 lựa chọn, không tin điểm do trình duyệt gửi. Mã HTML trong Live Code Editor vẫn chỉ lưu ở trình duyệt, không đưa vào Sheet.

Tab `DiemDanh_TaoBieuMau` lưu các câu trả lời khởi động, khám phá, luyện tập; chuỗi 5 đáp án trắc nghiệm; số câu đúng, số câu sai, điểm thang 10 và thời gian hoàn thành tính bằng giây. Các cột cho câu hỏi đã bỏ được giữ lại để tương thích, nhưng không còn bắt buộc và không nhận câu trả lời mới. Khi chạy **Khởi tạo bảng điểm danh** sau khi cập nhật Apps Script, các cột mới được thêm vào tab hiện có, không xóa dữ liệu cũ; các cột nội bộ chứa mã phiên, mã xác thực và mã chống gửi điểm danh trùng vẫn được ẩn. Mã chống trùng được lưu trong `sessionStorage` theo học sinh/lớp/bài học trong ngày, nên gửi lại hoặc khôi phục trong cùng tab dùng lại đúng dòng điểm danh.

Ở Phần thực hành, học sinh sửa trực tiếp một tệp HTML có thể chứa HTML, CSS và JavaScript trong trình soạn thảo. Khung xem trước chạy trong iframe sandbox và tự cập nhật khi gõ. Mã được lưu nháp trong `sessionStorage` của tab hiện tại để khôi phục khi tải lại trang, nhưng không được gửi lên hoặc lưu trong Google Sheet.

Sau khi điểm danh thành công, thông tin phiên và bản nháp câu trả lời được tự lưu trong `sessionStorage` của tab hiện tại. Nếu tải lại trang trong cùng tab, học sinh tiếp tục bài làm ở trạng thái trước đó; các câu trả lời chỉ được gửi lên bảng tính khi nhấn nộp bài. Nội dung code không được gửi lên bảng tính. Nút **Đổi học sinh** xóa bản nháp của tab. Bản nháp không đồng bộ giữa các tab hoặc thiết bị và không thay thế bản sao lưu trên máy chủ.

## 2. Cấu hình đầu nhận bài

1. Trong Apps Script, chọn **Triển khai → Lần triển khai mới → Ứng dụng web**.
2. Chọn **Thực thi với tư cách: Tôi** và đặt quyền truy cập là **Bất kỳ ai** để học sinh không cần đăng nhập Google. Nếu tài khoản trường không cho phép chế độ này, quản trị viên Google Workspace cần bật quyền truy cập phù hợp.
3. Triển khai, cấp quyền nếu được hỏi, rồi sao chép URL ứng dụng web kết thúc bằng `/exec`.
4. Mở `app.js`, thay giá trị `SCRIPT_URL` ở đầu file bằng URL vừa sao chép. URL này cho phép gửi điểm danh/bài làm, nhưng không cấp quyền xem bảng tính.

Khi cập nhật `google-apps-script/Code.gs`, hãy lưu mã, chọn **Triển khai → Quản lý các lần triển khai → Chỉnh sửa → Phiên bản mới → Triển khai** để URL hiện tại chạy mã mới. Chạy lại menu **Điểm danh bài học → Khởi tạo bảng điểm danh** để đồng bộ tiêu đề/cột mới vào các tab hiện có. Các cột trả lời mới được tự động bổ sung mà không làm mất dữ liệu cũ. Nếu Sheet đã nhận lượt điểm danh nhưng website báo hết thời gian chờ, hãy thử lại trong cùng tab với cùng học sinh/bài học; mã chống trùng giúp dùng lại dòng điểm danh đó.

## 3. Đưa website học sinh lên mạng

Đưa các mục sau lên dịch vụ hosting trang tĩnh có HTTPS (ví dụ GitHub Pages hoặc Netlify):

- `index.html`
- `style.css`
- `app.js`
- thư mục `assets`

Sau đó mở link HTTPS của hosting bằng cửa sổ riêng tư/thiết bị khác để kiểm tra: điểm danh và nộp thử mỗi bài học, rồi xác nhận dữ liệu vào tab tương ứng (`DiemDanh_Bai23` hoặc `DiemDanh_TaoBieuMau`). Dùng một tài khoản không có quyền với Google Sheet để xác nhận rằng không thể mở bảng tính. Chỉ chia sẻ link trang web cho học sinh.

### Kiểm thử bài HTML Form

1. Triển khai phiên bản Apps Script mới, chạy **Khởi tạo bảng điểm danh**, rồi tải lại website.
2. Điểm danh bằng một học sinh thử và chọn **Tạo biểu mẫu HTML**. Trả lời 3 câu khởi động, 4 câu khám phá và 4 câu luyện tập; có thể bỏ qua phần sửa mã mẫu.
3. Trong bài kiểm tra, thử nộp khi còn câu trống (nút phải bị khóa), chuyển qua lại giữa các câu, chọn đủ 5 đáp án rồi nộp. Kiểm tra điểm thang 10, số câu đúng/sai và phần giải thích chỉ xuất hiện sau khi nộp kiểm tra.
4. Nộp bài học và xác nhận cùng một dòng trong `DiemDanh_TaoBieuMau` có câu trả lời, đáp án đã chọn, điểm, thời gian hoàn thành và trạng thái `Đã nộp`. Thử tải lại cùng tab để xác nhận bản nháp được khôi phục.
5. Thử gửi lại điểm danh cho cùng tên/lớp/bài trong cùng ngày và tab; hệ thống phải dùng lại mã điểm danh, không thêm dòng trùng. Kiểm tra riêng bài **Chuẩn bị xây dựng trang web** để xác nhận tab và luồng cũ vẫn hoạt động.

## Quyền riêng tư

- Học sinh gửi dữ liệu đến Apps Script đã triển khai; website công khai không tải danh sách điểm danh hay bài làm.
- Apps Script chỉ có các thao tác ghi điểm danh và ghi bài theo mã phiên; không cung cấp thao tác đọc/xuất dữ liệu.
- Google Sheet được giữ riêng tư; giáo viên xem và tải bảng tính trực tiếp bằng tài khoản Google của mình.
- Không đưa URL của Google Sheet, mật khẩu, hoặc mã truy cập riêng vào `app.js`.
