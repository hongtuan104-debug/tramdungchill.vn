# Sổ tay web tramdungchill.vn

> Mục lục: luật luôn cần ở `CLAUDE.md`, còn lý do + số đo + từng lỗi nằm trong các tệp dưới. Thêm lỗi mới: chọn tệp đúng chủ đề,
> đánh số kế tiếp (#66…), thêm 1 dòng vào bảng này. Repo công khai ⇒ không ghi thông tin cá nhân, IP, mật mã.

| Tệp | Nội dung |
|---|---|
| [`thong-tin-quan.md`](thong-tin-quan.md) | Thông tin quán, giá, menu, đánh giá |
| [`noi-dung.md`](noi-dung.md) | Nội dung: chữ, bài blog, ảnh |
| [`do-luong-dat-ban.md`](do-luong-dat-ban.md) | Đo lường, form đặt bàn, nút liên hệ |
| [`toc-do-tai.md`](toc-do-tai.md) | Tốc độ tải và nhảy bố cục |
| [`giao-dien.md`](giao-dien.md) | Giao diện, hiệu ứng, mùa lễ, cỡ máy |
| [`schema-seo.md`](schema-seo.md) | Schema, meta, sitemap, lập chỉ mục, AI Search |
| [`trang-tu-sinh.md`](trang-tu-sinh.md) | Trang do máy sinh: footer, nav, menu ảnh, vân tay |
| [`da-ngon-ngu.md`](da-ngon-ngu.md) | Trang nước ngoài, bản dịch, hreflang |
| [`phong-chu.md`](phong-chu.md) | Phông đã cắt nhỏ và phông lót |
| [`viec-dang-do.md`](viec-dang-do.md) | Việc còn dở và liên kết |

## Tra số lỗi

| # | Lỗi | Tệp |
|---|---|---|
| 0 | Sửa chữ trong HTML mà quên `data/translations.js` | [`noi-dung.md`](noi-dung.md) |
| 1 | Language switcher EN/VI hỏng | [`trang-tu-sinh.md`](trang-tu-sinh.md) |
| 2 | `generate-blog-pages.js`: `BLOG_ARTICLES` không lọt vào vm sandbox | [`trang-tu-sinh.md`](trang-tu-sinh.md) |
| 3 | Telegram không nhận thông báo | [`do-luong-dat-ban.md`](do-luong-dat-ban.md) |
| 4 | Zalo không nhận thông báo | [`do-luong-dat-ban.md`](do-luong-dat-ban.md) |
| 5 | 4 thẻ `preload` phông nằm TRONG `<noscript>` | [`phong-chu.md`](phong-chu.md) |
| 6 | Lớp `.preloader` che kín màn hình | [`toc-do-tai.md`](toc-do-tai.md) |
| 7 | Đừng viết chuỗi `<body>` hay `<script>` trong chú thích HTML. | [`toc-do-tai.md`](toc-do-tai.md) |
| 8 | Critical CSS inline chỉ có bản DESKTOP của hero | [`toc-do-tai.md`](toc-do-tai.md) |
| 9 | Bắn pixel so le ở ĐƯỜNG TƯƠNG TÁC → mất sự kiện conversion | [`do-luong-dat-ban.md`](do-luong-dat-ban.md) |
| 10 | Trình đối chiếu critical CSS phải BỎ COMMENT trước khi tách rule. | [`toc-do-tai.md`](toc-do-tai.md) |
| 11 | Schema: quán chỉ có MỘT thực thể, `@id` là `https://tramdungchill.vn/#restaurant`. | [`schema-seo.md`](schema-seo.md) |
| 12 | Schema KHÔNG sinh bằng JS lúc chạy — `js/schema-generator.js` đã xoá. | [`schema-seo.md`](schema-seo.md) |
| 13 | Breadcrumb: khai MỘT kiểu, và schema phải khớp bản hiển thị. | [`schema-seo.md`](schema-seo.md) |
| 14 | Trang nào CẦN schema, trang nào KHÔNG | [`schema-seo.md`](schema-seo.md) |
| 15 | Kiểm schema có HAI công cụ, đừng coi là một | [`schema-seo.md`](schema-seo.md) |
| 16 | Nội dung phải khớp nguồn nó dẫn, khớp chính nó, và khớp ảnh | [`noi-dung.md`](noi-dung.md) |
| 17 | Bộ nén CSS tự làm hỏng `calc()` | [`toc-do-tai.md`](toc-do-tai.md) |
| 18 | Dòng đánh giá hero tự xuống hàng khác nhau giữa phông lót và phông thật | [`phong-chu.md`](phong-chu.md) |
| 19 | Hiệu ứng mờ dần trên tên quán kéo LCP mobile muộn cả mấy giây | [`toc-do-tai.md`](toc-do-tai.md) |
| 20 | Giờ bật pixel ở đường hẹn giờ: tải xong + 6 giây | [`do-luong-dat-ban.md`](do-luong-dat-ban.md) |
| 21 | CSS tải async kích ~280 transition cùng lúc | [`toc-do-tai.md`](toc-do-tai.md) |
| 22 | FAB + nút lên-đầu-trang từng dời bằng `bottom` khi thanh đặt bàn dính đáy hiện/ẩn | [`toc-do-tai.md`](toc-do-tai.md) |
| 23 | Ảnh gallery: WebP 480/800/1200 + srcset | [`toc-do-tai.md`](toc-do-tai.md) |
| 24 | TBT mobile nhảy 130 ↔ 300+ms với cùng một code = 3 lần tính bố cục toàn trang | [`toc-do-tai.md`](toc-do-tai.md) |
| 25 | Cùng một dữ kiện, mỗi trang ghi một kiểu — AI trích đoạn nào thì trả lời khách theo đoạn đó | [`noi-dung.md`](noi-dung.md) |
| 26 | "Buộc chỉnh lại luồng" chỉ lộ khi mạng chậm — và KHÔNG được đo bố cục lúc tải trang | [`toc-do-tai.md`](toc-do-tai.md) |
| 27 | Phông tự chứa mang vân tay `?v=` | [`phong-chu.md`](phong-chu.md) |
| 28 | Trang con tải CSS nền mà critical CSS chỉ có phông lót + nav → cả trang xếp lại lúc CSS về | [`toc-do-tai.md`](toc-do-tai.md) |
| 29 | Trang menu: ảnh bìa đúng cỡ · lưới ảnh không tải trước JS · h1 hero không đổi số dòng khi phông về | [`toc-do-tai.md`](toc-do-tai.md) |
| 30 | Điều hướng & UX — checklist #18 mục 144–153 | [`giao-dien.md`](giao-dien.md) |
| 31 | Core Web Vitals — checklist #13 mục 94–103 | [`toc-do-tai.md`](toc-do-tai.md) |
| 32 | Meta description · Heading · Ảnh — checklist #09/#10/#11 mục 54–83 | [`schema-seo.md`](schema-seo.md) |
| 33 | Độ hiển thị trên AI Search — checklist #26 mục 234–243 | [`schema-seo.md`](schema-seo.md) |
| 34 | Thẻ "Bài viết liên quan" chọn theo NGÀY ĐĂNG → 113/423 link dồn vào một bài, 30 thẻ rò ngôn ngữ | [`noi-dung.md`](noi-dung.md) |
| 35 | Một cú bấm đếm hai lần · chuyển đổi bắn cả khi đơn rớt | [`do-luong-dat-ban.md`](do-luong-dat-ban.md) |
| 36 | Search Console: property chỉ bao một nửa site · sitemap sạch nhưng 15 trang chưa được lập chỉ mục | [`schema-seo.md`](schema-seo.md) |
| 37 | Apps Script lỗi mà chuyển đổi vẫn đếm · URL mang SĐT tới 4 nền tảng · pixel chạy ở máy nội bộ | [`do-luong-dat-ban.md`](do-luong-dat-ban.md) |
| 38 | Bộ ảnh Canon "Viết Báo" — tên file, và tàu thật khác toa check-in | [`noi-dung.md`](noi-dung.md) |
| 39 | Setup hứa "hoa tươi, nến" trong khi hoa là hoa nhựa, không có nến | [`noi-dung.md`](noi-dung.md) |
| 40 | TẠM ẨN bài `tip-chon-cho-ngoi-quan-nuong` | [`noi-dung.md`](noi-dung.md) |
| 41 | Thay TOÀN BỘ ảnh chụp cũ bằng bộ "Viết Báo" | [`noi-dung.md`](noi-dung.md) |
| 42 | Ảnh minh hoạ lấy từ Wikimedia Commons cho mục nói về nơi KHÁC ngoài quán | [`noi-dung.md`](noi-dung.md) |
| 43 | Link KHÔNG gạch chân trên toàn site | [`giao-dien.md`](giao-dien.md) |
| 44 | Mục "Cẩm nang" trên trang chủ + ảnh quán cho 7 bài index | [`noi-dung.md`](noi-dung.md) |
| 45 | Giao diện "Một buổi ở Trạm" (A+C) + lớp wow chuyển động | [`giao-dien.md`](giao-dien.md) |
| 46 | Trang Blog: ảnh thẻ bài đầu lọt màn đầu → LCP 19,9 s trên 4G chậm | [`toc-do-tai.md`](toc-do-tai.md) |
| 47 | 141 bài blog có thanh "Đặt bàn online" dính đáy + nút chat nổi (FAB) + nút lên đầu trang | [`giao-dien.md`](giao-dien.md) |
| 48 | Giao diện mùa Noel + Tết tự bật / tự tắt theo ngày giờ Việt Nam | [`giao-dien.md`](giao-dien.md) |
| 49 | Tên phường là "Xuân Trường - Đà Lạt", không phải "Xuân Trường, Đà Lạt" | [`noi-dung.md`](noi-dung.md) |
| 50 | Rà giao diện 21 cỡ điện thoại × 19 trang | [`giao-dien.md`](giao-dien.md) |
| 51 | Nâng cấp giao diện theo skill design (redesign-existing-projects + Web Interface Guidelines của Vercel) | [`giao-dien.md`](giao-dien.md) |
| 52 | Checklist "Kiểm toán HTML cho SEO" 12 mục (danhnolan.com/html/audit-checklist) | [`schema-seo.md`](schema-seo.md) |
| 53 | Trang thống kê truy cập `/quan-tri/` — chức năng của web, chép từ `xomleo.vn/quan-tri/` | [`do-luong-dat-ban.md`](do-luong-dat-ban.md) |
| 54 | Answer-first cho bài index + số GSC tháng 9 | [`schema-seo.md`](schema-seo.md) |
| 55 | Trang Chính sách dữ liệu `/chinh-sach-du-lieu/` + dòng đồng ý dưới 5 form | [`noi-dung.md`](noi-dung.md) |
| 56 | Nghỉ Tết 2027: 30/01 (23 tháng Chạp) → hết 06/02 (Mùng 1), mở lại Mùng 2 (07/02) | [`noi-dung.md`](noi-dung.md) |
| 57 | Nội dung nguyên bản: số đo hóa đơn thật + VideoObject video đường đi | [`noi-dung.md`](noi-dung.md) |
| 58 | Rà schema toàn sitemap + bot ngày sửa đứng 5 ngày | [`schema-seo.md`](schema-seo.md) |
| 59 | Schema hợp lệ mà sai QUAN HỆ thực thể | [`schema-seo.md`](schema-seo.md) |
| 60 | Nút Zalo trên web mở Zalo OA, không mở số cá nhân nữa | [`do-luong-dat-ban.md`](do-luong-dat-ban.md) |
| 61 | Gửi form xong không báo "thành công" nữa, mà báo "Còn một bước: nhắn quán trên Zalo" | [`do-luong-dat-ban.md`](do-luong-dat-ban.md) |
| 62 | Rà Impeccable lượt 2: phông Be Vietnam Pro, nền "Sương Đà Lạt", bỏ nhãn vé, bớt gạch dài | [`giao-dien.md`](giao-dien.md) |
| 63 | Bản /en/ mất sạch link tới 2 bài viết gốc tiếng Anh | [`da-ngon-ngu.md`](da-ngon-ngu.md) |
| 64 | Giao diện kiểu 3D bằng CSS thuần (trang chủ + trang con); gỡ thẻ "Trà chờ miễn phí" | [`giao-dien.md`](giao-dien.md) |
| 65 | Trang tuyển dụng `/tuyen-dung/` + mỗi việc một trang + bài bao ăn ở: số riêng cho người xin việc, JobPosting gắn ở đâu | [`noi-dung.md`](noi-dung.md) |
