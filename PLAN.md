# Portfolio của Nguyễn Tâm Đức

Đề xuất ngày 14/12/2026 · [Mở bản thử HTML](./portfolio.html) · [Trạng thái tích hợp React](./ROADMAP.md)

**Nên định vị Đức là ứng viên Software Engineering thiên về full-stack và AI.** Dẫn bằng một sản phẩm đã làm cho người dùng, sau đó cho thấy cách Đức kiểm chứng một ý tưởng kỹ thuật. Người đọc có lý do để nhớ cả Expiry lẫn ECDR: một bên biết khi nào phải hỏi người dùng trước khi lưu, bên kia biết khi nào phải bỏ một cách tối ưu dù nó giảm số phép tính.

Thông điệp xuyên suốt: **“I turn rough ideas into usable full-stack products.”** Trên bìa, vai trò đã có chữ “Full-stack” nên câu ngay dưới viết gọn: “I turn rough ideas into products people can use.” About kể điểm bắt đầu từ trang giải đấu, tường thư và game đầu tay. Contact mời người đang tuyển thực tập sinh hoặc cần kể câu chuyện của họ qua portfolio.

Mục tiêu màn đầu: đọc được **tên, hướng ứng tuyển, nơi làm việc, trạng thái tìm internship**, vào được dự án hoặc CV mà không phải đợi animation. Mục tiêu sau một lần cuộn: chọn được cả project full-stack và AI. Không lấy số repo, công cụ AI hay danh sách game làm tiêu đề.

## 1. Review bản đang có

Kiểm trên working tree `main` tại `c672ce3` có thay đổi local, đối chiếu ref `origin/main` tại `c7b48f5` (hơn 9 commit). Không coi ref này là bằng chứng về production. Đây là site tĩnh cho người xem hồ sơ; ưu tiên đọc nhanh, kiểm được bằng chứng và liên hệ, không cần backend.

| Ưu tiên | Quan sát và hệ quả | Đề xuất |
| --- | --- | --- |
| 1. CV | `src/app/content/portfolioContent.ts:10` trỏ đến `CV_Nguyen_Tam_Duc.pdf`. Hai PDF trong `public/` đều untracked ở checkout này. `Nguyen_Tam_Duc_CV.pdf` mới có dòng vị trí và số liệu cụ thể, trùng byte với PDF của `origin/main`. Nếu chỉ mang thay đổi code sang nhánh kia, link cũ có thể không trả PDF. | Bản thử dùng `Nguyen_Tam_Duc_CV.pdf` ở mọi điểm vào. Khi tích hợp, dùng một `site.cv` và quy trình build CV của nhánh đích. Kiểm MIME, nội dung, không chỉ HTTP 200. Không chép số điện thoại từ CV lên trang. |
| 2. Danh tính | `Hero.tsx:17-20,44-72` và `portfolioContent.ts:24-30`: tên đầy đủ vắng trong hero. Khi giảm chuyển động, badge dừng ở “AI”. Ở 1440×900, tên trong About bắt đầu khoảng y=2771 px; ở 390×844 là y=3261 px. | Tên là H1. Vai trò không xoay. Đưa “Make things work.” sang Process và dòng Claude, Codex, Antigravity về đúng chỗ nói về cách làm việc. |
| 3. Công việc | `WorkSection.tsx:46-78` chỉ hiện loại, vai trò, link. Ở 1440 px, bốn ô nhìn thấy đầu tiên đều là full-stack. Hai dự án AI nằm ngoài khung ngang. Cả bốn `case` chỉ xuất hiện ở `WorkPage.tsx:54-64`. | Bỏ thao tác lướt ngang bắt buộc. Đan xen sản phẩm, thuật toán và nghiên cứu. Từng ô mở ghi chú ngay tại chỗ, có liên kết gốc và giới hạn. |
| 4. Độ tin cậy | `portfolioContent.ts:33-37` ghi tròn 17×, `works.ts:127-147` có ngữ cảnh nhưng người xem phải tự tìm. CV và kho nghiên cứu dùng các mẫu số khác nhau. | Nêu điều kiện cạnh số. Không ghép thời gian của hai lần đo, không lấy một thế cờ làm kết luận về WebAssembly. Xem mục 2. |
| 5. Màn nhỏ | Chrome 320 px: dòng đầu H1 rộng hơn cột 30 px dù trang không có thanh cuộn ngang (`theme.css:100-103,237-243`). 390 và 768 px vẫn tải ảnh 164.048 byte do preload `index.html:11`, dù `mobile.css:106` ẩn ảnh. | Kiểm cả chữ bị cắt trong cột. Dùng cỡ chữ theo vùng chứa, chỉ yêu cầu ảnh ở desktop. Không che trang khi xoay ngang trong bản thử. |
| 6. Nhịp đọc | `Home.tsx:47-62`, `theme.css:86-95,325-357`: sau khung mở đầu còn một dải kỹ năng trước Work. Ở 390×844, tên dự án đầu tiên nằm tại y=1481 px. Các link trong card desktop chỉ cao khoảng 17 px. | Đưa ví dụ có thể bấm lên sát hero, chuyển kỹ năng về About. Cả bìa là nút, không buộc nhắm vào chữ nhỏ. |

