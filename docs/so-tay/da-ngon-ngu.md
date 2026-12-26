# Trang nước ngoài, bản dịch, hreflang

> Đọc trước khi sửa trang `/en/ /zh/ /ko/ /ja/ /ru/ /th/`, từ điển dịch, ô chọn ngôn ngữ, hreflang.
> Tách nguyên văn từ `CLAUDE.md` ngày 24/12/2026. «#N» / «bug #N» trong mã nguồn là số mục ở đây (tra tệp: `README.md`).

## hreflang — CHỈ khai trong sitemap.xml
Rà 13/09/2026 theo tài liệu Google (localized-versions): 2 bài tiếng Anh khai
`hreflang="en"` trong HTML nhưng sitemap khai `"vi"` cho chính URL đó (generator ghi
cứng) — hai nguồn đá nhau đúng ở 2 trang dành cho khách nước ngoài. 123 bài noindex
còn khai hreflang trỏ chính nó trong khi canonical trỏ bài khác.
- Nay chỉ còn MỘT nguồn: `sitemapUrl()` trong `generate-blog-pages.js`, mã theo `_lang`
  của bài. Google coi HTML / HTTP header / sitemap là tương đương, dùng nhiều cách
  "no benefit". **Đừng thêm `<link rel="alternate" hreflang>` vào HTML** — R13d chặn.
- ~~Chưa trang nào có bản dịch ở URL riêng~~ → **từ 21/10/2026 có trang dịch sẵn 6 thứ tiếng** (mục "Đa ngôn ngữ"
  ngay dưới). Cụm hreflang HAI CHIỀU (vi + en + zh-Hans + ko + ja + ru + th, x-default = bản tiếng Anh) do
  `boSungSitemap()` trong `scripts/dich-trang.js` khai — `generate-blog-pages.js` vẫn ghi sitemap tiếng gốc trước, rồi
  gọi dich-trang.js khai cụm + thêm URL trang dịch. Hai nơi cùng chạy một hàm nên ra cùng kết quả.
- R13d: không hreflang trong HTML · URL tự khai chính nó, mã khớp `<html lang>` · mọi URL
  trong cụm phải nằm trong sitemap (index được, canonical chính nó) · liên kết hai chiều.

## Nút đặt bàn trên bài tiếng Anh — `bookHref` (21/10/2026)
Trang chủ LUÔN mở tiếng Việt (`js/i18n.js` chỉ đọc `localStorage`, không đọc `?lang=`), nên nút
Book trỏ `/#booking` đưa khách nước ngoài vào form tiếng Việt. 3 nút trong `templates/blog-post.html`
(menu · khối cuối bài · thanh dính đáy) đọc `{{BOOK_HREF}}`: pillar khai `bookHref` trong
`data/blog-seo.js` thì trỏ về đó, bài khác giữ `/#booking`. Chân trang KHÔNG đổi (generate-footer sinh).
- Đang dùng: `da-lat-restaurant-train-view-en` (URL cuối của QC Google tiếng Anh từ 26/10) →
  `#how-to-book-a-table` = mục đặt bàn qua Messenger `m.me/tiemnuongtramdungchill` · TikTok · gọi.
  ⚠️ id do `themMucLuc()` sinh từ chữ tiêu đề: đổi chữ `<h2>How to book a table</h2>` là đổi id → sửa `bookHref` theo.
- Giờ KHÔNG nhận đặt: sếp chốt 21/10/2026 giữ **17:30–19:00** như web tiếng Việt.
- GA4/pixel không đếm bấm `m.me` (bộ nghe chung trong `js/utils.js` chỉ bắt tel / zalo.me / facebook.com).
- R8d (`seo-geo-verify.js`) coi `m.me` là kênh của quán, không phải nguồn trích.
- Từ 21/10/2026 có trang dịch sẵn `/en/` (mục "Đa ngôn ngữ" ngay dưới): bài gốc tiếng Anh KHÔNG khai `bookHref` thì
  `suaBaiGocTiengAnh()` đổi `/#booking` → `/en/#booking` (form tiếng Anh). Mục "How to book" của bài này ghi số gọi "dùng được
  cả WhatsApp" (sếp chốt trang nước ngoài dùng WhatsApp thay Zalo — R33 mục (h) chặn chữ "Zalo" trên bài gốc tiếng Anh).

