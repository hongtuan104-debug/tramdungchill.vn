# Tốc độ tải và nhảy bố cục

> Đọc trước khi đụng CSS, critical CSS, JS chạy lúc tải, ảnh màn đầu, preload.
> Tách nguyên văn từ `CLAUDE.md` ngày 24/12/2026. «#N» / «bug #N» trong mã nguồn là số mục ở đây (tra tệp: `README.md`).

## Lỗi đã sửa — đừng làm lại

6. **Lớp `.preloader` che kín màn hình** → nó phủ `fixed;inset:0;z-index:9999`
   nền tối cho tới khi JS chạy xong VÀ ảnh poster tải xong. Hệ quả: FCP đếm đúng
   cái spinner chứ không phải nội dung, rồi màn hình đứng im → Speed Index 5,0 giây
   (PageSpeed 30/08/2026). Bỏ hẳn 30/08/2026 — `.hero` đã có nền gradient nâu
   trong critical CSS nên không hề chớp trắng.

7. **Đừng viết chuỗi `<body>` hay `<script>` trong chú thích HTML.**
   `scripts/seo-geo-verify.js` tách phần thân trang bằng `split(/<body[^>]*>/)`,
   nên một chữ `<body>` nằm trong comment ở `<head>` là nó cắt nhầm chỗ và báo
   thiếu cả 12 chủ đề fan-out. Dính đúng lỗi này ngày 30/08/2026.

8. **Critical CSS inline chỉ có bản DESKTOP của hero** → CLS 0,275 (30/08/2026).
   Trên khung 412px, khung hình đầu vẽ hero theo số đo desktop; tới khi
   `dist/style.min.css` (tải async) về thì override mobile ập vào một lượt —
   nặng nhất là `.hero-buttons{flex-direction:column}` biến 2 nút ngang thành
   dọc. `.hero` là `flex; align-items:center` nên cả khối tự căn giữa lại → nhảy.
   Lỗi này VỐN VẪN LUÔN CÓ, chỉ bị lớp `.preloader` che; bỏ preloader là lộ ra.
   → Đã chép đủ 6 khối media query của hero vào critical CSS, đặt **SAU**
   `CRIT-EXTRA` (trong đó `.hero-trust`/`.trust-stars` khai KHÔNG kèm media
   query, chen trước thì rule không điều kiện sẽ thắng).
   ⚠️ **Sửa rule mobile của hero trong `css/style.css` thì PHẢI sửa cả khối
   `CRIT-MOBILE` trong `index.html`.** Kiểm nhanh: quét mọi rule `.hero*`/`.btn`/
   `.trust*` nằm trong media query khớp khung 412x823, đối chiếu với critical CSS
   — phải khớp 11/11.
   ⚠️ Trước khi đổ lỗi cho phông, chạy `node scripts/kiem-phong-lot.js` (đợt này
   nó báo phông lót vẫn đúng số dòng) và so text tĩnh với `data/translations.js`.
   Cả hai đều sạch, thủ phạm là media query thiếu.

10. **Trình đối chiếu critical CSS phải BỎ COMMENT trước khi tách rule.** Rule
   `/* Hero adjustments */ .hero-title-sub {...}` bị regex `^s*.hero` bỏ sót
   vì chuỗi bắt đầu bằng `/*` — vì thế 30/08 quét "11/11 khớp" mà thật ra thiếu 2
   rule (`.hero-title-sub` 480px và `.hero{min-height:100dvh}` 768px), lộ ra ở
   rà soát 02/09/2026. Kiểm đúng là **13/13** sau khi strip comment.

17. **Bộ nén CSS tự làm hỏng `calc()`** (phát hiện 13/09/2026). `minifyCSS` trong
   `bundle-js.js` xoá dấu cách quanh `+` trên cả file (định nén bộ chọn `a + b`), biến
   `calc(16px + env(...))` → `calc(16px+env(...))` và `calc(50% + 20px)` → `calc(50%+20px)`:
   biểu thức hỏng, trình duyệt **lặng lẽ bỏ**, không lỗi nào hiện ra. Chạy thật trên production:
   chữ "Cuộn xuống" trên mobile bị căn GIỮA hero đè lên dòng mô tả (có `env()` nên thành "unset"
   luôn cả `bottom:30px` gốc) và nhảy 365px khi CSS async về; nút "ảnh tiếp" của lightbox mobile
   mất vị trí. `css/style.css` gốc viết đúng nên đọc nguồn không bao giờ thấy — chỉ lộ ở file nén.
   → Nay cất nội dung trong ngoặc tròn trước khi bỏ dấu cách. Dấu giữ chỗ viết bằng chuỗi escape
   `\u0001` — ⚠️ **đừng dán ký tự điều khiển thật vào file**: chỉ 1 byte NUL là git coi cả
   `bundle-js.js` là nhị phân, diff thành "Binary files differ" (đã dính lúc sửa).
   → Máy canh **R8n**: mọi `calc/min/max/clamp` trong `dist/*.css` phải có dấu cách quanh `+ −`.

