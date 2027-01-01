# Nội dung: chữ, bài blog, ảnh

> Đọc trước khi sửa chữ, thêm bài, thay ảnh, đụng thẻ gợi ý hay trang chính sách.
> Tách nguyên văn từ `CLAUDE.md` ngày 24/12/2026. «#N» / «bug #N» trong mã nguồn là số mục ở đây (tra tệp: `README.md`).

## Lỗi đã sửa — đừng làm lại

0. **Sửa chữ trong HTML mà quên `data/translations.js`** → chữ cũ hiện lại khi JS chạy.
   `applyTranslations()` ghi đè `innerHTML` của MỌI phần tử `[data-i18n]`, **kể cả khi
   đang ở tiếng Việt**. Nên HTML tĩnh sạch mà bản dịch bẩn thì khách vẫn đọc bản bẩn —
   FAQ index.html dọn 30/07/2026 vẫn khai "tôm sú, sò điệp, lẩu Thái" tới 04/08/2026.
   → Sửa chữ có `data-i18n` thì **luôn sửa cả 2 ngôn ngữ trong translations.js**.
   `seo-geo-verify.js` nay soi cả file này.

16. **Nội dung phải khớp nguồn nó dẫn, khớp chính nó, và khớp ảnh** (checklist #23 E-E-A-T, rà 13/09/2026).
   - 11 bài index ghi "đường sắt **răng cưa** Đà Lạt – Trại Mát", 2 bài gắn link Wikipedia làm
     nguồn. Wikipedia (vi + en) đặt các đoạn răng cưa ở quãng vượt đèo từ Sông Pha lên cao
     nguyên — tuyến gốc, đã ngừng khai thác. Đoạn 7 km còn chạy **không** phải răng cưa.
     Câu nói "tàu còn chạy" thì dẫn trang `Ga_Đà_Lạt`, không dẫn trang tuyến gốc.
   - 17 bài giới thiệu quán số 113 "cũng ngắm được tàu" ngay cạnh câu "quán **duy nhất** ngắm
     trọn 3 view" — tự phủ nhận chính mình. Đã gỡ mọi tuyên bố độc quyền (tiêu đề bài
     `nuong-bbq-ngam-xe-lua` đổi theo). Muốn nhấn thì dùng "hiếm có", "đặc biệt".
   - ⛔ **Sếp Tuấn cấm hẳn (13/09/2026): KHÔNG dùng chữ "duy nhất" hay "số một"** ở bất kỳ đâu —
     kể cả câu không tự xưng ("cách duy nhất", "tiêu chí số 1", "best-seller số 1", "#1 rated")
     và cả bài noindex. Viết lại câu, đừng lách bằng "độc nhất", "No.1", "top 1", "hạng 1".
   - **Alt ảnh đại diện tả chủ đề bài chứ không tả ảnh**: khay gà sống nhúng lẩu ghi "bò sườn gà
     nướng than hoa", ảnh bàn tiệc sinh nhật về đêm ghi "BBQ giữa rừng thông". Đã sửa 19 alt
     (17 trong `blog-data.js`, 2 override trong `blog-seo.js`). **Viết alt phải mở ảnh ra xem** —
     không máy canh nào bắt được lỗi này.
   - Toa tàu sát lan can trong `view-xe-lua-11b` / `view-xe-lua-20` (toa xám biển RAIL ROAD, ban
     đêm viền đèn xanh) **là tàu Đà Lạt – Trại Mát thật** — sếp Tuấn xác nhận 13/09/2026. Đừng
     nhầm với khu check-in đoàn tàu riêng của quán.
   - **Xóm Lèo (113 Huỳnh Tấn Phát) là quán cùng chủ.** 17 bài từng giới thiệu nó như quán hàng
     xóm để khách "so thử" mà không nói quan hệ. Sếp chốt 13/09/2026: mọi link sang xomleo.vn kèm
     chữ "quán cùng chủ". Chỉ nói trong câu chữ — **KHÔNG** khai alternateName/sameAs (hai hồ sơ
     Maps riêng, xem `docs/digital-pr-outreach.md`).
   - ~~Byline tác giả là người đồng chủ (13/09/2026)~~ → **21/10/2026 sếp bỏ tên người khỏi web**: gỡ 19 khối
     `author` trong `blog-seo.js` (bài ký "Đội ngũ Trạm Dừng Chill", schema author = Restaurant `#restaurant`),
     xoá trang tác giả, sửa 2 câu xưng "tôi (tên…)". **Đừng thêm lại tên người** vào web / bản dịch / llms.txt.
   - `dip/san-tau-da-lat.html` bỏ "Tips chuyên gia" + "thành công 100%" (chính trang ghi "không
     phải ai đến cũng thấy tàu"), thêm cảnh báo không bước xuống đường ray. Bài gia đình thêm
     một gạch đầu dòng về đường sắt cạnh lan can.
   → Máy canh: **R8k** (răng cưa) + **R8l** (cấm "duy nhất"/"số một" và câu tự xưng độc quyền;
   quét mọi trang kể cả noindex, alt/title/meta, JSON-LD, dữ liệu gốc) +
   **R8m** (link Xóm Lèo thiếu chữ "cùng chủ") trong `seo-geo-verify.js`.

25. **Cùng một dữ kiện, mỗi trang ghi một kiểu — AI trích đoạn nào thì trả lời khách theo đoạn đó** (checklist #25
   Content AEO, rà 14/09/2026 trên 27 URL index + dữ liệu blog noindex). Câu chuẩn để viết bài mới:
   - **Tết CÓ phụ thu 10% từ Mùng 2 đến Mùng 8 Âm lịch** (sếp Tuấn chốt 14/09/2026); không phụ thu Valentine, đêm 24/12,
     bàn view. Trước đó `facts.json` (bản 31/07) + 4 trang dịp + llms.txt ghi "giữ nguyên giá kể cả Tết", còn 5 bài blog
     ghi 10% — **bên sai là facts.json**. Menu in 26 trang không in dòng phụ thu nào, đừng lấy nó làm bằng chứng.
   - **"Xác nhận qua Zalo trong 15 phút" chỉ trong giờ mở cửa 15:00–23:00** (sếp chốt 14/09); đặt ngoài giờ thì quán
     xác nhận khi mở cửa. Câu đầy đủ phải kèm điều kiện; nhãn ngắn dưới 45 ký tự (thanh sticky) được miễn. Chữ quanh form và
     sau khi gửi form viết theo #61 (khách nhắn trước, quán trả lời trong 15 phút).
   - **15:00 là giờ MỞ CỬA, không phải hoàng hôn. Hoàng hôn từ khoảng 16:30** (sếp Tuấn xác nhận 14/09/2026). Lượt sửa đầu
     em dùng giờ mặt trời lặn tự tính theo toạ độ (17:18–18:15, NOAA) — sếp sửa lại vì số đó không trừ đồi phía tây che nắng.
     **Đừng đưa giờ lặn tự tính lên web.** Câu "quán cùng khu mở 16–17h nên bỏ lỡ hoàng hôn" (so sánh không nguồn) đã gỡ.
   - **Tàu: CHỈ ghi khung "chạy qua quán trong khung 16:30 – 21:25"** (sếp chốt 14/09/2026). KHÔNG ghi giờ từng chuyến
     (16:30·17:15·18:35·19:20·20:40·21:25), không ghi điều kiện T6–CN / "không cố định", không ghi bảng giờ rời ga DL1–DL14,
     không ghi "tàu từ ga tới quán 20–25 phút". Trước đó mỗi nơi ghi một lịch khác: trang chủ "cứ một tiếng một chuyến",
     llms.txt 14:30/15:30/16:30/17:30, bài EN 2:30–5:30 PM, bài nhà lồng "~17:30–18:30", 30 bài noindex "tàu khoảng 18h".
     Trang săn tàu nay chỉ còn 3 mốc: tàu 16:30–21:25 · hoàng hôn từ ~16:30 · nhà lồng lên đèn từ ~18:30.
     Widget tàu ở trang chủ giữ nguyên HTML (3 ô), chỉ đổi chữ trong translations.js.
   - Cách ghi số: "7.060 lượt đánh giá / 5 sao" → 4.8/5 · "13 triệu người" → lượt xem + link video · "rated by 7,060
     guests" → reviews · "Hơn 80 món" lẫn "hơn 70 món" → hơn 70 · mục Câu chuyện "10K+ / 50+ món signature / 100%" →
     "4.8/5 Google Maps · 70+ món trên menu · 15–23h" (sếp duyệt; "Năm thành lập 2022" CHƯA ai xác nhận). Bản EN trang
     chủ còn "6,500+ verified reviews" vì mẫu của `normalize-review-count.js` chỉ bắt "N reviews" đứng liền nhau.
   - Số đánh giá nay kèm **"(số đọc ngày 04/09/2026)" / "(as of 4 Sep 2026)"**; `facts.json` có `ngayDocSoDanhGia`.
     → **Đổi số review: `node scripts/normalize-review-count.js <số> <YYYY-MM-DD>`** (tham số ngày thêm 14/09) rồi sửa facts.json.
   - Tên món 209K thống nhất **"Bò Kobe Nướng Tảng Phô Mai Trứng Muối"** (bản Okachi 229K) — blog từng gọi "Bò Tảng…" 26 chỗ.
   - Bài "mùa nào đẹp": nhiệt độ tự nghĩ ("TB 18–25°C", "T12 lạnh nhất") → số trung bình bảng khí hậu Wikipedia (nguồn
     Địa chí Đà Lạt): **đêm lạnh nhất là tháng 1 (11,3°C)**, mưa nhiều nhất tháng 9. Trích VnExpress (24/9/2022) và Tuổi Trẻ
     (7/11/2023) nay có link → whitelist R8d thêm `vnexpress.net`, `tuoitre.vn`.
   - Bài "bao nhiêu tiền": bảng chi phí nhóm lệch giá menu (1 bò + 1–2 heo/gà + 1 hải sản + lẩu gà lá é = 720–990K →
     180–250K/người chia 4, không phải 150–220K); gỡ mẹo "mang theo nước" vì menu in ghi không nhận đồ ăn/uống mang vào.
     "Nhóm 4 người 380K–1,2M" là mức chi × 4, không phải số đo → viết "nhân lên là", đừng viết "thường hết".
   - Bài EN train-view ghi "French-built **cog (rack) railway**" — lọt R8k vì regex cũ chỉ bắt "rack rail" liền nhau.
   - Setup miễn phí luôn đi kèm "cọc 200.000đ, hoàn lại sau khi ăn"; "nhân viên trông giúp bé" → "phụ để mắt tới bé, ba
     mẹ vẫn là người trông" (quán sát đường ray đang chạy tàu).
   → Máy canh: **R8r** (10 kiểu câu sai đã gặp, gồm cả giờ từng chuyến tàu và giờ lặn tự tính; quét mọi trang + bản dịch
   + llms.txt + dữ liệu blog) + **R8s** (câu hứa
   15 phút phải có "giờ mở cửa"; ngày đọc số phải khớp facts.json). R8k vá thêm "cog (rack)".
   ⚠️ **Chưa sửa, chờ sếp** (chi tiết memory `aeo-ra-soat-2026-09`): set menu / xe limousine / sân khấu ở team-building;
   quy mô đoàn; số marketing chưa nguồn trong dip/; review "Trần Thị Hương" không truy được; tiêu đề tự xưng "nhất/best";
   lộ trình bằng chữ cho trang đường đi.
   Công cụ rà (gitignore, `plans/cong-cu-aeo/`): `tach-chu.js` tách chữ hiển thị các URL sitemap · `quet.js` liệt kê số
   liệu / câu mơ hồ / heading · `hoang-hon.js` giờ mặt trời lặn. ⚠️ `data/blog-seo.js` là object JS (khoá ngoài không ngoặc
   kép) — đừng `JSON.parse`; đọc bằng `vm`, thay chuỗi thì mã hoá `JSON.stringify(s).slice(1,-1)` là khớp từng byte.

34. **Thẻ "Bài viết liên quan" chọn theo NGÀY ĐĂNG → 113/423 link dồn vào một bài, 30 thẻ rò ngôn ngữ** (16/09/2026).
   Hàm `buildRelatedPosts` cũ lấy "cùng chuyên mục, bài mới nhất trước". `an-vat-da-lat-buoi-toi` (30/07/2026) là bài mới
   nhất TOÀN SITE nên thắng ở cả hai đường: đứng đầu chuyên mục đông nhất (33 bài noindex "Ẩm thực Đà Lạt") **và** là bài
   lấp chỗ cho 13 bài thuộc "Mùa lễ hội" + "Check-in & Sống ảo" (hai chuyên mục KHÔNG có bài index nào). Kết quả đếm thật
   trên 141 file HTML: nó hứng **113/423 thẻ**, bài chủ lực `nuong-bbq-ngam-xe-lua` được **9**, `quan-nuong-da-lat-view-nha-long`
   được **3** → bài ăn vặt chợ đêm (nói về hàng quán khác, không nói về quán mình) thành hố link nội bộ lớn nhất site.
   Hàm cũng không lọc ngôn ngữ nên bài tiếng Việt trỏ sang bài tiếng Anh và ngược lại (30 thẻ).
   → Nay `data/dln-map.js` khai **bậc ý định** (thang O→C→P→R→A: tìm hiểu → chọn → tin → giá → đặt bàn) + chủ đề cho 18 bài
   đích; `chonBaiLienQuan()` chấm 0,65 chủ đề + 0,35 khoảng cách bậc, gán 3 vòng với **TRẦN CỨNG** (1,35 × phần công bằng,
   tính RIÊNG theo cụm ngôn ngữ). Không dùng hạn ngạch mềm/λ liên tục — đã cân nhắc và loại: trần một mình đủ kéo 113 → 42
   mà bỏ được toàn bộ độ nhạy tham số.
   Đo A/B cùng thước đo (bản cũ lấy từ git HEAD): link nhiều nhất **113 → 42** · thẻ đẩy khách LÊN bậc **107 (25,3%) → 208
   (49,8%)** · trang có ≥1 thẻ bậc cao hơn **65/141 → 134/141** · rò ngôn ngữ **30 → 0** · tự trỏ 0 · trùng 0 ·
   3 lần build ra hash y hệt · 0/141 bài đổi dấu vân nội dung (không bị đóng dấu "Cập nhật" oan).
   - ⚠️ **Hai trọng số 0,65/0,35 là chỗ NHẠY — đã đo, đừng vặn mò.** Đổi sang 0,60/0,40 làm **45/141 trang (31,9%)**
     đổi thẻ · 0,70/0,30 làm **27/141 (19,1%)** · 0,50/0,50 làm **105/141 (74,5%)**. Con số này đo ĐỘ RUNG chứ không đo
     chất lượng: các bảo đảm thật (không dồn cục, không rò ngôn ngữ, ≥90% trang có thẻ dẫn lên) do **R24** canh và vẫn
     đứng ở mọi mức trên. Nghĩa là trọng số là núm tinh chỉnh, không phải chỗ giữ cam kết — nhưng vặn một nhát là
     ~1/3 site vào `git diff`, nên vặn thì phải chạy lại R24 + đọc lại vài trang mẫu bằng mắt.
   - ⚠️ **`chonBaiLienQuan()` PHẢI chạy MỘT LẦN trước vòng ghi file.** Bộ đếm trần là trạng thái toàn cục; tính lại trong
     từng lần gọi thì trần không bao giờ chạm, kết quả khác hẳn mà KHÔNG chậm đi — tức sai lặng lẽ, không đồng hồ nào bắt.
   - ⚠️ **Hồ sơ bài nguồn theo thứ tự: `GHI_DE` → `DICH` → kế thừa canonical → bảng chuyên mục.** 95/123 bài noindex đã khai
     canonical sang một bài index trong `blog-seo.js` — đó là NGƯỜI biên tập tuyên bố "bài này nói cùng chuyện với bài kia",
     dùng nó thì chỉ còn 28 bài phải đoán (113/141 = 80% hồ sơ do người khai). Kế thừa là **HỢP**, không thay thế: bài
     Valentine gộp về `hen-ho-da-lat` vẫn phải giữ chủ đề `tiec` của chính nó.
   - ⚠️ **"Ẩm thực Đà Lạt" KHÔNG mặc định chủ đề `an-vat`.** Đã mở 28 bài dùng bảng chuyên mục ra đọc: 28/28 đều là bài CHỌN
     QUÁN NƯỚNG ("Quán Nhậu Đà Lạt", "Quán Nướng Mở Khuya", "Top 7 Quán Nướng View Đẹp"…). Gán `an-vat` cho chúng là đẩy
     thẳng về bài ăn vặt chợ đêm — đúng cái bệnh bản sửa này đang chữa.
   - ⚠️ **Luật từ khoá phải đủ hẹp — không máy canh nào bắt được lỗi này.** Bỏ dấu xong "Đánh **Giá Cao**" thành `danh gia cao`,
     chứa đúng chuỗi `gia ca` → bài về SỐ SAO bị gắn chủ đề giá rồi đẩy khách sang bảng giá (đã dính, vá bằng `gia ca(?!o)`).
     Chạy **`node scripts/kiem-dln-map.js --sai-lech`** để đọc bảng "bài | chủ đề được gán | chuỗi khớp" bằng mắt.
     Sửa một bài lệch thì khai vào `GHI_DE`, **đừng sửa bảng chuyên mục** — một dòng đó kéo theo hàng chục trang.
   - Cụm tiếng Anh chỉ có 2 bài index nên 2 trang EN còn 1 thẻ, 1 trang còn 2. `templates/blog-post.html` có rule
     `[data-so="1"]` / `[data-so="2"]` để lưới 3 cột không kéo giãn 1 thẻ hết 1000px.
     ⚠️ Thuộc tính `data-so` gắn vào `<div class="blog-related-grid">`, **TUYỆT ĐỐI không thêm gì vào
     `<section class="blog-related">`** — `cap-nhat-lastmod.js` dòng ~110 khớp chuỗi đó CHÍNH XÁC để loại khối này khỏi dấu
     vân; regex trượt là 141 bài bị đóng dấu "Cập nhật" + bắn IndexNow oan.
   - Thêm/bớt một bài blog làm ~30–40 file `blog/*.html` đổi khối thẻ (trần là trạng thái toàn cục) — **bình thường, cứ
     commit kèm**, giống ghi chú về 4 file `.woff2` ở mục Phông. Dấu vân đã loại khối này nên không trang nào bị đóng dấu.
   - `generate-blog-pages.js` nay **throw khi có bài lỗi** thay vì chỉ in ra. Lỗ này có từ trước: vòng ghi file bắt lỗi theo
     từng bài rồi chỉ `console.error`, build vẫn trả về 0 → file HTML **CŨ** của bài hỏng nằm nguyên trên đĩa, `git status`
     trông sạch ở đúng bài đó, và bản cũ lên thẳng production.
   → Máy canh **R24**: đích phải còn index THẬT (đọc lại `blog-seo.js`, **không suy** từ việc "có trong bảng") · không tự trỏ ·
   không trùng trong trang · không rò ngôn ngữ (đọc khoá `lang` trong bảng, không đoán theo tên file) · không đích nào quá
   **15%** tổng thẻ — cố ý là ngưỡng THÔ chứ không chép lại công thức trần, chép là đẻ thêm chỗ phải giữ đồng bộ tay ·
   `data-so` khớp số thẻ · **≥ 90% trang có thẻ dẫn lên bậc cao hơn** (thiếu mục này thì ai đó đổi bảng bậc làm tỉ lệ rơi về
   mức cũ 46% mà không ai kêu).
   - **Đích NGOÀI blog** (`DICH_NGOAI` trong dln-map.js), 2 trang:
     · `menu.html` — bậc R, **`lang: null`** nên phục vụ cả cụm Việt lẫn Anh (26 trang ẢNH, trung tính ngôn ngữ).
       Nhận **42/421 thẻ**. Nhờ nó 2 trang EN từ 1 thẻ lên 2 thẻ.
     · `duong-di/` — bậc A, **`lang: "vi"`** vì trang toàn chữ tiếng Việt (h1, hướng dẫn, FAQ). Nhận **4 thẻ**.
     ⚠️ Trang nhiều CHỮ phải khai đúng `lang`; chỉ trang gần như thuần ảnh mới để `null`. Đẩy khách đọc tiếng Anh
     vào trang tiếng Việt chỉ để đủ 3 thẻ là tối ưu con số, không tối ưu người đọc.
     Vì khối giờ có cả trang lẫn bài, tiêu đề đổi thành **"Gợi ý cho bạn" / "You might also like"** (`ui()` trong generator) —
     chữ đó nằm trong vùng bị gỡ khỏi dấu vân nên đổi được, đã kiểm.
   - ⚠️ **Mã chủ đề `di-lai` TÁCH khỏi `dat-ban` — đừng gộp lại.** Bản đầu nhét `duong di|do xe` chung vào `dat-ban`,
     nên bài "Quán Nướng Có Chỗ Đỗ Xe" / "Gần Trung Tâm" / "Gần Hồ Tuyền Lâm" chấm y hệt bài về đặt bàn, mà chúng đều
     mang thêm `nuong` nên `tip-chon-cho-ngoi-quan-nuong` luôn thắng. Kết quả: `duong-di/` chỉ được 3 thẻ và rơi vào 3 bài
     KHÔNG nói về đường đi (nhóm 10 người, team building, hoàng hôn). Tách mã xong nó về đúng 3 bài nói về vị trí/đỗ xe.
     **Thẻ đặt sai chỗ còn tệ hơn không có thẻ** — thêm đích mới thì phải mở ra xem nó rơi vào đâu, đừng chỉ đếm số.
   - ⚠️ **ĐỪNG thêm thẻ "Đặt bàn" trỏ `index.html#booking`** — đã thử rồi BỎ. `templates/blog-post.html` dòng ~119 đã có sẵn
     khối CTA nền đen nút vàng "Đặt bàn ngay →" nằm NGAY DƯỚI khối gợi ý, cùng màn hình. Thêm thẻ là nhân đôi cùng lời mời mà
     vẫn chiếm một suất: đo thật nó ăn 17 suất, kéo `team-building-da-lat` (bài index) từ 20 xuống **5** link.
     Khối gợi ý để dẫn tới trang CHƯA có lối vào rõ ràng — `menu.html` đúng loại đó, form đặt bàn thì không.
   - **GA4 cho cú bấm thẻ**: sự kiện `bam_the_goi_y` trong `js/lazy-tracking.js` (cuối file), kèm `link_url`, `link_text`,
     `o_thu` (1 = ô trái), `tu_trang`, `transport_type: 'beacon'`. Bắt ở giai đoạn **capture** và gọi `batPixel(false)` trước —
     chạm/rê chuột thường đã bật đủ 5 pixel (bug #9) nhưng khách dùng BÀN PHÍM thì chưa sự kiện nào nổ.
     ⚠️ Giữ `send_to: 'G-2VFBZDY6CD'`, thiếu là gtag gửi cả sang Google Ads. ⚠️ Không đọc thuộc tính bố cục trong handler.
     Phải đăng ký `o_thu`/`link_url` ở GA4 → Quản trị → Định nghĩa tuỳ chỉnh mới cắt báo cáo được, và chỉ tính từ lúc đăng ký.
   ⚠️ **Còn lại, chưa làm:** hai bài bậc O ít được trỏ nhất (`dac-san-da-lat-mua-ve`, `an-vat-da-lat-buoi-toi`) còn 3 link mỗi
   bài; cố ý **không** đặt "sàn" vì ép sàn là buộc phải chèn thẻ lạc đề. Hai bài EN vẫn chỉ 2 thẻ — đó là giới hạn DỮ LIỆU
   (site chỉ có 2 bài EN index), muốn 3 thẻ thì phải viết thêm bài tiếng Anh, không phải sửa bảng.

38. **Bộ ảnh Canon "Viết Báo" — tên file, và tàu thật khác toa check-in** (22/09/2026, commit `02f77ab3`, `d8077a36`).
   Sếp gửi 24 ảnh qua Drive; dùng cho 2 thẻ + 2 ô gallery trang chủ, hero 3 trang dịp, ảnh đại diện 6 bài blog.
   - **Tên file: tả đúng thứ trong ảnh + có `da-lat`** (sếp dặn, cho SEO) — một lần mỗi tên, ghép cụm khách hay tìm
     (`quan-nuong-da-lat-…`, `tau-lua-da-lat-…`, `cap-doi-bien-cau-hon-da-lat`), không ghi điều ảnh không chứng minh
     được (tàu "đang chạy", cổng "vào"). Không để tên máy ảnh (`3M0A…`, `IMG_…`).
   - Ảnh mới đặt **tên mới**, không chép đè `gallery-N`: service worker giữ `/assets/images/` kiểu cache-first, đè cùng
     tên là khách cũ còn thấy ảnh cũ. `gallery-N` vẫn cố ý giữ tên (lịch sử lập chỉ mục ảnh, xem #32).
   - ⚠️ **Toa cửa sổ BO TRÒN khung đỏ nâu (mái trắng) là khu check-in đoàn tàu riêng của quán**, không phải tàu
     Đà Lạt – Trại Mát (sếp xác nhận 22/09/2026) — đã từng đặt nhầm dưới thẻ "Khoảnh Khắc Săn Tàu", gỡ ở `d8077a36`.
     Tàu thật: toa cửa sổ **vuông** viền vàng, chữ "DALAT PLATEAU RAIL ROAD" + "VNR". Toa bo tròn viền LED trắng ban
     đêm (ảnh quán về đêm, nhóm bạn) chưa hỏi → alt chỉ ghi "toa tàu sáng đèn". **Ảnh nào không thấy chữ VNR thì
     đừng gắn tên tuyến và đừng dùng cho nội dung "săn tàu" / "view xe lửa".**
   - Quy trình: xuất 1200px từ ảnh gốc Drive → thêm tên vào `scripts/tao-anh-webp.js` (trang chủ/dịp) hoặc tạo bộ
     `.webp` + `-400w` + `-800w` trong `assets/images/blog/` → bảng `ANH` của `tao-anh-chia-se.js` → **mở ảnh cắt ra
     xem** (3 khung máy tự cắt mất chữ đèn / bảng tên, phải khai `tam`).

39. **Setup hứa "hoa tươi, nến" trong khi hoa là hoa nhựa, không có nến** (23/09/2026, commit `bd4c08c9` + commit sau nó).
   Trang cầu hôn có thẻ "Hoa hồng đỏ — bó hoa hồng tươi" + "Hàng nến lung linh"; trang sinh nhật có thẻ "Nến lung linh";
   ~70 câu ở trang chủ (cả bản dịch EN), llms.txt, 31 bài blog ghi "hoa tươi, nến và bảng chúc mừng".
   - Đã gỡ 3 thẻ; lưới 4 thẻ (cầu hôn) dùng `.dip-features-4` = 2×2, lưới 5 thẻ (sinh nhật) dùng `.dip-features-5` = flex,
     hàng cuối căn giữa (`css/dip-landing.css`). Bỏ luôn câu "tặng 1 bông hồng cho mỗi khách nữ" (bài 8/3).
   - "hoa tươi" → "hoa trang trí"; "nến" gỡ khỏi mọi câu tả setup. Giữ nguyên: thổi nến bánh kem, lễ hội hoa, hoa khô làm
     quà, "than hoa tươi", lời khuyên khi chọn quán khác.
   - **Ảnh `gallery-3` / `gallery-4` CÓ nến thật trong ảnh** (chân nến 3 cây; 1 cây nến sau bình hoa) → sếp bảo thay (23/09):
     `gallery-3` ← `ban-tiec-trang-tri-hoang-hon-da-lat` (IMG_0246 bộ "Viết Báo", cắt bỏ khách thật ở mép phải; hero + og
     trang sinh nhật + ô gallery, nhãn ô đổi "Tiệc sinh nhật" → "Bàn tiệc trang trí" vì ảnh không phải cảnh sinh nhật) ·
     `gallery-4` ← `cap-doi-ngam-hoang-hon-nha-long-da-lat` (IMG_5378; mục Câu chuyện + ô "Hẹn hò"). File `gallery-3/4` cũ
     vẫn để trên đĩa (không trang nào gọi) — xoá là 404 với Google Images. **Chọn ảnh setup mới: mở ra soi nến trước.**
   → Máy canh: mẫu thứ 11 trong **R8r** (câu có setup/trang trí/bàn tiệc mà nhắc hoa tươi / nến / hoa hồng / candle / rose).

40. **TẠM ẨN bài `tip-chon-cho-ngoi-quan-nuong`** ("Chỗ ngồi quán nướng Đà Lạt: dãy nào ngắm được xe lửa?") — sếp Tuấn
   bảo 23/09/2026, chưa nói lý do / hạn. Cách ẩn là cơ chế sẵn có: khai `"tip-chon-cho-ngoi-quan-nuong": ""` trong
   `noindex` của `data/blog-seo.js` → trang mang `noindex`, ra khỏi sitemap, trang Blog, danh sách tĩnh, trang tác giả,
   thẻ "Gợi ý cho bạn". URL vẫn mở được nếu ai có link (GitHub Pages không trả 404 cho file còn tồn tại).
   **Hiện lại = làm ngược 4 chỗ** (đều có ghi chú "TẠM ẨN 23/09/2026"): xoá dòng noindex · mở comment dòng của nó trong
   `DICH` ở `data/dln-map.js` (generator throw nếu đích đang noindex nên phải gỡ khi ẩn) · chép lại thẻ `<p>` link
   `data-i18n="seat.guide"` cuối mục `#chon-cho-ngoi` trang chủ (khoá dịch vẫn còn trong translations.js) · chép lại câu
   "Muốn xem kỹ từng dãy trước khi nhắn, quán có bài riêng về <a…>cách chọn chỗ ngồi theo dãy</a>. Còn đặt bàn…" trong bài
   `quan-an-gia-dinh-da-lat` (blog-seo.js). Lấy bản gốc bằng `git show <commit ẩn bài>^:<file>`.
   ⚠️ Mục "Chọn chỗ ngồi" trên trang chủ (3 thẻ dãy bàn) và câu về dãy G / "kín chỗ trước 2–4 tuần" trong vài bài khác
   **vẫn đang hiện** — sếp chỉ bảo ẩn bài.

41. **Thay TOÀN BỘ ảnh chụp cũ bằng bộ "Viết Báo"** (sếp Tuấn 23/09/2026: "thay tất cả ảnh cũ… thay toàn bộ").
   Quét mọi trang web thật + dist: **0 ảnh chụp cũ còn được gọi**. Cố ý GIỮ: `tiktok-thumb-*` (poster của video TikTok thật,
   thay là ảnh chờ không khớp video), `hero-video.mp4`, trang menu in (`menu-pages/`), favicon. File ảnh cũ để nguyên trên
   đĩa (xoá là 404 với Google Images), không trang nào gọi.
   - **Blog:** 136 ảnh đại diện + 236 ảnh chèn trong 141 bài (`data/blog-data.js`, 2 ghi đè trong `blog-seo.js`). Máy chia
     theo chủ đề tên file cũ (view-xe-lua → CHỈ 2 ảnh tàu thật · mon/ban-nuong → ảnh bàn lẩu nướng · view-nha-long có chữ
     "đêm/lên đèn" → ảnh đêm…), mỗi bài không lặp ảnh, bài tiếng Anh alt tiếng Anh. 11 bài index chọn ảnh đại diện bằng tay.
     Ảnh dùng trong blog nằm ở `assets/images/blog/<tên>.webp` + `-800w` + `-400w` (1200x800).
   - **Trang chủ:** poster hero (= LCP điện thoại) `co-gai-ngam-hoang-hon-nha-long-da-lat` dọc 1200x1802 / webp 1000x1502 —
     ⚠️ bản CÙNG TÊN trong `blog/` là bản NGANG, ảnh cắt chia sẻ phải lấy bản blog. Thẻ "Chiều Vàng Thung Lũng" + ảnh chia sẻ
     5 trang tĩnh ← `hoang-hon-nha-long-da-lat` · ô gallery 5 ← cổng tròn ban ngày, nhãn "View xe lửa" → **"View nhà lồng"**
     (2 ảnh tàu thật đã nằm ở thẻ trải nghiệm) · ô 6 "Kỷ niệm" ← cặp đôi vườn hoa · schema Restaurant.image · nền mờ khối đặt
     bàn `nen-dat-ban-quan-nuong-da-lat` (css/style.css). Thẻ gợi ý trỏ Thực đơn / Đường đi (`DICH_NGOAI` trong dln-map.js).
   - **Săn tàu:** mục "Ảnh thật tại quán" 4 ảnh → 2 (bộ mới chỉ có 2 ảnh tàu THẬT: 3M0A7471 ngày, 3M0A6094 đêm).
   - `tao-anh-chia-se.js`: bảng ANH chỉ còn ảnh đang dùng, **mỗi ảnh MỘT dòng** (tên ảnh cắt theo tên file — hai dòng cùng tên
     là ghi đè nhau). Khung vuông 2 ảnh phải khai tâm tay (máy cắt hụt người).
   - **KHÔNG dùng 4 ảnh:** IMG_0902 / 5365 / 5381 treo biển "Tiệm Nướng & Chill Xóm Lèo" kèm SĐT 0764 527 336 (khác số quán —
     khách dễ nhầm) · IMG_5385 nền đầy khách thật lộ mặt. Ảnh có khách thật đang dùng (3M0A4655, 3M0A6094, IMG_2298) vẫn chờ
     sếp về quyền ảnh (mục 83) — nay mỗi ảnh xuất hiện ~27 lần trong blog.

42. **Ảnh minh hoạ lấy từ Wikimedia Commons cho mục nói về nơi KHÁC ngoài quán** (sếp bảo "tìm ảnh trên mạng", 23/09/2026).
   30 khung / 28 ảnh trong 10 bài index: đặc sản mua về (6) · ăn vặt buổi tối (4) · về đêm đi đâu (4) · cắm trại (4) ·
   lịch trình 3N2Đ (4) · mùa nào đẹp (3) · nướng ngắm xe lửa (2) · view nhà lồng (1) · 2 bài tiếng Anh (1+1).
   - ⚠️ **Thân bài của 19 bài trong `pillars` (`data/blog-seo.js`) GHI ĐÈ thân bài cùng id trong `data/blog-data.js`** —
     gồm cả 17 bài đang index. Sửa `body` trong blog-data.js cho các bài đó là sửa bản chết, build không đổi gì (đã dính: chèn
     27 ảnh vào blog-data.js rồi mới phát hiện, hoàn tác). Trước đợt này thân pillar có **0 ảnh chèn**; "236 ảnh chèn" ở #41
     nằm trong bản chết + bài noindex. Tra nhanh: `pillars[id].body` có thì sửa ở blog-seo.js (đọc `vm`, thay chuỗi đã mã hoá
     `JSON.stringify(s).slice(1,-1)` — xem #25).
   - **Chỉ dùng ảnh giấy phép tự do** (CC BY, CC BY-SA, phạm vi công cộng — không NC/ND), tải về tự chứa, WebP 1200/800/400
     (ảnh gốc hẹp hơn 1200 thì giữ nguyên cỡ, không phóng — dã quỳ 1000w). Mỗi ảnh nằm trong `<figure class="anh-nguon">`
     + figcaption "Ảnh: <tác giả>, <giấy phép>, qua Wikimedia Commons.", link `rel="nofollow"` (ghi công, không phải trích
     nguồn — R8d bỏ qua nofollow). CSS `.anh-nguon` ở `style.css`.
   - ⚠️ **KHÔNG cắt ảnh — giữ nguyên khung gốc** (sếp bỏ chữ "đã cắt khung" 23/09/2026). CC BY / BY-SA **4.0** buộc khai
     "đã chỉnh sửa" nếu cắt; thu nhỏ + đổi định dạng thì giấy phép cho phép (mục 2(a)(4)), không phải khai. Vì vậy ảnh mang
     đủ tỉ lệ gốc (4:3, 3:2, 16:9…). Sổ ghi `rongGoc`/`caoGoc`, R28 mục (d) chặn ảnh bị cắt. Muốn cắt thì phải ghi lại
     "đã chỉnh sửa" trong chú thích.
   - **Ảnh ngoài KHÔNG dùng để tả quán**, không làm ảnh đại diện / og:image (ảnh chia sẻ không mang được chú thích). Mục nói về
     chính quán thì dùng ảnh thật của quán (bộ "Viết Báo"). 7 bài index còn lại toàn nói về quán → đã chèn ảnh quán ở #44.
   - Viết alt/chú thích theo thứ THẤY trong ảnh, không gắn địa danh ảnh không chứng minh được: ảnh bánh căn không rõ nơi chụp →
     tên `banh-can-do-khuon-dat-nung` (không "da-lat"); cây cà phê → "gần Đà Lạt", không ghi Cầu Đất/Arabica. Loại ảnh lấy
     người lạ làm chủ thể (giấy phép CC lo bản quyền, không lo quyền hình ảnh cá nhân) và ảnh có watermark to.
   - `fixAssetPaths()` (generate-blog-pages.js) nay đổi cả `srcset` — trước chỉ đổi `src="assets/`, các bản 400w/800w trỏ
     `blog/assets/…` hỏng.
   - Sổ nguồn: **`data/anh-nguon-ngoai.json`** (tác giả, giấy phép, trang gốc). Thêm ảnh ngoài mới = thêm dòng vào sổ.
     Máy canh **R28**: ảnh trong sổ chỉ được hiện trong khung anh-nguon có đủ link trang gốc + tên tác giả + link giấy phép;
     khung anh-nguon chỉ chứa ảnh trong sổ; không làm og:image. Đã bẻ thử 3 kiểu, bắt đủ.
   - Công cụ tìm + soi ảnh (gitignore): `plans/cong-cu-anh-commons/` — `soi.js` dựng bảng xem trước theo chuyên mục/từ khoá
     Commons, `tai-goc.js` tải bản lớn + giấy phép, `xuat-nguyen.js` xuất giữ nguyên khung (`cat-khung.js` bản cũ có cắt — đừng dùng cho ảnh CC), `chen-anh-pillar.js` chèn vào blog-seo.js.
     ⚠️ Bảng xem trước từng lưu đè ảnh cùng tiền tố tên (khoá cache cắt 60 ký tự hex) — nay dùng md5 cả tên; **luôn soi lại
     bản cắt cuối trước khi dùng**, đừng tin bảng xem trước.

44. **Mục "Cẩm nang" trên trang chủ + ảnh quán cho 7 bài index** (24/09/2026, sếp duyệt "làm đi").
   - **Vì sao**: 11/17 bài index không có link nào từ THÂN trang chủ (chỉ nav/footer); Google chỉ ~1 lượt/ngày tìm trang mới
     (memory crawl budget) và Search Console báo 15 trang "đã phát hiện – chưa lập chỉ mục". Nay `<section id="cam-nang">`
     (trước bản đồ) chia 3 nhóm, link cả 11 bài → **17/17**. Chỉ chữ, không ảnh (nằm dưới màn đầu, không làm nặng trang chủ);
     CSS `.guides-*` trong style.css, không cần critical CSS. Chữ có `data-i18n="guides.*"` — **sửa chữ thì sửa cả 2 ngôn ngữ
     trong translations.js** (bug #0); bản EN ghi "(in Vietnamese)" vì bài là tiếng Việt.
     ⚠️ **Thêm bài index mới → thêm một dòng vào Cẩm nang** — máy canh **R30** chặn bài index trong sitemap thiếu link từ thân
     trang chủ (không tính nav/footer/noscript/chú thích).
   - **Ảnh quán cho 7 bài index chưa có ảnh trong bài** (hẹn hò, setup sinh nhật, bao nhiêu tiền, lẩu mùa lạnh, món nướng, team
     building, gia đình): 14 ảnh bộ "Viết Báo", 2 ảnh/bài, chèn vào thân **pillar** trong blog-seo.js (xem #42), `<img>` thường có
     srcset 400/800/1200 + sizes (không bọc `anh-nguon`). Alt lấy nguyên bản đã viết sau khi mở ảnh. Cố ý **không** dùng 3 ảnh có
     khách thật lộ mặt đang chờ sếp về quyền ảnh (#41) và không lặp ảnh đầu bài. Kiểm Chrome 412px × 1,75: 14/14 ảnh tải được,
     chọn bản 800w. Script `plans/cong-cu-anh-commons/chen-anh-quan.js` (có chặn ảnh trôi sang mục sau; mục kết thúc bằng
     danh sách thì truyền `"</ul>"` — lần đầu cộng cứng 4 ký tự nên chèn vào giữa `</ul` và `>`, đã sửa).

49. **Tên phường là "Xuân Trường - Đà Lạt", không phải "Xuân Trường, Đà Lạt"** (sếp Tuấn chốt 29/09/2026). Sau sáp nhập 2025
   "- Đà Lạt" là một phần tên phường; dấu phẩy là coi Đà Lạt như thành phố. Footer, Google Maps, Apple Maps, Tripadvisor,
   Instagram, TikTok vốn ghi gạch nối, còn web ghi dấu phẩy 62 chỗ (có 3 chỗ trong `llms.txt`) → đã chuẩn hoá:
   **VI** `111 Huỳnh Tấn Phát, Phường Xuân Trường - Đà Lạt, Lâm Đồng` · **EN** `111 Huynh Tan Phat, Xuan Truong - Da Lat Ward,
   Lam Dong` (khớp `site-config.js`). Schema `PostalAddress` giữ tách trường như cũ (`addressLocality: "Đà Lạt"`).
   Cùng đợt: trang chủ bỏ tự xưng "đẹp nhất" — `<title>`, og:title, twitter:title, WebPage.name = H1 ("Quán Nướng Đà Lạt View
   Đẹp — Tiệm Nướng Trạm Dừng Chill"); `Restaurant.description` = khối B của bộ bio các kênh (mô tả xoay quanh view).
   → Máy canh: R7d nay bắt thêm dạng dấu phẩy, và quét cả `llms.txt`.

55. **Trang Chính sách dữ liệu `/chinh-sach-du-lieu/` + dòng đồng ý dưới 5 form** (02/11/2026 — sếp "đưa lên hết đi", rồi chốt
   qua 4 câu hỏi: KHÔNG dùng SĐT khách nhắn khuyến mãi · xin đồng ý bằng dòng chữ "bấm gửi = đồng ý", không ô tick · giữ thông tin
   đặt bàn 12 tháng · email lienhetramdungchill@tramdungchill.vn, trả lời trong 7 ngày. Chưa có tên hộ kinh doanh / MST → trang
   ghi tên quán; sếp gửi thì thêm vào mục 1).
   - **Trang** `chinh-sach-du-lieu/index.html`: vỏ chép y khuôn `duong-di/` (critical CSS phông lót + CHU-NHANH → là bản chép thứ 7,
     đã thêm vào `FILES` của kiem-phong-lot.js; CSS đồng bộ; preload 8 phông; WebPage + BreadcrumbList viết tay, KHÔNG FAQ).
     Đăng ký ở 5 chỗ: `generate-nav.js` targets · `generate-footer.js` targets + link `footer.policy` trong cột "Liên kết" (href
     tuyệt đối `/chinh-sach-du-lieu/` để navItem giữ nguyên, dich-trang tự trỏ bản cùng tiếng) · `generate-blog-pages.js`
     staticPages (sitemap, yearly, 0.3) · `seo-geo-verify.js` EXPECTED R7c · kiem-phong-lot FILES. Mốc MUA / `?v=` / dns-prefetch
     do toi-uu-tai-trang tự gắn (quét mọi .html) — không phải làm tay.
   - **Dòng đồng ý** `<p class="form-dong-y">` ngay dưới nút gửi của 5 form: trang chủ mang `data-i18n="booking.form.consent"`
     (khoá vi + en trong translations.js, bug #0), 4 trang dịp chữ cứng (team-building đặt trước `.form-hint` vì form đó không có
     `.form-trust`). CSS `.form-dong-y` cuối khối `.form-trust` trong style.css. Trang chủ + 4 trang dịp bị đóng dấu "Cập nhật" — đúng.
   - **Dịch 6 thứ tiếng** 37–38 câu/thứ tiếng (trang + dòng đồng ý + nhãn footer), nạp cùng đợt. Trang nước ngoài: "Zalo" → WhatsApp,
     "nhóm Zalo của nhân viên" → "group chat của đội đặt bàn" (R33 cấm chữ Zalo), địa chỉ giữ tiếng Việt trừ bản Anh, số `+84 989 765 070`
     (bộ kiểm coi là cùng số với 0989.765.070). Title zh/ja ≤ 32 chữ nên dùng "Trạm Dừng Chill" thay tên đầy đủ.
   - ⚠️ **Build trên máy khác máy sếp làm 8 file .woff2 đổi byte dù bộ ký tự KHÔNG đổi** (`plans/cong-cu-mua/so-ky-tu.js` báo "mới:
     không, mất: không" — subset-font ra byte khác giữa hai máy). Đã `git checkout -- assets/fonts/` để khách khỏi tải lại ~115 KB phông
     vô ích. ⚠️ Làm vậy SAU `bundle-js` thì phải chạy lại `generate-blog-pages.js` thêm MỘT lần: lần đầu nó băm CSS trước khi
     toi-uu-tai-trang gắn lại `?v=` phông vào CSS → 141 bài trỏ vân tay CSS cũ (máy canh "Link CSS kèm vân tay" bắt được).
   - Nháp gốc + quyết định của sếp: `docs/nhap-chinh-sach-du-lieu.md` (đã đổi trạng thái "ĐÃ ĐĂNG"). Em không phải luật sư — câu
     "Luật Bảo vệ dữ liệu cá nhân năm 2025 (hiệu lực 01/01/2026)" là theo hiểu biết tới 06/2026, sếp nên nhờ người có chuyên môn
     đọc lại mục 7 một lần. Đổi chữ trang này = dịch lại 6 thứ tiếng (#54).

56. **Nghỉ Tết 2027: 30/01 (23 tháng Chạp) → hết 06/02 (Mùng 1), mở lại Mùng 2 (07/02)** — sếp Tuấn chốt 02/11/2026 ("30/1 (23 tết) - 6/2 (m1 tết)
   nghỉ tết"); "mở lại Mùng 2" là em suy từ khoảng nghỉ + phụ thu Mùng 2–8, sếp chưa nói khác. Nguồn chuẩn: `facts.json` → `nghiTet`.
   Web trước đó hứa "mở tất cả các ngày, kể cả cuối tuần và lễ" ở 7 FAQ và không nói gì về nghỉ Tết (#48 chờ đúng câu này).
   Đã sửa 12 chỗ, tất cả mang chữ **"Tết 2027"** để grep gỡ sau Tết:
   - **Chặn ngày trong form**: `js/booking.js` (sau khối thiếu trường) và script inline 4 trang dịp so chuỗi `YYYY-MM-DD` của ô date với
     `'2027-01-30'…'2027-02-06'` → toast / alert `notify.nghiTet` + focus ô ngày. `min` của ô date không chặn được khoảng giữa nên phải
     kiểm lúc gửi. ⚠️ App nhận đơn (app.tramdungchill.vn, repo riêng) và GBP chưa biết lịch nghỉ — việc của sếp.
   - **Ghi chú 🧧 dưới ô ngày** của 5 form (`booking.form.date.note` vi+en ở trang chủ, chữ cứng ở 4 trang dịp).
   - **FAQ giờ mở cửa**: index `faq.a2` (HTML + translations vi/en + JSON-LD), menu, duong-di, 4 trang dịp — thêm câu "Riêng Tết 2027…"
     vào cùng chuỗi nên JSON-LD khớp text luôn (sync-faq-schema.js chạy lại vẫn 54 câu khớp). 2 bài gốc tiếng Anh thêm "(closed for Tết…)".
     `llms.txt` thêm trong ngoặc.
   - **Thanh đặt bàn mùa Tết** (`mua-le.json` sticky.sub): "Nghỉ 30/01–06/02 · Mở lại Mùng 2, phụ thu 10% tới Mùng 8" — hiện từ 15 tháng Chạp
     (22/01/2027) tới Mùng 8 theo cơ chế #48; sau 06/02 vế "nghỉ" là chuyện đã qua, chấp nhận được.
   - **Dịch**: 9 câu vi + 3 câu en-gốc × 6 thứ tiếng. Mẹo giữ bộ chữ số khớp: không viết "07/02" trong bản dịch khi bản Việt ghi "Mùng 2"
     (thêm số 07 là bộ kiểm báo lệch) — dùng "2nd day / 初 2 / 2일째 / 2 日目 / 2-го дня / วันที่ 2". Ghép câu Tết vào BẢN DỊCH CŨ của
     đoạn FAQ (tra `data/ban-dich/<mã>.json` bằng chuỗi con) chứ không dịch lại cả đoạn — giữ giọng đã soát.
   - ⚠️ **Sau 06/02/2027 (hoặc khi sếp báo lịch Tết sau)**: grep "Tết 2027" + "2027-01-30" + "🧧" rồi gỡ / đổi ngày ở: booking.js,
     4 trang dịp (script + ghi chú), index.html + translations.js (date.note, faq.a2, notify.nghiTet), menu/duong-di/dip FAQ, blog-seo.js
     (2 bài EN), llms.txt, mua-le.json, facts.json. Gỡ xong phải dịch lại các câu đổi (R33). Roadmap tuần 4 (Tết 2027) nhớ việc này.

57. **Nội dung nguyên bản: số đo hóa đơn thật + VideoObject video đường đi** (11/11/2026, sếp "làm đi" sau khi được báo đối thủ
   có thể đoán lượng khách từ số này). Bài `an-nuong-da-lat-bao-nhieu-tien` thêm mục "Khách thật chi bao nhiêu? Số đo từ 17.455
   hóa đơn" — số lấy đúng `facts.json` → `_veGiaNguoi`, đo lại thì sửa cả facts.json lẫn mục này (và dịch lại 6 thứ tiếng).
   - ⚠️ **Đếm hóa đơn thì viết "N hóa đơn", đừng viết "trên/hơn/khoảng N bàn"**: check-facts coi dạng đó là SỨC CHỨA quán
     (chuẩn 250 bàn). ⚠️ Câu nhắc Tết mà có "không phụ thu / no surcharge" phải kèm "10%" hoặc "Mùng 2–8" — R8r bắt cả bản dịch EN.
   - Trang Đường đi: khối `VIDEO_JSONLD` **sửa tay** cho YouTube `KaivEzo606E` (kênh @TramDungChill của quán) — số đọc từ trang
     YouTube công khai (tiêu đề, ngày đăng, `PT0M42S`, ảnh bìa oEmbed). Thay video thì đọc lại. JSON-LD tính vào dấu vân lastmod.
   - Chưa có lời thoại / lộ trình bằng chữ (việc treo từ #25): phụ đề chỉ có bản tự động, không tải được một cách chính đáng —
     **chờ sếp gửi lộ trình**. Mô tả video trên YouTube còn ghi "Phường 11 … 67000" (địa chỉ cũ) — sếp tự sửa trong YouTube Studio.

65. **Trang tuyển dụng `/tuyen-dung/`** (28/12/2026). Gõ "tuyển phục vụ quán nướng đà lạt" thì quán khác lên trang đầu nhờ có trang tuyển dụng
   riêng, web mình chưa có trang nào. Khuôn chép từ `chinh-sach-du-lieu/`; màn đầu điện thoại 390px phải thấy đủ lương, chỗ ở, nút gọi.
   - **Năm trang** (bài thứ năm thêm 01/01/2027): trang chung `/tuyen-dung/` (3 việc), mỗi việc một trang `phuc-vu.html`, `bep-chinh.html`, `phu-bep.html`. Ba trang việc là chỗ gắn
     JobPosting để lên mục Việc làm của Google (Việt Nam có trong danh sách nước dùng được, tài liệu Google bản 08/09/2026). Dòng lương ở đầu trang
     chung dẫn sang từng trang việc.
   - **Bài viết `viec-lam-da-lat-bao-an-o.html`** nhắm người gõ "việc làm đà lạt bao ăn ở", trả lời bao ăn ở gồm gì và nên hỏi gì trước khi lên. Bài nhắc
     cả 3 việc nên KHÔNG gắn JobPosting; lương nằm ở dòng đầu trang và ở bảng ba việc, R37 so với trang việc. Giá phòng trọ và lương tối thiểu trong bài có
     ghi ngày đọc + nguồn: đọc lại nguồn rồi mới đổi số.
   - **Số 0982 713 149 chỉ dùng cho tuyển dụng và chỉ nằm trong `tuyen-dung/`.** Đây là ngoại lệ duy nhất của luật nút Zalo mở OA (#60): R25(f) tha đúng
     các trang đó + đúng số đó, số này lọt sang trang khác là báo đỏ. R37 canh chiều ngược lại: thân trang không được lẫn số đặt bàn hay OA.
   - **Người xin việc không tính là khách.** Trang tự mang hai id `stickyBookBar` + `fabContact` để thanh "Đặt bàn" và cụm nút nổi dùng chung không
     chèn vào; nút gọi của quán trên nav ẩn bằng CSS riêng của trang; không gắn Meta / TikTok Pixel; GA4 đếm bằng tên riêng `tuyen_dung_goi`,
     `tuyen_dung_zalo` thay cho `click_phone`, `click_zalo`.
   - **Không dịch** (`KHONG_DICH` trong `scripts/ngon-ngu.js`): sitemap chỉ khai vi + x-default. Bỏ dòng đó là R33 đòi dịch đủ 6 thứ tiếng.
   - **Đổi lương / giờ**: sửa ở BỐN chỗ — thẻ việc ở trang chung, thẻ việc + dòng lương đầu trang ở trang việc, khối `JOB_JSONLD` của trang việc, dòng lương
     + bảng + câu hỏi trong bài bao ăn ở — và ngày
     «Cập nhật»; R37 báo đỏ khi lệch. Sửa câu hỏi thì chạy `sync-faq-schema.js`. Chỉ ghi điều chủ quán đã duyệt; không ghi số ngày nghỉ mỗi tháng,
     bảo hiểm, hạn nộp.
   - ⚠️ **Trang chung KHÔNG gắn JobPosting**: Google chỉ cho gắn ở trang có ĐÚNG một việc ("must only be used on pages that contain a single job posting").
     Không ghi `validThrough` vì chủ quán chưa đặt hạn (Google: không biết hạn thì bỏ trống).
   - ⚠️ **`hiringOrganization` phải khai `"@type": ["Organization", "Restaurant"]`** kèm `@id` `#restaurant`. Lên mạng 29/12/2026 chỉ khai `Restaurant`:
     `seo-geo-verify` và `kiem-schema-live.js` đều 0 lỗi, nhưng máy thử của Google báo «Loại đối tượng cho trường hiringOrganization không hợp lệ», loại cả
     3 tin. Khai hai loại thì Google nhận mà quán vẫn chỉ có một thực thể (#11); chỉ khai `Organization` là trái #11. R37 canh.
     Bài học: đổi schema thì dán HTML vào ô «Mã» ở https://search.google.com/test/rich-results TRƯỚC khi gộp, đừng đợi trang lên mới thử.
   - **Tuyển đủ người ở việc nào** thì gỡ trang việc đó (hoặc ít nhất gỡ khối `JOB_JSONLD` và ghi đầu trang là đã đủ): để tin hết hạn nằm lại là vi phạm
     quy định của Google. Đủ hết thì gỡ cả năm trang + link ở chân trang chủ (`CHI-VI` trong `scripts/generate-footer.js`).
   - Link vào trang chỉ có ở chân TRANG CHỦ tiếng Việt, bọc trong mốc `CHI-VI` để `dich-trang.js` bỏ qua khi dựng 6 thứ tiếng.
   - Trang mới kiểu này đăng ký ở: generate-nav · generate-footer · generate-blog-pages (`staticPages`) · sync-faq-schema · kiem-phong-lot (`FILES`) ·
     seo-geo-verify (`FAQ_PAGES`, `EXPECTED`) · ngon-ngu (`KHONG_DICH`).
