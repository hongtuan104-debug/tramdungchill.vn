# Google Search Console — trạng thái & việc cần làm

Rà theo checklist #29 (mục 264–273), ngày **18/09/2026**.
Máy này **không đăng nhập được Search Console**, nên tài liệu chia đôi rõ ràng:
phần máy đo được (đã đo, có số) và phần sếp phải mở GSC bấm.

Chạy lại phần máy bất cứ lúc nào:

```
node scripts/seo-geo-verify.js      # luật R26 — phần tĩnh trong repo
node scripts/kiem-sitemap-live.js   # gọi thật 27 URL trên máy chủ
```

---

## 1. Ba việc cần sếp làm (xếp theo mức đáng làm)

### 1.1 Bật "Enforce HTTPS" trong GitHub Pages — ✅ ĐÃ XONG 10/10/2026

> Sếp đã bật. Đo lại cùng ngày: `http://` → 301 → `https://`, giữ nguyên đường dẫn + tham số.
> Trang Settings → Pages chỉ mở được khi đăng nhập tài khoản chủ `hongtuan104-debug` (cộng tác viên gặp 404).
> Phần dưới giữ lại để biết vì sao từng phải làm.

Hiện `http://tramdungchill.vn/` trả **200**, không chuyển hướng sang https (đo 18/09/2026).
Nghĩa là cùng một nội dung đang sống ở hai địa chỉ. Property trong GSC là dạng
URL-prefix `https://tramdungchill.vn/` nên **bản http không nằm trong báo cáo nào cả** —
Google crawl bản đó thì mình không thấy.

Làm: GitHub → repo `hongtuan104-debug/tramdungchill.vn` → **Settings → Pages** →
tick **Enforce HTTPS** (chứng chỉ đã có sẵn nên tick được ngay).

Bản `www.` thì đã đúng rồi: `www` → 301 → không-www. Không phải làm gì.

### 1.2 Thêm Domain property (mục 264) — bao phủ mọi giao thức, subdomain

Tra DNS 18/09/2026: miền `tramdungchill.vn` **không có bản ghi TXT nào**. Domain property
chỉ xác minh được bằng DNS, nên chắc chắn hiện **chưa có** — GSC đang chỉ có property
URL-prefix `https://tramdungchill.vn/`, xác minh 22/03/2026 bằng file
`googlef9138a5a20ad2da4.html`.

Domain property gộp http + https + www + mọi subdomain vào một báo cáo. Nó **không**
làm Google crawl hay index nhiều hơn — chỉ để nhìn đủ.

Làm: GSC → Thêm thuộc tính → chọn **Miền** → nhập `tramdungchill.vn` → copy bản ghi TXT
→ vào nhà cung cấp DNS (**iNET**, nameserver `ns1/ns2/ns3.inet.vn`) → thêm bản ghi TXT ở
host `@` → quay lại GSC bấm Xác minh.

Giữ luôn property URL-prefix cũ, đừng xoá: dữ liệu lịch sử nằm ở đó, property mới bắt
đầu từ 0 (thực ra GSC vẫn nạp được ~16 tháng dữ liệu, nhưng cứ giữ cho chắc).

### 1.3 Thêm chủ sở hữu thứ hai (mục 265)

Hiện chỉ thấy MỘT tài khoản nhận thư GSC (tài khoản Gmail chính của sếp). Nếu tài khoản đó gặp
chuyện thì mất luôn quyền quản lý property.

Làm: GSC → Cài đặt → **Người dùng và quyền** → thêm tài khoản Gmail thứ hai của quán.
Lưu ý: người được thêm là **chủ sở hữu được uỷ quyền** (delegated owner) — muốn thành
**chủ sở hữu đã xác minh** (verified owner) thì tài khoản đó phải tự xác minh một lần
bằng cách riêng (ví dụ thêm bản ghi TXT thứ hai, hoặc tự tải file xác minh của mình lên).

Rà định kỳ: gỡ tài khoản cá nhân / agency đã hết việc.

---

## 2. Việc chỉ xem được trong GSC (máy này không vào được)

### 2.1 ⏳ Đang treo: 15 trang "Đã phát hiện – hiện chưa được lập chỉ mục"

