# Đo lường, form đặt bàn, nút liên hệ

> Đọc trước khi đụng form, nút gọi / Zalo, pixel, GA4, Google Ads, Apps Script. Hợp đồng sự kiện: `docs/do-luong.md`.
> Tách nguyên văn từ `CLAUDE.md` ngày 24/12/2026. «#N» / «bug #N» trong mã nguồn là số mục ở đây (tra tệp: `README.md`).

## Tracking đã cài (cập nhật 2026-04-08)
- **Google Analytics 4:** `G-2VFBZDY6CD` (toàn site). ~~`G-5G3K0RN39C` (4 dip pages)~~ — rà 17/09/2026:
  **0 file** còn nhắc ID này, property phụ đã thôi dùng; 4 trang dịp nay đo chung một property.
- **Google Ads:** `AW-18038463990` — thực tế nằm ở **index + menu + blog** (không phải "chỉ index")
- **Meta Pixel:** `1281459450582041` ✅ mọi trang khách xem — **trừ `review-qr.html`** (trang in QR nội bộ, gỡ 19/09/2026)
  - Events: `PageView`, `ViewContent` (menu/dip/blog), `Lead` (form đặt bàn), `Contact` (click Phone/Zalo/FB)
  - **Conversions API (CAPI):** chưa cài, đợi đủ traffic
  - Traffic Permissions đang bật (domain lạ nhận `blockReason: traffic_permissions`) — đo 19/09/2026
- **Sổ đo lường (hợp đồng sự kiện, phạm vi, luật đếm lead, việc chờ sếp):** `docs/do-luong.md` — xem bug #37
- **Máy nội bộ:** mở `https://tramdungchill.vn/?noi_bo=1` một lần trên máy chủ quán / nhân viên → máy đó không bật pixel nữa
- **RUM Core Web Vitals** (15/09/2026): sự kiện GA4 `LCP` `INP` `CLS` `TTFB` đo trên máy khách thật, nạp SAU pixel — xem bug #31
- **Xem số ngay trên web:** `https://tramdungchill.vn/quan-tri/` (mật mã, số GA4 qua Apps Script riêng) — xem bug #53
- **Giám sát uptime** (19/10/2026): workflow `giam-sat-uptime.yml` + `scripts/giam-sat-uptime.js`, lịch 15 phút nhưng GitHub thực chạy **2,5–5 tiếng/lần** (đo 20/10/2026), kiểm 8 mục
  (3 khuôn trang + robots + sitemap + Apps Script + app + VPS). Hỏng → issue `[giam-sat] Sự cố…` → email + **Telegram**
  (bot RIÊNG tạo bằng @BotFather, secret `TELEGRAM_BOT_TOKEN` — sếp tự cài; người nhận ở `NGUOI_NHAN` — phải bấm Start với bot trước); lên lại tự đóng.
  ⚠️ **Gia hạn tên miền xong thì sửa `HAN_TEN_MIEN`** trong script (hiện **13/12/2027** — sếp gia hạn 1 năm, báo 11/11/2026; issue nhắc tự mở 13/11/2027).
  Thêm/đổi mục: sửa `danhSachMuc()`, chạy `--thu`. Chi tiết + lớp UptimeRobot tuỳ chọn: `docs/giam-sat-uptime.md`.

## Flow đặt bàn
```
tramdungchill.vn (form đặt bàn inline trên homepage, KHÔNG có route /dat-ban riêng)
  → Apps Script (deployment AKfycbz46uJ..., version 18 — có sendToApp forward sang app DB)
    ├→ Google Sheet (lưu trữ)
    ├→ Telegram bot → chat của sếp Tuấn
    └→ VPS webhook → OpenClaw → Zalo nhóm "Đội Tư Vấn"
  → 23:00 daily: dailySummary() gửi báo cáo Telegram + Zalo
```
Số bot, chat ID, IP + cổng + mật mã VPS: `.claude/thong-tin-noi-bo.md` (không lên git).

## Apps Script — các hàm chính
- `doPost(e)` — nhận data từ website
- `saveToSheet(data)`, `sendTelegram(data)`, `sendZaloGroup(data)`
- `fixDashboard()`, `dailySummary()`, `setupTriggers()`

## VPS Webhook
IP, cổng, mật mã, tên tiến trình PM2, đường dẫn script, mã nhóm Zalo: `.claude/thong-tin-noi-bo.md` (gỡ khỏi
file này 21/10/2026 — repo công khai). ⚠️ Mật mã cũ đã lộ trong lịch sử git → nên đổi.

## Lỗi đã sửa — đừng làm lại