## Đa ngôn ngữ — trang DỊCH SẴN 6 thứ tiếng (21/10/2026)
Sếp Tuấn: *"chế độ chuyển ngôn ngữ là bài viết được dịch sẵn chứ không phải Google dịch, nhiều ngôn ngữ lên"*.
Chốt: **en · zh (giản thể) · ko · ja · ru · th**, dịch **toàn bộ 25 URL đang index** (123 bài noindex không dịch).
Trước đó: nút EN đổi chữ giao diện bằng JS trên cùng URL ở 5 trang, Google chỉ thấy tiếng Việt, bài blog không dịch.
- **Mỗi thứ tiếng một thư mục**: `/en/`, `/zh/`… chép cấu trúc trang gốc (`/en/menu.html`, `/zh/blog/hen-ho-da-lat.html`).
  2 bài viết GỐC tiếng Anh (`blog/da-lat-cho-nguoi-nuoc-ngoai.html`, `blog/da-lat-restaurant-train-view-en.html`) không
  có bản `/en/` — 5 thứ tiếng còn lại dịch từ tiếng Anh.
- **Bài gốc tiếng Anh ở `/blog/` (3 bài, kể cả `sunset-bbq-da-lat-guide` noindex) cũng là trang cho khách nước ngoài**
  nhưng do generate-blog-pages.js dựng bằng khuôn bài Việt → `suaBaiGocTiengAnh()` trong dich-trang.js sửa tại chỗ sau
  mỗi lượt build: link nội bộ trỏ bản `/en/` (nav, breadcrumb, thẻ gợi ý, nút đặt bàn), liên hệ WhatsApp + `+84`.
  Câu trong dữ liệu (`blog-seo.js`) đã đổi Zalo → WhatsApp 21/10/2026. ⚠️ Vì file đó vừa bị sửa vừa là CÂU NGUỒN cho 5
  thứ tiếng, `chuanBiNguon()` áp cùng `lienHeNuocNgoai()` trước khi tách câu — bỏ bước đó là khoá câu đổi qua lại giữa
  hai lượt build và bản dịch "mất". `vietLaiUrl()` coi link `/en/x` như trỏ trang nguồn `x`.
- **Máy sinh: `scripts/dich-trang.js`** (bundle-js.js gọi 2 lần — trước cắt phông và cuối build; generate-blog-pages.js
  gọi cuối). Trang dịch = trang gốc ĐÃ BUILD (đủ nav, footer, vân tay, critical CSS) + thay chữ theo từ điển. Nên sửa
  giao diện/chữ tiếng Việt xong chỉ cần build lại. **ĐỪNG sửa tay file trong `en/ zh/ ko/ ja/ ru/ th/`** — mất ở lần build sau.
- **Từ điển: `data/ban-dich/<mã>.json`** — khoá = câu gốc đã chuẩn hoá, thẻ nội dòng thay bằng chỗ giữ chỗ `<a1>…</a1>`,
  `<strong2>…</strong2>`, `<img3/>` (máy trả lại href/class từ bản gốc, người dịch không làm gãy link được).
  Bộ tách câu: `scripts/dich/phan-tich.js` (tự viết, không thư viện — package.json bị gitignore). Câu chỉ khác chữ số
  ("Cập nhật 19/10/2026", "7.344 đánh giá") **tự suy** từ bản dịch cũ, không phải dịch lại khi đổi số đánh giá/ngày.
- **Sửa chữ tiếng Việt → câu đó thành "thiếu" ở 6 thứ tiếng.** Trang dịch đã có thì vẫn sinh lại (câu thiếu tạm lấy
  tiếng Anh) và **R33 báo đỏ** tới khi dịch xong. Quy trình:
  `node scripts/dich-trang.js --bao-cao` → `--xuat <mã> plans/ban-dich` → dịch file `<mã>-NN.json` thành `<mã>-NN.dich.json`
  (`{ "id": "bản dịch" }`) → `--kiem <file> <mã>` (0 lỗi) → `--nap <file> <mã>` → build lại.
  Chuẩn dịch + bảng thuật ngữ + tên món: **`data/ban-dich/HUONG-DAN.md`**. Bộ kiểm: `scripts/dich/kiem-ban-dich.js`
  (chỗ giữ chỗ, chữ số — "0989.765.070" và "+84 989 765 070" tính là một số, từ cấm "duy nhất / số một" 6 thứ tiếng,
  setup không hoa tươi / nến).