Thư GSC ngày **09/09/2026**: Google bắt đầu xác thực bản sửa cho lỗi *"Đã phát hiện –
hiện chưa được lập chỉ mục"*, **ảnh hưởng 15 trang** trong sitemap. Thư báo "vài ngày sẽ
xong" — tới 18/09 (9 ngày) **chưa có thư kết quả**.

Sếp mở: GSC → **Lập chỉ mục trang** → lọc theo sơ đồ trang web → mục đó → xem trạng thái
xác thực (Đã qua / Không qua / Đang chạy) và **danh sách URL cụ thể**.

Gửi em danh sách URL đó thì em soi được nguyên nhân từng trang. Biết trước vài điều:

- Sitemap hiện **27 URL**, tất cả đã kiểm live 18/09: trả 200, không chuyển hướng,
  canonical tự trỏ, không noindex. Tức lỗi **không** nằm ở khâu kỹ thuật sitemap.
- "Đã phát hiện – chưa lập chỉ mục" nghĩa là Google **biết URL nhưng chưa buồn tải về**.
  Gửi lại sitemap không chữa được. Thứ chữa được là: liên kết nội bộ mạnh hơn từ trang
  hay được crawl, và nội dung đủ khác biệt để đáng crawl.
- Đếm link nội bộ 18/09: 18 bài blog trong sitemap nhận **5–9 link** từ các trang cũng
  đang index; 11 bài **không có link nào từ thân trang chủ**. Trang chủ là trang Google
  ghé nhiều nhất — đây là chỗ đáng cân nhắc nhất nếu muốn đẩy bài nào đó.

### 2.2 Mục 267 — đọc Lập chỉ mục trang cho đúng

Những URL sau **cố ý** không được index, thấy trong báo cáo là **đúng**, đừng sửa:

| Nhóm | Số lượng | Trạng thái mong đợi trong GSC |
|---|---|---|
| 123 bài blog noindex (canonical trỏ bài gộp) | 123 | Bị loại trừ bởi thẻ 'noindex' |
| `404.html`, `review-qr.html` | 2 | noindex, cố ý không có trong sitemap |
| `dev/utm-builder.html` (công cụ nội bộ) | 1 | noindex, nofollow |
| `/index.html` (bản trùng của trang chủ) | 1 | Trang thay thế có thẻ canonical phù hợp |

Thư GSC 17/08/2026 báo "nguyên nhân mới: Bị loại trừ bởi thẻ 'noindex'" — chính là nhóm
trên, không phải lỗi. Mục tiêu **không** phải đưa mọi URL về "đã index".

### 2.3 Mục 268 — URL Inspection: kiểm cả bản index lẫn bản live

Mỗi lần đổi template thì soi 1 URL đại diện mỗi loại trang (trang chủ, menu, blog index,
1 bài blog, 1 trang dịp, đường đi, trang tác giả). Nhìn 3 dòng: **Canonical do người dùng
khai** ↔ **Canonical do Google chọn** (phải trùng), và lần crawl gần nhất.

✅ **Đã sửa 18/09/2026:** trước đó toàn site có **1.960 link nội bộ trỏ `index.html`**
(nav, footer, breadcrumb, CTA trong bài) trong khi canonical + sitemap khai trang chủ là
`https://tramdungchill.vn/` — hai URL cùng nội dung, mà mọi link nội bộ lại trỏ bản
**không** phải bản mình khai. Google dùng chính link nội bộ làm một tín hiệu chọn
canonical, nên đây là đúng thứ mục 268 bảo đi soi.

Nay **2.496 link trên 158 file** đã đổi sang `/` và `/#booking`; 0 link nào còn trỏ
`index.html`. Kiểm sau khi sửa: 5.282 link nội bộ đều trỏ file có thật, 0 neo `#id`
hỏng, 27/27 dấu vân nội dung không đổi (nên không trang nào bị đóng dấu "Cập nhật" oan),
60/60 luật PASS. Luật **R26 mục (d)** chặn kiểu link cũ quay lại.

Lần tới soi URL Inspection cho trang chủ: **Canonical do Google chọn** phải là
`https://tramdungchill.vn/`. Nếu vẫn thấy `/index.html` thì chờ Google crawl lại —
nó đọc link mới rồi mới đổi.

### 2.4 Mục 269–271 — đọc Hiệu suất

Số lấy từ thư tổng kết tháng của GSC:

| Tháng | Lượt nhấp | Lượt hiển thị |
|---|---|---|
| 5/2026 | 388 | 7.980 |
| 6/2026 | 777 | 13.200 |
| 7/2026 | 800 | 13.400 |
| 8/2026 | **793** | **12.900** |

Ba tháng liền đứng yên. Khi đọc báo cáo Hiệu suất, nhớ:

- So cùng độ dài kỳ (28 ngày ↔ 28 ngày), tách **thương hiệu** ("trạm dừng chill") khỏi
  **không thương hiệu** ("quán nướng đà lạt") — hai nhóm này diễn giải khác hẳn nhau.
- Tách **Điện thoại / Máy tính**: site này gần như toàn khách điện thoại.
- **Vị trí trung bình** là số trung bình để chẩn đoán, không phải thứ hạng thật.
- Một truy vấn hiện ở nhiều URL **chưa chắc** là cannibalization — chỉ xử lý khi URL
  nhận hiển thị thay phiên bất ổn hoặc sai ý định tìm kiếm.
- Báo cáo **Generative AI** (AI Overviews / AI Mode) mới mở giới hạn cho một số property.
  Nếu property của mình chưa có, lượt hiển thị từ AI Overviews **vẫn** được tính trong
  Hiệu suất tổng — đừng kết luận "AI chưa nhắc mình" chỉ vì không thấy báo cáo riêng.
  (Đo độ hiển thị trên AI là việc riêng: xem `docs/do-hien-thi-ai/README.md`.)

### 2.5 Mục 272 — Enhancements / Search appearance

⚠️ **Google đã bỏ hẳn kết quả nhiều định dạng FAQ từ 07/05/2026.** Site vẫn giữ FAQPage
(Bing và bot AI còn đọc). Rich Results Test không thấy FAQ là **bình thường** — đừng sửa
báo cáo cho loại hiển thị Google đã ngừng dùng.

Lỗi dữ liệu có cấu trúc duy nhất site từng dính là "Trường trùng lặp FAQPage" (06/04/2026),
đã hết từ khi bỏ chèn schema bằng JS. Trước mỗi lần commit đã có luật R7e trong
`seo-geo-verify.js` đối chiếu tài liệu Google; sau deploy chạy `node scripts/kiem-schema-live.js`.

### 2.6 Mục 273 — Thao tác thủ công & Vấn đề bảo mật

Rà toàn bộ hộp thư 365 ngày (18/09/2026): **0 thư về thao tác thủ công, 0 thư cảnh báo
bảo mật** cho tramdungchill.vn. Sếp vẫn nên mở GSC xác nhận tận mắt — hai báo cáo này chỉ
tài khoản có quyền mới xem được, và thư có thể bị lọc.

### 2.7 Core Update tháng 11/2026 — đọc số trước / sau (ghi 11/11/2026)

🟢 Google bắt đầu **"November 2026 core update"** lúc 10:06 ngày 10/11 giờ Thái Bình Dương (≈ 01:06 ngày 11/11
giờ Việt Nam), áp cho mọi ngôn ngữ, "có thể mất tới 2 tuần" — trang trạng thái
`status.search.google.com/incidents/WLxcJyC6jMWMfryxsKMc`. Ngày trong GSC tính theo giờ Thái Bình Dương.

| | Kỳ | Ghi chú |
|---|---|---|
| Tuần trước | **03/11 – 09/11/2026** (thứ Ba → thứ Hai) | Đã gồm các thay đổi 02/11 (đoạn mở 6 bài, trang chính sách, nghỉ Tết). Nội dung web lúc đó = commit `cb0c94db`. |
| Tuần sau | **24/11 – 30/11/2026** (thứ Ba → thứ Hai) | Đợt 11 xong 24/11, đợt 12 phát hành 02/12 → đây là tuần trọn duy nhất nằm giữa hai đợt mà cùng thứ với tuần trước. GSC đã đủ số, đọc được ngay. |

⚠️ **Sửa 17/12/2026 — mốc cũ "01/12 – 07/12, đọc ~10/12" bỏ**, vì Google phát hành tiếp một core update ngay sau đó. Lịch đọc thẳng
từ `status.search.google.com/incidents.json` (giờ Thái Bình Dương):