3. **Telegram không nhận thông báo** → token có một chữ **O** dễ gõ nhầm thành số 0 — đoạn đúng ghi ở `.claude/thong-tin-noi-bo.md`

4. **Zalo không nhận thông báo** → Dùng deployment Apps Script `AKfycbz46uJ...` (quyền "Bất kỳ ai"), KHÔNG dùng `AKfycbw3y1TpNm...` (cần đăng nhập)

9. **Bắn pixel so le ở ĐƯỜNG TƯƠNG TÁC → mất sự kiện conversion** (rà soát 02/09/2026).
   Khi cú chạm đầu tiên chính là cú bấm CTA (icon gọi trên navbar mobile),
   pointerdown chỉ kịp bật Meta; khối định nghĩa `function gtag` là thẻ thứ 5,
   cần 4 khe requestIdleCallback nữa — click của cùng cú chạm tới trước, guard
   `typeof gtag === 'function'` nuốt lặng sự kiện GA4 + conversion Ads rồi trang
   nhảy sang app gọi. → Quy tắc trong `js/lazy-tracking.js`: **đường tương tác
   bật CẢ 5 đồng bộ, chỉ đường hẹn giờ mới so le** (Lighthouse không tương tác
   nên điểm không đổi). Đừng "tối ưu" lại chỗ này.