Giữ những điểm đã làm tốt: bảng màu giấy ấm, đen và đỏ, chữ `tducn.`, artwork, navigation theo section, URL cũ, giờ Đà Nẵng, CTA gọn, phân biệt Live/Source/Private. `README.md` và `docs/ai/01-current-status.md` mô tả các phiên bản cũ; luồng thật là `main.tsx → App.tsx → Home | WorkPage`, không có BootScreen.

## 2. Nội dung và bằng chứng

`src/app/content/works.ts` là danh mục, `portfolioContent.ts` giữ hồ sơ, kinh nghiệm, kỹ năng và quy trình. Đã đối chiếu bản LaTeX, hai PDF public, DOCX/PDF cũ trong `cv/`, `design.md`, `ROADMAP.md`, các ghi chú trong `src/imports/pasted_text/` và nguồn công khai bên dưới. Các bản nháp là nguồn ý tưởng, không phải bằng chứng cho GPA, benchmark hay lời hứa dịch vụ.

| Kho | Số mục | Live / Source / Private | Cách dùng |
| --- | ---: | ---: | --- |
| Full-stack | 7 | 5 / 6 / 1 | Bốn bài chính; AgentMesh, Driving Quiz 600 và PingBall có trong chỉ mục. |
| AI & Research | 2 | 1 / 2 / 0 | Caro AI và ECDR đứng cạnh các sản phẩm, không xếp cuối carousel. |
| Games | 21 | 16 / 20 / 1 | Tách khỏi con số **12 game** trong kỳ thực tập Papagroup; không gán toàn bộ cho công ty. Caro Gomoku khác Caro AI. |
| Web & Tools | 6 | 3 / 5 / 1 | Blog, Portfolio, TFT Overlay, expiry-ctl, Font of Intent, TrustMeBro. Giữ đúng vai trò contributor. |

Tổng **36 dự án, 6 featured, 4 case có sẵn, 25 live, 33 source**. Truy vấn HTTP chỉ đọc theo redirect: 58/58 URL dự án trả 200; đã đọc title của 25 trang live. Đây không phải kiểm thử chức năng từng app. Finance chuyển tới `/login`. Unsaid Words có live nhưng không source; Bầu Cua Isometric và TFT Overlay không có link công khai trong dữ liệu. Không tạo link đoán.

### Sáu bài nên kể, theo thứ tự đề xuất

