# Giao diện, hiệu ứng, mùa lễ, cỡ máy

> Đọc trước khi đổi giao diện, hiệu ứng, thanh đặt bàn, nút nổi, giao diện Noel / Tết.
> Tách nguyên văn từ `CLAUDE.md` ngày 24/12/2026. «#N» / «bug #N» trong mã nguồn là số mục ở đây (tra tệp: `README.md`).

## Lỗi đã sửa — đừng làm lại

30. **Điều hướng & UX — checklist #18 mục 144–153** (rà 14/09/2026, đo bằng Chrome 412px + máy canh). Đạt sẵn, đừng làm lại:
   nav 7 mục đều là `<a href>` thật; trang đang đứng có `active` + `aria-current` (đậm + gạch chân, không chỉ màu); breadcrumb
   ở mọi trang con; blog có tìm kiếm + lọc + khối "không tìm thấy" + nút xoá lọc + trạng thái lọc trong URL (sửa 08/09); 404 có lối về.
   Đã sửa:
   - **Nhãn "Thực đơn"**: nav tĩnh, noscript nav, breadcrumb + schema trang menu, 141 bài và 404 đều ghi "Thực đơn", riêng
     `translations.js` ghi `nav.menu: 'Menu'` → JS đổi chữ ngay sau khi tải (bug #0), footer sinh từ bản dịch cũng lệch.
     Nay vi = "Thực đơn", en giữ "Menu".
   - **27 đường dẫn trần trong FAQ blog** (`data/blog-seo.js`): "Xem thực đơn tại ../menu.html", "form trên website
     (../index.html#booking)" hiện nguyên tên file mà bấm không được → link có nhãn. `faqSchemaBlock()` nay bỏ thẻ HTML khỏi
     `acceptedAnswer.text` (giống FAQPage trang chủ).
   - **Menu mobile 404 mất 2 mục đầu**: `.navbar` có `backdrop-filter` nên thành khung chứa của phần tử `fixed` bên trong →
     `.nav-links{inset:0}` chỉ cao 72px, "Trang chủ" + "Thực đơn" bị đẩy lên trên mép màn hình. Nay khai `width:100vw;height:100dvh`
     như `.nav-menu` ở style.css.
     ⚠️ **Lớp phủ `position:fixed` nằm trong khối có `backdrop-filter` / `transform` / `filter` phải khai kích thước theo viewport** —
     `inset:0` bám theo khối cha đó chứ không theo màn hình.
   - ESC đóng menu mobile + trả tiêu điểm về nút ở 141 bài blog và 404 (trang chính có từ 08/09); 404 thêm `aria-expanded`.
   - Ô tìm kiếm blog **không dấu, tách chữ, có bản viết liền**: "sinh nhat", "đà lạt sinh nhật", "dalat" đều khớp.
     `type="search"` + `enterkeyhint`; tắt JS thì giấu ô tìm + nút lọc.
   - "Đọc tiếp →" ×18 có `aria-label` kèm tên bài · icon điện thoại nav 2 trang dịp đổi emoji → SVG cho giống 2 trang kia ·
     `review-qr.html` có link về trang chủ (ẩn khi in) · link dự phòng của QR bỏ "Bấm vào đây" · FAQ trang chủ bọc link thực đơn.
   - ⚠️ **Đừng viết escape u-hex của dấu kết hợp (0300–036F) trong `js/` `css/` `components/`.** `cat-phong.js` giải mã escape
     vào bộ ký tự cần giữ → cả 8 phông +4,3 KB (đã dính lúc viết hàm bỏ dấu). `boDau()` trong blog-renderer cố ý so mã số.
     Phông subset hiện **113,1 KB** (số 109,0 KB ở mục Phông bên dưới là số cũ).
   - ⚠️ **Dấu vân lastmod (`chuHienThi` trong cap-nhat-lastmod.js) nay bỏ qua `<nav class="navbar|dip-nav">`, `<footer class="footer">`
     và thẻ `<a>`.** Trước đó đổi một nhãn footer là bot đóng dấu "Cập nhật" + báo IndexNow cho cả 27 trang sitemap.
     **Đổi hàm đó thì phải tính lại `data/dau-van-noi-dung.json` đối xứng trên bản HEAD** (lưu hàm-mới(HEAD), chỉ khi dấu vân
     đang lưu = hàm-cũ(HEAD)) — không thì lần push sau cả site bị đóng dấu. Đợt này bot chỉ còn đánh dấu 9 bài đổi chữ FAQ thật,
     và 9 bài đó vốn đã mang ngày 14/09.
   - Chưa sửa, chờ sếp: mở lightbox ảnh / phóng to menu lật rồi bấm Back là **rời trang** chứ không đóng lớp phủ (không đẩy
     history) · "Đường đi" vẫn chỉ ở footer (cố ý, xem mục Nav) · `review-qr.html` còn dòng "View Đẹp Nhất Đà Lạt" (thuộc việc
     chờ sếp về chữ "nhất").
   → Máy canh: **R18** (đường dẫn trần · nhãn nav khớp bản dịch · ESC ở 3 biến thể menu · escape dấu kết hợp) + **R13e**
   (dấu vân bỏ qua nav/footer + bọc link).

43. **Link KHÔNG gạch chân trên toàn site** (sếp chốt 23/09/2026). Gạch chân chỉ hiện khi rê chuột / Tab tới
   (`:hover`, `:focus-visible`). Bỏ gạch chân thì màu là thứ duy nhất tách link khỏi chữ → WCAG 1.4.1 đòi link giữa câu
   ≥ 3:1 so với chữ quanh nó, không thì phải có dấu hiệu khác:
   - Thân bài blog: màu link `#886B22` (3,02:1 so với `--charcoal`, ≥ 4,5:1 trên mọi nền trong bài) — `--gold-on-light`
     chỉ đạt 2,89:1. Chi tiết trong chú thích `.blog-post-body a` ở style.css.
   - Link giữa câu mà màu sát chữ (đầu trang Thực đơn, 2 link trang Săn tàu, tên tác giả ở byline bài blog, hàng link dịp
     trên trang chủ) dùng **chữ đậm 600** làm dấu hiệu. Link đứng riêng (có mũi tên →, nút) thì không cần.
   - Rà bằng Chrome (CDP) 12 trang chính + 25 bài blog, cả khung 412 lẫn 1366: 0 link gạch chân. Công cụ ở scratchpad
     phiên (không vào repo) — chép lại từ `plans/cong-cu-do-hieu-nang/do-eval.js` nếu cần: quét `getComputedStyle(a)`
     `textDecorationLine` của link + thẻ cha, và viền CHỈ ở dưới (nút có viền bao quanh không tính).
   → Máy canh **R29**: CSS nạp thật (`dist/style.min.css`, `dist/dip-landing.min.css`), khối `<style>` và `style=""` của
   mọi trang + mẫu bài không được có `text-decoration: underline` ngoài `:hover`/`:focus`.

45. **Giao diện "Một buổi ở Trạm" (A+C) + lớp wow chuyển động** (sếp Tuấn chốt 24–25/09/2026, lên web 25/09).
   Sếp: "nâng cấp giao diện cho hợp với vibe tiệm và Đà Lạt" → chọn ghép **A** (nền trang chủ đổi theo một buổi ở quán: chiều vàng →
   hoàng hôn ở gallery → giờ xanh → đêm nhà lồng ở TikTok/Đánh giá/Đặt bàn/FAQ/Cẩm nang) + **C** (ga tàu cổ, gỗ mộc: `.section-tag` thành
   vé tàu, nút đặt bàn biển đồng thau, nút phụ viền gỗ, thẻ trải nghiệm khấc vé, form như tấm vé, đường ray vùng ngày, dây đèn vùng đêm,
   gallery tem răng cưa). Sếp chê "chưa wow" → thêm lớp chuyển động: đèn hero chập chờn bật + **tàu hoàng hôn chạy ngang chân hero**,
   tàu nhỏ trên thanh tiến độ, gallery bưu thiếp "tung" xuống bàn, chạng vạng đồi thông + nhà lồng, đêm trăng sao/sao băng, thung lũng
   bật đèn ở khu đặt bàn, than hồng, form vé tàu. Kèm 64 mục sửa lỗi hiển thị (kế hoạch + kết quả: `plans/ke-hoach-giao-dien.json`,
   `plans/ket-qua-*.json` — gitignore).
   - **CSS nằm ở đâu:** cuối `css/style.css` có 2 khối theo thứ tự — "GIAO DIỆN MỘT BUỔI Ở TRẠM" rồi "LOP WOW". Phải giữ Ở CUỐI file
     (thắng rule gốc cùng độ đặc hiệu) và khối wow SAU khối A+C (dùng `tdcDen`, `--ve-*`, `--giay`, `--seam` của A+C). Wow của bài blog:
     `css/wow-blog-bai.css` → `dist/wow-blog-bai.min.css`, template nạp qua `{{CSS_BAI_VER}}` ngay sau style.min.css.
     Form vé trang dịp khai lại ở CUỐI `css/dip-landing.css` qua biến `--ve-*` — dip-landing nạp SAU style.min.css nên rule ở style.css thua.
   - ⚠️ **Bản thử `?inject=` KHÔNG giống production về thứ tự nạp CSS.** `plans/cong-cu-do-hieu-nang/phuc-vu.js` chèn CSS vào CUỐI `<head>`
     (đứng sau mọi file); vào style.min.css thì nó đứng TRƯỚC dip-landing.min.css và `<style>` viết tay của trang tác giả → bị đè. Đã
     dính: form vé trang dịp vẽ mã vạch đè dòng cam kết, trang tác giả mất lớp wow. Đưa bản thử vào code xong phải chụp lại trang dịp +
     trang tác giả và so computed style với bản inject.
   - ⚠️ **Lớp wow KHÔNG được chép vào critical CSS** (CRIT-NAV / CRIT-MOBILE / CRIT-EXTRA): hình tàu `--tau` (SVG có blur) không được nằm
     trên đường LCP, hiệu ứng phải bắt đầu khi style.min.css về. Chỉ màu/nền/bóng của `.btn-golden` hero + `.nav-cta` (biển đồng),
     `.navbar:not(.scrolled)` và `.hero-badge` là đã chép vào critical của index.html — đổi màu nút đồng thì sửa cả hai nơi.
   - Hero wow chiếm 6 pseudo: `.hero::before/::after`, `.hero-overlay::before/::after`, `.hero-particles::before/::after`, và animation
     của `.hero-scroll-hint` (chữ "Cuộn xuống" mờ đúng lúc tàu chạy qua — tàu và rule này phải cùng file, lệch nhịp là tàu đè chữ).
     Không animation nào trên `.hero-title` (LCP, bug #19). Mọi chuyển động chỉ transform/opacity và nằm trong
     `prefers-reduced-motion: no-preference`; bật giảm chuyển động thì đèn sáng đứng, tàu đỗ ló đầu ở mép phải.
   - Keyframe lớp wow mang tiền tố `w` (wTau, wBat…); hai keyframe trùng tên từng làm đèn hero nhấp nháy sai — đặt tên mới thì grep trước.
   - **Tàu trên thanh tiến độ quay đầu theo chiều cuộn** (sếp Tuấn 26/09/2026: "cuộn lên thì tàu quay đầu chứ không đi lùi"). Vị trí
     tàu vẫn do animation theo cuộn (`.scroll-progress::after`) hoặc bề rộng thanh (`#readingProgress` bài blog) quyết; JS chỉ gắn
     class `lui` khi cuộn lên (lệch ≥ 4px) — `initScrollProgress()` trong js/i18n.js + script thanh đọc trong templates/blog-post.html
     — và CSS đổi hình sang `--tau-lui` (khai cạnh `--tau` trong style.css). `--tau-lui` = đúng SVG `--tau` bọc nét vẽ trong
     `<g transform='matrix(-1 0 0 1 500 0)'>` (lật gương quanh tâm viewBox -90..590). ⚠️ **Sửa hình `--tau` thì sinh lại `--tau-lui`**
     theo cách đó (giải mã → bọc sau `</defs>` → mã hoá lại chỉ `%`,`<`,`>`,`#`), không thì hai chiều tàu khác nhau.
     Dải ray + tàu cao 12px, tàu rộng 150px, nằm trong **phần đệm trên 20px của `.navbar.scrolled`** (26/09: sếp thấy tàu sát chữ
     "TIỆM NƯỚNG" của logo vì đệm trên chỉ 12px → đổi `padding: 12px 0` thành `20px 0 12px`, nav đã cuộn cao 64 → 72px). Rule
     `.navbar.scrolled` có bản chép trong critical CSS của index/menu/blog/duong-di/tac-gia/404 — sửa thì sửa đủ 7 nơi; kèm
     `scroll-padding-top` (80 → 88px) ở style.css + critical index.html. Breadcrumb trang con chừa 100px nên vẫn dư (chữ ở 115px).
   - ⚠️ **Animation vùng đêm (gallery · TikTok · Đánh giá · Đặt bàn) CHỈ chạy khi section có class `dem-chay`** — `initDemKhiGan()` trong
     `js/hero.js` gắn/gỡ bằng IntersectionObserver (rootMargin 300px) khi khách cuộn gần/xa (26/09/2026). PageSpeed thật trang chủ sau đợt
     #45: FCP 1,8 s · **LCP 2,9 s · Speed Index 4,5 s** · TBT 130 ms · CLS 0 (13/09 là 98 điểm). Chia đôi bằng Lighthouse (4 vòng × 5 lượt):
     đúng `index.html` mới + CSS cũ là về như cũ; trong CSS, làm trơn nền đêm HOẶC tắt riêng các animation đêm đều kéo Speed Index
     4,9 → 3,2 s, còn bỏ mask / bỏ SVG / bỏ quầng sáng thì không. Thủ phạm: animation vô hạn + theo cuộn (wN, wB, wT, wO, wR) chạy từ lúc
     tải dù nằm tận cuối trang. **Thêm animation cho section dưới màn đầu thì gắn sau `dem-chay` (hoặc cơ chế tương tự), đừng cho chạy
     từ lúc tải.** Trạng thái tĩnh khi chưa chạy phải là trạng thái đẹp (đèn sáng, than + sao băng ẩn nhờ opacity 0 ở rule gốc).
     ⚠️ Lighthouse máy này có 2 "chế độ" (lần vẽ đầu quan sát ~1,5 s hoặc ~2,6 s) đổi ngẫu nhiên giữa các lượt, CẢ bản cũ cũng dính —
     chỉ so trong CÙNG một lượt xen kẽ và luôn kèm bản cũ làm mốc; kết luận cuối lấy từ PageSpeed thật (sếp chạy pagespeed.web.dev,
     API ẩn danh của máy này hay hết hạn mức).
   - ⚠️ **`minifyCSS` trong bundle-js.js từng xoá dấu cách TRƯỚC ":"** → `.cha :is(a,b)` thành `.cha:is(a,b)` (nghĩa khác hẳn), thẻ FAQ tối
     không lên màu. Nay chỉ bỏ cách SAU ":" (trên CSS cũ đầu ra y hệt). Cùng họ lỗi với bug #17.
   - **Lớp wow riêng của trang Blog (danh sách) + trang tác giả** (`css/wow-blog-ds.css` → `dist/wow-blog-ds.min.css`, link NGAY SAU
     style.min.css trong blog.html + trang tác giả cũ, đã gỡ 21/10/2026) — gắn 26/09/2026, sếp duyệt. Hoãn một ngày vì đo thấy LCP trang Blog 8 s;
     thủ phạm thật là ảnh thẻ bài đầu lazy lọt màn đầu (lỗi có sẵn trên bản đang chạy, xem #46), không phải trang trí. Sau khi có preload
     ảnh thẻ đầu: Chrome thật 4G chậm + CPU 4×, 5 lượt, LCP trang Blog 2,17 s (không wow) → **2,34 s** (có wow); trang tác giả ngang nhau.
     Lớp này: đèn sáng sẵn từ lần vẽ đầu, tàu lăn bánh sau 6 s (bản đầu đèn chập chờn 0,3–2 s + tàu từ 1,6 s làm khung hình đổi tới
     giây 5). ⚠️ Trang tác giả: `<style>` viết tay đã GỠ các khai báo trùng với lớp này (nền/padding hero, màu meta…) — gỡ link lớp
     wow thì phải trả lại các khai báo đó (lấy từ commit f6ba1461).
   - ⚠️ **Lighthouse cục bộ KHÔNG đủ tin để kết luận vài điểm** — cùng bản cũ, trang chủ một lượt 64 lượt sau 71; Speed Index trang Blog
     25/09 là 3,0 s, 26/09 là 4,35 s. Trace cho thấy máy này tốn ~3,8 s "Style & Layout" mỗi lượt, rơi trước hay sau lần vẽ đầu là
     điểm nhảy cả chục. Đã kết luận nhầm HAI lần: 25/09 "trang Blog tụt 83 → 76 do CSS chung" (5 lượt: 82 vs 81), 26/09 "trang chủ
     68 → 62" (Chrome thật: bản mới NHANH hơn). → Dùng **`plans/cong-cu-do-hieu-nang/fcp-ab.js` với `MANG=cham`** (Chrome thật, 4G chậm,
     CPU 4×, GPU tắt, 5–7 lượt xen kẽ, đo FCP/LCP + phần tử LCP) — ổn định hơn nhiều. Số 26/09 (LCP, trung vị): trang chủ bản cũ 2,08 s
     → bản giao diện mới 1,88 s · trang Blog 1,81 → 1,91 s · trang tác giả 2,04–2,09 → 2,28–2,37 s (tăng cả khi bỏ A+C lẫn wow — nguồn là
     đợt sửa 64 mục, chưa tìm ra, trang ít khách). Đã thử "đèn sáng sẵn, tàu chạy sau 6 s" cho hero trang chủ: không nhanh hơn (1,92 vs
     1,88 s) mà mất hiệu ứng sếp đã duyệt → hoàn tác, đừng làm lại vì lý do hiệu năng.
     Công cụ khác: `lh-ab.js` (Lighthouse xen kẽ) · `phuc-vu-ab.js` (server gzip, tham số 3 = thư mục đè để thử biến thể file) ·
     `tao-bien-the-css.js` (cắt style.css tại một khối, nén bằng chính minifyCSS). Scratchpad phiên bị xoá giữa các ngày — công cụ để `plans/`.
   - Số đo lúc lên web: CLS 0 mọi trang; Lighthouse cục bộ 5 lượt: Thực đơn 92 → 93, Sinh nhật 77 → 76, bài blog 97 = 97 (số trang chủ /
     Blog xem mục đo bằng Chrome thật ở trên — Lighthouse cục bộ nhiễu quá mức để dùng cho 2 trang đó);
     dist/style.min.css 17,8 → 28,0 KB gzip (hình SVG vẽ tay nằm trong CSS; bài blog nạp thêm wow-blog-bai 3,6 KB gzip).
     Mới kiểm bằng Chrome — **chưa thử Safari/iPhone thật**.
   - Chưa làm, chờ sếp: 23 mục ❓ trong `plans/ke-hoach-giao-dien.json` (set menu team building, "Năm thành lập 2022", chữ "nhất" H1
     trang cầu hôn, CTA đặt bàn giữa trang dịp/blog/Thực đơn/Đường đi, rút chữ nhãn dài, viết hoa nhãn nút…).

47. **141 bài blog có thanh "Đặt bàn online" dính đáy + nút chat nổi (FAB) + nút lên đầu trang** như trang chủ (26/09/2026,
   sếp hỏi "sao mấy bài blog không có"). Trước đó nút đặt bàn đầu tiên trong bài nằm ở ~89% trang (mục C05 đợt rà #45).
   - FAB: template nạp thẳng `../js/fab-contact.js?v={{JS_FAB_VER}}` (defer; vân tay do generate-blog-pages.js băm). File tự chạy:
     tự đo lường (GA4 click_zalo/click_phone + Meta/TikTok Contact), SITE_CONFIG không có thì dùng số mặc định. Bài blog KHÔNG
     có bộ đếm link gọi/Zalo chung (`initContactTracking` ở utils.js không nạp) nên không đếm đôi (bug #35).
   - Thanh đặt bàn + nút lên đầu trang: **TẠO BẰNG JS** trong script cuối template, KHÔNG viết vào HTML — chữ "Đặt bàn online /
     Setup miễn phí…" nằm trong HTML là lọt vào dấu vân nội dung (`chuHienThi` chỉ bỏ nav/footer/khối gợi ý, chữ trong `<a>` vẫn
     tính) → 141 bài bị đóng dấu "Cập nhật" + IndexNow oan. Chữ = bản dịch `sticky.*` (bài `lang="en"` dùng bản tiếng Anh).
     Hiện khi cuộn quá 600px, ẩn khi khối "Đặt bàn ngay" cuối bài (`.blog-cta-cuoi`) đang hiện (IntersectionObserver), gắn
     `body.sticky-bar-active` để FAB/nút lên đầu nhích lên (CSS sẵn ở style.css, bug #22). Chỉ đọc scrollY trong sự kiện cuộn (bug #26).
   - **Trang con (Thực đơn, Blog, Đường đi, tác giả, 4 trang dịp)** cũng có từ 26/09/2026: `js/thanh-dat-ban.js` (trong
     COMMON_FILES, gọi cuối app.js) tạo thanh + nút lên đầu bằng JS, cùng lý do dấu vân. Tự bỏ qua trang chủ (đã có
     `#stickyBookBar` trong HTML). Trang dịp dẫn tới form ngay trên trang (`#booking-form`), trang khác về `/#booking`. Ẩn thanh
     khi khối mời đặt bàn của chính trang hiện (`#booking-form` / `.menu-cta` / `.blog-cta` / `.author-cta`; Đường đi không có).
     Chữ mang `data-i18n="sticky.*"` nên bấm EN là đổi theo (trang dịp không nạp bản dịch → tiếng Việt).
     ⚠️ Chú thích đầu file ghi "TẠO BẰNG JS" — chữ **"Ằ" (U+1EB0) chỉ có ở đó**, cat-phong đã thêm nó vào 4 phông tiếng Việt
     (commit b3a98423, khách cũ tải lại ~22 KB một lần). **Đừng sửa chú thích đó thành chữ thường**: bỏ "Ằ" là phông đổi thêm lần nữa.
   - **FAB luôn mở** (26/09/2026, sếp: "để 3 nút này ra màn luôn"): fab-contact.js gắn `.fab-mo-san`, KHÔNG còn nút tròn bật/tắt
     `.fab-main` (CSS cũ của nó còn trong style.css nhưng không phần tử nào dùng). Mọi cỡ màn: nút tròn 48px chỉ biểu tượng (sếp
     chốt 26/09 "thành nút tròn đi"; tên nút hiện qua title khi rê chuột, trình đọc màn hình đọc aria-label). Footer điện thoại chừa đáy 190px.
     → Từ 04/10/2026 trên điện thoại: thanh đặt bàn hiện thì 3 nút chuyển vào trong thanh, nút lên-đầu-trang bỏ (xem #50).

48. **Giao diện mùa Noel + Tết tự bật / tự tắt theo ngày giờ Việt Nam** (sếp Tuấn "làm đi" 27/09/2026). Làm một lần, đưa lên web ở
   trạng thái "ngủ"; không ai phải push đúng ngày. Khung: **Noel 01/12 → 01/01**, **Tết 15 tháng Chạp → Rằm tháng Giêng** (2027: 22/01 →
   20/02, Mùng 1 = 06/02). Xem trước bất cứ lúc nào: **`?mua=noel` · `?mua=tet` · `?mua=tat`** (giữ trong sessionStorage `tdc-mua`).
   `node scripts/mua-le.js` in lịch 5 năm.
   - **Năm nay đổi sớm (sếp Tuấn 26/12/2026: "hết noel rồi, qua tết thôi")**: Noel dừng hết 25/12, Tết bật từ 26/12/2026 → 20/02/2027.
     Khai ở `rieng` trong `data/mua-le.json` (đè ngày cho MỘT năm); các năm sau vẫn theo khung trên.
   - **Nguồn:** `data/mua-le.json` (khung ngày + chữ mùa trên thanh "Đặt bàn online", vi + en) · `scripts/mua-le.js` (âm lịch Hồ Ngọc Đức
     múi +7, sinh đoạn script đầu trang, ghép tàu mùa) · `css/mua-noel.css`, `css/mua-tet.css` · hình thô trong `css/mua/*.svg`.
     ⚠️ **Không chép lịch Tết Trung Quốc**: 2030 Việt Nam Mùng 1 = 02/02, Trung Quốc 03/02. R31 kiểm mốc 2026/2027/2030.
   - **Đoạn script đầu trang** (mốc `<!-- MUA:START … MUA:END -->`, ~1,6 KB) nằm ngay sau meta viewport của 151 trang: trang tĩnh do
     `toi-uu-tai-trang.js` bước 5 gắn, 141 bài qua `{{MUA}}` trong template. Nó phải đứng TRƯỚC mọi stylesheet (script nội tuyến đứng sau
     stylesheet phải chờ CSS tải xong). Ngoài mùa chỉ so vài con số rồi thôi → **0 byte tải thêm**. Trong mùa: gắn class `mua-noel`/`mua-tet`
     lên `<html>` trước lần vẽ đầu, đặt `window.TDC_MUA`, **chờ sự kiện load** rồi mới nạp `dist/mua-*.min.css` (không giành băng thông với
     ảnh LCP), nạp xong (hoặc lỗi) gắn `mua-san`. Bảng ngày chỉ phụ thuộc NĂM build → build lại trong năm không làm 141 bài đổi. Nó nằm
     trong `<script>` nên dấu vân lastmod bỏ qua (không đóng dấu "Cập nhật" oan). Không gắn cho `review-qr.html` + file xác minh Google.
   - **CSS mùa chỉ "thay áo"** các thứ lớp A+C/wow (#45) đã có: tàu (`--tau`/`--tau-lui` ghép phần trang trí `css/mua/tau-*.svg` vào tàu gốc
     của style.css — sửa tàu gốc là tàu mùa tự theo; bản quay đầu sinh bằng đúng cách lật gương của #45), đèn hero trang chủ + trang Blog
     (biến `--i`, `--bd-*`), hạt sáng hero (tuyết / cánh mai anh đào + mai vàng), icon vé `.section-tag`, dây đèn khối đặt bàn + footer,
     dây đèn đầu bài blog, băng keo gallery, trăng mục TikTok (→ sao / pháo hoa, chỉ chạy khi `dem-chay`), con dấu đỏ giữa dải đầu form vé
     (trang chủ + 4 trang dịp), dây trang trí dưới thanh nav (trang KHÔNG có dây đèn đầu trang — `:has()`; trang dịp dùng `.dip-nav::after`).
     Đã lên web 27/09/2026 (commit 412d1f64, bản 1) ở trạng thái "ngủ".
     Thanh "Đặt bàn online": Noel tới 24/12 "Đặt bàn mùa Noel · Đêm 24/12 không phụ thu", Tết tới Mùng 8 "Đặt bàn dịp Tết · Mùng 2–8 Tết
     phụ thu 10%" — đọc `TDC_MUA` ở `js/i18n.js`, `js/thanh-dat-ban.js`, `templates/blog-post.html`.
   - **Bản 2 (27/09/2026, sếp: "chưa đẹp, cần tuyết nhiều hơn, ông già Noel nữa")**:
     · ~~Tuyết rơi khắp mọi trang~~ → **ĐÃ BỎ khỏi mùa Noel 14/12/2026** (sếp Tuấn: "bỏ luôn cái tuyết rơi ở tất cả các trang của trạm";
       bản cũ ở commit da59244b, file `css/mua/noel-tuyet-*.svg` còn trên đĩa). Tuyết nhỏ trong ẢNH đầu trang chủ (`.particle`) vẫn giữ.
       **Hoa rơi mùa Tết cũng ĐÃ BỎ 26/12/2026** (sếp Tuấn: "bỏ nền hoa rơi nha"), gồm cả hoa bay trong ảnh đầu trang chủ (`.particle` về hạt
       sáng thường) và khối nâng nội dung 991; bản cũ ở commit 011dcc44. Cơ chế + mục "Cánh hoa rơi SAU nội dung" dưới đây chỉ còn để tham khảo
       nếu bật lại. Cơ chế: `body::before` (lớp xa, bông nhỏ) + `body::after` (lớp gần, bông to + tinh thể, đung đưa),
       `position:fixed`, z-index 990 (dưới nav / thanh đặt bàn / nút nổi 1000), cao hơn màn hình đúng 1 ô lặp và trượt đúng 1 ô →
       lặp liền. Chỉ có khi cho phép chuyển động. Mùa Tết cùng cơ chế với **cánh mai vàng + mai anh đào**. Ô lặp sinh bằng
       `plans/cong-cu-mua/tao-svg-2.js` (hạt giống cố định). ⚠️ `body::before/::after` nay là của giao diện mùa — đừng dùng chỗ khác.
     · **Cánh hoa (Tết) rơi SAU nội dung** (sếp Tuấn 14/12/2026, sau khi thấy tuyết Noel đè quyển menu + form đặt bàn; nay chỉ còn ở
       `mua-tet.css` vì Noel đã bỏ tuyết — muốn bật lại tuyết Noel thì chép cả khối này về `mua-noel.css`): CSS mùa nâng
       mọi `.container` lên z-index 991 (`position: relative` không kèm top/left), nền các mục vẫn dưới tuyết. Ngoại lệ: container
       của `#gallery #tiktok #review #booking` (trang chủ) và `.blog-hero` mang trang trí `::before/::after` absolute bám theo cả mục
       → không đổi container, nâng các con trực tiếp; `.blog-hero` (isolation) nâng cả hero nên dải đó không thấy tuyết; `#tiktok` bỏ
       isolation trong mùa + 3 lớp sao z −1 → 0; chữ hero trang chủ / trang dịp, `.error-main` + footer 404, `.dip-nav` → 1000 (không
       thì nội dung 991 đè nav dính trang dịp). Ảnh / video đầu trang vẫn dưới tuyết (cố ý). ⚠️ **Thêm mục mới mà `.container` có
       pseudo absolute bám theo mục, hay mục có `isolation`/z-index nhốt nội dung → sửa danh sách trong
       `mua-tet.css`**, rồi kiểm bằng Chrome (`plans/cong-cu-mua/`, gitignore; chạy cùng `phuc-vu.js`): `ra-noi-dung.js` (phần tử có
       chữ/ảnh nào còn có lớp gốc z < 991) · `du-doan-dich.js` (pseudo/phần tử absolute nào sẽ đổi khung bám) · `kiem-tuyet.js` (chụp).
     · **Ông già Noel cưỡi xe tuần lộc** (`.hero-particles::after`, hình `css/mua/noel-ong-gia.svg`): điện thoại bay ngay TRÊN đoàn tàu,
       cùng chu kỳ 28s với tàu và xuất phát sớm hơn 1s → dẫn đường cho tàu (bay cao hơn thì bị địa chỉ / tên quán che vì hero-content
       z-index 3); máy tính bay cao dưới dây đèn, 17s một lượt. Thêm **ông già Noel ngồi trong cabin tàu** (tau-noel.svg), **bờ tuyết**
       dưới đường ray (lớp nền thêm cho `.hero-overlay`, gradient chép từ style.css — sửa gradient gốc thì sửa cả đây. ⚠️ ĐỪNG kéo
       cao `.hero::after` để vẽ tuyết: đổi kích thước khung có sẵn dời mép trên → đo ra CLS 0,0014), **người tuyết** đứng trên bờ tuyết
       góc trái (lớp nền TRÊN CÙNG của `.hero-overlay`, `css/mua/noel-nguoi-tuyet.svg`; tàu chạy ngang qua trước mặt — cố ý; ≥769px
       đổi `background-position/size` theo đúng 3 lớp), **mũ Noel** trên nút
       "Đặt Bàn" của thanh đặt bàn (`.sticky-book-btn::before`, mọi trang), dây kim tuyến dưới nav có tuyết.
     · Tết: **cành mai anh đào treo 2 lồng đèn** ở góc phải ảnh đầu trang chủ (`.hero-particles::after`, đung đưa). R31 nay cho
       keyframes dùng cả `translate/rotate/scale` (dạng tách của transform).
     · **Mọi nút đội mũ Noel / cài nhành mai anh đào** (sếp 27/09/2026): `.btn`, `.nav-cta`, `#zaloQuickBook`, 3 nút tròn `.fab-option`,
       `.back-to-top` dùng `::after` (đã rà 8 kiểu trang, không nút nào dùng ::after); nút Đặt Bàn của thanh dính đáy dùng `::before`
       (`::after` của nó là vòng sáng). Các nút đang static → CSS mùa thêm `position: relative` (không kèm top/left nên không dời gì;
       R31 cho phép đúng giá trị này). ⚠️ Thêm nút mới mà dùng `::after` cho việc khác thì loại nút đó khỏi danh sách trong 2 file CSS mùa.
       Thanh nav (sếp khoanh ảnh): nút EN `.lang-toggle` + nút gọi `.nav-phone` / `.dip-nav-phone` mọi cỡ màn; các mục chữ `.nav-link`
       chỉ khi nav nằm ngang (≥ 1200px — dưới đó là hàng rộng trong menu ba gạch). `.lang-toggle` vốn `overflow:hidden` (không có gì
       bên trong cần cắt) → CSS mùa mở `overflow:visible`, không thì mũ bị cắt nửa trên.
   - `style.css` cuối file giấu tàu + đèn hero khi có `mua-*` mà chưa có `mua-san`; CSS mùa đổi tên animation (`mTau`, `mBat`…) để chúng
     chạy lại TỪ ĐẦU với áo mới — không thấy bản thường rồi đổi áo giữa chừng.
   - Hình trong `css/mua/*.svg` viết thô (nháy đơn, không nháy kép); `mua-le.js hoanTatCss()` nhúng thành data URI sau khi bundle-js nén.
     Không ghi năm / con giáp lên hình — file dùng lại mọi năm. **Không vẽ nến** (#39). Con dấu không có chữ (chữ 7px không đọc được).
   - ⚠️ Chú thích trong `css/mua-*.css` cũng lọt vào bộ phông (cat-phong quét thô css/): bản đầu viết "LUẬT CỦA FILE NÀY" kéo "Ủ" vào,
     4 phông đổi — đã viết thường. `cat-phong.js` nay gom thêm chữ mùa trong `data/mua-le.json` (chữ đó nằm trong `<script>`, phần quét
     HTML bỏ qua). Kiểm bộ ký tự so với HEAD: `node plans/cong-cu-mua/so-ky-tu.js`.
   - Công cụ (gitignore): `plans/cong-cu-mua/chup.js` (chụp nhiều cảnh một phiên Chrome), `do-mua.js` (FCP/LCP/CLS/TBT xen kẽ),
     `xem-tau.js` (tàu mùa phóng to), `tao-svg.js` (sinh dây đèn / lồng đèn).
   → Máy canh **R31**: đúng 1 đoạn mùa mỗi trang, khớp bản sinh mới nhất (lịch + vân tay CSS), đứng sau viewport + trước stylesheet ·
   mốc âm lịch đúng + bảng phủ ≥ 1 năm · dist/mua-*.min.css đã ghép, không trang nào link thẳng · CSS mùa không đổi thuộc tính bố cục của
   phần tử thật, animation chỉ trong no-preference, keyframes chỉ transform/opacity · chữ mùa không có từ cấm · style.css còn luật giấu
   hero · 3 nơi đọc TDC_MUA. Đã bẻ thử 3 kiểu, bắt đủ.
   ⚠️ Chờ sếp: ~~quán nghỉ ngày nào dịp Tết~~ (xong 02/11/2026, #56: nghỉ 30/01–06/02/2027, thanh Tết đã ghi) · quán có trang trí thật
   không (có ảnh thì thay vài ảnh gallery trong mùa).

50. **Rà giao diện 21 cỡ điện thoại × 19 trang** (sếp Tuấn: "kiểm tra giao diện trên tất cả loại điện thoại", 04/10/2026).
   Công cụ (gitignore): `plans/cong-cu-do-hieu-nang/kiem-dien-thoai.js` (Chrome giả lập: cỡ màn + DPR + UA iPhone/Android, cuộn hết
   trang, bấm-trúng từng dòng chữ/nút, đo tràn mép · chữ bị cắt · nút < 24px · ô nhập < 16px · ảnh hỏng/méo · menu ba gạch · phần tử
   cố định đè nhau) + `tong-hop-dien-thoai.js` (gom lỗi → danh sách máy dính) + `ghep-to.js` (ghép ảnh từng màn để soi) +
   `cls-ab-dien-thoai.js` (A/B CLS/LCP 4G chậm). Chiều cao máy = vùng trang THẤY ĐƯỢC (trừ thanh trạng thái + thanh địa chỉ), gần với
   trình duyệt trong Zalo/Facebook, nơi `100vh` = đúng vùng thấy được. ⚠️ Đừng chạy 2 lượt đo song song (8+ Chrome): máy nghẽn, công
   cụ đo nhầm trang đang tải dở.
   Đã sửa:
   - **Ảnh đầu trang chủ trên màn thấp** (iPhone SE 1–3, Galaxy S8/S9, iPhone X/mini, máy nằm ngang, Galaxy Fold): `.hero` giữ
     `height:100vh` + `overflow:hidden` + căn giữa → nội dung cao hơn màn tràn ĐỀU lên trên (địa chỉ + tên quán lấn dưới nav) và xuống
     dưới (dòng đánh giá bị cắt). Nay ≤768px: `height:auto; min-height:100vh; padding:88px 0` — đệm trên = dưới nên màn đủ cao vẫn
     căn giữa đúng chỗ cũ (iPhone 14 trước/sau trùng từng px). ⚠️ `min-height` dùng `vh`, KHÔNG dùng `dvh` (dvh đổi theo thanh địa chỉ
     lúc cuộn → khung đổi cao → mọi thứ bên dưới xô). Sửa cả `CRIT-MOBILE`. A/B 7 máy 4G chậm: CLS ≤ 0,007 cả hai bản.
   - **Menu ba gạch** (style.css + `CRIT-NAV`): `justify-content:center` đẩy phần đầu danh sách lên quá mép trên khi màn thấp — "Trang
     chủ", "Trải nghiệm" mất hẳn, không cuộn tới được; iPhone SE 1 thì "Trang chủ" nằm dưới nút EN. Nay `flex-start` + đệm trên 88px +
     `margin-top:auto` mục đầu / `margin-bottom:auto` mục cuối (đủ chỗ vẫn nằm giữa, thiếu chỗ thì cuộn từ mục đầu). Khối màn thấp đổi
     mốc `(max-width:1199px) and (max-height:500px)` — Android nằm ngang 800px, iPhone Pro Max ngang ~840px cũng dùng menu này.
     ⚠️ **Đừng quay lại `justify-content:center` cho danh sách có thể dài hơn màn** (lỗi kinh điển của flexbox: phần tràn phía trên
     không cuộn tới được).
   - **Máy nằm ngang: nút Zalo chui dưới thanh nav** (cột 3 nút cao 164px đứng trên thanh đặt bàn) → `max-height:500px` + landscape
     xếp 3 nút thành hàng ngang.
   - **Ô nhập form đặt bàn 15,2px khi iPhone nằm ngang** (bề ngang > 768px lọt khỏi khối ép 16px) → Safari tự phóng to cả trang khi
     chạm. Nay `@media (pointer: coarse)` ép 16px (trang chủ + 4 trang dịp dùng chung `.form-group`).
   - **Nav trang dịp ở màn 320–374px** (iPhone SE 1, iPhone SE/mini bật Phóng to màn hình, Android cỡ hiển thị lớn): tên quán gãy
     2–3 dòng, nav dính cao 105–155px → thu nút gọi + tên quán một dòng; < 330px nút gọi chỉ còn biểu tượng.
   - **3 nút tròn + nút lên-đầu-trang đè chữ khi cuộn trên MỌI điện thoại** (nút tròn che khoảng 40px mép phải, nút lên-đầu che đầu
     dòng bên trái; nặng nhất ở bài blog). Sếp chọn **gộp vào thanh đáy**: `fab-contact.js` gắn cụm `.thanh-lien-he` (Zalo / Gọi /
     Facebook) vào đầu `#stickyBookBar` (thanh có thể ra đời sau script → chờ bằng MutationObserver). CSS `(max-width:768px), (pointer:
     coarse) and (max-height:500px)`: thanh đã hiện (`body.sticky-bar-active`) thì nút nổi mờ đi bằng opacity/visibility (KHÔNG dời
     vị trí → không CLS), đầu trang vẫn là nút nổi; `.back-to-top` ẩn trên điện thoại; ≤ 480px ẩn chữ "Đặt bàn online / Setup miễn
     phí…" của thanh (không đủ chỗ cạnh 3 nút + nút Đặt Bàn — chữ mùa Noel/Tết trên thanh cũng ẩn theo). Máy tính giữ nguyên.
     Đo lường: event_label `thanh_dat_ban` (nút nổi vẫn `fab`), đã thử bấm: đúng 1 GA4 + 1 Meta + 1 TikTok mỗi cú.
     ⚠️ `.thanh-lien-he` phải nằm trong `CO_BO_DEM_RIENG` (js/utils.js) — R25 canh, đã bẻ thử.
     Soi lại trên web thật cùng ngày: ở khối mời đặt bàn cuối trang con (`.menu-cta`, `.blog-cta`, `.author-cta`,
     `.blog-cta-cuoi`, form `#booking-form` trang dịp) thanh tự ẩn nên nút nổi hiện lại và đè lên nút gọi / "Đặt bàn ngay" / nút gửi
     form (iPhone SE 320px; lỗi có từ trước). Nay `in-booking` của fab-contact.js theo dõi CẢ các khối đó, không riêng `#booking`
     trang chủ. ⚠️ Thêm khối mời đặt bàn mới ở trang con thì thêm selector vào cả `fab-contact.js` (in-booking) lẫn
     `thanh-dat-ban.js` (khoiMoi).
   - **"Ô form đặt bàn chồng lên nhau ở một số điện thoại"** (sếp báo cùng ngày): gốc là nút nổi + nút lên-đầu-trang nằm đè lên ô
     "Số khách" / "Yêu cầu đặc biệt" của form 4 trang dịp và form trang chủ khi máy nằm ngang — đã hết nhờ 2 mục trên. Bản thân
     form KHÔNG có ô nào chồng ô: `plans/cong-cu-do-hieu-nang/kiem-form.js` (21 máy × 6 form × cỡ chữ 100/130/160/200% bằng
     `text-size-adjust` — giống máy chỉnh chữ to / WebView Zalo-Facebook, điền giá trị dài nhất, đo mọi cặp ô/nhãn/chữ; đã bẻ thử)
     ra 0/504; đo bằng WebKit (Playwright, lõi Safari) 15 máy ra 0/90. ⚠️ WebKit bản Windows KHÔNG có ô chọn ngày (coi như ô chữ)
     và ảnh chụp `fullPage` của nó vẽ thanh dính đáy giữa trang — đừng đọc hai thứ đó thành lỗi.
   Đạt sẵn: 0 tràn mép ở mọi máy ≥ 320px · 0 nút < 24px · 0 ảnh hỏng/méo · 0 lỗi JS · bản tiếng Anh không tràn.
   Chưa sửa (ít người xem ngang): máy nằm ngang thì nav + thanh đặt bàn chiếm 33–46% chiều cao.
   Ghi nhận, không sửa: Galaxy Fold đời đầu (280px) nút ba gạch lòi 2px; `review-qr.html` (trang in nội bộ) tràn ở 280px;
   `/favicon.ico` 404 (mọi trang khai `rel=icon` nên điện thoại vẫn hiện biểu tượng). Mới đo bằng Chrome (Blink) — chưa thử Safari thật.

51. **Nâng cấp giao diện theo skill design (redesign-existing-projects + Web Interface Guidelines của Vercel)** (sếp Tuấn
   "áp dụng các skill này nâng cấp giao diện", 05/10/2026). Skill cài ở `~/.claude/skills` (memory `skill-design-ben-thu-ba`).
   Rà 6 loại trang × điện thoại/máy tính; phần lớn mục của bộ Vercel đã đạt sẵn (text-wrap, :active, skip link, focus-visible,
   alt, width/height ảnh). **Không áp các luật gu chung đá với quyết định đã chốt**: giữ phông Inter/Playfair/Dancing Script (phông
   lót chống CLS), giữ tông đồng thau, giữ icon SVG tự vẽ (tàu), không thêm thư viện, không thêm hiệu ứng hiện dần lên phần tử LCP.
   Đã làm:
   - **Emoji làm icon → SVG nét bộ Lucide** (cùng bộ trang chủ đang dùng, nét 1.8): 48 chỗ ở 4 trang dịp (thẻ đặc quyền, nhãn hero,
     nút gọi, nút gửi form, 3 bước săn tàu, ghi chú an toàn), trang đường đi, khung "Đêm ở Trạm" + dòng thưởng thẻ tàu ở trang
     chủ. Thẻ đặc quyền trang dịp nay là giấy ngà + huy hiệu đồng thau như "6 điều tử tế". Icon nội dòng dùng class `.ic-dong`
     (style.css). **Cố ý giữ emoji** trong lời khách đánh giá, trong `<option>` (ô chọn không vẽ được SVG) và trong câu ghi chú ⚠️/💡.
     ⚠️ Thêm thẻ/nút mới ở trang dịp thì dùng SVG như vậy, đừng quay lại emoji màu (tím, đen, đỏ — lạc tông cả site).
   - **Điện thoại: thẻ nằm ngang, icon trái** cho "6 điều tử tế" (≤480px) và thẻ đặc quyền trang dịp (≤600px); **khối đánh giá
     trang chủ vuốt ngang** ở ≤768px (giống khối TikTok; `role="region"` + `aria-labelledby="reviews-title"` + `tabindex="0"`
     cho bàn phím). Chiều cao ở 412px: đánh giá 2.215 → 876px, "6 điều tử tế" 1.886 → 1.365px, thẻ trang dịp 983–1.654 →
     566–1.057px. 0 tràn mép ở 320–1024px. Chỉ đổi bố cục, không đổi chữ.
   - **Hàm dấu vân lastmod bỏ qua emoji/ký hiệu hình** (`\p{Extended_Pictographic}`, `cap-nhat-lastmod.js`): không thì 6 trang bị
     đóng dấu "Cập nhật" + IndexNow chỉ vì đổi icon. Đã tính lại `data/dau-van-noi-dung.json` đối xứng trên HEAD (26/26 khớp hàm
     cũ, 23 giá trị đổi vì ★ © cũng là ký hiệu hình) → chạy thử: 0 trang bị đóng dấu.
   - Đo (Chrome thật, 4G chậm + CPU 4×, 5 lượt): trang chủ LCP 1.412 → 1.428ms (ngang), sinh nhật 4.712 → 3.908ms. seo-geo-verify
     65/65, check-facts sạch, bộ phông không đổi byte nào (chú thích CSS viết không dấu).
   Bản thử A/B: `git worktree` của HEAD phục vụ cổng 8766 bằng `phuc-vu.js`, công cụ chụp khối ở scratchpad phiên (chup-khoi.js:
   cuộn qua khối để bật hiệu ứng hiện dần rồi chụp vùng khối bằng `captureBeyondViewport`).
   - **Sửa kèm (sếp "fix đi"): thanh đặt bàn dính đáy đang ẩn vẫn bị tính CLS 0,020–0,045 lúc tải trang chủ** (có trên bản đang
     chạy, không do đợt này). Ghi nguồn từng cú xô (4G chậm + CPU 4×): nút "Đặt Bàn" lòi **1px** ở mép dưới màn hình — thanh ẩn
     bằng `translateY(100%)` nhưng vị trí ra số lẻ khi DPR 2,625/3 — và Chrome coi nút "trong màn hình" bị xô khi CSS chính về.
     Thử đẩy thanh xuống thêm 8px: 0,0274 → 0,0006 (2 lượt), xác nhận đúng thủ phạm. Sửa gốc: `.sticky-book-bar` có
     `visibility: hidden` lúc ẩn (đổi sau 0,4s để cú trượt xuống vẫn thấy), `.visible` bật lại ngay — ở `style.css` **và** khối
     CRIT-EXTRA của `index.html`. Sau sửa CLS lúc tải 7 cỡ máy: 0,0004–0,0022 (phần còn lại là chữ "Trạm Dừng Chill" đổi phông).
     Kèm lợi khả năng tiếp cận: Tab không còn lọt vào nút đang ẩn ngoài màn hình. Đã kiểm 4 loại trang (chủ, thực đơn, dịp,
     bài blog): đầu trang ẩn + không Tab được · cuộn xuống hiện + Tab được · tới khối đặt bàn ẩn · về đầu ẩn.
     ⚠️ **Ẩn phần tử cố định bằng transform ra ngoài màn hình thì kèm `visibility: hidden`** — số lẻ DPR để lòi 1px là bị tính CLS.

62. **Rà Impeccable (impeccable.style) lượt 2: phông Be Vietnam Pro · nền "Sương Đà Lạt" · bỏ nhãn vé trên tiêu đề · bớt gạch dài**
   (15/12/2026 — sếp dán báo cáo 8 mục, chọn "làm hết, kể cả A+C", phông Be Vietnam Pro, nền Sương Đà Lạt). Lên web 26/12/2026. Lượt 1 cùng ngày 15/12 (36 mục,
   commit cd10ee7b) chỉ sửa lỗi chất lượng, không đụng A+C. Lượt này ĐÈ một phần quyết định #45/#51:
   - **Phông thân bài Inter → Be Vietnam Pro** (OFL, Google Fonts), 4 file TĨNH 400/500/600/700, mỗi file phủ Latin + Việt
     (không tách unicode-range). `_goc/` dựng từ TTF bằng subset-font giữ dải Latin/Việt/dấu câu/ký hiệu, `noHinting` + chỉ
     `ccmp locl mark mkmk` (bỏ kern/liga — CSS đã tắt, bug #24) → bản phục vụ 7,8–8,3 KB/file, cả bộ **32,6 KB** (Inter 2 file
     38,9 KB). Script: `plans/cong-cu-phong/tao-goc-bvp.js` (gitignore). Inter `_goc` vốn cũng không hinting nên nét chữ không thua.
     Trang không có độ đậm 300 nữa: `.hero-description`, `.hero-title-sub` khai 300 → trình duyệt dùng 400 (cố ý, đỡ thêm 1 file).
     Phông lót `Be Vietnam Pro Fallback` = Arial `size-adjust 105,24%` + **`ascent-override 95,02% · descent-override 25,18% ·
     line-gap-override 0%`** (BVP cao dòng khác Arial nhiều hơn Inter) — 6 bản critical CSS chép y hệt; `kiem-phong-lot.js` nay đọc
     BVP 400/500/700, tính và đối chiếu cả 3 override. Preload: trang nào trước preload Inter nay preload 4 file BVP.
     **Trang /en/ có phông lót riêng** `Be Vietnam Pro Fallback En` (Arial 107,2%, ascent 93,28% · descent 24,72%) do `cssPhong('en')`
     trong `scripts/ngon-ngu.js` chèn: bộ số Việt cân theo chữ Việt, chữ Anh BVP rộng hơn thêm ~2% → mô tả hero /en/ đổi số dòng khi
     phông về. Override dọc bị `size-adjust` nhân theo nên = số đo phông ÷ size-adjust. `so-dong-phong.js` trên /en/: bằng/ít chỗ lệch hơn bản Inter.
     ⚠️ BVP rộng hơn Inter ~2%: vài nút xuống 2 dòng ở 360–390px → `.btn { text-wrap: balance }`; nav trang dịp thu gọn tới 440px
     (trước chỉ ≤374px — tên quán vốn đã gãy 2 dòng ở 375–390px từ khi thêm ô chọn ngôn ngữ 21/10), trang dịch ≤400px nút gọi chỉ
     còn biểu tượng (số +84 dài). Thêm chữ/nút ở màn hẹp thì đo lại bằng `plans/cong-cu-phong/ab-nav.js`.
   - **Nền sáng "Sương Đà Lạt"**: Impeccable bắt nền kem `#FDF8F3` (r≥g≥b, r−b 6–48) là dấu AI. Nay `--suong #F1F4F2` (nền trang),
     `--linen #E8EDEA`, `--parchment #DDE4E0`, `--border #D2DAD6`, thẻ/giấy vé trắng; `--cream` CHỈ còn là màu CHỮ trên nền tối.
     `--text-muted #6E6253`, `--gold-on-light #7A611F` (≥ 4,5:1 trên mọi nền sương). Dải chiều → hoàng hôn → đêm khi cuộn trang chủ giữ
     nguyên (#story → #menu → #gallery vẫn ấm dần). ⚠️ **Đừng đặt `background: var(--cream)` cho khối sáng mới** — dùng `--suong`.
   - **Bỏ 12 nhãn vé `.section-tag` trên tiêu đề trang chủ** (Impeccable: "kicker" nhỏ viết hoa trên h2). Class + CSS còn dùng ở trang khác.
   - **Sọc `repeating-*-gradient`**: đường ray, tà vẹt thanh tiến độ, vạch hero, đường cắt vé → vẽ bằng SVG data URI; băng keo Noel
     gallery trơn. Còn 2 chỗ ở ô trống sách menu (trang Thực đơn). **Quầng sáng toả tròn ở #review/#booking/#faq** → gradient thẳng.
   - **Bóng "phát sáng"** (Impeccable bắt bóng có màu, độ sắc max−min ≥ 30, mờ > 4px, nằm trên nền tối): bóng ngoài của `--dong-bong`
     (mọi nút đồng) đổi `rgba(70,46,10,.55)` → `rgba(36,26,12,.5)`; nút "Đặt Bàn" thanh đáy bỏ quầng vàng khi rê chuột. Bản critical
     CSS index.html (`.btn-golden`, `.sticky-book-btn`) chép theo. Nền 3 khối tối giờ là màu đặc nên công cụ đọc được nền → bóng nâu cũ
     sẽ bị bắt ở mọi nút đồng trong khối tối. Biểu tượng Zalo của nút nổi/thanh đáy: 9,6px → 11px, viết "Zalo" như logo (chữ hoa sát mép).
     Quét gần đúng các luật này: `plans/cong-cu-phong/quet-slop.js <url> [rộng]`.
   - Báo cáo quét sâu (32 mục) thêm: **thẻ lồng thẻ** trong form đặt bàn → `.form-urgency` bỏ khung vàng thành 1 dòng chữ cam đậm
     #9A4508, `.booking-mini-review` bỏ khung bo góc thành đoạn kẹp 2 đường đứt (luật: hộp bo góc/có bóng + viền/bóng rõ, chữ ≥ 10 ký tự,
     nằm trong hộp "thẻ" khác; viền/nền quá mờ như `.night-item` không tính — `plans/cong-cu-phong/quet-the-long.js`) · **băng rôn dịp**:
     đinh 4 góc (radial-gradient vàng) chuyển sang `::before` — để ở lớp nền đầu thì công cụ lấy màu đinh làm nền, báo chữ trắng 2:1
     · **hiệu ứng nảy** `cubic-bezier(.2,.9,.3,1.2)` (bưu thiếp gallery, thẻ trang Blog) → `cubic-bezier(.16,1,.3,1)` · **chữ gợi ý ô
     nhập** mặc định #757575 (4,2:1 trên nền sương) → `--text-muted`, `opacity:1`.
   - **Gạch dài (—)**: trang chủ 31 → 10 (Impeccable bắt khi ≥ 8 VÀ chữ ≤ số gạch × 500). Giữ: H1 ẩn "… — Tiệm Nướng…", "— Quyên
     Quyên · Google", 8 nhãn giờ trong ô chọn. 21 câu (`index.html` + `translations.js` vi/en + footer) viết lại bằng `:` `,` `.` `( )`.
     Từ điển 6 thứ tiếng: script thêm KHOÁ MỚI mang lại bản dịch cũ (EN sửa dấu theo), không phải dịch lại — `plans/cong-cu-phong/sua-gach.js`.
     Đếm: `plans/cong-cu-phong/dem-gach.js <url> [rộng]`. Viết câu mới trên trang chủ thì tránh "—", dùng dấu khác.
   - Bot đóng dấu "Cập nhật" cho trang chủ 7 thứ tiếng (chữ đổi thật) — đúng. ⚠️ Chạy `cap-nhat-lastmod.js` tay mà quên `--kiem-tra` là nó
     GHI `sitemap.xml` + `data/dau-van-noi-dung.json` (đã lỡ một lần, hoàn tác bằng `git checkout` 2 file đó).

64. **Trang chủ kiểu 3D bằng CSS thuần, nút đồng dày trên toàn site** (26/12/2026 — sếp Tuấn "chỉnh sửa giao diện trang web thành kiểu 3D",
   xem bản thử rồi duyệt đưa lên web cùng ngày). Không dùng Three.js hay thư viện nào (#51).
   - **Nằm ở đâu:** khối "LOP 3D" CUỐI `css/style.css` (đứng sau A+C và wow, #45) · `js/lop-3d.js` (nghiêng theo chuột, nằm trong
     `INDEX_FILES`, gọi ở `js/app.js`). Muốn gỡ cả lớp: xoá khối CSS + file JS + 2 dòng gọi, trả lại critical CSS bên dưới.
   - **Bản chép:** bóng `.btn-golden` trong critical CSS `index.html` phải khớp nút dày ở style.css.
   - **Nghiêng theo chuột** chỉ chạy khi có chuột thật (`hover:hover` + `pointer:fine`) và không bật giảm chuyển động; không đọc bố cục
     lúc tải (#26). Điện thoại dùng `animation-timeline: view()`; máy không hỗ trợ thì thẻ đứng yên, vẫn thấy bề dày.
   - ⚠️ **Form đặt bàn cố ý để phẳng** — ô nhập bị nghiêng thì khách khó bấm. Thẻ đang đọc trên điện thoại nằm phẳng ở quãng 28–66%.
   - ⚠️ Góc nghiêng thẻ có chữ giữ ≤ 7deg (11deg chữ nhỏ bị gợn). Thẻ dựng lên trên điện thoại dùng góc +34deg kèm phối cảnh riêng từng
     thẻ; đặt góc âm hay phối cảnh chung cả lưới là thẻ phình quá mép màn hình.
   - Đo cục bộ bản thử (4G chậm + CPU 4×, 412px, 3 lượt): LCP 2.024ms → 2.004ms, CLS ngang nhau ở 320/412/1366px; `style.min.css` nén
     28,9 → 30,5 KB. Chưa thử Safari / iPhone thật, chưa đo INP.
   - **Trang con, cùng ngày** (sếp: "làm 3D cho các trang con luôn"): `js/lop-3d.js` chuyển sang `COMMON_FILES`, nghe chuột ở `document` vì thẻ
     bài trang Blog do JS vẽ sau. Mỗi trang chỉ nạp phần CSS của nó: phần chung (tiêu đề nổi khối, quyển menu có tập giấy dày, FAQ, trang
     Đường đi) ở mục 14 cuối `style.css` · 4 trang dịp ở cuối `dip-landing.css` · danh sách bài ở `wow-blog-ds.css` · bài viết ở
     `wow-blog-bai.css` (bài blog không nạp `common.min.js` nên thẻ gợi ý nghiêng bằng `:hover`). Để phẳng: mặt sách menu, chữ trong bài,
     khung YouTube / bản đồ, mọi form. Đo cục bộ 6 trang × 412/1366px: LCP ngang bản cũ, CLS ≤ 0,003.
   - ⚠️ Chữ tô màu bằng `background-clip:text` (h1 `em`, dòng giá trang dịp) phải dùng `filter: drop-shadow`; `text-shadow` vẽ đè lên mặt chữ.
     Thẻ có rule `:hover { transform }` cũ thì rule nghiêng phải đặc hiệu hơn (`.dip-landing .dip-feature.nghieng`).
   - ⚠️ Thẻ đầu trang Blog không có hiệu ứng dựng lên trên điện thoại: ảnh của nó là phần tử LCP (#46).
   - **Gỡ thẻ "Trà chờ miễn phí"** khỏi trang chủ (sếp chốt 26/12/2026), mục thành "5 điều tử tế", đủ 7 thứ tiếng. Đừng viết lại lời hứa này.
