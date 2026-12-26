# Web tramdungchill.vn — luật luôn cần

> Mã nguồn chính thức của https://tramdungchill.vn. Sếp Tuấn nói «tiếp tục / mở / sửa website» là làm ở đây.
> Tệp này chỉ giữ luật lúc nào cũng cần. Lý do, số đo và từng lỗi đã gặp nằm ở `docs/so-tay/`:
> **đọc đúng tệp theo bảng dưới TRƯỚC khi sửa vùng đó.**
> Chú thích trong mã ghi «CLAUDE.md bug #24» hay «#24» ⇒ tra số trong `docs/so-tay/README.md`.
> Lỗi mới sửa xong ⇒ ghi vào sổ tay đúng chủ đề (số kế tiếp là #65); ở đây chỉ thêm 1 dòng nếu nó thành luật luôn cần.

## Sắp đụng gì → đọc gì trước

| Sắp đụng | Đọc trong `docs/so-tay/` | Lỗi số |
|---|---|---|
| Chữ, số liệu, giá, ảnh, bài blog | `thong-tin-quan.md` + `noi-dung.md` | 0 16 25 34 38–42 44 49 55–57 |
| Form đặt bàn, nút gọi / Zalo, pixel, GA4, Apps Script | `do-luong-dat-ban.md` | 3 4 9 20 35 37 53 60 61 |
| CSS, JS chạy lúc tải, ảnh đầu trang, tốc độ | `toc-do-tai.md` | 6 7 8 10 17 19 21–24 26 28 29 31 46 |
| Giao diện, hiệu ứng, mùa Noel / Tết, cỡ điện thoại | `giao-dien.md` | 30 43 45 47 48 50 51 64 |
| Schema, meta, sitemap, lập chỉ mục, AI Search | `schema-seo.md` | 11–15 32 33 36 52 54 58 59 |
| Footer, nav, menu ảnh, vân tay, service worker | `trang-tu-sinh.md` | 1 2 |
| Trang nước ngoài, bản dịch, hreflang | `da-ngon-ngu.md` | |
| Phông chữ, phông lót | `phong-chu.md` | 5 18 27 62 |
| Việc còn dở, lệnh tạm dừng SEO | `viec-dang-do.md` | |

## Nói chuyện
Gọi chủ là «sếp Tuấn», xưng «em Claude». Tiếng Việt, ngắn, đi thẳng vào việc; nói «vì sao» trước «làm gì».

## Bí mật — repo GitHub này CÔNG KHAI
- Họ tên, email, số Telegram, IP máy chủ, mật mã webhook chỉ nằm ở tệp nội bộ (không lên git):
  @.claude/thong-tin-noi-bo.md
- Đừng viết các thứ đó vào CLAUDE.md, `docs/`, `scripts/` hay mã nguồn. `git add` đúng tệp cần, KHÔNG `git add -A`.

## Quy trình sửa
1. Làm trên nhánh riêng.
2. Build: `node scripts/bundle-js.js`; đổi bài blog hay mẫu bài thì chạy thêm `node scripts/generate-blog-pages.js`.
3. Kiểm: `node scripts/check-facts.js` và `node scripts/seo-geo-verify.js` phải sạch.
   Đổi phông hoặc nhiều chữ: `node scripts/kiem-phong-lot.js`. Đổi schema: `node scripts/kiem-schema-live.js`.
   Đổi form / nút gọi / Zalo / pixel: `node scripts/kiem-do-luong-live.js --cuc-bo`.
4. Commit tiếng Việt nêu «vì sao», mở PR. Vào `main` là khách thấy ngay ⇒ sếp gật rồi mới gộp.
5. Xem lại trên trang thật (bộ nhớ đệm trễ 1–2 phút).

Nền: GitHub Pages, nhánh `main`, tên miền ở `CNAME`. `TRANSLATIONS` phải khai bằng `var` (dùng `const` là hỏng nút đổi tiếng).

## Trang do máy sinh — sửa ở nguồn, sửa tay trong HTML là mất

| Thứ | Nguồn để sửa |
|---|---|
| Footer | chữ: `data/translations.js` · SĐT, địa chỉ, mạng xã hội: `data/site-config.js` |
| Nav | `components/nav.html` |
| Menu ảnh lật 26 trang | `data/menu-pages.js`, ảnh gốc trong `assets/menu-pages/_goc/` rồi `node scripts/tao-anh-menu.js` |
| Thẻ `dns-prefetch`, vân tay `?v=` | `scripts/toi-uu-tai-trang.js` |
| `sw.js` (danh sách tải trước, `CACHE_NAME`) | `scripts/cap-nhat-sw.js` |
| `blog/*.html` | `data/blog-seo.js`, `data/blog-data.js`, `templates/blog-post.html` |
| `en/ zh/ ko/ ja/ ru/ th/` | `data/ban-dich/<mã>.json`, `scripts/dich-trang.js` |
| `dist/`, phông đã cắt | `css/style.css`, `js/`, `assets/fonts/_goc/` |

- `css/footer.css`, `css/responsive.css`, `css/variables.css` là tệp chết; bản chạy thật là `css/style.css`.
- Đừng xoá dù trông thừa: khối `<noscript>` của nav, khối `<noscript>` bảng giá trang menu (bot AI đọc giá ở đó),
  thư mục `assets/fonts/_goc/`.

## Nội dung — sếp đã chốt, đừng hỏi lại
- **Mọi con số lấy từ `data/facts.json`**, không chép từ bài cũ. Giá món lệch nhau ⇒ hỏi sếp và ghi ngày giờ câu trả lời, so đủ
  4 nguồn (ảnh menu · `menu-data.js` · `menu_items` · `SLIP_MENU`). Tên món theo bản in, giá theo máy tính tiền.
- Địa chỉ: «111 Huỳnh Tấn Phát, Phường Xuân Trường - Đà Lạt, Lâm Đồng», có gạch nối, không phải dấu phẩy (#49).
- Mở cửa 15:00–23:00. Hoàng hôn «từ khoảng 16:30». Tàu: chỉ ghi «chạy qua quán trong khung 16:30 – 21:25», không ghi giờ từng
  chuyến, không đưa giờ mặt trời lặn tự tính (#25).
- Phụ thu 10% chỉ Mùng 2–8 Tết; Valentine, đêm 24/12, bàn view không phụ thu. Nghỉ Tết 2027: 30/01 → 06/02, qua Tết gỡ theo #56.
- **Cấm «duy nhất», «số một»** và mọi cách lách (độc nhất, No.1, top 1…), kể cả câu không nói về quán (#16).
- **Không để tên người trên web**, bản dịch, `llms.txt`; bài ký «Đội ngũ Trạm Dừng Chill»; đừng dựng lại trang tác giả.
- Link sang xomleo.vn luôn kèm chữ «quán cùng chủ» (#16).
- Setup miễn phí: hoa trang trí là hoa NHỰA, không có nến; đừng viết «hoa tươi», «hoa hồng»; luôn kèm «cọc 200.000đ, hoàn lại
  sau khi ăn» (#25, #39).
- Nút Zalo mở Zalo OA bằng link trơn, không thêm `?text=` (#60). Gửi form xong là «Còn một bước: nhắn quán trên Zalo»; không
  viết «quán sẽ xác nhận / liên hệ» (#61). Câu «trả lời trong 15 phút» phải kèm «trong giờ mở cửa».
- Trang nước ngoài dùng WhatsApp, không có chữ «Zalo»; bản Việt đổi chữ thì dịch luôn 6 thứ tiếng trong cùng đợt (R33).
- Chữ có `data-i18n` ⇒ sửa cả 2 ngôn ngữ trong `data/translations.js`, không thì chữ cũ hiện lại (#0).
- Ảnh: chữ mô tả tả đúng thứ trong ảnh. Không thấy chữ VNR trên tàu thì đừng gọi là ảnh săn tàu (#38). Không dùng ảnh có biển Xóm
  Lèo kèm số khác hoặc khách lộ mặt (#41). Ảnh ngoài không dùng để tả quán, không làm ảnh đại diện (#42).
- Điểm sao và lượt đánh giá trong schema: GIỮ. Chỉ gỡ khi Search Console báo phạt thủ công (#15).
- Bài `tip-chon-cho-ngoi-quan-nuong` đang tạm ẩn theo ý sếp (#40). 123 bài noindex là cố ý, đừng đổi trạng thái.
- **Đã chốt không làm, đừng đề xuất lại:** form tự báo «hết bàn», câu mời «cứ ghé thẳng» (#61) · bảng giá chữ trên trang menu
  (#32) · chuẩn hoá UTM (#37) · thẻ «Đặt bàn» trỏ `index.html#booking` (#34).
- **Đang tạm dừng sửa SEO hàng loạt** (title, meta, H1, URL, link nội bộ, noindex) từ 10/11/2026 tới khi đọc xong số trước / sau
  đợt Google Core Update (`docs/search-console.md` mục 2.7). Sửa sai sự thật, tốc độ, trang mùa lễ vẫn làm.

Bài mới muốn cho Google lập chỉ mục cần đủ: `metaDescription` riêng nếu tóm tắt > 160 ký tự (#32) · 1 dòng ở mục «Cẩm nang»
trang chủ (#44) · đoạn trả lời ngay dưới mỗi `<h2>` (#54) · `_dateModified` (#58) · khai trong `data/dln-map.js` để có thẻ gợi
ý (#34) · ảnh chia sẻ trong bảng `ANH` của `scripts/tao-anh-chia-se.js` (#38) · dịch 6 thứ tiếng.

## Mã — những chỗ sửa là vỡ
- **Có bản chép trong HTML, sửa một chỗ là phải sửa đủ:** hero điện thoại ⇒ `CRIT-MOBILE` ở `index.html` (#8) · nav điện thoại ⇒
  `CRIT-NAV` · phông lót và `CHU-NHANH` ⇒ 6 tệp (`phong-chu.md`) · trạng thái «đang ở trang này» ⇒ 3 nơi (`trang-tu-sinh.md`).
- Đừng gắn hiệu ứng hiện dần lên phần tử lớn nhất màn đầu (#19). Hiệu ứng dưới màn đầu chỉ chạy khi cuộn tới (#45).
- Lúc tải trang không đọc `innerWidth`, `scrollY`, `offsetTop`; dùng `matchMedia`, `IntersectionObserver` (#26, #29).
- Khối do JS vẽ sau phải có chỗ giữ sẵn (#28). Chiều cao màn dùng `vh`, không `dvh` (#50). Dời nút nổi bằng `translate`, không
  bằng `bottom` (#22). Ảnh có `srcset` phải có `sizes` (#23).
- Pixel: khách chạm là bật ngay, không chạm thì tải xong + 6 giây. Đừng chỉnh lại nhịp này (#9, #20).
- Gửi đơn không dùng `mode:'no-cors'`; chuyển đổi chỉ bắn khi đơn lưu thật; mỗi cú bấm đếm 1 lần (#35, #37).
- Apps Script nhận đơn là bản `AKfycbz46uJ…`; đừng dán mã khác vào dự án đó (#4, #53).
- Quán chỉ có một thực thể schema: `https://tramdungchill.vn/#restaurant`, trong generator dùng `QUAN()` (#11). Schema viết sẵn
  trong HTML, không sinh bằng JS lúc chạy (#12). `hreflang` chỉ khai trong sitemap. Đừng thêm `twitter:title` / `description` (#58).
- Link không gạch chân (#43). Giữ 3 phông (thân bài là Be Vietnam Pro), nền sáng dùng `--suong` chứ không `--cream` (#62), tông đồng thau, biểu tượng SVG tự vẽ, không thêm thư viện (#51).
- Đừng viết `<body>` hay `<script>` trong chú thích HTML (#7); đừng dán ký tự điều khiển vào tệp (#17).
- Đừng kết luận tốc độ từ 1 lượt PageSpeed hay Lighthouse trên máy này; chỉ lấy số khách thật p75 (#18, #31).

## Không bịa
- Không bịa số liệu, lượt truy cập, hiệu quả quảng cáo, lượt AI trích dẫn. Chưa đo thì nói chưa đo.
- Gắn mức chắc chắn: 🟢 xác nhận · 🟡 ước tính · 🔴 giả định.
- Xem mã hiện tại rồi mới khẳng định; ghi chép có thể đã cũ.