| Bài | Quyết định hoặc chi tiết đáng nhớ | Phạm vi bằng chứng |
| --- | --- | --- |
| 01 · [Expiry](https://github.com/tducn011/expiry) | Dẫn nhóm ba người. Chuyển hàng đã mua sang kho trong một giao dịch; ngày đọc từ ảnh là gợi ý, người dùng xác nhận trước khi lưu. | Nêu phần web, tích hợp và CI. Không bịa độ chính xác OCR. |
| 02 · [Caro AI](https://github.com/tducn110/basicproject) | Cùng alpha-beta, cùng thế giữa ván, độ sâu 4, mỗi bản duyệt 496.790 nút. | [Báo cáo](https://github.com/tducn110/basicproject/blob/main/BENCHMARK_RUST_VS_TYPESCRIPT.md) ghi 280,090 và 4.728,604 ms (16,9×); [JSON trên main](https://github.com/tducn110/basicproject/blob/main/benchmark/results/benchmark_data.json) ghi 285,4517 và 5.083,4518 ms (17,8×). Bản thử ghi rõ số từ báo cáo, [script](https://github.com/tducn110/basicproject/blob/main/scripts/benchmark_rust_vs_ts.py) chạy Rust native và Node. Không khẳng định tăng tốc trình duyệt hay tỉ lệ thắng. |
| 03 · [ECDR](https://github.com/tducn110/ecdr-sensor-inference/blob/main/FINAL.pdf) | Giảm 32,15% phép nhân-cộng nhưng thời gian CPU từ 0,3420 lên 1,9273 ms. Đây là câu chuyện hay nhất để hỏi về cách Đức đo hiệu năng. | Đã đọc PDF 59 trang: 17 phương pháp đăng ký, **15 cấu hình thực thi** trên 5.053 cửa sổ tín hiệu. Không phải 17 lần thử đều chạy. Link `FINAL.pdf` thay vì tên PDF cũ trong README trả 404. |
| 04 · [CineVerse](https://github.com/tducn110/ARCHITECT-CHECK/tree/v2-microservices-arch/services) | Nhóm bốn người, sáu dịch vụ. Nêu phần backend, thanh toán và tích hợp; không nhận toàn bộ sản phẩm. | Dẫn tới cây dịch vụ thay vì suy từ README cũ. Tách việc đồng đội đã làm như onboarding và luồng thanh toán đầu tiên. |
| 05 · [Finance Tracker V3](https://github.com/tducn110/Tracker_yourMoney) | Từ “Breakfast 35k” đến một khoản chi có phân loại. Vai trò lead, backend và CSDL. | Dùng CV hiện hành và báo cáo nhóm. Ghi đăng nhập ngay trên link app. Không thêm KPI tiết kiệm tiền. |
| 06 · [Unsaid Words, Shared Hearts](https://vnukunsaidwords.vercel.app) | Viết ẩn danh, kiểm duyệt rồi mới công khai. Đặt trải nghiệm người gửi cạnh quyết định về dữ liệu. | Freelance cho sự kiện trường. Không hiển thị thư thật, không gắn link repo riêng tư. |

Về hồ sơ: VNUK, Computer Science & Engineering, dự kiến 2028, GPA 3,66/4, hai kỳ học bổng và IELTS 6.0 theo CV hiện hành. Papagroup tháng 6–10/2026, freelance tháng 5–6/2026. Ba dự án Expiry, CineVerse, ECDR ghi “Present” trong CV mới nhưng kết thúc tháng 12 ở local; dùng mốc bắt đầu thay vì tự khẳng định đã kết thúc. Không đưa số 96%, 13 bảng hay GPA 3,7 từ bản cũ lên giao diện.

## 3. Trải nghiệm đề xuất

1. **Home.** Bìa kiểu poster: tên Nguyễn Tâm Đức theo cách viết trong CV tiếng Anh, vai trò full-stack và AI, CTA tới Selected work và toàn bộ 36 mục. Tách CV và liên hệ. Số liệu có đường dẫn đến bài liên quan.
2. **Work.** Sáu bìa minh hoạ bằng HTML/CSS: nhãn quét hạn dùng, thế cờ benchmark, tín hiệu cảm biến, vé phim, biên lai, phong thư. Đây là minh hoạ, không giả làm ảnh chụp sản phẩm. Mỗi bài trả lời “Tôi làm gì / chọn cách nào / kết quả / giới hạn”. Chỉ mục có tìm kiếm, lọc bốn nhóm, trạng thái rỗng và xoá lọc.
3. **Process.** Giữ Understand, Shape, Build, Refactor. Mỗi bước mở ra một ví dụ từ Unsaid Words, Expiry, Papagroup hoặc CineVerse. Công cụ AI hỗ trợ, không thay vai trò của người làm.
4. **About.** Mốc học tập, hai trải nghiệm, 22 kỹ năng chia ba nhóm. Đưa người muốn đọc sâu sang bài viết thật trên [blog](https://tducn.vercel.app), không mở thêm một trang dịch vụ khi mục tiêu là internship.
5. **Contact.** Email có thể chọn, sao chép hoặc mở mail client; CV, GitHub, blog, về đầu trang. Không form gửi giả. Người tuyển dụng không cần đi qua hết các phần mới lấy được CV.

**Motion:** mở tên theo dòng, nhấn chấm đỏ, vạch tiến độ khi cuộn, từng bìa diễn hoạt đúng subject khi vào vùng nhìn hoặc focus, đổi trạng thái ghi chú, bộ lọc và Process. Giữ scroll tự nhiên, không intro chặn trang, không thêm parallax hoặc canvas. Có điều khiển tắt chuyển động và tôn trọng `prefers-reduced-motion`. Trạng thái tĩnh phải đọc được tất cả.

**Hình ảnh:** dùng đúng tám màu trong `theme.css`. Anton cho tựa in lớn, Manrope cho phần đọc, dải số liệu nền đen ngăn bìa với Work. Artwork gốc đứng yên bên phải, không crop/zoom, tối đa 957×578. Dưới 1100 px dùng vệt đỏ và ví dụ benchmark tương tác thay hình; giữ nút Hire me góc phải khi cuộn nếu không đè lên nội dung. Chỉ dùng icon từ `lucide-react`.

## 4. Bản thử và đường tích hợp

- Mở `portfolio.html` ở root, giữ nguyên hai thư mục `public/` và `prototype/` bên cạnh, hoặc chạy `npm run dev` rồi vào `/portfolio.html`. Chrome mở CV trong tab mới khi mở từ đĩa và tải PDF khi chạy qua HTTP. Bản thử độc lập, không thay `/`, `/work`, `index.html` hay cấu hình deploy.
- Dữ liệu của bản thử là snapshot sinh từ hai module nội dung và icon Lucide để mở được bằng `file://`. Khi cần làm mới chạy `node --experimental-strip-types prototype/sync.mjs` với Node 22.23 như máy này. Bản viết gọn của sáu bài là đề xuất biên tập, không tự sửa nội dung gốc.
- Khi chọn phương án: đối chiếu các thay đổi local với nhánh đích, thống nhất một PDF, ngày dự án và nguồn benchmark. Đưa copy đã chọn về `portfolioContent.ts` / `works.ts`. Không chuyển snapshot vào ứng dụng.
- Sau đó thay từng phần trong `Hero`, `StatsBand`, `WorkSection`, `ProcessSection`, `AboutSection`, `ContactSection`. Dùng lại `SiteHeader`, `LocalTime` và `WorkPage`; dùng chung phần bài dự án giữa Home và `/work`. Giữ `#work`, `#process`, `#about`, `#skills`, `#contact` và các deep link cũ. Bản React giữ CSS desktop ở `theme.css`, phone ở `mobile.css`.
- Trước phát hành: so PDF với source, kiểm tra lại các link live, thử Safari/iPhone thật, xác nhận có muốn giữ `noindex` hay không. Không gộp bước phát hành với duyệt thiết kế.

## 5. Kiểm chứng local

Chrome 158 qua Playwright, ngày 14/12/2026. Đây là kết quả cho bản thử và checkout hiện tại, chưa phải nghiệm thu production.

| Tiêu chí | Kết quả |
| --- | --- |
| Dữ liệu | So snapshot với hai module TypeScript: khớp 36 mục, 4 nhóm, 22 kỹ năng, 2 kinh nghiệm và 4 bước. So danh mục đã render với nguồn: đúng tên, loại, 58 URL và cờ private. |
| Bố cục | 16 chiều rộng: 320, 360, 390, 430, 667 (ngang), 749, 750, 768, 1024, 1099, 1100, 1280, 1366, 1440, 1920, 2560 px. Không tràn ngang, H1 không bị cắt. Dưới 1100 px không request ảnh hero; từ 1100 px có một request, ảnh đúng tỉ lệ và giới hạn kích thước. |
| Thao tác | Mở từ đĩa, server tĩnh và Vite. Thử cả sáu bài, Next quay vòng, bốn bộ lọc, tìm tên không dấu và công nghệ, trạng thái rỗng, xoá lọc, quay lại đúng kết quả. Kiểm menu, bấm ngoài, link nội trang, Tab, Enter, Space, PageDown, Escape và trả focus. |
| Chuyển động | Kiểm sự kiện animation của chữ, từng bìa, Process và dialog ở 390 và 1440 px. Nút dừng/chạy hoạt động. Với giảm chuyển động không có animation chạy và không cuộn mượt. |
| Liên hệ | Tệp tải từ HTTP khớp từng byte với PDF đã chọn. Kiểm URL email, GitHub, blog và cả hai nhánh sao chép bằng clipboard giả lập. Không gửi email hoặc ghi clipboard hệ thống. |
| React hiện tại | `npm run typecheck` và `npm run build -- --outDir node_modules/.portfolio-qa/react-dist` qua; output trùng `dist/` cũ. Kiểm menu, carousel desktop, `/work`, các bộ lọc và ba URL cũ. Build React không đóng gói bản thử. |

Trước khi tích hợp: duyệt lại CV, mốc kết thúc ba dự án và lần đo Caro muốn trích. Kiểm tra riêng Safari/iPhone thật, clipboard hệ thống và các luồng sau đăng nhập của app được liên kết nếu cần giới thiệu demo trực tiếp.