| Đợt | Bắt đầu | Xong |
|---|---|---|
| November 2026 core update | 10/11 10:06 | 24/11 06:03 |
| **December 2026 core update** | **02/12** (theo lời Google; dòng thông báo lại đăng ngày 16/12), "có thể mất tới 3 tuần" | **chưa báo xong** (17/12) |
| December 2026 spam update | 08/12 00:29 | 09/12 04:43 |
| January 2027 core update | báo trước 16/12, "phát hành trong tháng 1/2027" | — |

- **Hạn chế của tuần 24–30/11:** Google khuyên chờ trọn một tuần sau khi xong mới đọc, ở đây không có đủ chỗ. Coi kết quả là sơ bộ.
- **Đọc đợt 12:** so 24/11 – 30/11 với 7 ngày bắt đầu ≥ 7 ngày sau khi Google báo xong, chọn cùng thứ (Ba → Hai). Spam update 08–09/12 nằm
  lọt trong đợt này nên không tách riêng được; tuần so cũng rơi vào Noel / Tết Dương lịch → đọc **vị trí**, đừng đọc lượt nhấp.

GSC giữ số 16 tháng nên tuần mốc không mất, không cần xuất gấp. Đến ngày so: Hiệu suất → Kết quả tìm kiếm →
Ngày → **So sánh** → Tuỳ chỉnh (2 kỳ trên), loại tìm kiếm Web, bật đủ 4 chỉ số → Xuất → Google Sheets. Một file
có sẵn 2 cột cho các tab Truy vấn · Trang · Quốc gia · Thiết bị → gửi em.

**Mốc máy đã chụp 11/11** (để nếu tụt thì đã loại được lỗi kỹ thuật lúc bắt đầu):
`kiem-sitemap-live.js` 180/180 URL trả 200, không chuyển hướng, canonical tự trỏ; http / www → 301 ·
CrUX cửa sổ 12/10–08/11 (`plans/crux/crux-2026-11-11.json`): điện thoại toàn site LCP 1.975ms · **INP 240ms ❌** ·
CLS 0,00; trang Thực đơn điện thoại INP 309ms ❌; máy tính đạt. Chạy lại 2 script này trước khi đọc GSC.

**Sự kiện cùng thời gian — đừng đổ hết cho core update:**
- 21/10: 148 trang dịch 6 thứ tiếng lên web → số theo **quốc gia** đổi vì lý do riêng.
- 26/10: quảng cáo Google tiếng Anh (không vào GSC, có vào GA4).
- 01/12: giao diện Noel tự bật (chỉ CSS + chữ thanh đặt bàn do JS gắn, không đổi chữ trang).
- Tháng 12: mùa Noel / cuối năm, lượng người tìm đổi theo mùa.
- Trang mùa lễ mới lên web trong khoảng này: loại URL đó khỏi phép so.
- 15/11: bài index mới `blog/noel-da-lat-2026-tram-dung-chill.html` (trang mùa lễ → loại khỏi phép so) + link ở mục
  Cẩm nang trang chủ + thẻ nổi bật đầu trang Blog. Cùng ngày nav của 141 bài + 102 bài dịch thêm 3 mục (Trải nghiệm /
  Không gian / Đánh giá) trỏ `/#experience` `/#gallery` `/#review` — Google bỏ phần sau `#` nên coi như link về `/`
  vốn đã có, không đổi đồ thị link nội bộ.
- 16/11: bài Noel có thêm 6 bản dịch (`/en/ /zh/ /ko/ /ja/ /ru/ /th/blog/noel-…`) + đổi ảnh bìa sang khổ ngang.
- 17/11: 3 ảnh thân bài Noel thay bản chỉnh màu (cùng tên file). Nút gọi trên nav của 142 bài + 106 bài dịch: số
  điện thoại vào `<span>` + icon + `aria-label` (giống blog.html) để điện thoại chỉ hiện icon. Chữ trang và link không đổi.
- 17/11 (chiều): 3 bài index mùa lễ mới — `noel-da-lat-di-dau-an-gi`, `hen-ho-cau-hon-dem-noel-da-lat`,
  `noel-da-lat-cung-gia-dinh-tre-nho` (+ 6 bản dịch mỗi bài) — thêm 3 link ở Cẩm nang trang chủ; bài Noel gốc thêm câu
  "khu Noel mở tới hết 31/12, tối nào cũng bắn pháo hoa", 1 câu hỏi FAQ và link sang 3 bài mới. Cả 4 là trang mùa lễ →
  loại khỏi phép so.