- **Soát thống nhất thuật ngữ** (21/10/2026 đã làm đủ 6 thứ tiếng — mỗi phần một người dịch nên cùng một món có 3–4 cách
  gọi): `node scripts/dich/xuat-soat.js <mã> [--tru <file soát cũ>] [--ten <tên>]` xuất câu có tên món / dãy bàn / câu xác
  nhận… (khớp KHÔNG phân biệt hoa thường; bản đầu phân biệt nên sót "Bò Tảng", "lẩu gà lá é"); người soát nộp
  `soat-<mã>.dich.json` chỉ gồm câu sửa → `--nap`. File đã nạp cất trong `plans/ban-dich/da-nap/` (gitignore).
- **Meta description có bản rút gọn riêng**: khoá `@meta <câu gốc>` trong từ điển được ưu tiên cho thẻ description /
  og:description / twitter:description. Câu gốc ~160 ký tự Việt dịch ra tiếng Anh/Nga thành 175–220 ký tự (vượt khung
  R19), mà 18/19 câu đó CŨNG là đoạn mở đầu bài → rút bản dịch chung là cắt luôn đoạn văn. Không có `@meta` thì dùng
  bản thường. Nhớ số `0989.765.070` sẽ thành `+84 989 765 070` (+3 ký tự) sau khi sinh trang.