19. **Hiệu ứng mờ dần trên tên quán kéo LCP mobile muộn cả mấy giây** (13/09/2026). `<h1 class="hero-title">`
   từng mang `animate-fade-up delay-1` (bắt đầu `opacity:0`). Chrome không tính phần tử trong suốt là ứng
   viên LCP, mà khung hình ĐẦU của animation phải chờ main thread chạy xong JS lúc tải trang — độ trễ
   khai 0,04s không nói lên gì. Đo CDP (412px, CPU 4×, 4G chậm, 3 lượt lấy trung vị): FCP ~3,6s nhưng
   LCP 7,97s; bỏ lớp đó khỏi riêng h1 → LCP 4,63s (bỏ cả hero → 4,22s). Phông Dancing Script về lúc
   ~2,0s nên KHÔNG phải thủ phạm dù chữ thật rộng hơn phông lót.
   → Tên quán nay hiện ngay; địa chỉ/mô tả/nút/dòng đánh giá vẫn mờ dần. **Đừng gắn lại
   `animate-fade-up` cho phần tử LCP** (kiểm phần tử LCP bằng PageSpeed trước khi thêm hiệu ứng vào hero).
   ⚠️ Lighthouse chạy trên máy làm việc KHÔNG dùng để chấm điểm được (TBT 2,7–12s so với 290ms của
   PageSpeed, kể cả bật GPU) — chỉ dùng so trước/sau cùng điều kiện; điểm thật phải lấy từ pagespeed.web.dev.
   ⚠️ LCP trên PageSpeed (2,4s) cao hơn FCP (1,8s) là **LCP mô phỏng**: Chrome thật đo LCP = FCP ngay cả
   khi giữ phông Dancing Script lại 3s (đo CDP 13/09). Lighthouse cộng mọi request bắt đầu trước khung
   hình đầu vào LCP chứ không vào FCP — đừng săn "font swap" cho khoảng chênh này.

21. **CSS tải async kích ~280 transition cùng lúc** (PageSpeed mobile "100 phần tử ảnh động không được ghép",
   13/09/2026). 5 trang nạp `dist/style.min.css` kiểu `media="print" onload` (index/menu/blog/duong-di/tac-gia).
   Lúc CSS về, 30 rule `transition: all` (thẻ ưu đãi, link nav, thẻ trải nghiệm…) TRƯỢT từ giá trị lúc chưa có
   CSS (padding 0, viền 0, cỡ chữ mặc định) sang giá trị thật trong 0,3–0,4s — padding/viền/cỡ chữ đổi từng
   khung hình = tính lại bố cục liên tục. Đo CDP (`plans/cong-cu-do-hieu-nang/do-animation.js`): 354 animation,
   281 không ghép lớp.
   → Mỗi trang đó có `<style id="chan-transition">` tắt transition khi `<html>` chưa có class `tdc-css`, và
   `onload` của link gắn `tdc-css` sau **2 khung hình** (khung 1 áp CSS mới với transition đang tắt, khung 2
   mới bật lại — bật cùng khung là transition vẫn chạy). Sau sửa: 63 animation, PageSpeed đếm **0**.
   Còn lại là `.reveal` (opacity/transform, ghép lớp được) — đúng chủ đích.
   ⚠️ **Thêm trang mới nạp CSS async thì chép cả khối chặn lẫn onload** — luật **R8o** chặn thiếu.
   Trang nạp CSS đồng bộ (bài blog, trang dịp) không dính vì CSS áp trước lần tính style đầu tiên.

22. **FAB + nút lên-đầu-trang từng dời bằng `bottom` khi thanh đặt bàn dính đáy hiện/ẩn** → mỗi khung hình
   của cú trượt là một layout shift lúc khách CUỘN (PageSpeed không cuộn nên không bao giờ thấy). Đo CDP khi
   thao tác: 0,0134 → **0,0010**. Nay dùng thuộc tính `translate` (tách khỏi `transform` nên không đè
   translateY ẩn/hiện của FAB). Luật R8o cũng chặn rule `sticky-bar-active` nào còn khai `bottom`.
   ⚠️ CrUX CLS 0,06 (13/09/2026) là trung bình 28 ngày — còn gồm các ngày trước bản sửa #17/#18 (lab lúc đó
   0,287). Cuộn hết trang chủ bằng CDP sau sửa chỉ ra 0,0006; con số CrUX tự giảm dần, đừng săn thêm.