- 26/11: bài index mới `blog/quan-nuong-ngon-da-lat.html` (+ 6 bản dịch) — sếp bảo làm và push ngay trong đợt tạm dừng.
  KHÔNG phải trang mùa lễ: nhắm cụm "quán/tiệm nướng ngon Đà Lạt" (Keyword Planner ~1.000 lượt/tháng), sát từ khoá của
  trang chủ ("quán nướng đà lạt" 2.900, "tiệm nướng đà lạt" 1.600). Thêm 1 link ở Cẩm nang trang chủ; 3 bài noindex đổi
  1 thẻ gợi ý do máy tự cân lại. Khi so: loại URL này khỏi phép so, và nếu trang chủ tụt hạng cho 2 từ gốc thì xem bài
  này có đang hiện thay trang chủ không (tiền lệ 02/08: `top-quan-nuong-da-lat` giành từ với trang chủ → dồn canonical về "/").
- 01/01/2027: bài index mới `blog/toi-nay-an-gi-da-lat.html` (+ 6 bản dịch), sếp bảo "tối ưu phần SEO cho cả 3 website" + "tối ưu GEO đi"
  trong đợt core update 01/2027. Nhắm câu hỏi rộng "tối nay ăn gì ở Đà Lạt" mà ChatGPT không nhắc tới quán (đo 01/01). Thêm 1 link ở Cẩm nang,
  khai `data/dln-map.js` nên thẻ "Gợi ý cho bạn" của một số bài được máy cân lại. Cùng ngày: bài `lich-trinh-da-lat-3-ngay-2-dem` đổi bữa tối
  ở quán từ ngày 1 sang ngày 2 (đi cùng hướng Cầu Đất – chùa Linh Phước), thêm mục cho cặp đôi; title, H1, URL giữ nguyên. Loại 2 URL này khỏi phép so.
- 01/01/2027 (chiều): **hiện lại 1 bài đang noindex** — `blog/lau-ga-la-e-da-lat.html`, viết lại gần như mới (+ 6 bản dịch). Đây là ngoại lệ
  có chủ ý của quy tắc "không đổi trạng thái 123 bài noindex": sếp bảo nghiên cứu từ khoá để viết tiếp các bài GEO, và "lẩu gà lá é đà lạt" có người
  tìm đều mà web không có trang nào index trả lời. Bài cũ canonical sang `mon-nuong-ngon-nhat-da-lat` vì mỏng và nói sai gốc món; bài mới có gốc món,
  cách ăn, giá, chỗ ăn và số liệu hóa đơn của quán. Thêm 1 link ở Cẩm nang, thêm vào `data/dln-map.js`.
  Cùng đợt: `quan-nuong-da-lat-view-nha-long` thêm mục "Thung lũng đèn Đà Lạt ở đâu" + 1 câu hỏi; `toi-nay-an-gi-da-lat` đổi giá vé tàu đêm theo bảng
  giá ở ga từ 19/8/2026; `lau-nuong-da-lat-mua-lanh`, `lich-trinh-da-lat-3-ngay-2-dem` sửa 1 câu + link; 4 bài noindex bỏ câu "đặc sản Langbiang / Đà Lạt"
  nói sai gốc món. Title, H1, URL các bài này giữ nguyên. Loại `lau-ga-la-e-da-lat` và `quan-nuong-da-lat-view-nha-long` khỏi phép so.

**Đọc thế nào** (theo tài liệu core update của Google):
1. Tách **tên quán** ("trạm dừng chill", "tram dung chill") khỏi **không tên quán**. Truy vấn tên quán gần như luôn
   đứng đầu nên lượt hiển thị của nó ≈ lượng người tìm. Hiển thị giảm mà vị trí vẫn ~1 → người tìm ít đi, không phải
   bị hạ hạng. Tên quán tụt **vị trí** → không giống core update, kiểm kỹ thuật / thực thể ngay.