- **Nhãn nút trên trang dịch phải vừa MỘT dòng ở màn 360px** — bản Nga/Nhật đầu tiên ("Забронировать столик для охоты за
  поездом") xuống 2 dòng, đẩy nút đặt bàn ra khỏi màn đầu. `css/dip-landing.css` có 2 rule riêng cho
  `html:not([lang="vi"])`: ≤480px dòng giá `.dip-pricing-range` 1,45rem / `.dip-pricing-mid` 2rem (đơn vị "越南盾",
  "донгов", "ดอง" dài hơn "đ" → tràn mép 14–25px) · ≤400px h1 hero 1,7rem (h1 dịch dài hơn → nút đặt bàn khuất màn đầu
  iPhone mini). Rà 21/10/2026: 24 trang dịp dịch × 5 máy, 0 tràn mép, 0 nút khuất (trừ iPhone SE đời 1 — bản Việt cũng khuất).
- **Luật nội dung khác bản Việt** (sếp chốt 21/10/2026): trang nước ngoài dùng **WhatsApp cùng số 0989.765.070** thay Zalo
  (link Zalo của quán — Zalo OA (#60) lẫn số cũ — tự đổi `wa.me/84989765070`; chữ "Zalo" người dịch đổi); quán **trả lời bằng tiếng
  Anh** trong 15 phút, trong giờ mở cửa (khách bấm Gửi trong WhatsApp trước, #61); số gọi hiện `+84 989 765 070` + `tel:+84989765070`; tin nhắn WhatsApp gửi quán
  luôn tiếng Anh (`LUON_TIENG_ANH` trong `scripts/ngon-ngu.js`); địa chỉ: tiếng Anh viết không dấu, thứ tiếng khác giữ
  nguyên tiếng Việt (đưa tài xế xem). Form đặt bàn nhận số quốc tế 8–15 chữ số; ghi chú gửi quán có tiền tố `[EN]`, `[ZH]`…
- **Không dịch**: thực thể dùng chung `Restaurant/Organization/WebSite` trong JSON-LD (một `@id` duy nhất — bug #11) giữ
  y bản Việt; tên quán `Tiệm Nướng Trạm Dừng Chill`; pixel (`content_name` giữ tiếng Việt cho báo cáo gộp).
- **Ô chọn ngôn ngữ** `<details class="chon-ngon-ngu">` (mốc `NGON-NGU:START/END`, máy điền link theo từng trang, có trên
  mọi trang kể cả bài noindex → trỏ trang chủ các tiếng). Nằm trong `<nav>` nên dấu vân lastmod không tính. Nút vẫn mang
  class `.lang-toggle` (critical CSS trang chủ có sẵn); thứ tiếng chưa có trang nào thì không hiện.
- **JS lúc chạy**: ngôn ngữ = `<html lang>` của trang (`maNgonNgu()` trong utils.js), không còn localStorage `lang`.
  Chữ JS gán lúc chạy lấy từ `dist/chu-<mã>.js` (sinh từ `data/translations.js` vi + từ điển — chỉ các khoá JS thật sự
  đọc, `KHOA_CHAY`). Trang Blog dịch đọc `dist/bai-viet-<mã>.js`. **Thêm chữ JS mới → thêm khoá vào translations.js
  (vi + en) và gọi `t('khoá', 'mặc định')`**, đừng viết chuỗi tiếng Việt cứng (trang dịch sẽ hiện tiếng Việt).
- **Phông**: Inter/Playfair/Dancing Script chỉ có Latin + Việt → chữ Hán/Hàn/Thái dùng phông máy; `cssPhong()` trong
  ngon-ngu.js chèn `:root:lang(zh){--font-body:…}` (đúng phông theo tiếng: cùng chữ Hán, Trung và Nhật vẽ khác nhau).
  Chữ Hán/Hàn/Thái/Kirin lọt vào bộ quét của cat-phong.js KHÔNG làm phông đổi (phông không có glyph đó) — nhưng chữ
  Latin lạ trong bản dịch (é, ’, «») thì có.
- **Ngày sửa**: trang dịch MANG ngày của trang gốc. `cap-nhat-lastmod.js` không lấy dấu vân trang dịch; trang gốc đổi
  ngày thì mọi bản dịch đổi theo + báo IndexNow cùng lượt.
- Thử bộ sinh khi chưa có bản dịch: `DICH_GIA=1 node scripts/dich-trang.js` (bọc câu gốc trong «») — **xong phải xoá
  `en/ zh/ ko/ ja/ ru/ th/` + `dist/chu-*.js` + `dist/bai-viet-*.js` rồi chạy lại không biến**.
- Máy canh **R33**: đủ câu · bản dịch qua bộ kiểm · khuôn trang (lang, canonical, og, chu-<mã>.js đúng vân tay, ô chọn
  ngôn ngữ) · 0 link Zalo + 0 chữ "Zalo" + tel:+84 (icon chữ "Zalo" ở footer cũng phải thành icon WhatsApp) · không đoạn
  chữ nào quá nửa là tiếng Việt (đo theo CHỮ CÁI từng đoạn — bản đầu đo tỉ lệ cả trang thì báo nhầm tên món "bánh căn",
  địa danh "Cầu Đất" và trang chữ Hán; chữ trong ngoặc sau bản dịch là cố ý) · link nội bộ tuyệt đối, trỏ bản dịch cùng
  tiếng · số trang dịch trong sitemap = trên đĩa · (h) bài gốc tiếng Anh: không Zalo, số +84, link trỏ `/en/`.
  R19 (meta description) đo theo khung từng tiếng (zh/ja 35–90 ký tự…), R7e (video) + R19 so trùng trong CÙNG thứ tiếng,
  R31 tính đoạn mùa riêng từng tiếng. R8m nhận "cùng chủ" ở 6 thứ tiếng (trang dịch soi cả 80 ký tự TRƯỚC link — tiếng
  Trung/Nhật/Hàn/Thái đặt cụm đó trước tên quán). R18 + R24 nhận link `/en/` trên bài gốc tiếng Anh.
  `check-facts.js` (21/10/2026): điểm aggregateRating chỉ xét khi khoá "…Rating" gần nhất là aggregateRating — JSON-LD
  trang dịch in giãn dòng nên điểm 5 của review lẻ từng bị báo nhầm. `generate-menu.js` ghi cứng "Hơn 70 món" (trước tự
  tính "hơn 80 món" từ 81 món, lệch chữ trên trang + lệch quy ước, build còn ghi đè chỗ sửa tay).

63. **Bản /en/ mất sạch link tới 2 bài viết gốc tiếng Anh** (17/12/2026, lộ ra khi chấm Lighthouse "Agentic Browsing" theo bộ claude-seo.md).
   `vietLaiUrl()` trong dich-trang.js gỡ thẻ `<a>` khi trang đích chưa có bản dịch; hai bài `da-lat-restaurant-train-view-en` (trang đích
   QC Google tiếng Anh) + `da-lat-cho-nguoi-nuoc-ngoai` không có bản /en/ vì VỐN là tiếng Anh → 0 link trên cả bản /en/ (8 chỗ / 6 trang, các
   thứ tiếng khác đủ), từ 21/10. Dấu hiệu nhìn thấy: mục Cẩm nang trang chủ /en/ có một dòng chữ nâu trên nền tối (1,39:1) vì màu chỉ khai
   cho `<a>`. → Trang gốc cùng thứ tiếng thì trỏ thẳng `/blog/…`. Máy canh: **R33 mục (i)** (đã chạy trên bản hỏng, bắt đủ 8).
   - Ô ảnh gallery trang chủ đổi `<figure>/<figcaption>` → `<div>`: chuẩn ARIA không cho `<figure>` mang `role="button"` mà gallery.js gắn
     (trượt `agent-accessibility-tree`). Bố cục 6/6 ô y hệt. ⚠️ Thêm phần tử bấm được thì đừng gắn role="button" lên `<figure>`.
   - Khuôn bài blog còn 2 chỗ ghi cứng #7D7160 (nhãn "Bài trước/tiếp", dòng ký tên) → 4,3:1 trên nền sương của #62; nay #6E6253 =
     `--text-muted`. Đổi màu nền/chữ chung thì grep cả mã màu ghi cứng trong `templates/blog-post.html`.
   - Đo sau sửa (Lighthouse 13.8.0, bản cục bộ, 10 trang): agentic 3/3 + trợ năng đủ điểm ở cả 10.
   - **Quét trợ năng CẢ site** (sếp "fix tiếp" cùng ngày): `plans/cong-cu-do-hieu-nang/quet-axe2.js` (gitignore) chạy axe-core trên 217 trang ×
     412/1366px. Lighthouse 10 trang ĐỦ ĐIỂM mà vẫn lọt 6 loại lỗi (nó bỏ qua luật best-practice, chỉ chấm trang đại diện). Đã sửa hết, lượt cuối
     434/434 sạch:
     · cụm nút nổi `#fabOptions` nằm ngoài mọi vùng → `role="region"` ·
     · `aria-label` không chứa chữ đang hiện (ô chọn ngôn ngữ, thẻ tàu trang chủ, link đánh giá cuối bài, nút gọi tiếng Hàn): người điều khiển bằng
       giọng nói đọc đúng chữ trên nút mà máy không nhận. ⚠️ **Nút đã có chữ thì đừng thêm `aria-label`; buộc phải thêm thì chép nguyên chữ đang
       hiện vào trong nó**, ở cả bản dịch ·
     · `<nav>` bài trước/sau trùng loại với nav chính, không tên → `aria-label` (khoá `prevNext` trong `ui()` của generate-blog-pages.js) ·
     · màu ghi cứng ở trang chính sách (`.cap-nhat`) và trang săn tàu (#8C6F23) thiếu tương phản trên nền sương (#62) → dùng biến ·
     · link trong câu trả lời FAQ trang chủ sát màu chữ, không gạch chân (#43) → đậm 600.
   - ⚠️ **`git fetch` TRƯỚC khi sửa hàng loạt và trước khi xin push.** Đợt này bản trong máy trễ 7 commit (PR #37–#40 làm ở phiên khác), trùng 343
     file máy sinh. Cách gộp: bỏ `?v=` ở cả ba bản rồi `git merge-file`, còn đúng 1 xung đột thật (số thứ tự mục trong file này), build lại,
     đối chiếu từng dòng thêm của cả hai bên.