23. **Ảnh gallery: WebP 480/800/1200 + srcset** (13/09/2026). 6 ảnh `gallery-*.jpg` 105–294 KB chỉ có bản
   JPG 1200px, điện thoại hiện ~372px. Bản 800px (Moto G của PageSpeed chọn) tổng 326 KB so với 1.039 KB JPG.
   - Sinh ảnh: `node scripts/tao-anh-webp.js` (cần `npm install --save-dev sharp`, chạy tay khi thay ảnh).
     **Giữ JPG gốc**: og:image và `<noscript>` vẫn dùng.
   - index.html: 10 thẻ lazy mang `data-srcset` + `sizes`; `js/gallery.js` gắn srcset TRƯỚC src. `sizes` đo
     bằng `do-co-anh.js` và **tính cả `object-fit: cover`** — ô cao hẹp (gallery-tall, khối Câu chuyện) phải
     tải ảnh rộng hơn chính ô. Đổi lưới gallery trong CSS thì đo lại sizes.
   - 4 trang dịp: preload + nền hero dùng `-1200.webp` (nền phủ theo chiều cao nên mobile cần ~1.500px thật).
   - Luật **R8p**: thẻ srcset nào cũng phải có `sizes`, ảnh gallery lazy không được quay về JPG.
   - Cùng đợt: `js/lazy-tracking.js` giờ được nén ra **`dist/lazy-tracking.min.js`** (PageSpeed "Rút gọn
     JavaScript" 3,3 KiB) — **sửa file nguồn trong `js/` rồi build**, mọi trang + template blog nạp bản dist.
     `scroll-ui.js` hoãn lần `onScroll()` đầu qua một khung hình (hết "buộc chỉnh lại luồng" ở offsetTop).

24. **TBT mobile nhảy 130 ↔ 300+ms với cùng một code = 3 lần tính bố cục toàn trang** (13/09/2026, PageSpeed
   ra 98 rồi 93–95 mà code không đổi phần tải trang). Trace Lighthouse: ba tác vụ dài lúc tải đều là Layout
   ~1.350–1.430 phần tử — vẽ đầu (trước FCP) · `style.min.css` async về · phông Inter/Playfair về. CSS và phông
   về sát nhau thì gộp một lần (lượt điểm cao), lệch nhau thì TBT tính hai lần.
   ⚠️ Lighthouse gắn tác vụ thứ ba cho `lazy-tracking.min.js` chỉ vì trùng nhịp sự kiện `load` — bên trong KHÔNG
   có pixel (không request nào tới tiktok/facebook/clarity trong lượt đo), đừng săn nhầm.
   → Làm nhẹ mỗi lần dựng chữ: `html,button,input,select,textarea{text-rendering:optimizeSpeed;font-kerning:none;
   font-variant-ligatures:none}` trong `style.css` VÀ ở đầu critical CSS của 6 trang (mốc `CHU-NHANH`: index/menu/
   blog/404/duong-di/tac-gia). Lighthouse 13.4.1 cục bộ, 2 đợt × 3 lượt: Style&Layout −18…−26%, TBT −24/−25%,
   FCP/LCP không đổi; ảnh chụp logo Dancing Script vẫn nối nét. `kiem-phong-lot.js` vẫn khớp số dòng (bảng hmtx
   nó đọc vốn không tính kerning). Máy canh **R8q**. Nút/ô nhập khai riêng vì trình duyệt đặt `font:` viết tắt
   cho chúng, kerning bật lại thay vì kế thừa từ `html`.
   - **Phông tĩnh đủ mọi độ đậm — ĐÃ ĐO, LOẠI**: TBT −43% nhưng trang dùng đủ 5 độ đậm Inter + 4 Playfair nên tải
     21 file/210 KB thay vì 8 file/115 KB → FCP +450ms, LCP +530ms. Chi tiết memory `tbt-mobile-layout-phong-bien-thien`.
   - **Khai `@font-face` Inter/Playfair ngay trong HTML (để phông tải từ lúc vẽ đầu, mong gộp 2 lần tính bố cục)
     — ĐÃ ĐO 14/09/2026, LOẠI**: phông bắt đầu tải lúc 230ms thay vì 1.094ms nhưng không gộp được, TBT 1.270 →
     1.961ms, FCP +150ms, LCP +380ms. Đừng chuyển @font-face vào critical CSS.
   - Đo A/B khi PageSpeed API hết lượt (429, hạn mức ngày reset ~15h giờ VN): Lighthouse trong
     `npm-cache/_npx/5390d7d89c0de19d` + bản sao `git worktree` của commit cũ phục vụ ở cổng khác, chạy xen kẽ
     3 lượt, so trung vị. Điểm tuyệt đối trên máy này thấp hơn PageSpeed nhiều — chỉ dùng để so trước/sau.

26. **"Buộc chỉnh lại luồng" chỉ lộ khi mạng chậm — và KHÔNG được đo bố cục lúc tải trang** (14/09/2026). PageSpeed báo
   "[chưa được phân bổ] 58ms" trong khi Lighthouse cục bộ báo ĐẠT: trên localhost CSS/phông về tức thì nên không bao giờ
   trùng lúc JS đọc số đo. Ghi trace có bóp 4G chậm (`do-trace.js` với `LUU=`) rồi chấm bằng CHÍNH trace_engine của
   Lighthouse (`plans/cong-cu-do-hieu-nang/cham-reflow.mjs`) thì ra 30–43ms, đủ tên: `checkScroll` (fab-contact, đo
   scrollHeight "trang ngắn") 13–25ms · `updateProgress` (i18n, scrollHeight) 7–8ms · `handleScroll` (sticky, pageYOffset)
   4–9ms · `onScroll` (scroll-ui) 1–2ms. Cả bốn là "lần gọi đầu lúc tải" đã từng hoãn xuống requestIdleCallback /
   rAF+setTimeout — **hoãn không đủ**: idle vẫn rơi đúng lúc CSS async hoặc phông vừa làm bẩn bố cục.
   → Bỏ hẳn lần gọi đầu ở cả bốn. Ở đầu trang trạng thái mặc định đã đúng (FAB/nút lên đầu/thanh đặt bàn ẩn, tiến độ 0%,
   link "Trang chủ" có sẵn `active` trong HTML). Tải lại giữa trang hay mở bằng `#neo` thì trình duyệt khôi phục vị trí và
   **bắn sự kiện `scroll`** → bộ nghe tự cập nhật (đã kiểm `do-trang-thai.js`: 5 trang × đầu trang / cuộn / tải lại / #neo).
   "Trang ngắn" của FAB lấy từ `ResizeObserver(document.body)` — kích thước có sẵn sau bước bố cục, không ép gì.
   Sau sửa: 3 trace 4G chậm đều **0 lần**. ⚠️ **Đừng thêm lại "cập nhật trạng thái lúc tải" bằng cách đọc
   scrollY/offsetTop/scrollHeight**, kể cả trong requestIdleCallback — dùng sự kiện, IntersectionObserver, ResizeObserver.
   Cùng đợt: `detectCurrentPage()` không biết `/tac-gia/` nên trang tác giả chạy `initScrollUI` của trang chủ và cuộn về
   đầu là nav mất nền đặc → `scroll-ui.js` không bao giờ gỡ `scrolled` khỏi nav đã mang sẵn class đó trong HTML.

28. **Trang con tải CSS nền mà critical CSS chỉ có phông lót + nav → cả trang xếp lại lúc CSS về** (14/09/2026).
   Lighthouse mobile rà 8 loại trang: blog.html CLS 0,931, menu 0,564, đường đi 0,262 — trang chủ không dính vì critical
   CSS đầy đủ. CDP 4G chậm trên site thật: cú lớn nhất đúng lúc CSS áp (logo 175×77 → 136×36, menu mobile đang hiện bị
   ẩn, hero bị đẩy ~100px). → **menu / blog / đường đi / tác giả nay nạp `style.min.css` ĐỒNG BỘ** như trang dịp và bài
   blog (vốn ≤ 0,03); gỡ luôn khối `chan-transition` ở 4 trang đó (thiếu `onload` gắn `tdc-css` thì transition tắt vĩnh
   viễn). R8o giờ chỉ còn canh trang chủ. **Trang mới: CSS đồng bộ, trừ khi viết critical CSS đầy đủ như trang chủ.**
   Cùng đợt, 3 lỗi dời chỗ khi ĐỔI PHÔNG (không liên quan CSS nền):
   - `.menu-hero::before`, `.blog-hero::before`, `.menu-cta::before` là lớp phủ 200% đặt `top/left: -50%` — `top` % tính theo
     chiều cao khối cha, phông về làm hero cao/thấp vài px là cả lớp khổng lồ "dời chỗ": CLS 0,30 riêng menu. Nay `inset: 0`
     + quy đổi tâm/bán kính gradient cho y hệt. ⚠️ **Lớp phủ trang trí dùng `inset: 0`, đừng định vị âm theo %.**
   - Đường đi: tiêu đề "Đến Quán Trạm Dừng Chill" lúc 1 dòng lúc 2 dòng vì Playfair Latin và Playfair tiếng Việt về lệch giờ
     (chữ trộn phông hẹp đi) → 2 cú 0,023 ngược chiều. ≤ 520px ép 2 dòng bằng `.dong-h1{display:block}`.
   - Bài blog: script thanh tiến độ đọc gọi `measure()` (offsetTop) ngay lúc dựng trang = 419ms "buộc chỉnh lại luồng"
     → đo ở lần cuộn đầu (xem #26).
   - Trang dịp: `site-config.js` + `booking.js` thêm `defer` (script inline chỉ dùng SITE_CONFIG lúc gửi form).
   - blog.html: `.blog-grid` + `#blogFilters` là div RỖNG, `blog-renderer.js` đổ 18 card vào SAU lần vẽ đầu → `.blog-cta`
     đang trong tầm nhìn bị đẩy ~12.000px (Lighthouse 0,103; CDP không thấy vì JS kịp chạy trước lần vẽ đầu). Nay
     `@media (scripting: enabled){.blog-grid:empty{min-height:120vh}}` — chỉ khi có JS, tắt JS thì không thành khoảng trắng.
     ⚠️ **Nội dung do JS vẽ sau lần vẽ đầu phải có chỗ giữ sẵn**, không thì phần tử bên dưới trong tầm nhìn bị đẩy.
   Sau sửa, CDP 4G chậm: blog 0,0004 · menu / đường đi / tác giả / bài blog / trang dịp đều 0. ~~Lighthouse cục bộ từng ra
   menu 0,193 một lượt … không sửa mò~~ → **0,193 là lỗi THẬT, tìm ra ở #29** (h1 menu đổi số dòng khi phông về).
   Còn lại KHÔNG tính điểm, chưa làm: ảnh card blog thiếu cỡ ~650px (điện thoại 1,75× phải tải 800w). Bìa menu: xong ở #29.

29. **Trang menu: ảnh bìa đúng cỡ · lưới ảnh không tải trước JS · h1 hero không đổi số dòng khi phông về** (14/09/2026).
   PageSpeed menu 93: LCP 3,0s là ảnh bìa bản 1000w 227 KB (hiện 630px), "buộc chỉnh lại luồng" `menu.min.js:425`, ảnh trang 2
   tải sớm. Công cụ đo nằm ở `plans/cong-cu-do-hieu-nang/` (gitignore).
   - **Buộc chỉnh lại luồng:** dòng 425 bản live là `img.height / img.width` lúc dựng mục lục — thuộc tính DOM đó là cỡ ĐANG
     HIỂN THỊ, đọc là ép bố cục. Đổi sang đọc thuộc tính `width`/`height` trong HTML thì lần ép dời sang `syncLayout()` đọc
     `window.innerWidth` (Lighthouse 35–429ms). Nay hỏi `matchMedia('(min-width: 900px)')` — không ép bố cục.
     ⚠️ **Đừng đọc `innerWidth`/`innerHeight` lúc dựng giao diện**, dùng `matchMedia` (giống hero.js ở #20).
   - **Cỡ ảnh:** thêm **640w** vào `MENU_PAGE_SIZES` + viết `sizes` theo bề rộng THẬT của trang sách (`do-rong-sach.js`, 10 cỡ
     máy). Máy 412px × 1,75 hiện trang rộng 360px CSS = 630px thật → nay chọn 640w (bìa **92 KB** sau nén 62, trước 227 KB). Không lấy
     720: Lighthouse chỉ bỏ qua ảnh có srcset khi phần thừa < 12 KB (`BYTE_SAVINGS_THRESHOLD_RESPONSIVE_BREAKPOINTS`), 720 ở cỡ
     đó còn thừa ~32 KB. `sizes` cũ `92vw` khai dư 5% nên có 640 trình duyệt vẫn chọn bản to hơn. Chrome hiểu `min()` trong
     `sizes`; trình duyệt không hiểu thì bỏ mục đó, rơi xuống mục sau (ảnh to hơn, không vỡ).
     ⚠️ Đổi CSS kích thước sách (`.flipbook-book`, `.container`, khung `.flipbook-viewport`) → đo lại rồi sửa chuỗi `sizes` trong
     `generate-menu-flipbook.js`. Ảnh xem trước ở trang chủ cũng viết lại `sizes` (lưới 2/4 cột).
     Đúng cỡ rồi Lighthouse vẫn báo bìa "phí 18 KB" — lần này là mục **nén/AVIF**: báo khi ảnh tốn > 1/6 byte mỗi điểm ảnh
     (`TARGET_BYTES_PER_PIXEL_AVIF`), mà ảnh nhỏ giữ chi tiết dày hơn nên bản 560/640 ở chất lượng 76 tốn ~0,20. Nay
     `QUALITY_THEO_CO = { 560: 62, 640: 62 }` trong `tao-anh-menu.js` (bìa 0,162); soi vùng chữ phóng 2× không thấy khác.
     1000/1600 giữ 76 (retina + phóng to đọc chữ).
   - **Tải trước trang kế** lúc dựng sách hoãn tới `load` — trước đó ảnh trang 2 giành băng thông với ảnh bìa (phần tử LCP).
   - **Lưới 26 ảnh hiện ra trước khi JS dựng sách:** CSS đồng bộ (#28) nên trình duyệt có thể tính bố cục cho lưới trước khi
     `menu.min.js` (defer) chạy — một lần là đủ để mọi ảnh `loading="lazy"` trong tầm tải trước bị tải: Lighthouse bắt được
     3–15 trang (0,4–1,9 MB) giành băng thông với bìa. Nay `@media (scripting: enabled)` ẩn lưới khi chưa `is-ready` + giữ chỗ
     `min-height` xấp xỉ sách + thanh điều khiển (lệch ≤ ~40px ở 10 cỡ máy). Tắt JS thì lưới vẫn hiện; ảnh bìa `eager` vẫn tải
     sớm dù nằm trong khối `display:none`. CDP 4G chậm, giữ menu.min.js thêm 2,5s: chỉ còn bìa + trang 2 (sau load).
   - **h1 hero đổi số dòng khi phông về** — thủ phạm của lượt 0,193: "Menu Quán Nướng Đà Lạt" ở màn 410–420px bằng phông lót
     (Georgia co giãn) vừa 1 dòng, bằng Playfair thật thì 2 → cả hero bị đẩy 42px. Chỉ lộ khi phông về SAU lần vẽ đầu (mạng
     chậm), nên lượt PageSpeed phông về kịp đo 0. Rà bằng `so-dong-phong.js` (so chiều cao mọi phần tử chữ: chặn woff2 ↔ cho
     tải, 8 trang × 11 cỡ) + `do-dong-h1.js` (quét 300–900px từng 2px ra đúng dải lệch). Lệch h1: menu 410–420 · blog.html
     314–332 · dịp cầu hôn 360–374 · săn tàu 418 · sinh nhật 406–420 (trúng 412 của PageSpeed) · team building 534–542.
     → `<br class="ngat-h1 ngat-h1-N">` chỉ hiện khi màn ≤ N px (N = chỗ cả hai phông vừa + ~3%, rule trong `style.css`).
     Sau sửa: 6 trang khớp số dòng ở mọi bề rộng ≥ 320px.
     ⚠️ **Dùng `<br>`, KHÔNG dùng span `display:block`** trong `<em>` trang dịp: `em` tô chữ gradient bằng `background-clip:text`,
     chen khối block vào inline là chữ mất nền → trong suốt.
     ⚠️ **Đổi chữ hay cỡ chữ h1 hero của 6 trang này → chạy `do-dong-h1.js` đo lại N.** Trang chủ không nằm trong đợt này
     (h1 có cấu trúc riêng, mô hình không khớp — đã có `kiem-phong-lot.js` lo).
   - **Đoạn văn dài xuống dòng lệch vài chữ khi Inter về — ngắt dòng không chữa được** (menu 320/375/412/430/600px, đường đi
     390/480, dịp cầu hôn 375–430). Ô chữ giữ nguyên chiều cao nhưng chữ chạy lại bên trong vẫn tính là dời chỗ: sau khi sửa h1,
     menu ở 412px vẫn **CLS 0,104** cả 2 lượt Lighthouse, thủ phạm duy nhất `p.menu-hero-desc` (đoạn "Quán mở ngoài trời…", link
     trong đoạn nhảy dòng). Gốc: phông chỉ được phát hiện SAU khi CSS tải + tính bố cục, tức ngay trước lần vẽ đầu → gần như
     luôn đổi phông sau khi đã vẽ, kể cả localhost.
     → **Preload đủ phông màn đầu** (Inter + Playfair thẳng/nghiêng, cộng Dancing Script sẵn có = đủ 8 file 109 KB). Trang
     vốn tải đủ 8 file này, preload chỉ cho tải SỚM chứ không thêm byte. A/B trên bản sao trang menu, Lighthouse 2 lượt/bản:
     - gốc: CLS 0,104 / 0,104 · FCP 2.827 / 2.855 · LCP 4.477 / 4.355ms
     - chỉ Inter: CLS 0 / 0 · FCP 2.978 / 2.555 · LCP 4.478 / 4.355ms
     - đủ phông: CLS 0 / 0 · FCP 2.459 / 1.804 · LCP 4.290 / 4.285ms · "CSS chặn hiển thị" 490–740 → 150–200ms
     CDP 4G chậm: gốc CLS 0,1044 · FCP 4.328 → đủ phông CLS 0 · FCP 3.336. LCP trang menu là CHỮ (hero cao ~1.100px ở 412px,
     sách nằm dưới màn đầu) nên phông về sớm chỉ có lợi.
     Áp cho **menu · blog.html · đường đi · 404** — LCP đều là chữ; file preload đúng những file trang dùng, đo bằng
     `phong-dung-that.js` (404 không dùng Playfair nghiêng). **KHÔNG áp** cho tác giả / trang dịp / bài blog: LCP là ẢNH (preload
     phông giành băng thông với ảnh như bug #5), CLS 4G chậm ở 412px vốn ≤ 0,0004, trang dịp + bài blog đã preload Inter từ trước.
     ⚠️ Preload phải cùng `?v=` với `@font-face` trong CSS (R8t canh) — lệch là trình duyệt tải phông hai lần.
   - **Lighthouse cục bộ có lượt báo bìa "phí 63–82 KB" dù ảnh đúng cỡ** — lỗi ĐO, không phải trang: trace thiếu
     `metadata.hostDPR` thì `ImagePaintingHandler.finalize` của trace_engine bỏ bước quy đổi DPR, coi ảnh hiện 360×510 thay vì
     630×892. Gặp ở cả bản gốc lẫn bản preload. PageSpeed của sếp vẫn quy đổi đúng (từng báo "hiển thị 630x892").
   - **Đường đi: iframe YouTube + Google Maps chỉ gắn `src` khi khách cuộn gần.** Sau khi thêm preload, Lighthouse ra FCP 6,75s
     lượt này, 1,69s lượt khác (bản gốc 4,8–5,0s cả 2 lượt): hai khung có `loading="lazy"` nhưng nằm ngay dưới hero, trong tầm
     Chrome tải trước, nên ~700 KB script YouTube/Maps có lượt bắt đầu TRƯỚC lần vẽ đầu và Lighthouse cộng cả vào mô phỏng 4G.
     Nay `data-src`, chờ mốc `first-contentful-paint` (PerformanceObserver) rồi mới IntersectionObserver (rootMargin 300px) gắn
     `src`; tắt JS thì có bản `<noscript>`. ⚠️ IntersectionObserver MỘT MÌNH vẫn gọi lại trước FCP (desktop 1350px: request iframe
     520ms, FCP 672ms), chờ `load` cũng không được (Lighthouse: load 273ms, FCP 2.393ms). Kiểm bằng `kiem-iframe-hoan.js`.
     ⚠️ **Nhúng iframe bên thứ ba (YouTube, Maps, TikTok…) gần màn đầu thì làm kiểu này** — `loading="lazy"` một mình không đủ.

31. **Core Web Vitals — checklist #13 mục 94–103** (rà 15/09/2026). Kết luận CWV **chỉ** lấy từ Field Data p75 (CrUX / Search
   Console), điện thoại và máy tính chấm riêng, đạt khi CẢ BA LCP·INP·CLS đều Tốt; điểm Lighthouse/PageSpeed lab chỉ để chẩn đoán.
   CrUX là cửa sổ 28 ngày — bản sửa cần ~4 tuần mới hiện đủ.
   - **`node scripts/kiem-crux.js`** (`--all` cả sitemap · `--lich-su` xu hướng các kỳ): làm đúng các luật trên, in ngày cửa sổ,
     số thô lưu `plans/crux/`. Cần `CRUX_API_KEY=` trong `.env` (gitignore) — PageSpeed API ẩn danh dùng hạn mức chung nên gần
     như luôn 429. ⚠️ **Repo công khai: đừng dán key vào file nào khác.** Trang ít khách không có số riêng (CrUX trả 404).
   - **RUM** (mục 103): `js/do-khach-that.js` + `js/vendor/web-vitals.attribution.iife.js` (6.2.2, Apache-2.0, chép nguyên từ npm)
     → `dist/do-khach-that.min.js`. Gửi sự kiện GA4 `LCP` `INP` `CLS` `TTFB` kèm `metric_rating`, `nhom_trang`, `debug_*` (phần tử,
     script dài nhất của cú chạm, trạng thái tải, các chặng con). Mỗi chỉ số MỘT sự kiện/lượt xem → đếm theo `metric_rating` ra
     % lượt đạt Tốt; đổi lại INP có thể thấp hơn CrUX chút (cú chạm sau khi khách quay lại tab không tính).
     - `lazy-tracking.js` chèn nó **SAU khi bật pixel**. ⚠️ **Đừng gắn `<script src>` của nó vào HTML** — chạy lúc tải trang là đè
       lên LCP/TBT (bug #19–#24). Thư viện dùng PerformanceObserver buffered nên nạp muộn vẫn đủ số.
     - Tên + vân tay do `bundle-js.js` điền vào chỗ giữ chỗ `'__DO_KHACH_THAT__'` trong `dist/lazy-tracking.min.js`; bundle này
       phải sinh TRƯỚC lazy-tracking. Thư viện **không** qua `minify()` (regex bỏ `//` cắt hỏng code đã nén).
     - ⚠️ Giữ `send_to: 'G-2VFBZDY6CD'` — thiếu là gtag gửi cả sang Google Ads AW-18038463990.
     - Thư viện ngoài để trong `js/vendor/`: `cat-phong.js` chỉ quét `js/*.js` cấp một nên không phình phông.
     - Đổi bản web-vitals: `npm pack web-vitals`, chép `dist/web-vitals.attribution.iife.js` + LICENSE, đối chiếu lại tên trường
       attribution trong README (các bản lớn từng đổi tên).
     - GA4 chỉ cắt báo cáo theo tham số đã đăng ký ở Quản trị → Định nghĩa tuỳ chỉnh, và chỉ tính từ lúc đăng ký.
     - Kiểm cục bộ: `plans/cong-cu-do-hieu-nang/do-rum.js` (chặn domain pixel, bắt lệnh gtag qua dataLayer). ⚠️ Runtime binding
       của CDP KHÔNG kịp gửi lúc trang unload — số gửi khi rời trang phải ghi `localStorage` rồi đọc ở URL cùng origin (đã tưởng
       nhầm là lỗi code 15/09).
   - **CrUX thật 15/09** (cửa sổ 17/08–13/09): điện thoại LCP 1.897ms · **INP 264ms** · CLS 0,06 · TTFB 1.046ms → trượt INP;
     máy tính LCP 870ms · INP 104ms · **CLS 0,12** · TTFB 336ms → trượt CLS. 27 URL sitemap đều KHÔNG có số riêng (chỉ có origin).
   - ⚠️ **CLS desktop 0,12 là lỗi ĐÃ SỬA, đừng săn lại.** A/B bằng `plans/cong-cu-do-hieu-nang/do-cls-desktop.js` (1366×768, mạng
     chậm, cuộn + rê chuột), bản `9d0470c9` trước đợt sửa ↔ bản hiện tại: menu 0,1999 ↔ 0 · blog 0,9327 ↔ 0 · đường đi 0,1754 ↔ 0 ·
     trang chủ 0,0021 ↔ 0,0043. Chính là bug #28 (CSS async về → cả trang xếp lại), xảy ra cả trên máy tính. Số CrUX tự giảm khi
     cửa sổ 28 ngày trượt qua 14/09. Trên máy tính cuộn và rê chuột KHÔNG tính là "input" → rule `:hover` đổi padding/gap và nav
     co lại khi cuộn đều cộng vào CLS; đã đo: rê chuột 0 cú xô, nav co 0,0002 — không đáng sửa.
   - TTFB đo từ máy làm việc 15/09: 0,26–0,31s khi kết nối sẵn, 0,51–0,63s lượt đầu (gồm DNS+TCP+TLS), Fastly SIN `HIT` — khác xa
     p75 khách mobile 1.046ms; số chẩn đoán, không tính CWV.
   - Search Console: 0 mail về Core Web Vitals trong 120 ngày (rà Gmail 15/09). Báo cáo CWV trong GSC chỉ sếp xem được.
   → Máy canh **R8u**: bundle có web-vitals + send_to GA4 · vân tay trong lazy-tracking khớp file thật · không trang nào nạp thẳng.

46. **Trang Blog: ảnh thẻ bài đầu lọt màn đầu → LCP 19,9 s trên 4G chậm** (tìm ra 26/09/2026, lỗi do đợt sửa #45 gây ra).
   Mục sửa A10 bỏ khoảng trống thừa giữa breadcrumb và hero → cả trang nhích lên ~100px, đỉnh ảnh thẻ đầu từ 869px lên 642px ở
   412×823, tức lọt vào màn đầu và thành phần tử LCP (67.000px² > h1 22.700px²). Ảnh đó do `js/blog-renderer.js` chèn SAU khi JS chạy
   và để `loading="lazy"` → trên 4G chậm tải xong lúc ~19,9 s. Công cụ đo chờ 12 s nên lần đo đầu KHÔNG thấy (chỉ ghi h1 1,6 s) —
   ⚠️ **đo LCP trang có ảnh do JS chèn phải chờ ≥ 20 s** (`CHO=20000` cho `fcp-ab.js`) và in cả chuỗi ứng viên (`CHI_TIET=1`).
   → Sửa: thẻ đầu `eager` + `fetchPriority="high"` (blog-renderer.js), và `generate-blog-pages.js` sinh `<link rel="preload" as="image"
   fetchpriority="high" imagesrcset imagesizes>` cho ảnh bài đứng đầu danh sách vào mốc `ANH_THE_DAU` trong `<head>` blog.html.
   ⚠️ **srcset + sizes của preload PHẢI trùng từng chữ với `buildBlogCard()`** — lệch là trình duyệt tải ảnh hai lần. Đổi lưới
   `.blog-grid` / chuỗi sizes thì sửa cả hai nơi (cộng `SIZES_THE_BAI`, xem #32).
   Sau sửa (Chrome thật, 4G chậm + CPU 4×, 5 lượt, chờ 20 s): LCP 19,9 s → **2,47 s** (phần tử LCP nay là ảnh thẻ đầu; bản trước #45
   là h1 1,8 s); ảnh tải MỘT lần, bắt đầu từ giây 0,02.
