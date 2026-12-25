# Schema, meta, sitemap, lập chỉ mục, AI Search

> Đọc trước khi đụng JSON-LD, title / meta, heading, sitemap, ngày sửa, trang tác giả. Số Search Console: `docs/search-console.md`.
> Tách nguyên văn từ `CLAUDE.md` ngày 24/12/2026. «#N» / «bug #N» trong mã nguồn là số mục ở đây (tra tệp: `README.md`).

## Trang tác giả — ĐÃ GỠ 21/10/2026 (cơ chế vẫn còn trong generator)
⚠️ **Sếp Tuấn bỏ tên người khỏi web (21/10/2026)** → không bài nào khai `author`, thư mục `tac-gia/` đã xoá,
mọi bài ký "Đội ngũ Trạm Dừng Chill" + schema author = Restaurant. Phần dưới chỉ để hiểu code còn lại trong
`generate-blog-pages.js` — **đừng dựng lại trang tác giả** trừ khi sếp bảo.
Trước đó `tac-gia/<slug>.html` (thêm 13/09/2026) là `author.url` của mọi bài có `author` trong
`data/blog-seo.js` (Google khuyến nghị author.url = "trang định danh duy nhất tác giả").
- **Vỏ trang** (head, CSS, pixel, lời mời ghé quán) viết tay theo khuôn `duong-di/`.
  Nav/footer do `generate-nav.js` + `generate-footer.js` nướng (tự nhận mọi file trong `tac-gia/`).
- **Hai vùng có mốc do `generate-blog-pages.js` ghi đè**: `TAC_GIA_JSONLD` (ProfilePage +
  BreadcrumbList) và `TAC_GIA_NOI_DUNG` (breadcrumb + tên/vai trò + thẻ bài). Sửa tay là mất.
- Generator đổi tên → slug (tên có dấu / không dấu ra cùng một slug); **có file
  `tac-gia/<slug>.html` thì mới gắn**: Person trong BlogPosting thêm `@id` + `url`, byline
  thành link `rel="author"`, trang vào sitemap. Chưa có file thì bài giữ nguyên như cũ —
  máy KHÔNG tự đẻ trang. Thêm tác giả mới = chép vỏ trang đổi tên file rồi chạy build.
- ⚠️ **ProfilePage KHÔNG khai `dateModified`**: `cap-nhat-lastmod.js` ghi đè mọi
  `dateModified` của trang trong sitemap, generator mà cũng ghi là hai máy giật ngày qua lại
  (loại lỗi R13b canh). Ngày tạo nằm ngay trong mốc `TAC_GIA_JSONLD:START ngayTao=…`.
- ⚠️ **Tiểu sử KHÔNG tự viết.** Trang chỉ có tên, vai trò (từ blog-seo.js) và bài có thật.
  Sếp gửi vài dòng tiểu sử thật thì thêm vào vỏ trang (ngoài vùng mốc).
- Critical CSS của trang chép từ `duong-di/` → sửa phông lót trong `style.css` thì sửa cả
  file này (`kiem-phong-lot.js` đã soi nó).
- Máy canh: R7e mục (h) ProfilePage có mainEntity + name; mục (i) mọi `author.url` phải
  trỏ trang có thật và `@id` khớp ProfilePage trên trang đó.
- Crawl budget hẹp (~0,9 request khám phá/ngày, xem memory crawl budget) và trang chỉ có
  link từ byline blog → Google crawl chậm là bình thường; muốn nhanh thì Yêu cầu lập chỉ mục.

## Lỗi đã sửa — đừng làm lại

11. **Schema: quán chỉ có MỘT thực thể, `@id` là `https://tramdungchill.vn/#restaurant`.**
   Rà 12/09/2026 thấy 4 trang dịp, 141 bài blog và 3 khối VideoObject ở trang chủ
   đều dựng node mang tên quán mà **không có `@id`** → với Google đó là nhiều doanh
   nghiệp trùng tên, không phải một. Địa chỉ trang dịp còn thiếu "Phường Xuân Trường"
   + mã bưu chính, logo blog.html là `favicon-180` trong khi trang chủ khai
   `favicon-512` — hai giá trị cho **cùng một `@id`**.
   → Mọi node `Restaurant`/`Organization` mang tên quán **phải** có `@id` đó; định
   nghĩa đầy đủ chỉ nằm ở `index.html`, nơi khác chỉ tham chiếu. Trong
   `generate-blog-pages.js` dùng hàm `QUAN()`, đừng viết node mới.

12. **Schema KHÔNG sinh bằng JS lúc chạy — `js/schema-generator.js` đã xoá.**
   File đó viết từ hồi blog.html chưa có JSON-LD tĩnh nên inject một node `Blog`;
   sau này blog.html được thêm node `Blog` inline mà không ai tắt phần inject →
   **2 node `Blog` cho cùng 1 trang**, bản JS lại không `@id`. Chạy thật trong
   production suốt thời gian đó, không phải code chết.
   Dọn 12/09/2026: xoá `js/schema-generator.js`, bỏ khỏi `COMMON_FILES` trong
   `bundle-js.js`, bỏ lời gọi trong `js/app.js`, bỏ thẻ tải `data/schema-data.js`
   ở index/menu/blog và bỏ nó khỏi precache trong `cap-nhat-sw.js`.
   → `dist/common.min.js` **30,1 KB → 25,7 KB**, cộng 5,8 KB + 1 request nữa
   không còn phải tải.
   ⚠️ **`data/schema-data.js` vẫn phải GIỮ trên đĩa** — `generate-menu.js` và
   `check-facts.js` đọc nó bằng Node lúc build. Nó chỉ thôi là tài sản của trình
   duyệt, không phải file thừa.
   ⚠️ **Có HAI đường inject, không phải một.** Ngày 12/09 gỡ `schema-generator.js`
   xong vẫn sót `js/blog-renderer.js`: nó chèn **18 node BlogPosting** trên
   blog.html, mỗi bài một node — trùng với BlogPosting thật của từng trang bài, lại
   thiếu `@id`, khai logo `favicon-180` (chuẩn là 512) và đặt `"@type":"Organization"`
   cho `@id` `#restaurant` (thực thể đó là `Restaurant`). Nó lọt qua mọi vòng kiểm
   vì các luật chỉ đọc HTML tĩnh, mà node đó chỉ hiện sau khi JS chạy — chỉ lộ ra
   khi đưa trang qua validator.schema.org (nó render JS). Nay R7c mục (d) quét
   **mọi** file trong `js/` và `dist/`, không riêng `common.min.js`.
   → Máy canh R7c mục (d) chặn cả ba đường sống lại: file generator xuất hiện lại,
   trang tải `schema-data.js`, hoặc bundle mang hàm `build*Schema`.