2. Không tên quán: chỉ xét truy vấn có **≥ 20 lượt hiển thị ở cả hai tuần**. 🟡 Site chỉ ~100 lượt nhấp/tuần (T9
   442/tháng), phần lớn là tên quán — số nhỏ dao động mạnh. Đọc hiển thị + vị trí, đừng đọc lượt nhấp.
3. Tụt vài bậc (2 → 4, 5 → 8): không làm gì. Tụt từ top 10 ra ngoài 20 (kiểu 4 → 29): mở trang đó và các trang
   đang đứng trên nó, xem trang mình còn trả lời đúng điều người tìm cần không — sửa đúng trang đó, không sửa cả loạt.
4. Không tên quán giảm, tên quán đứng yên → nghiêng về core update. Cả hai cùng giảm → nghiêng về mùa / nhu cầu.
   Trùng thời điểm chỉ là manh mối để điều tra, chưa phải bằng chứng bị phạt.

**Tạm dừng tới khi Google báo xong đợt 12 + đọc xong số** (gia hạn 17/12; 🟡 báo xong khoảng 23/12 nếu tính 3 tuần từ 02/12, có thể
muộn hơn). Đợt 01/2027 chưa có ngày: khi Google phát hành thì hỏi lại sếp, đừng tự gia hạn lần nữa.
- Không đổi trạng thái **123 bài noindex** (mở lập chỉ mục, xoá, gộp).
- Không sửa hàng loạt title / meta / H1 / URL / link nội bộ (bảng bậc ý định #34, mục Cẩm nang).
- Dời việc đổi số đánh giá (`normalize-review-count.js` đổi chữ nhiều trang một lượt) trừ khi số lệch nhiều.
- **Vẫn làm**: sửa sai sự thật (giá, giờ, ngày nghỉ) ngay khi phát hiện · sửa INP (code, không đổi chữ) · 1–2 trang
  mùa lễ đã lên lịch · gia hạn tên miền · bài đăng GBP. Sửa gì trong khoảng này thì ghi ngày vào danh sách sự kiện ở trên.

---

## 3. Phần máy đã kiểm — đạt hết (18/09/2026)

| Kiểm | Kết quả |
|---|---|
| 27 URL sitemap gọi thật | 27/27 trả **200**, 0 chuyển hướng, 0 header `X-Robots-Tag` |
| Canonical từng trang | 27/27 tự trỏ đúng URL đã khai trong sitemap |
| noindex trong sitemap | 0 |
| `sitemap.xml`, `robots.txt` | tải được, robots khai đúng 1 dòng Sitemap |
| File xác minh property | `googlef9138a5a20ad2da4.html` còn sống, nội dung khớp tên |
| URL lạ (`/trang-khong-ton-tai-xyz`) | trả **404 thật**, không phải soft-404 |
| `www` → không-www | 301 ✅ |
| `http` → `https` | ❌ trả 200 — xem việc 1.1 |
| Link nội bộ tự đẻ 301 (thiếu `/`, trỏ http/www) | 0 |

Từ nay hai thứ này được canh tự động:

- **R26** trong `scripts/seo-geo-verify.js` — chạy mỗi lần build/commit: dấu xác minh còn
  nguyên, sitemap chỉ chứa URL https đúng miền, có file thật, canonical tự trỏ, không
  noindex, không URL kiểu thư mục thiếu dấu `/` (kiểu đó sẽ bị 301), robots.txt khai đúng
  sitemap, và không link nội bộ nào tự đẻ chuyển hướng.
- **`scripts/kiem-sitemap-live.js`** — chạy tay sau deploy: gọi thật từng URL để bắt
  những thứ chỉ máy chủ mới lộ (301, 404, header `X-Robots-Tag`, canonical bản live).

---

## 4. Ba điều dễ hiểu sai (chép lại từ checklist, đúng với site này)

1. **Mục tiêu không phải 100% URL được index.** 123 bài noindex có chủ đích, `404.html`,
   `review-qr.html`, `dev/` — nằm ngoài chỉ mục là đúng thiết kế.
2. **Gửi sitemap chỉ giúp Google *khám phá* URL**, không bảo đảm crawl, index hay xếp hạng.
   15 trang "đã phát hiện – chưa lập chỉ mục" là ví dụ sống: URL đã nằm trong sitemap từ lâu.
3. **"URL is on Google" không có nghĩa là có thứ hạng.** Index xong vẫn có thể 0 lượt hiển thị.
