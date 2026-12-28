# Phông đã cắt nhỏ và phông lót

> Đọc trước khi đổi phông, bộ ký tự, `@font-face`, preload phông.
> Tách nguyên văn từ `CLAUDE.md` ngày 24/12/2026. «#N» / «bug #N» trong mã nguồn là số mục ở đây (tra tệp: `README.md`).

## Phông đã cắt nhỏ — bản gốc nằm ở `assets/fonts/_goc/`
`scripts/cat-phong.js` (bundle-js.js gọi sẵn, chạy CUỐI cùng) cắt 8 file .woff2
xuống đúng những ký tự site thật sự dùng: **160,2 KB → 109,0 KB** (15/12/2026 đổi Inter → Be Vietnam Pro: 114,6 → **109,2 KB**, #62). Bộ ký tự gom
từ chính nội dung — mọi trang .html + cả 2 ngôn ngữ trong `data/translations.js`
— nên thêm chữ mới rồi build lại là tự khớp.
- ⚠️ **Luôn cắt TỪ `_goc/`, không bao giờ cắt từ file đã cắt.** Cắt lại từ bản đã
  cắt thì glyph đã bỏ mất vĩnh viễn. Đừng xoá thư mục `_goc`.
- ⚠️ **Phải giữ dấu cách (mã 32) và no-break space (160) trong bộ ký tự.** Bản đầu
  lọc `> 32` để bỏ ký tự điều khiển, mà 32 chính là dấu cách → phông không có
  glyph khoảng trắng. `kiem-phong-lot.js` bắt được ngay: bề rộng "Trạm Dừng Chill"
  tụt 324px → 297px và size-adjust lệch 82,92% → 81,97%.
- Cắt glyph **KHÔNG** đổi số đo glyph còn lại — đã kiểm bằng thí nghiệm: cắt với
  tập ký tự cực rộng cho ra đúng 82,92% và 324px như bản gốc. Nên bộ số size-adjust
  của phông lót vẫn đúng nguyên, **không sinh CLS**. Khác hẳn phương án "hoãn tải
  phông" — cái đó dời thời điểm swap và có thể làm CLS của khách thật tệ đi, nên
  đã bị loại.
- `.gitignore` chặn `package.json`, nên máy vừa clone sẽ không có `subset-font`.
  Script tự bỏ qua bước cắt trong trường hợp đó (phông đã cắt nằm sẵn trong git).
  Cài lại: `npm install --save-dev subset-font`
- ⚠️ **Bộ ký tự phải gom cả: entity đã giải mã (`&times;` → ×), `content:"−"`
  trong CSS, chữ JS gán lúc chạy (✓/✗ của toast), thuộc tính placeholder/value.**
  Bản đầu chỉ quét chữ giữa các thẻ HTML nên dấu − (FAQ) và × (đóng lightbox)
  rơi về Arial — rà soát 02/09/2026 bắt được. cat-phong.js nay quét thô cả
  css/ + js/ + components/ kèm giải mã escape.
- ⚠️ **Chú thích tiếng Việt trong `css/` `js/` `components/` CŨNG lọt vào bộ ký tự.**
  `cat-phong.js` cố ý quét thô để không sót chữ JS gán lúc chạy, nên nó không phân
  biệt được chú thích với nội dung thật. Hệ quả: viết comment có dấu là phông subset
  nhích lên vài chục byte, và `git status` hiện 4 file .woff2 đổi sau khi build —
  **đó là bình thường, cứ commit kèm**, đừng tưởng build hỏng. Chỉ đáng bận tâm nếu
  chú thích mang ký tự lạ (×, −, emoji) mà nội dung site không hề dùng.
- **Sau khi đổi phông hay đổi nhiều chữ → chạy `node scripts/kiem-phong-lot.js`.**

## Phông lót chống CLS — sửa thì sửa cả 6 chỗ
`css/style.css` khai 3 `@font-face` tên `*Fallback` (Be Vietnam Pro — Inter tới 15/12/2026, #62 / Dancing Script /
Playfair) trỏ vào phông máy sẵn có kèm `size-adjust`, để lúc phông thật chưa về
chữ vẫn chiếm đúng bề rộng → **không đổi số dòng → không nhảy layout**.
Đây mới là thứ chữa CLS; tự chứa phông (31/07) chỉ bỏ được chặng gstatic.
- Cả 3 khối này **được chép vào critical CSS inline** của `index/menu/blog/404/
  duong-di/chinh-sach-du-lieu/tuyen-dung` (7 file từ 28/12/2026, #65) — vì lúc dễ nhảy nhất là lúc CSS async chưa về. Sửa `style.css` mà
  quên 6 file kia là công cốc. (13/09–21/10/2026 có thêm file thứ 6 là trang tác giả, nay đã gỡ.)
- Bộ số **không được tự nghĩ**: tính từ bảng `cmap`+`hmtx` trong chính file
  `.woff2`, cân theo tần suất ký tự thật của trang (tiếng Việt lệch hẳn tiếng Anh).
- Đổi phông / đổi subset / đổi nhiều chữ hero → chạy `node scripts/kiem-phong-lot.js`
  (chạy tay, cần Arial+Georgia của Windows, KHÔNG nằm trong build).
- Cùng 7 file đó còn giữ rule **dựng chữ nhanh** (mốc `CHU-NHANH`, tắt kerning + ligature — bug #24).
  Gỡ hay đổi rule trong `style.css` thì đổi cả 7 bản inline, không thì chữ phông lót bị dựng lại lúc
  CSS async về. R8q canh.

## Lỗi đã sửa — đừng làm lại

5. **4 thẻ `preload` phông nằm TRONG `<noscript>`** → với mọi khách có JS chúng
   không chạy, tức preload chưa từng hoạt động dù nhìn HTML tưởng có. Phông chỉ
   được phát hiện sau khi `style.min.css` (tải async) về nên đổi phông xảy ra rất
   muộn → hero xô chỗ, CLS 0,269 suốt từ 31/07 tới 29/08/2026. Cái `<noscript>` đó
   vốn chỉ để bọc thẻ `<link rel=stylesheet>` dự phòng, thẻ preload bị dính vào sau.
   → Sửa 29/08/2026: đưa preload ra ngoài, và chỉ giữ Dancing Script (31 KB) —
   preload thêm Inter 58 KB sẽ giành băng thông với ảnh hero (phần tử LCP).

18. **Dòng đánh giá hero tự xuống hàng khác nhau giữa phông lót và phông thật** (13/09/2026) →
   `.hero-content` xô **0,013 mọi lượt tải** trên mobile. Ở khung ~412px ô chữ còn ~272px, chuỗi
   "4.8/5 · 7.060 đánh giá Google · 13M+ views viral" đo bằng Inter thật ~282px (2 dòng), Arial lót
   vừa 1 dòng → phông về là `.hero-trust` cao 35 → 54px. Sửa: ≤480px ép đúng 2 dòng bằng
   `.trust-line{display:block}` (sửa cả `CRIT-MOBILE`). `kiem-phong-lot.js` nay kiểm thêm 2 dòng này
   với ô hẹp nhất 196px — trước đó chỉ kiểm H1, địa chỉ, mô tả nên lọt.
   Đo bằng Chrome DevTools Protocol (layout-shift sources, script ở scratchpad, không vào repo):
   CLS 0,024–0,031 → **0,0005–0,0007** sau khi sửa cả #17 lẫn #18, kể cả khi giữ CSS lại 4 giây.
   ⚠️ **Đừng sửa theo một lượt PageSpeed đơn lẻ.** Lượt 13/09 16:21 báo CLS 0,287, nhưng 6 lượt đo
   khác (Lighthouse 13.4.1 cục bộ, bóp mạng thật, CDP giữ CSS) đều ≤ 0,031. Cùng lượt đó có ~90
   request `pubads.g.doubleclick.net/gampad/ads` + `playstream.media` mà site không hề gọi (HTML live
   trùng git từng byte, lượt đo cục bộ không có) → lượt đo bị nhiễu.

27. **Phông tự chứa mang vân tay `?v=`** (14/09/2026) — điều kiện bắt buộc trước khi cho trình duyệt giữ bộ nhớ đệm dài
   (Google đòi ≥ 30 ngày cho font/ảnh/script/style; GitHub Pages ép 10 phút, muốn đổi phải đặt Cloudflare phía trước).
   `cat-phong.js` viết lại 8 file phông mỗi khi bộ ký tự site đổi mà tên file giữ nguyên → không vân tay thì khách cũ
   giữ bản thiếu glyph. Hàm dùng chung `ganVanTayPhong()` trong `scripts/van-tay.js`, gọi ở 3 nơi:
   `toi-uu-tai-trang.js` (bước 0: `dist/*.css` TRƯỚC khi băm CSS · bước 4: thẻ preload + @font-face inline của mọi
   trang tĩnh) · `generate-blog-pages.js` (preload trong 141 bài) · `bundle-js.js` chạy lại toi-uu + cap-nhat-sw SAU
   `cat-phong.js` (phông vừa đổi thì vân tay CSS/sw.js phải đổi theo).
   ⚠️ Preload và `url()` trong CSS **phải cùng `?v=`** — lệch là trình duyệt coi hai URL khác nhau, tải phông hai lần.
   Máy canh **R8t** (602 chỗ gọi). `css/style.css` gốc KHÔNG mang `?v=` (chỉ bản `dist/`); template bài cũng không.