13. **Breadcrumb: khai MỘT kiểu, và schema phải khớp bản hiển thị.**
   menu.html + blog.html từng khai cả microdata trong `<nav>` lẫn JSON-LD cho cùng
   một dãy. 4 trang dịp thì ngược lại: có JSON-LD mà trên trang không hiện gì.
   Bài blog lệch kiểu thứ ba: schema ghi tiêu đề đầy đủ còn trang cắt ở 60 ký tự
   kèm "…". → Toàn site nay chỉ dùng **JSON-LD**, tên từng chặng khớp từng chữ với
   `<nav class="breadcrumb">`. Trang chủ **không** có BreadcrumbList (không có phân
   cấp nào để thể hiện).
   ⚠️ `.breadcrumb` trong `style.css` để `padding-top:100px` chừa chỗ cho
   `.navbar position:fixed`. Trang dịp dùng `.dip-nav position:sticky` (nằm TRONG
   luồng) nên `css/dip-landing.css` phải ghi đè `padding:0`, không thì thừa hẳn
   một mảng tối trước hero.
   → Máy canh: luật **R7c** trong `seo-geo-verify.js` canh cả 6 thứ trên.

14. **Trang nào CẦN schema, trang nào KHÔNG** (rà hết 14 trang + 141 bài, 12/09/2026).
   - `404.html` và `review-qr.html` khai `noindex, nofollow` và cố ý không nằm trong
     sitemap → **đừng thêm schema hay canonical vào đó**. Google không index thì
     không đọc schema, còn canonical trên trang noindex là hai tín hiệu đánh nhau.
   - `components/*.html` là mảnh nav/footer, `googlef913….html` là file xác minh
     Search Console — không phải trang, không có gì để khai.
   - Bài blog: `mainEntityOfPage` trước đây chỉ có `@type` + `@id`, tức một node
     WebPage rỗng. Nay **bài đang index** (18 bài) mang đủ `url`/`name`/
     `description`/`inLanguage`/`isPartOf` neo vào `#website`, và `@id` = `url` =
     đúng canonical của trang. **Bài noindex (123) cố ý giữ dạng gọn**: khai
     `url` = chính nó trong khi canonical trỏ bài khác chỉ tổ mâu thuẫn.
   → Máy canh R7c mục (f) quét cả thư mục `blog/`, bỏ qua bài noindex.