20. **Giờ bật pixel ở đường hẹn giờ: tải xong + 6 giây** (sếp Tuấn duyệt 13/09/2026). Hai lượt PageSpeed
   mobile cùng ngày, JS lúc tải không đổi: TBT 290ms rồi 840ms (24 → 10/30 điểm). Lighthouse ngừng ghi
   ~1s sau khi mạng + CPU yên — sát mốc load + 2,5s cũ, nên pixel lúc lọt vào cửa sổ đo lúc không.
   Nay `HOAN_SAU_LOAD = 6000` trong `js/lazy-tracking.js`. **Đừng kéo về 2,5s** "cho đỡ mất PageView":
   khách chạm/cuộn vẫn bật ngay (bug #9), chỉ mất PageView người rời trang trong 2,5–6s mà không tương tác.
   Cùng đợt: `initHeroParticles` (js/hero.js) đọc `window.innerWidth` lúc DOMContentLoaded gây "buộc chỉnh
   lại luồng" 112ms → đổi sang `matchMedia` + hoãn tạo hạt tới lúc rảnh.
   TikTok tự bắt click (INP 66–108ms/cú chạm): sếp chọn **để sau** (13/09/2026).

35. **Một cú bấm đếm hai lần · chuyển đổi bắn cả khi đơn rớt** (checklist #28 GTM, rà 17/09/2026).
   Site **KHÔNG dùng GTM** (0 chuỗi `GTM-` trong repo) nên 10 mục của checklist #28 phần lớn không áp
   dụng — nhưng luật 257 (trigger theo trạng thái thành công thật), 258 (hợp đồng dữ liệu) và 259 (PII)
   vẫn đúng cho cài gtag trực tiếp, và rà theo chúng thì ra 4 lỗi. 🟢 Đo trên production bằng Chrome
   (chặn bundle pixel, đọc hàng đợi `dataLayer`/`fbq.queue`/`ttq`), sửa xong đo lại trên bản local với
   webhook giả lập bằng CDP — công cụ để ở scratchpad, không vào repo.
   - **Bắn đôi ở 3 nút.** `initContactTracking()` trong `js/utils.js` bắt click ở cấp **document** cho
     MỌI `<a>` trỏ `tel:`/`zalo.me`. Ba nút mạnh nhất lại có bộ đếm riêng gắn thẳng vào chúng
     (`js/fab-contact.js` × 2, `#zaloQuickBook` trong index.html) → mỗi cú bấm đẻ ra **2 × Contact cho
     Meta và TikTok**, tức tín hiệu tối ưu quảng cáo phồng gấp đôi ở đúng chỗ ra khách. Bản cũ **đã**
     loại trừ `.fab-contact` cho RIÊNG link Facebook — biết bệnh mà chỉ vá một chỗ.
     → Nay loại trừ ở MỘT nơi, trước khi phân loại: `if (link.closest(CO_BO_DEM_RIENG)) return;`.
     ⚠️ **Thêm nút mới có `trackEvent` riêng thì phải khai selector vào `CO_BO_DEM_RIENG`** (js/utils.js),
     không thì nó lại đếm hai lần. R25 chặn.
     ⚠️ Nút "Đặt nhanh qua Zalo" đổi tên sự kiện GA4 `contact` → **`click_zalo`** (vị trí nằm ở
     `event_label`): bộ nghe chung không còn bắn hộ nó nữa, giữ tên cũ là nó rơi khỏi báo cáo click_zalo.
   - **`mode:'no-cors'` là thứ làm mình mù.** Với no-cors trình duyệt trả "opaque response": promise
     resolve **kể cả khi máy chủ trả 500 hoặc deployment đã chết**, `res.ok` luôn false, `status` luôn 0.
     Nên `try/catch` quanh nó chỉ bắt được lỗi MẠNG, và conversion Google Ads + Meta Lead vẫn bắn dù đơn
     rớt sạch — đúng kịch bản bug #4 (deployment sai quyền) từng gây ra, chỉ khác là lần đó số vẫn đẹp.
     🟢 Đo 17/09/2026: webhook Apps Script **có CORS thật** (GET → `type: "cors"`, đọc được thân JSON), và
     `Content-Type: text/plain` là "simple request" nên không sinh preflight → **bỏ `no-cors` đi là đọc
     được mã trả về, không phải đổi gì phía Apps Script**. ⚠️ Đừng thêm `no-cors` lại "cho chắc".
   - **Chuyển đổi chỉ bắn khi đơn lưu được.** `js/booking.js` tách hai cờ: `appOk` (app đặt bàn) và
     `sheetOk` (Apps Script). ⚠️ **Hai câu hỏi khác nhau, đừng gộp một cờ**: `webhookOk = appOk && sheetOk`
     quyết định có cảnh báo khách (chỉ cần Apps Script hỏng là nhân viên không nhận Telegram/Zalo, dù đơn
     đã nằm trong app); `daLuuDuoc = appOk || sheetOk` quyết định có đếm chuyển đổi. 4 trang dịp dùng
     `luuOk` = `res.ok`, và **mở Zalo trong MỌI trường hợp** — webhook hỏng thì tin nhắn Zalo là đường
     duy nhất còn lại để đơn tới quán (bản cũ gặp lỗi chỉ báo "gọi điện" rồi bỏ đó).
   - **`dip/sinh-nhat.html` xử lý form HAI LẦN.** Nó là trang dịp duy nhất nạp `js/booking.js`, mà file đó
     tự gắn handler submit vào `#bookingForm` — chú thích "Override booking form behavior" là **nhầm**:
     không thay thế gì cả, chỉ thêm bộ xử lý thứ hai. 🟢 Đo: mỗi đơn POST **2 lần** sang Apps Script +
     2 × conversion + 2 × Meta Lead. Đã gỡ thẻ script (sếp chốt 17/09) — 3 trang dịp kia vốn không nạp.
     Đánh đổi: mất bước kiểm SĐT 10 số của booking.js, ngang bằng 3 trang dịp kia.
   - 🟢 **PII sạch, không phải sửa** (mục 259): pixel chỉ nhận `num_guests`/`source`/`content_category`.
     Tên + SĐT chỉ đi tới webhook của quán và tin nhắn Zalo, không vào payload đo lường nào.
     ⚠️ Pixel Meta và TikTok còn **tự chép `href` của nút khách vừa bấm** → nút nào mở tin nhắn điền sẵn tên + số thì `href`
     phải để trơn, đủ tin chỉ ghép lúc bấm (#61).
   - ✅ **Đơn rớt không còn báo "thành công"** (sửa 30/09/2026, sếp duyệt). Trước đó trang chủ hiện
     "Đã gửi thông tin thành công!" cả khi app lẫn Apps Script đều hỏng, rồi xoá form. Nay
     `moHopThoaiDatBan(daLuuDuoc, zaloUrl)` trong `js/booking.js` có 2 trạng thái: lưu được → "Còn một bước" (#61);
     rớt → dấu ! cam, "Chưa gửi được đơn đặt bàn", tiêu điểm vào nút "Gửi đơn qua Zalo", **form giữ
     nguyên chữ**. Chữ đổi bằng cách gắn lại `data-i18n` (khoá `modal.fail.*`) để nút EN dịch đúng
     trạng thái đang hiện.
     ⚠️ **Cửa sổ Zalo tự mở hay bị trình duyệt chặn**: `window.open` chạy sau 2 lần chờ máy chủ + 1 giây
     nên không còn tính là cú bấm của khách (Safari iPhone chặt nhất). Vì vậy hộp thoại luôn có nút
     `#modalZaloBtn` (thẻ `<a>` tới Zalo OA, link trơn — #60) — bộ nghe chung đếm nó 1 lần như mọi link Zalo.
     4 trang dịp không có hộp thoại: `window.open` trả `null` (bị chặn) thì `alert` rồi
     `location.href = zaloUrl` (từ 17/12/2026 làm cả khi đơn đã lưu, #61). Đừng bỏ độ trễ 1 giây "cho đỡ bị chặn": nó cho pixel kịp gửi trước khi
     điện thoại nhảy sang app Zalo, còn nút bấm tay đã lo phần bị chặn.
     Đo 30/09 (Chrome 412px, webhook giả lập, `window.open` giả bị chặn): trang chủ đơn rớt → hộp thoại
     lỗi + nút Zalo có tin điền sẵn + form còn tên; đơn lưu được → như cũ, form xoá; trang dịp đơn rớt +
     Zalo bị chặn → chuyển sang zalo.me 1 lần. R25 mục (e) canh — bẻ thử 3 kiểu, bắt đủ 3.
   - **Consent (mục 260) chưa có gì**: không cookie banner, không Consent Mode, chưa có trang chính sách.
     Nháp nằm ở `docs/nhap-chinh-sach-du-lieu.md` (soạn 13/09), chờ sếp duyệt. Clarity đang quay màn hình
     khách gồm cả lúc gõ form mà code không khai `data-clarity-mask` nào — mức che phụ thuộc hoàn toàn
     cấu hình trong dashboard Clarity, chỉ sếp mở xem được.
   - **Có nên chuyển sang GTM? KHÔNG** (em khuyến nghị, sếp chưa bác): điểm PageSpeed mobile 98 đang dựa
     vào việc pixel không chạy lúc tải (bug #9/#20/#24); nhét container GTM ~90 KB chạy sớm là phá đúng
     cơ chế đó. GTM đáng giá khi nhiều người sửa tag mà không được đụng code — ở đây git đã lo phần
     version/rollback tốt hơn, và GTM **không** chữa được lỗi bắn đôi (lỗi nằm ở hai bộ listener).
   → Máy canh **R25**: bộ nghe chung phải còn loại trừ `CO_BO_DEM_RIENG` · mọi nút có bộ đếm riêng phải
   nằm trong danh sách đó · 0 chỗ gửi đơn bằng `no-cors` · `conversion_event_submit_lead_form` phải nằm
   trong nhánh `if (luuOk)`/`if (daLuuDuoc)` · trang dịp không được vừa nạp booking.js vừa có handler
   submit inline. ⚠️ Luật **bỏ chú thích trước khi quét** — chính lời dặn "đừng dùng no-cors" cũng chứa
   chuỗi đó, quét thô là luật tự báo phạm lời dặn của mình (bài học bug #10).

37. **Apps Script lỗi mà chuyển đổi vẫn đếm · URL mang SĐT tới 4 nền tảng · pixel chạy ở máy nội bộ** (checklist #30
   "Công cụ theo dõi khác", rà 19/09/2026). Quy trình + hợp đồng sự kiện + việc chờ sếp: **`docs/do-luong.md`**.
   🟢 Đo bằng Chrome trên production, CHẶN mọi hit gửi đi (Chrome không phân giải được tên miền nào ngoài site,
   script pixel do Node tải hộ, webhook giả lập) — không đơn nào tới quán, không số nào vào tài khoản quảng cáo.
   Công cụ đó nay là **`scripts/kiem-do-luong-live.js`** (`--cuc-bo` chấm bản trên máy trước khi push, `--nhanh`).
   - **Đạt sẵn, đừng làm lại:** mỗi cú bấm gọi/Zalo = đúng 1 Contact trên Meta + TikTok (bản sửa #35 đứng vững) ·
     Lead Meta và CompleteRegistration TikTok cùng `event_id` · bấm gọi/Zalo KHÔNG là chuyển đổi Google Ads ·
     trang dịp không khai `AW-` nhưng chuyển đổi vẫn tới Ads qua liên kết GA4 (một hit `/measurement/conversion`,
     trang chủ cũng chỉ một — không đếm đôi) · 359 link tel đều 0989765070, schema `+84989765070`, không số động ·
     0 link nội bộ gắn UTM · Meta tắt Automatic Advanced Matching, bật Traffic Permissions.
   - **Apps Script luôn trả HTTP 200.** ContentService không đặt được mã HTTP; doPost bắt lỗi rồi trả
     `{"status":"error"}` vẫn là 200. Bản sửa #35 chỉ xét `res.ok` → giả lập "app 500 + Apps Script báo lỗi" thì
     cả 4 nền tảng vẫn đếm 1 chuyển đổi (production trượt đúng mục này). Nay `booking.js` + 4 trang dịp đọc thân
     trả lời, chỉ coi là hỏng khi thân NÓI RÕ `status === 'error'` — thân lạ thì vẫn tin `res.ok`, kẻo Apps Script
     đổi định dạng là tắt sạch chuyển đổi. Bản đang chạy trả `{"status":"ok",…}` cho GET (đã gọi thử).
     App trả `deduped: true` (khách gửi lại trong 5 phút) → không đếm lần hai: `if (daLuuDuoc && !donTrung)`.
   - **URL mang `?name=&phone=`** (form không khai `method`; JS đặt bàn không chạy thì trình duyệt tự gửi GET) →
     🟢 GA4, Google Ads, Meta, TikTok nhận NGUYÊN VĂN tên + SĐT trong địa chỉ trang; GA4 chỉ tự che email.
     `lazy-tracking.js` nay gỡ `name/phone/note/email` bằng `history.replaceState` TRƯỚC khi bật pixel;
     `date/time/guests` cố ý để lại làm dấu hiệu "JS đặt bàn hỏng ở trang này" trong báo cáo GA4.
   - **Pixel ở máy làm việc / máy nội bộ:** `lazy-tracking.js` không bật gì trên localhost / 127.x / LAN / file://
     (công cụ đo cần pixel thật: `?pixel_thu=1` và tự chặn hit — `plans/cong-cu-do-hieu-nang/do-inp-loaf.js` cũ chạy
     pixel thật ở máy này, cần thêm tham số đó). Máy chủ quán / nhân viên: mở `/?noi_bo=1` một lần (lưu
     localStorage `tdc_noi_bo`), `?noi_bo=0` để bỏ — lọc IP của GA4 vô dụng với 4G, Meta/TikTok không có lọc.
   - **`review-qr.html` gỡ hết pixel**: trang in QR cho nhân viên, mã QR trỏ thẳng trang viết đánh giá Google →
     mọi lượt xem là người trong quán, làm bẩn khán giả remarketing. Gỡ luôn 3 thẻ dns-prefetch (toi-uu-tai-trang
     chỉ chèn khi trang có script pixel nên không tự quay lại).
   - Form đặt bàn (trang chủ + 4 trang dịp) thêm `data-clarity-mask="True"` — che trong bản quay Clarity bất kể
     dashboard. **UTM: sếp chốt 20/09/2026 KHÔNG đụng gì** (mục 282 vốn đạt: quy ước + công cụ tạo link đã lo phần
     chữ thường, 0 link nội bộ gắn UTM) — bản chuẩn hoá chữ thường trong `getTrafficSource` đã gỡ, đừng thêm lại.
   - ⚠️ **Đo Meta bằng Chrome headless:** cấu hình Meta có luật chặn bot chứa `HeadlessChrome/` → phải đặt UA thường;
     và phải trả ảnh GIF cho `/tr` — trả 204 rỗng là Meta tự gửi lại bằng đường dự phòng, trông y như đếm đôi (đã
     suýt báo nhầm). Xin cấu hình với `domain=127.0.0.1` thì Meta trả `prohibitedPixels` → công cụ đổi domain khi tải hộ.
   - ⚠️ Chú thích mới trong `js/` từng kéo chữ "RÕ" (Õ, U+00D5 — site chưa dùng) vào phông subset → 4 file phông +
     `style.min.css` đổi vân tay, mọi khách quay lại tải lại ~200 KB chỉ vì một chú thích. Đã viết thường. Trước khi
     commit, `git status` mà thấy `.woff2` đổi thì dò ký tự mới bằng cách so với HEAD.
   - 🟡 Chưa sửa, ghi nhận: khách từng vào bằng quảng cáo rồi 30 ngày sau quay lại từ Google vẫn bị ghi nguồn cũ
     (`tdc_source_last` đứng trước referrer trong `getTrafficSource`) — đổi là đổi mô hình quy nguồn, chờ sếp.
   → Máy canh **R27**: chặn máy nội bộ + gỡ PII nằm TRƯỚC `batPixel` (nguồn lẫn dist) · mọi nơi gửi Apps Script
   đọc `status === 'error'` · không `data.name/phone/note`, `cleanPhone` trong fbq/ttq/gtag · booking.js loại đơn
   trùng · `review-qr.html` + `dev/*.html` sạch pixel · mọi `#bookingForm` có `data-clarity-mask`. Đã bẻ thử 6 kiểu, bắt đủ 6.
   ⚠️ **Chờ sếp** (chi tiết `docs/do-luong.md` mục 8): `?noi_bo=1` trên máy nội bộ · Events Manager Meta/TikTok
   (Business Asset, Test Events, CAPI có chạy phía app không, TikTok `advertiserID: "0"`) · quyết Advanced Matching
   TikTok + "thu thập dữ liệu người dùng tự động" của Google tag (đang BẬT) · che tham số trong GA4 · cảnh báo khi
   chuyển đổi = 0 · Masking + chặn IP trong Clarity · đối soát hằng tuần · duyệt chính sách dữ liệu / banner đồng ý ·
   Clarity cho trang đường đi.
   Sếp duyệt push 22/09/2026 (sau khi đọc bảng ảnh hưởng: chuyển đổi có thể giảm nhẹ vì thôi đếm đơn rớt/đơn trùng
   → ghi chú ngày này trong Google Ads + GA4 để khỏi đọc nhầm là quảng cáo kém).

53. **Trang thống kê truy cập `/quan-tri/` — chức năng của web, chép từ `xomleo.vn/quan-tri/`** (sếp Tuấn hỏi 16/10/2026).
   Trước đó số GA4 chỉ đọc được bằng `scripts/do-khach-vao-web.js` (cần chìa khoá service account, máy này không có).
   - **Kiến trúc** (giống Xóm Lèo, dựng cùng ngày): `quan-tri/index.html` gửi `fetch` POST `text/plain` (không preflight) tới một
     web app Apps Script RIÊNG (`docs/thong-ke/Code.gs`, chạy với tư cách chủ quán, quyền "Bất kỳ ai") → `AnalyticsData.batchRunReports`
     (2 lô × ≤ 5 báo cáo) + `runRealtimeReport`. Cách cài: **`docs/thong-ke/HUONG-DAN.md`**.
   - **Mật mã `MAT_MA` + `GA4_PROPERTY_ID` nằm ở Script Properties, KHÔNG ở code** (repo công khai). So qua SHA-256, khoá 15 lần sai /
     15 phút cho cả script, số kỳ lưu tạm 15 phút, số thời gian thực 60 giây. `kiemTra()` tự tìm property có luồng `G-2VFBZDY6CD`.
   - ⚠️ **Đừng dán Code.gs vào dự án Apps Script nhận đơn đặt bàn** (`AKfycbz46uJ…`): thêm dịch vụ Analytics là phải cấp quyền lại +
     triển khai bản mới, lỡ tay là đơn rớt.
   - **Khác bản Xóm Lèo:** sự kiện theo `docs/do-luong.md` mục 3 (`conversion_event_submit_lead_form` = đặt bàn thành công, `click_phone`,
     `click_zalo`, `click_facebook`, `click_directions`); thêm 2 mục **"Đơn đặt bàn đến từ đâu" / "Đơn gửi từ trang nào"** (lọc đúng sự kiện
     đơn); `nhomNguon()` theo `docs/UTM-CONVENTION.md` (google|bing/referral = hồ sơ bản đồ, 5 báo PR = "Báo chí", tách quảng cáo trả tiền
     theo nền tảng); **máy đăng nhập được tự đánh dấu nội bộ** (`localStorage tdc_noi_bo=1`, cùng khoá với `?noi_bo=1` của
     `lazy-tracking.js`) — chỉ khi đăng nhập tay, có nút "Đếm lại lượt xem của máy này"; không CSP-hash vì site không dùng CSP (trang có
     CSP riêng chỉ mở `connect-src` tới script.google.com / googleusercontent.com); `referrer: no-referrer`.
   - Trang: `noindex, nofollow`, không GA4/pixel, không trong sitemap, không link từ đâu, **không đoạn giao diện mùa** (`trangCanMua()` trong
     `mua-le.js` bỏ qua `quan-tri/`). Phông tự khai `@font-face` trỏ `/assets/fonts/` (build gắn `?v=`). Link trang trong bảng chỉ nhận đường
     dẫn `/…` — chặn `//miền-lạ` vì GA4 nhận hit giả từ bất kỳ ai biết mã đo.
   - `DIA_CHI_MAC_DINH = ''` trong `quan-tri/index.html`: sếp gửi URL `/exec` thì điền vào đây rồi push — từ đó máy nào cũng chỉ cần mật mã.
   - Đã thử 16/10: `Code.gs` trong Node `vm` với GA4 giả 13/13 ca · trang trong Chrome (Apps Script giả qua CDP Fetch, mọi tên miền khác
     chặn ở DNS) 30/30 ca, 0 lỗi JS, 0 request ra ngoài, không tràn ngang 390/1280px · build: 8 phông + `sw.js` không đổi byte nào.
   → Máy canh **R27 mục (d)**: `quan-tri/index.html` không được nạp pixel / GA4 / `lazy-tracking` và phải giữ `noindex, nofollow`
   (luật chỉ bắt thẻ `<script src>` thật — chữ "lazy-tracking" trong chú thích từng làm nó báo nhầm). Bẻ thử 2 kiểu, bắt đủ.
   Chưa làm: Search Console (Apps Script không có dịch vụ sẵn, phải tạo dự án Google Cloud riêng).

60. **Nút Zalo trên web mở Zalo OA, không mở số cá nhân nữa** (15/12/2026 — sếp chốt "Đổi dẫn về Zalo OA đi"). Mọi nút Zalo trang
   tiếng Việt: nút nổi + thanh đáy (`fab-contact.js`), "Đặt nhanh qua Zalo", hộp thoại sau khi gửi đơn, 4 trang dịp, trang Đường đi,
   chân trang. Trang nước ngoài vẫn WhatsApp. 0989.765.070 vẫn là số GỌI.
   - **Nơi ghi mã OA**: `SITE_CONFIG.contact.zaloOa` (JS + chân trang đọc) · `ZALO_OA` trong `scripts/ngon-ngu.js` (máy sinh trang dịch) ·
     ghi thẳng ở index.html, `duong-di/`, script 4 trang dịp, mã dự phòng trong `js/booking.js` + `js/fab-contact.js`. Đổi OA thì sửa hết,
     R25(f) báo chỗ còn lệch.
   - ⚠️ **Link TRƠN, đừng thêm `?text=`**: Zalo mở ô chat trống dù link có `?text=` (sếp thử trên điện thoại 11/12/2026) → câu chào + tag
     nguồn (`#tt_main`, `#gmb`…) gắn vào link Zalo trước đây chưa từng tới tay nhân viên. Khách từ kênh nào: xem GA4 `click_zalo`.
     WhatsApp thì điền sẵn được, nên trang nước ngoài giữ câu chào + tag.
   - ⚠️ **Nhắn qua OA thì quán không thấy số điện thoại khách** → lời trong hộp thoại nhờ khách nhắn KÈM số điện thoại. Sửa lời thì giữ ý
     này ở đủ chỗ: index.html, `js/booking.js`, `data/translations.js`, 4 trang dịp (+ khoá câu trong `data/ban-dich/*.json`).
   - Nhãn chân trang "Zalo Trạm Dừng Chill" do `generate-footer.js` sinh; `lienHeNuocNgoai()` đổi NGUYÊN CỤM đó thành "WhatsApp +84 989 765
     070". Đổi nhãn mà quên `NHAN_ZALO_CHAN_TRANG` là chân trang nước ngoài mất số.
   - 4 trang dịp: `dich-trang.js` đổi đúng chuỗi `'https://zalo.me/<mã OA>'` trong script thành link WhatsApp kèm tin → đừng viết kiểu khác.
   - **26/12/2026: câu chữ cũng về OA** (sếp chốt 20/12, đợi hết đợt Google tháng 12 mới sửa). Bài viết, FAQ (chữ + JSON-LD), 4 trang
     dịp, chính sách dữ liệu, `llms.txt`: "nhắn Zalo 0989.765.070" → "nhắn **Zalo của quán** (link OA) hoặc gọi 0989.765.070". Viết bài
     mới thì đừng ghép chữ "Zalo" với số điện thoại: khách tìm số đó trên Zalo là ra số cá nhân.
   - Cố ý KHÔNG đổi: `SITE_CONFIG.contact.zaloNumber` (máy khách còn lưu JS cũ vẫn đọc) · nút chia sẻ `zalo.me/share`.
   - Máy tính chưa cài Zalo: link số cá nhân bắt đăng nhập mới nhắn được; link OA ra trang công khai có mã QR + nút Nhắn tin.
   → Máy canh: **R25(f)** (trang Việt + js + dist), **R33(d)(h)** (trang nước ngoài, soi cả script), `kiem-do-luong-live.js` (nút + tab mở
     đúng link; nay chọn nút Zalo bằng cách dò đúng chỗ bấm được — trước bấm nhầm cụm nút nổi đang ẩn, trang dịp báo trượt oan).

61. **Gửi form xong không báo "thành công" nữa, mà báo "Còn một bước: nhắn quán trên Zalo"** (17/12/2026 — sếp chốt theo ý nhân viên tư
   vấn; web Xóm Lèo đổi cùng ngày). Trước đó khách đọc "thành công, quán xác nhận trong 15 phút" rồi ngồi chờ, trong khi bàn chưa ai xem:
   quán cần khách nhắn để xem bàn, gửi định vị và nói chuyện thêm.
   - **Câu chuẩn**: quán đã nhận thông tin nhưng bàn **chưa được xác nhận** → nhắn quán một câu **kèm số điện thoại vừa điền** (#60) →
     trong giờ mở cửa (15:00–23:00), quán **trả lời** trong vòng 15 phút. Khách nhắn trước, quán trả lời sau.
   - **Chỗ đang dùng câu này**: hộp thoại trang chủ (index.html + `js/booking.js` + `data/translations.js`, ba nơi phải cùng một câu), dòng
     dưới tiêu đề form, 2 dòng cam kết, FAQ đặt bàn (chữ trên trang + JSON-LD), 4 trang dịp (`alert` + chữ quanh form), bản dịch 6 thứ
     tiếng. Trang nước ngoài có tin WhatsApp điền sẵn nên lời dặn là "bấm Gửi trong WhatsApp".
   - Dấu ✓ đổi thành bong bóng chat (JS điền, `.modal-icon` trong HTML để trống); tiêu điểm luôn ở nút nhắn quán.
   - **4 trang dịp: đơn lưu được mà cửa sổ Zalo bị chặn cũng chuyển thẳng sang Zalo** (trước chỉ làm khi đơn rớt) — không thì khách được
     bảo "nhắn quán" mà không có chỗ bấm.
   - **Hộp thoại phải cuộn được**: `.modal` dùng `overflow-y: auto` + `.modal-content { margin: auto }`, ĐỪNG trả lại `align-items: center`
     (hộp cao hơn màn hình là mất phần đầu, cuộn cũng không tới). Bản cũ ở 375×553 (iPhone SE còn thanh Safari) đã tràn 34px mỗi đầu;
     lời mới dài hơn nên ban đầu mất cả tiêu đề lẫn nút Đóng. Nay bớt lề ở ≤480px. Đo bằng đơn giả, 7 thứ tiếng × 390×664 · 375×553 ·
     360×640 · 1440×900: hiện trọn, nút chính 1 dòng. Sửa lời dài thêm thì đo lại.
   - **Đã chốt KHÔNG làm, đừng đề xuất lại**: form tự báo "hết bàn" theo ngày · mời khách "cứ ghé thẳng". Sếp muốn khách nhắn để quán còn
     nói chuyện với khách.
   - **Khách để số nước ngoài ở trang tiếng Việt → sang WhatsApp, không sang Zalo** (cùng ngày, đợt 2). Khách Malaysia, Singapore, Ấn Độ…
     ít ai có Zalo, tin Zalo quán tự gửi cũng không tới số nước ngoài → "nhắn quán trên Zalo" là ngõ cụt với họ. `booking.js` nhận ra nhờ
     `kqSo.loai === 'quocte'` (`js/so-dien-thoai.js`). Hộp thoại nói tiếng Việt + một câu tiếng Anh, lời viết thẳng trong
     `moHopThoaiDatBan(…, soNuocNgoai)`: KHÔNG thành khoá bản dịch (trang dịch đã có lời WhatsApp riêng), kiểu chữ ghi ngay trong câu (thêm
     vào style.css là đóng dấu lại hơn trăm bài blog). 4 trang dịp tiếng Việt cố ý chưa làm: chưa có đơn số nước ngoài nào từ đó.
   - ⚠️ **Nút trong hộp thoại: `href` phải TRƠN, đừng gắn lại `?text=`.** Tin WhatsApp điền sẵn có tên + số khách, mà pixel Meta
     (`SubscribedButtonClick`) và TikTok (`Click`) tự chép `href` của nút vừa bấm. Nên lúc bấm, `booking.js` mở link đủ tin bằng một thẻ
     `<a>` không gắn vào trang: pixel không thấy, trình duyệt vẫn coi là cú bấm link. Áp dụng cả trang nước ngoài.
   - Cố ý giữ nguyên: bài blog + llms.txt ("quán xác nhận qua Zalo trong khoảng 15 phút") · nút "Đặt bàn ngay" · thanh đáy "Phản hồi
     15 phút" · câu chữ khi đơn CHƯA lưu được (#35).
   - Sửa kèm: 3 ảnh bìa video TikTok trên 6 trang chủ nước ngoài bị vỡ vì `dich-trang.js` không đổi đường dẫn `data-poster` sang tuyệt đối
     → thêm vào `TT_URL`. Thêm thuộc tính mang đường dẫn file mới thì nhớ khai vào đó.
   → Máy canh: **R25(e)** (câu chữ 3 nơi + câu báo trang dịp + mọi chữ trên trang chủ, 4 trang dịp tiếng Việt và tiếng Anh: cấm "quán / Trạm xác nhận…",
     "we confirm…"; người soát độc lập bắt được trang cầu hôn còn sót câu này) + `kiem-do-luong-live.js` mục "Đơn lưu được: bảo khách nhắn
     quán, không báo xong việc". 5 thứ tiếng kia máy không soi nghĩa: dịch câu mới thì đọc lại bằng mắt. Số nước ngoài: R25(e) (đi
     WhatsApp, lời hai thứ tiếng, `href` trơn) + kịch bản `soNN` / `soNNRot` (chạy riêng: `--chi=soNN,soNNRot`).