15. **Kiểm schema có HAI công cụ, đừng coi là một** (checklist #23, rà 13/09/2026).
   Schema Markup Validator báo **0 lỗi · 0 cảnh báo cho cả 27 URL live** mà vẫn sót
   2 thứ Google cần: `geo` chỉ 4 chữ số thập phân (Google đòi ≥ 5) và 3 VideoObject
   thiếu `duration`. Nó chỉ soi cú pháp schema.org, không biết tài liệu Google.
   → **Trước commit:** luật **R7e** trong `seo-geo-verify.js` đối chiếu tài liệu Google
   (bản 08/09/2026) + chặn microdata/data-vocabulary quay lại.
   → **Sau deploy:** `node scripts/kiem-schema-live.js` (thêm `--all` = cả sitemap) chạy
   validator trên 1 URL/mẫu trang và so số khối JSON-LD sau render với file tĩnh.
   Rich Results Test không có API → đổi template thì dán tay URL đại diện.
   - Toạ độ `11.9542027, 108.4946325` lấy từ ghim trong link Maps của quán — đừng làm tròn.
   - `duration` đo từ hộp `mvhd` của mp4 (16s/16s/20s) — thay video thì đo lại. Khối
     `VIDEO_JSONLD` là **sửa tay**: chú thích cũ nhắc `scripts/sync-video-schema.js`
     nhưng file đó chưa từng có trong git.
   - **Google đã bỏ hẳn FAQ rich result từ 07/05/2026** (Rich Results Test cũng thôi
     nhận). Vẫn giữ FAQPage vì Google cho để lại và Bing/bot AI còn đọc — RRT không
     thấy FAQ là bình thường, đừng "sửa".
   - ⚠️ **aggregateRating 4,8/7.060 + 4 review là số của Google Maps.** Google ghi
     *"Don't aggregate reviews or ratings from other websites"*, và trang tự khai về
     chính quán thì không được hiện sao. **Sếp Tuấn chốt GIỮ NGUYÊN (13/09/2026)** —
     đừng hỏi lại, trừ khi Search Console báo Manual Action "spammy structured
     markup": khi đó gỡ phần này là việc đầu tiên.
   - Mục 201/202 (báo cáo Rich result, Manual Actions) chỉ xem được trong Search Console —
     máy này không vào được, nhưng GSC gửi mail cho chủ site. Rà Gmail 13/09/2026: 17 mail
     từ `sc-noreply@google.com` từ 22/03/2026, **0 mail Manual Action**; lỗi dữ liệu có cấu
     trúc duy nhất là "Trường trùng lặp FAQPage" (06/04/2026) — đúng thời bug #12 còn chèn
     schema bằng JS, nay mỗi trang 1 FAQPage và Google đã gỡ luôn báo cáo FAQ.

32. **Meta description · Heading · Ảnh — checklist #09/#10/#11 mục 54–83** (rà 15/09/2026: quét tĩnh 168 trang + quét bản ĐÃ CHẠY JS
   bằng Chrome, 27 URL × điện thoại 412px / máy tính 1366px; công cụ để ở scratchpad, không vào repo).
   Đạt sẵn, đừng làm lại: 27/27 URL có đúng 1 meta description, không trùng nhau, không trùng title · mỗi trang 1 H1, 0 nhảy cấp (cả bản
   render), 0 heading rỗng, 0 heading bản ẩn/bản hiện trùng nhau, 0 id trùng, 0 neo mục lục hỏng · ảnh đang hiển thị đều là WebP (JPG chỉ
   còn cho og:image / schema / noscript) · 0 URL ảnh lỗi hay redirect · ảnh trong schema đều có file, ≥ 50K điểm ảnh, Article.image = og:image.
   Đã sửa:
   - **Mô tả bị cắt giữa câu**: 7/18 bài index có excerpt > 160 ký tự, generator cắt kèm "..." → nay `metaDescription` trong
     `data/blog-seo.js` (8 bài, thêm bài setup sinh nhật cho kèm cọc), hàm `moTaTrang()` dùng chung cho meta lẫn schema description.
     ⚠️ **Bài index mới có excerpt > 160 ký tự thì PHẢI viết `metaDescription`** — R19 chặn. Trang tác giả 173 → 149 ký tự; blog.html bỏ
     lặp "Đà Lạt" ×3 (sửa cả 2 node schema viết tay); trang sinh nhật / cầu hôn thêm điều kiện cọc (bug #25) ở meta lẫn schema.
   - ⚠️ **Hàm dấu vân lastmod TÍNH meta description là nội dung** (cố ý, xem đầu `cap-nhat-lastmod.js`) → đổi mô tả là bot đóng dấu
     "Cập nhật" cho trang đó. Đợt này 12 trang.
   - **Heading ngoài dàn bài**: 4 nhãn footer (h3 + 3 h4) và tiêu đề 3 thẻ "Bài viết liên quan" (h3 không có nội dung bên dưới) → `<p>`
     (xem mục Footer). So computed style trước/sau ở 6 trang × 2 khung: khớp từng thuộc tính, chỉ khác tên thẻ. h2 của section giữ nguyên.
   - **Thẻ bài ở blog.html + trang tác giả cao theo ảnh gốc**: `.blog-card-img img{height:100%}` nằm trong khối cao tự do → ảnh dọc
     1182×2560 thành thẻ cao 1.213px (máy tính) / 805px (điện thoại), heading hai thẻ cùng hàng lệch nhau hàng trăm px — thứ tự nhìn ngược
     thứ tự DOM (mục 69). Nay `.blog-card:not(.blog-featured) .blog-card-img{aspect-ratio:3/2}`.
   - **Ảnh hero 4 trang dịp là nền CSS** → Google Images không lập chỉ mục; 3/4 trang không có tấm `<img>` nào. Nay
     `<img class="dip-hero-anh" fetchpriority="high">` phủ `object-fit:cover`, preload giữ nguyên CÙNG URL (vẫn 1 lần tải). Một cỡ 1200w là
     cố ý: hero phủ theo chiều cao nên điện thoại cũng cần ≥ 1.200px thật (bug #23). ⚠️ Đừng quay về `style="background-image"` — R21 chặn.
   - **Ảnh LCP**: trang tác giả lazy đúng ảnh LCP → 2 thẻ đầu không lazy, thẻ đầu `fetchpriority="high"`; hero 141 bài thêm
     `fetchpriority="high"` (vốn là LCP, trước chỉ có `loading="eager"`).
   - **srcset/sizes**: thẻ bài liên quan không srcset → máy tính tải 1200px cho ô 317px; thẻ bài blog.html/tác giả khai `sizes` 1200px cho
     ô 560px. Nay `sizes` theo bề rộng đo bằng `do-co-anh.js`: `SIZES_THE_BAI` trong generator = `img.sizes` trong `js/blog-renderer.js`.
     ⚠️ Đổi lưới `.blog-grid` / `.blog-related-grid` thì đo lại và sửa cả hai chỗ.
   - **Alt tả chủ đề chứ không tả ảnh** (tái phạm bug #16, lần này ở trang chủ): gallery-2 là hai người đàn hát trên sân khấu mà alt ghi
     "view nhà lồng", gallery-6 là tàu chạy qua dưới dãy bàn mà alt ghi "kỷ niệm… view triệu đô", gallery-4 alt "Câu chuyện Trạm Dừng Chill"
     → viết lại 15 alt sau khi mở từng ảnh. Zoom menu lật tạo `<img>` không alt → gán `alt=""`; lightbox trang chủ bỏ `src=""` rỗng.
   - Tên file ảnh: 100% chữ thường nối gạch ngang. `gallery-N` / `tiktok-thumb-N` chung chung nhưng **cố ý không đổi tên** — đổi là mất lịch
     sử lập chỉ mục ảnh (GitHub Pages không redirect được) và kéo theo og:image / schema / precache.
   - EXIF/XMP của cả 728 ảnh đã bị xoá lúc nén → không lần được nguồn ảnh bằng máy.
   Sếp chốt 15/09/2026: **giữ trang menu như hiện tại** — không thêm bảng giá dạng chữ cho khách có JS (mục 81), đừng đề xuất lại ·
   **Trạm Dừng Chill và Xóm Lèo "là 1"** → ảnh gallery-2 có biển Xóm Lèo trên sân khấu dùng tiếp được · **cắt ảnh ngang: làm** (mục dưới).
   - **Ảnh chia sẻ + ảnh bài nhiều tỉ lệ** (sếp duyệt 15/09): og:image của 5 trang là hero-sunset.jpg DỌC 1200×1802 (index/menu/blog còn khai
     1200×630) và 4 bài index dùng ảnh dọc → Facebook/Zalo cắt giữa ảnh, còn lại mảng trời. Nay `scripts/tao-anh-chia-se.js` (chạy tay, cần
     sharp) sinh `assets/images/chia-se/<tên>-og.jpg` 1200×630 cho cả 27 URL + `-16x9/-4x3/-1x1.webp` cho ảnh 18 bài index; BlogPosting.image
     thành mảng 3 tỉ lệ (tài liệu Article của Google khuyến nghị). Đã duyệt bằng mắt cả 21 ảnh nguồn; 6 ảnh máy cắt hụt người / mất toa tàu
     → khai `tam` trong bảng ANH. ⚠️ **Thêm bài index mới hay đổi ảnh đại diện → thêm vào bảng ANH, chạy script, MỞ ẢNH RA XEM** — R22 chặn
     bài thiếu. Trang tĩnh khai og:image viết tay. og:image để JPG (bot mạng xã hội), ảnh schema để WebP.
   - ⚠️ **Hàm dấu vân lastmod nay bỏ cả MẢNG chỉ gồm URL** (`"image": [...]`, `sameAs`): bản cũ để lại `["","",""]` trong phép so, đổi ảnh bài
     sang mảng là 18 bài bị đóng dấu "Cập nhật" oan. Đã tính lại `dau-van-noi-dung.json` đối xứng trên HEAD (chỉ trang chủ đổi, 0 trang lệch);
     R13c thêm mẫu mảng. Chạy thử bot sau khi build: 0 trang bị đóng dấu.
   - **Vì sao ảnh mất EXIF** (sếp hỏi 15/09): bản đầu của 117 ảnh JPG vào repo ngày 23/03/2026 còn EXIF (Canon, iPhone 13/15 Pro/16 Pro Max,
     Lightroom, Meitu; ảnh 3.000–6.240px). Cùng ngày commit `7d5698a4` "compress all images from 1.3GB to 57MB" thu nhỏ ảnh và xoá metadata —
     sharp mặc định bỏ metadata, không script ảnh nào trong `scripts/` giữ lại. 192 JPG khác vào repo đã trống sẵn (ảnh tải từ Zalo/Facebook/
     Canva). Bản gốc còn EXIF VẪN nằm trong lịch sử git (`16516cce`, `a5dff490`) — cần bằng chứng nguồn ảnh thì lấy bằng `git show`.
   Chưa sửa, chờ sếp (memory `checklist-09-11-meta-heading-anh`): quyền dùng ảnh có mặt khách / người mẫu (mục 83) · đối chiếu snippet Google
   thật hiển thị (mục 63, cần Search Console).
   → Máy canh **R19** (meta description) · **R20** (footer/thẻ bài liên quan không heading, không heading rỗng, id không trùng, mục lục đúng
   đích) · **R21** (đủ alt, không src rỗng, hero dịp là `<img>`, ảnh LCP không lazy, srcset thẻ bài liên quan, quy ước tên file ảnh) ·
   **R22** (og:image mọi URL sitemap ngang ~1,91:1 khai đúng cỡ, twitter:image trùng og:image, bài index đủ 3 tỉ lệ, mỗi ảnh ≥ 50K điểm ảnh).

33. **Độ hiển thị trên AI Search — checklist #26 mục 234–243** (dựng bộ đo 16/09/2026). Quy trình + công cụ nằm ở
   `docs/do-hien-thi-ai/` (robots.txt chặn `/docs/` nên không lên Google, nhưng VẪN trong git — khác `plans/`).
   - **KHÔNG có API nào hỏi hộ được ChatGPT Search / AI Overviews / Copilot** đúng thứ khách thấy: kết quả đổi theo tài khoản,
     phiên, vị trí, đổi cả giữa hai lần hỏi liền nhau. Nên phần hỏi là **làm tay**, `scripts/do-hien-thi-ai.js` chỉ lo phần máy
     làm được. ⚠️ **Đừng bịa số citation** — chưa đo thì script in "chưa có lần đo nào", để nguyên vậy.
   - **Bộ câu hỏi `cau-hoi-benchmark.json`**: 20 câu (5 thương hiệu + 15 không), 5 intent, 15 vi + 5 en, mỗi câu kèm `urlKyVong`.
     Sửa câu chữ → **tăng `phienBan` + cập nhật `bamCauHoi`**, rồi đo lại từ đầu; gộp số v1 với v2 là số vô nghĩa (mục 237).
   - **Bốn trạng thái, đừng gộp thành một điểm "độ hiển thị"** (mục 239): `missing` · `mentioned` (nhắc tên, không dẫn URL) ·
     `cited` (có URL của mình VÀ link còn sống) · `replaced` (AI chọn nguồn khác — phải ghi rõ ai). `mentioned` mà không `cited`
     là tín hiệu riêng: AI biết quán nhưng lấy tin từ chỗ khác, tin sai thì mình không sửa được.
   - **URL hỏng thì KHÔNG tính là owned citation**: `--kiem-url` soi status / chuỗi redirect / canonical / noindex, URL nào hỏng
     bị loại khỏi cả Citation Rate lẫn Citation Share. Phần "trang có thật sự đỡ được tuyên bố đó không" máy **không** kiểm hộ
     được — người đo tự mở ra đọc rồi đánh `daMoKiemTuyenBo: true`, script bắt thiếu cờ này (mục 240).
   - **Ba chỉ số, đơn vị là câu trả lời** (đổi tên + sửa mẫu số 16/10/2026): **Citation Rate** = câu dẫn ≥ 1 link quán còn sống
     / tổng câu · **Brand Mention Rate** = câu nêu tên quán / tổng câu · **Citation Share** = link quán còn sống / TỔNG link mọi
     câu dẫn (`nguonDuocDan` + `nguonThayThe`). Bản cũ: share bỏ sót nguồn của câu `replaced` ở mẫu số (share thổi lên), rate
     vẫn đếm câu `cited` có link chết. ⚠️ Nhật ký phải ghi **mọi** nguồn AI dẫn, không riêng link của mình — chỉ ghi link của
     mình là share 100% giả. Link "của mình" so theo tên miền (`laCuaMinh()`), không so đầu chuỗi.
   - Mỗi lần đo phải đủ `nenTang`/`model`/`ngonNgu`/`thiTruong`/`trangThaiTaiKhoan`/`thoiDiem` + `trichDoan` hoặc `anhChup`
     (mục 238, 241). Đo mốc chính ở chế độ **ẩn danh** — tài khoản đã đăng nhập có cá nhân hoá, số đẹp giả. Nhịp: **hàng tháng**.
   - **IndexNow (mục 235) vốn đã đạt**: `bao-indexnow.js` chỉ gửi URL thật sự đổi nội dung, chặn URL ngoài miền, thử lại 3 lần,
     thoát khác 0 khi hỏng. ⚠️ Mã 200/202 chỉ là "đã nhận URL", KHÔNG phải đã crawl/đã index. Chưa gửi URL **bị xoá** — gỡ hẳn
     trang nào thì gửi tay `node scripts/bao-indexnow.js <url>`.
   - **Chờ sếp (cần đăng nhập, máy này không vào được)**: mục 234 xác minh Bing Webmaster Tools + gửi sitemap · mục 236 báo cáo
     Generative AI trong Search Console. Rà 16/09/2026: site **không** có dấu xác minh Bing nào (không `BingSiteAuth.xml`,
     không thẻ `msvalidate.01`, domain **0 bản ghi TXT**) — nhưng nếu sếp từng Import từ GSC thì hợp lệ mà không để dấu gì
     trên site, phải mở Bing Webmaster Tools mới biết.
   → Máy canh **R23**: chìa khoá IndexNow đúng 1 file + tên khớp nội dung + robots.txt không chặn nó · robots.txt còn mở cho
   Bingbot/GPTBot/OAI-SearchBot/ClaudeBot/PerplexityBot/Google-Extended (soi **mọi** khối trùng tên bot, không chỉ khối đầu) ·
   bộ câu hỏi khớp `bamCauHoi`, mã không trùng, `urlKyVong` có thật trong sitemap.

36. **Search Console: property chỉ bao một nửa site · sitemap sạch nhưng 15 trang chưa được lập chỉ mục**
   (checklist #29, rà 18/09/2026). Chín trong mười mục của checklist này **chỉ xem được khi đăng nhập GSC** —
   máy này không vào được, nên quy trình + số đo để ở **`docs/search-console.md`** (robots chặn `/docs/` nhưng
   file VẪN trong git). Phần máy làm được đã đo và đã canh:
   - 🟢 **27/27 URL sitemap gọi thật đều 200, 0 chuyển hướng, 0 `X-Robots-Tag`, canonical tự trỏ, 0 noindex**
     (mục 266 đạt). URL lạ trả 404 thật, không soft-404. `www` → 301 → không-www.
   - ✅ **ĐÃ SỬA 10/10/2026: sếp bật Enforce HTTPS** — `http://` nay 301 sang https, giữ nguyên đường dẫn + tham số.
     ⚠️ Trang Settings → Pages chỉ tài khoản CHỦ `hongtuan104-debug` mở được; tài khoản cộng tác viên gặp 404.
     Trước đó (đo 18/09): `http://tramdungchill.vn/` trả 200, KHÔNG 301 sang https. Property là URL-prefix
     `https://tramdungchill.vn/` (xác minh 22/03/2026 bằng file `googlef9138a5a20ad2da4.html`) nên bản http
     nằm NGOÀI mọi báo cáo. Sửa = tick **Enforce HTTPS** trong GitHub Pages → Settings → Pages. **Máy này
     không bấm hộ được**: không có `gh` CLI, không có token, MCP github không có tool cho Pages API.
   - 🟢 **Miền 0 bản ghi TXT** (tra qua dns.google 18/09) → **chưa có Domain property**; Domain property chỉ
     xác minh bằng DNS nên đây là kết luận chắc, không phải suy đoán. DNS ở iNET (`ns1/ns2/ns3.inet.vn`).
   - 🟢 **Thư GSC 09/09/2026: Google đang xác thực bản sửa "Đã phát hiện – hiện chưa được lập chỉ mục",
     ảnh hưởng 15 trang trong sitemap.** Tới 18/09 chưa có thư kết quả. Sitemap đã sạch về kỹ thuật nên
     nguyên nhân KHÔNG nằm ở sitemap — gửi lại sitemap không chữa được gì. Đếm link nội bộ: 18 bài blog
     index nhận 5–9 link từ trang cũng đang index, **11 bài không có link nào từ thân trang chủ**.
   - 🟢 Rà hộp thư 365 ngày: **0 thư thao tác thủ công, 0 thư cảnh báo bảo mật** (mục 273). Thư 17/08 báo
     "nguyên nhân mới: Bị loại trừ bởi thẻ 'noindex'" là 123 bài noindex có chủ đích — mục 267 nói rõ loại
     này KHÔNG phải lỗi cần đưa về 0. Hiệu suất: T5 388 → T6 777 → T7 800 → T8 793 lượt nhấp (đứng yên).
   - ✅ **ĐÃ SỬA 18/09/2026 (sếp duyệt): trang chủ chỉ còn MỘT địa chỉ `/`.** Trước đó 1.960 link nội bộ trỏ
     `index.html` trong khi canonical + sitemap khai `/` — hai URL cùng nội dung, mà link nội bộ (một tín
     hiệu Google dùng để chọn canonical) lại trỏ bản không phải bản mình khai. Đổi **2.496 link / 158 file**:
     `components/nav.html` · 4 lời gọi `navItem()` trong `generate-footer.js` · `templates/blog-post.html` ·
     `data/blog-data.js` (475) · `data/blog-seo.js` (34) · trang tĩnh + 141 bài (máy sinh lại).
     - `fixLinksIn()` (layout-loader) và `buildNav()` (generate-nav.js) **vốn đã bỏ qua href bắt đầu bằng `/`**
       nên không phải sửa. Chỗ PHẢI sửa là `navItem()` trong generate-footer.js: nó cộng `opts.prefix` vô điều
       kiện → `../#booking`. Nay có lớp chắn `/^(\/|https?:|#|tel:|mailto:)/`.
     - `fixAssetPaths()` trong `generate-blog-pages.js` đổi từ "thêm `../`" thành **chuẩn hoá về `/`** — lưới
       đỡ cho nội dung cũ trong blog-data.js còn chép lối viết cũ.
     - Đo sau khi sửa: 5.282 link nội bộ đều trỏ file có thật · 0 neo `#id` hỏng · **27/27 dấu vân nội dung
       không đổi** (dấu vân bỏ thẻ `<a>` + nav + footer nên không trang nào bị đóng dấu "Cập nhật" oan) · 60/60 PASS.
     - ⚠️ Trang chủ vẫn dùng neo (`#home`, `#booking`) qua `data-home-href` — ĐỪNG đổi thành `/#booking`, bấm
       vào là tải lại cả trang. `sw.js` vẫn precache `/index.html` (đường dẫn file + mốc dự phòng offline
       `caches.match('/index.html')`), đó KHÔNG phải link, để nguyên.
   - ⚠️ **Luật đọc sitemap phải chịu được sitemap hỏng.** R19 (meta description) và R22 (og:image) đọc thẳng
     `readFileSync` theo URL sitemap → khai một URL kiểu thư mục thiếu dấu `/` là ném **EISDIR**, cả bộ 60
     luật tắt ngang, không in nổi dòng nào. Đã chèn lớp chắn `existsSync + isFile → continue` cho cả hai, và
     **R26 đặt SỚM (ngay sau khối R12+R13)** để URL hỏng được báo trước khi luật khác tin vào nó.
   → Máy canh **R26** trong `seo-geo-verify.js`: file xác minh `google*.html` đúng 1 cái, nội dung khớp tên,
   robots.txt không chặn nó · mọi `<loc>` là https đúng miền (không www), không tham số/neo, không trùng, có
   file thật, canonical tự trỏ, không noindex, không phải URL thư mục thiếu `/` · robots.txt khai đúng 1 dòng
   Sitemap · 0 link nội bộ tự đẻ 301 (trỏ http/www của chính mình, hay thư mục thiếu `/`).
   → Sau deploy: **`node scripts/kiem-sitemap-live.js`** (`--nhanh` = chỉ xem header) gọi thật 27 URL + 3 bản
   khác của trang chủ + file xác minh + sitemap/robots. Header `X-Robots-Tag` và cú 301 chỉ lộ ở đây, đọc
   file trong repo không bao giờ thấy. ⚠️ Chạy SAU khi Pages deploy xong, không thì báo nhầm bản cũ.
   ⚠️ **Chờ sếp** (chi tiết trong `docs/search-console.md`): ~~bật Enforce HTTPS~~ (xong 10/10/2026) · thêm Domain property (bản ghi
   TXT ở iNET) · thêm chủ sở hữu thứ 2 · gửi em danh sách 15 URL "đã phát hiện – chưa lập chỉ mục" · quyết
   việc đổi 1.960 link nội bộ sang `/`.

52. **Checklist "Kiểm toán HTML cho SEO" 12 mục (danhnolan.com/html/audit-checklist)** (rà + sửa 08/10/2026, sếp "sửa đi").
   Quét 26 URL sitemap + 151 trang, W3C Nu HTML Checker 7 trang live. Đạt sẵn, đừng làm lại: title 1 thẻ/trang, 0 trùng ·
   description/canonical/robots/heading/alt/JSON-LD (R19–R22, R26, R7c/R7e) · 151/151 trang đúng 1 `<main>`, bài trong `<article>` ·
   0 link thiếu href / `#` / `javascript:` / onclick điều hướng / `_blank` thiếu noopener · anchor text đa dạng (19 kiểu trỏ Thực đơn).
   Đã sửa:
   - **2 title > ~600px** (đo Arial 20px, ngưỡng Google cắt trên máy tính): trang săn tàu → "…View Tàu Lửa — Săn Tàu | Trạm Dừng Chill"
     (og:title + WebPage.name đổi theo) · bài view nhà lồng → seoTitle "…View Nhà Lồng — Biển Sao Thung Lũng". Hai trang này bị đóng dấu
     "Cập nhật" (title nằm trong dấu vân) — cố ý.
   - **`<th>` khai `scope`**: `ganScope()` trong generate-blog-pages.js (col trong thead, row trong tbody). Theo chuẩn HTML th trong thead
     vốn tự hiểu là tiêu đề cột → lợi ích chủ yếu là qua được công cụ kiểm. Chỉ thêm thuộc tính → 0 bài bị đóng dấu.
   - **`<section>` không tiêu đề**: dải mời đặt bàn trang tác giả → `<div>`; trang Đường đi đổi 2 nhãn sẵn có "Video hướng dẫn đường đi" /
     "Bản đồ vị trí quán" từ `<div class="section-label">` thành `<h2>` — chữ không đổi nên không bị đóng dấu, computed style khớp từng
     thuộc tính ở 412 + 1366px (không có rule h2 toàn cục nào; `.section-label` khai đủ cỡ/đậm/margin).
   - ⚠️ **`<noscript><img>` của Meta Pixel nằm trong `<head>`** → trình phân tích HTML (khi tắt JS) đóng head ngay tại đó, và Google ghi
     "gặp img/iframe trong head là ngừng đọc các thẻ phía sau". Hiện VÔ HẠI: title/canonical/robots/description đứng TRƯỚC ở cả 151 trang;
     sau nó chỉ còn JSON-LD (Google đọc cả trong body). Không dời pixel; thay vào đó **R32 mục (a)** chặn ai thêm thẻ SEO xuống dưới nó.
   Cố ý KHÔNG làm: `<caption>` cho 30 bảng (Google không ghi caption là điều kiện Featured Snippet — đó là lời bài viết; heading ngay trên
   bảng đã nêu tên bảng; thêm chữ là ~14 bài bị đóng dấu) · lỗi W3C về `role` trên bảng `.bang-the` (cần vì display:block làm mất nghĩa
   bảng, #45/25/09) · gtag `type="text/plain" data-tdc-lazy` (pixel hoãn bật) · `#modalZaloBtn` rỗng chữ (#47) · 6 thẻ đánh giá `<article>`
   không heading (W3C chỉ cảnh báo).
   → Máy canh **R32**: (a) title/canonical/robots/description/hreflang đứng trước phần tử không hợp lệ đầu tiên trong `<head>` (kể cả
   noscript chứa img) · (b) mọi `<th>` có scope · (c) mọi `<section>` có h1–h6 của CHÍNH nó (không tính section con) hoặc aria-label.
   Đã bẻ thử 5 kiểu, bắt đủ. Khối mới không cần tiêu đề → dùng `<div>`, đừng dùng `<section>`.
   - ⚠️ **Dấu vân lastmod từng phụ thuộc bản Node — ĐÃ SỬA GỐC 08/10/2026.** Hàm `chuHienThi` (#51) lọc emoji bằng
     `\p{Extended_Pictographic}`, mà tập này đổi theo bản Unicode của Node: Node 22.15 máy này (Unicode 16) coi ★ U+2605 cùng ~690 ký
     hiệu là emoji, Node 20.20 của CI (Unicode 17 — bản MỚI hơn, đã thu hẹp tập) thì không → trang có sao đánh giá ra hai dấu vân.
     Hậu quả đã xảy ra: #51 tính lại dấu vân bằng Node 22, chạy thử báo "0 trang", bot vẫn đóng dấu "Cập nhật 05/10/2026" + IndexNow
     oan cho 10 trang (commit e39761f4). Sửa: hằng `KY_HIEU_HINH` trong `cap-nhat-lastmod.js` VIẾT CỨNG đúng tập Unicode 17 mà CI đã
     dùng (156 dải, 2.848 ký tự + U+FE0F/U+200D, đặt GIỮA `chuHienThi` và `dauVan` vì R13c/R13e cắt đoạn đó ra chạy). Kiểm: Node 20 lẫn
     22 đều khớp tập Unicode 17 từng mã, 26/26 dấu vân khớp số đang lưu, chạy thử bot 0 trang → không phải tính lại file dấu vân.
     Máy canh **R13e** nay chặn `\p{…}` trong hàm (quét sau khi bỏ chú thích) + kiểm icon emoji không đổi dấu vân; bẻ thử 2 kiểu, bắt đủ.
     Muốn chắc như CI thì vẫn chạy được `npx -y node@20 scripts/cap-nhat-lastmod.js --kiem-tra` (npx tải được node@20 trên máy này).

54. **Answer-first cho bài index + số GSC tháng 9** (02/11/2026 — sếp gửi chùm bài SEO về AI Mode / NovaVerb / John Mueller rồi "làm đi").
   - **Answer-first**: AI Mode / AI Overviews trích đoạn nằm ngay dưới tiêu đề mục. Rà bằng mắt 157 mục H2 của 17 bài index:
     3 mục nhảy thẳng H2 → H3, không có câu dẫn (`da-lat-ve-dem-di-dau` "8 hoạt động", `dac-san-da-lat-mua-ve` "10 đặc sản",
     `lich-trinh-da-lat-3-ngay-2-dem` "Ngày 1") + 3 mục có đoạn mở nhưng không trả lời tiêu đề (`cam-trai-da-lat` "Năm khu vực"
     chỉ có câu miễn trừ, `da-lat-mua-nao-dep-nhat` "Mùa nào ăn nướng ngắm tàu" không nói mùa nào, `an-nuong-da-lat-bao-nhieu-tien`
     "Gọi sao cho tiết kiệm" chỉ có câu dẫn vào danh sách). Chèn 6 đoạn mở (1–2 câu, chỉ dùng dữ kiện đã có trong chính mục đó)
     vào thân pillar trong `blog-seo.js` — chèn `<p>` MỚI, không sửa câu cũ, để khoá dịch cũ còn nguyên (#25, #42).
     Mục "so sánh với quán khác" cố ý để nguyên câu dẫn vào bảng: bảng là câu trả lời.
   - ⚠️ **Sửa chữ bài index = dịch 6 thứ tiếng ngay trong cùng đợt**, không thì R33 đỏ và trang dịch hiện tiếng Việt. Quy trình
     đã chạy trọn: build → `--xuat` 6 mã → tự dịch (tra `data/ban-dich/<mã>.json` để dùng đúng tên món / địa danh đã chọn:
     金溪 = Suối Vàng, 斋玛 = Trại Mát, Cầu Đất / Xuân Trường giữ tiếng Việt…) → `--kiem` → `--nap` → `node scripts/dich-trang.js`.
     Bộ kiểm "còn nhiều chữ tiếng Việt" đếm theo khoảng trắng nên câu tiếng Trung giữ ≥ 3 địa danh Việt là bị chê — dùng tên Hán
     đã có trong từ điển, đừng chèn dấu cách để lách.
   - Máy canh **R34**: trong `<article class="blog-post-body">` của bài index, thẻ đầu tiên sau mỗi `</h2>` phải là `<p>` ≥ 15 chữ
     (bỏ `section.blog-faq`; "Gợi ý cho bạn" + CTA nằm ngoài article). Chỉ đo CẤU TRÚC — đoạn mở có trả lời đúng tiêu đề không là
     việc đọc bằng mắt; cố ý không thêm luật "câu dẫn vào danh sách" vì "Quán mở cửa từ 15:00… khung 15:00–17:00 là hợp lý nhất:"
     cũng bị bắt oan. Bẻ thử trên HTML cũ: bắt đúng 3 mục H2 → H3. Sau sửa: 106 mục / 17 bài, ngắn nhất 16 chữ.
   - **Số GSC tháng 9 đọc từ Gmail 02/11** (thư `sc-noreply` 06/10): **442 lượt nhấp · 8,4K hiển thị** — so T8 793 / 12,9K là
     **−44% / −35%**. Top trang: chủ 202 (T8 430) · menu 160 (277) · săn tàu 55 (76); truy vấn vẫn toàn tên quán nhưng
     "tiệm nướng trạm dừng chill" 119 → 58. Google Ads cùng kỳ KHÔNG giảm (lượt nhấp 6.631 → 6.138 → 7.561 T8/T9/T10, chi tiêu tăng).
     🟡 Nhấp lẫn hiển thị tên quán cùng giảm → nghiêng về nhu cầu giảm (tháng 9 mưa nhiều nhất năm) hơn là mất hạng; PMax có thể
     hứng bớt nhấp tên quán — chỉ GSC (hiển thị theo truy vấn) phân xử được. Thư T10 chưa về (02/11). Quyết định **123 bài noindex**
     (memory `spam-update-2026-08-phoi-nhiem`) vẫn chờ sếp — nay đã có số để chọn A/B/C.

58. **Rà schema toàn sitemap + bot ngày sửa đứng 5 ngày** (20/11/2026 — sếp gửi bài Novaverb "7 loại Schema đúng/sai", rồi "sửa cả 2
   lỗi luôn rồi push"). validator.schema.org 0 lỗi, R7c/R7e đạt, mà rà nghĩa cả 208 URL vẫn ra 2 lỗi thật:
   - **42 trang thiếu `twitter:card`** (4 trang dịp + `duong-di/` + `chinh-sach-du-lieu/` × 7 thứ tiếng). Chỉ thêm `twitter:card`:
     thiếu `twitter:title/description/image` thì X tự lấy `og:*`. ⚠️ Đừng thêm `twitter:title`/`twitter:description` cho "đủ bộ" —
     dấu vân lastmod tính mọi meta có chữ title/description → 6 trang + 36 bản dịch bị đóng dấu "vừa cập nhật" oan.
   - **`serviceType` của Service trên 24 trang dịp dịch còn tiếng Việt** — khoá không nằm trong `KHOA_JSON_DICH` (dich-trang.js), đã thêm.
     Khác với `#restaurant` (mô tả quán, tên Menu, review) trên trang dịch: cái đó CỐ Ý giữ tiếng Việt (bug #11, `THUC_THE_CHUNG`).
   - Báo nhầm khi rà (đừng "sửa"): 49 câu FAQ "lệch" chỉ khác dấu cách/link; node gốc `CreativeWork` ở trang dịp là validator gán kiểu
     cho `isPartOf {"@id"}` trơn; tên món tiếng Việt kèm giải nghĩa trong bản dịch là cố ý; headline 112 ký tự — Google đã bỏ trần 110.
   - **Bot `cap-nhat-lastmod` đỏ từ 15/11 tới 20/11** (5 lần push, không commit ngày, KHÔNG báo IndexNow trang nào): 4 bài Noel là bài
     THƯỜNG trong `blog-data.js` mà đang index, không có khối pillars → không có chỗ ghi ngày → script `loi()`. Sửa: bài thường khai
     `_dateModified` trong khối của nó (generator đọc `article._dateModified || article.date`), bot ghi vào đó; trang MỚI vào sitemap
     đã tự khai ngày thì GIỮ ngày đó, chỉ lập dấu vân + báo IndexNow (bản cũ đóng dấu ngày bot chạy được → 4 bài Noel thành "20/11").
     → **Thêm bài thường mà cho index thì phải có dòng `_dateModified: "<ngày đăng>",` ngay dưới `date:`.**
   → Máy canh: **R35** (mọi URL sitemap có `twitter:card` · chuỗi schema trang dịch giống y bản tiếng Việt mà còn chữ Việt = khoá bị
     bỏ sót) và **R36** (mọi bài index có ô ngày cho bot, dò bằng đúng regex ranh giới khối của bot) trong `seo-geo-verify.js`.

59. **Schema hợp lệ mà sai QUAN HỆ thực thể** (03/12/2026 — sếp gửi bài "Person/ProfilePage, ví dụ Hàn Mặc Tử", "làm đi").
   Bộ kiểm 70/70 PASS mà rà nghĩa 215 URL vẫn ra 2 lỗi:
   - **Thực đơn khai ngược chiều**: `Menu.mainEntity → Restaurant` = "thực đơn này chủ yếu mô tả về quán". Nay
     `Menu.publisher → #restaurant` (chỉ @id + tên + url, bỏ bản chép địa chỉ/giờ/giá — bug #11) trong `generate-menu.js`,
     và `Restaurant.hasMenu` ở index.html mang `@id` `/menu.html#menu` (trước không có → 2 thực thể Menu rời nhau).
     ⚠️ Đừng quay lại `mainEntity` cho Menu.
   - **`wordCount` bản nguồn chép sang 130 bài dịch** (bản tiếng Trung khai 1.547 từ) → `dich-trang.js` bỏ khoá này trên trang dịch.
   - Đúng sẵn, đừng "sửa": BlogPosting.author = quán (không tên người, #16) · Review.author = Person người viết đánh giá ·
     VideoObject.publisher = quán (TikTok/YouTube của quán) · ảnh Wikimedia không khai là của quán.
   - Chưa làm (để sau Core Update): Service ở 4 trang dịp không `@id`, WebPage không `mainEntity`.
   - Dấu vân lastmod: thêm cặp khoá–URL (`"@id"`) KHÔNG đổi dấu vân; đổi tên khoá thì CÓ → lượt này chỉ trang Thực đơn bị đóng dấu.
