# Thông tin quán, giá, menu, đánh giá

> Đọc trước khi viết bất cứ con số, giá, giờ, tên món nào lên web. Nguồn chuẩn vẫn là `data/facts.json`.
> Tách nguyên văn từ `CLAUDE.md` ngày 24/12/2026. «#N» / «bug #N» trong mã nguồn là số mục ở đây (tra tệp: `README.md`).

## Thông tin sếp Tuấn (chủ website)
- ⚠️ **Họ tên, email, số Telegram, IP máy chủ, mật mã webhook nằm ở file nội bộ (không lên git):**
  @.claude/thong-tin-noi-bo.md
  Repo GitHub CÔNG KHAI, và trước 21/10/2026 GitHub Pages còn phục vụ thẳng file này ra tramdungchill.vn/CLAUDE.md
  → **đừng viết thông tin cá nhân / bí mật vào CLAUDE.md, docs/, scripts/** (nay `_config.yml` chặn web phục vụ
  mấy thư mục đó, nhưng repo vẫn đọc được). Sếp chốt 21/10/2026: **không để tên người trên web** (xem bug #16).
- **Phong cách:** Bách Khoa, thận trọng theo số liệu, thích nghiên cứu cái mới
- **Mong muốn:** Tự động vận hành, tự do tài chính

## Thông tin doanh nghiệp
- **Tên:** Tiệm Nướng Trạm Dừng Chill (Đà Lạt)
- **Địa chỉ:** 111 Huỳnh Tấn Phát, Phường Xuân Trường - Đà Lạt, Lâm Đồng (P11 cũ — sáp nhập phường 2025)
- **SĐT:** 0989.765.070
- **Giờ mở cửa:** 15:00 - 23:00
- **USP chính:** Hoàng hôn 15h, nhà lồng đèn 18h30, bò tảng phô mai trứng muối
  (⚠️ "hoàng hôn 15h" là cách nói nội bộ — 15:00 là giờ mở cửa. Trên web viết: **hoàng hôn từ khoảng 16:30**,
  **tàu chạy qua quán trong khung 16:30 – 21:25** (không ghi giờ từng chuyến) — sếp chốt 14/09/2026, xem bug #25.)
- **Giá:** 150k - 400k/người (đã VAT) — sếp chốt 24/10/2026 theo số đo bill (17.455 bàn từ 05/08: 79% bàn trong khoảng này;
  mức cũ 95k–300k thì 51% bàn 30 ngày gần nhất chi VƯỢT 300k). Nguồn chuẩn: `data/facts.json` giaMin/giaMax (+ `giaNguoiCu`
  để check-facts bắt chỗ còn ghi mức cũ). Nhóm 4 = 600k–1.600k, hai người = 300k–800k. GBP hiển thị bucket "100-300N đ" — đây là
  khoảng Google tự phân loại, không phải số chủ quán đặt, nên KHÔNG cần ép website khớp.
- **Phụ thu:** Tết Nguyên đán Mùng 2–Mùng 8 Âm lịch **phụ thu 10%**; Valentine, đêm 24/12, bàn view **không** phụ thu (sếp chốt 14/09/2026).
- **Nghỉ Tết 2027: 30/01 (23 tháng Chạp) → hết 06/02 (Mùng 1), mở lại Mùng 2 = 07/02** (sếp chốt 02/11/2026; `facts.json` → `nghiTet`; web + form đã
  chặn ngày, xem bug #56). Qua Tết phải gỡ các câu "Tết 2027" (danh sách ở #56). GBP + app đặt bàn chưa biết lịch này — sếp tự cập nhật.
- **Xác nhận đặt bàn qua Zalo trong 15 phút:** chỉ trong giờ mở cửa 15:00–23:00 (sếp chốt 14/09/2026). Từ 17/12/2026: gửi form xong
  thì **khách nhắn quán trước, quán trả lời trong 15 phút** — chữ quanh form không hứa "quán xác nhận / liên hệ trong 15 phút" nữa (#61).
- **Setup miễn phí (sinh nhật / kỷ niệm / cầu hôn):** bảng chúc mừng / bảng "Marry Me?" + **hoa trang trí — là hoa NHỰA**,
  đừng viết "hoa tươi", đừng hứa bó hoa hồng. **KHÔNG có nến ở setup nào** (sếp chốt 23/09/2026). "Thổi nến" trên bánh kem
  của khách thì vẫn viết được. Luật R8r chặn câu setup nhắc hoa tươi / nến / hoa hồng — xem bug #39.
- **Menu:** 77 món trong `data/menu-data.js` (đếm 26/12/2026, sau khi bỏ 2 món ngừng bán) → viết "hơn 70 món".
  Đồng bộ theo menu in 26 trang ngày 04/08/2026 — sếp Tuấn xác nhận **bản in là chuẩn** cho tên món; **giá thì theo máy tính tiền** (sếp chốt 17/12/2026).
  - **GIÁ MỚI — sếp chốt 01/01/2027 10:14, đổi 32 món** (Kobe 219K · Okachi 234K · Ba Chỉ Bò Cuộn Kim Châm 139K · Sườn Cay Thái Lan 262K · Tôm Chiên
    Trứng Muối 162K · Lẩu Gà Lá É 310K · Lẩu Hải Sản 330K · Lẩu Cá Tầm 340K… đủ bảng ở `data/menu-data.js`). Món không có trong đợt này giữ giá, vd Cá Tầm Rang Muối
    200K · Ba Chỉ Heo Hàn Quốc 170K · Khoai Lang Kén 70K. Các mốc giá ghi bên dưới là LỊCH SỬ, đừng sửa ngược về.
  - **Giá trước 01/01/2027 — sếp chốt 21/10/2026: Cá Tầm Rang Muối 200K · Sườn Cay Thái Lan 260K · Tôm Chiên Trứng Muối 160K.**
    (Ốc Nhồi Thịt 165K lúc đó còn bán, NGỪNG từ 26/12/2026.) Khớp máy tính tiền (`menu_items` id 8/9/10 = 200/260/160, id 6 Ốc 165K đang bật) + phiếu
    order giấy (`SLIP_MENU` mã 04/06/07/08) + thực đơn Google Maps. Mục Best Seller nay 10 món (3 món bò).
  - Giá 3 món này đã LẬT nhiều lần: 11/08 → 200/260/160 · 14/10 → 199/259/158 (theo trang in 4 mới, thêm Gỏi Sứa 159K) ·
    18/10 gỡ Ốc ("ngừng bán") · 19/10 ghi "sếp chốt 199/259/158" — **21/10 sếp trả lời ngược lại cả hai**: web sửa về
    200/260/160 + đưa Ốc lại đúng các chỗ đã gỡ. ⇒ Gặp lệch giá: **hỏi sếp, ghi ngày giờ câu trả lời**, đừng tự chọn bên,
    và so đủ 4 nguồn (ảnh menu · menu-data.js · `menu_items` · `SLIP_MENU`).
  - **Thay TRỌN BỘ 26 ảnh menu 26/12/2026** (sếp Tuấn gửi bộ thiết kế lại, ảnh gốc 1000px): giá in trên cả 26 trang khớp
    `menu-data.js` từng món (trang 4: 200/260/160/159; trang 22: Sài Gòn Chill 24K), nên hết cảnh ảnh gốc mang giá cũ, chạy lại
    `tao-anh-menu.js` thoải mái. Trang 2 "BÒ" nay in tên Trạm Dừng Chill + hotline 0989 765 070, hết trang mượn của Xóm Lèo (dùng từ
    14/12). QR trang 26 đã quét thử: về đúng hồ sơ Google Maps của quán. Bộ gốc cũ cất ở `plans/menu-cu/bo-goc-truoc-26-12-2026/`.
  - **Trang ảnh 2 đổi 02/01/2027** (sếp gửi): trang "BÒ" → trang Best Seller "01" gồm Kobe 219K · Okachi 234K · Vếu Heo Ướp Sa Tế 147K. Ba trang
    Best Seller 01–03 nay đủ 10 món như `menu-data.js`, không lặp. Bản in ghi "Sa Tế", chữ trên web ghi "Sate": cùng một món.
  - **Ảnh menu giá mới, bản sếp gửi 01/01/2027**: thay 13 trang 2–12, 23, 24 (chữ số giá tô lại mịn hơn bản sáng cùng ngày, giá không đổi);
    13 trang còn lại giữ nguyên. Ảnh gốc để ở `_goc/` (webp cho trang 2–12, png cho các trang khác).
  - ⛔ **26/12/2026 12:35 sếp chốt NGỪNG BÁN 2 món: Ốc Nhồi Thịt 165K · Ba Chỉ Bò Nướng Muối Tiêu 155K. Vếu Heo Ướp Sate 145K VẪN BÁN** (menu in mới không in món này; lật câu
    "Ốc vẫn bán" 21/10). Đã gỡ khỏi `menu-data.js`, bài blog, FAQ, 6 thứ tiếng; mục Best Seller còn 10 món (3 món bò). Câu nói về ốc bươu
    nhồi thịt ở chợ / quán ăn vặt Đà Lạt trong 2 bài thì giữ. Máy tính tiền, phiếu order, thực đơn Google Maps sếp tự gỡ.
  - Còn trong `menu-data.js` mà không trang ảnh nào in (cố ý giữ): Kim Chi · Rau Thêm · Khăn Ướt · Rượu Táo Mèo 350ml. Bìa in
    "111-113 Huỳnh Tấn Phát", trang 26 in "111": alt không nhắc số nhà ở bìa.
  - Đếm lại giá thì nhớ: "199K VND/person" trong blog-data.js là giá quán K-BBQ khác (không phải món quán), ví dụ `199K`
    trong docs/HOW-TO-UPDATE.md là mẫu. Từ điển `data/ban-dich/*.json` còn khoá câu mang giá cũ — cố ý, xem mục "Đa ngôn ngữ".
  Nếu quán thật có nhiều hơn, bổ sung vào menu-data.js rồi chạy generator, mọi chỗ tự khớp.
- **Đánh giá:** 4,8/5 sao · **7.579 lượt** (Google Maps, đọc 02/01/2027; 18/10/2026 là 7.344, tổng 5 mức sao 6.702+223+121+78+220; 04/09 là 7.060;
  Google có tỉa bớt review, 24/08 từng thấy 7.123). Đổi số: `node scripts/normalize-review-count.js <số> <YYYY-MM-DD>` — script
  KHÔNG bắt dạng "N lượt" trong `data/blog-seo.js`, `data/blog-data.js`, `llms.txt`, `data/schema-data.js` (count) → sửa tay 4 file đó.
- ⚠️ **Nguồn chuẩn cho mọi con số:** `data/facts.json`. Đừng chép số từ bài cũ —
  kiểm bằng `node scripts/check-facts.js` và `node scripts/seo-geo-verify.js`.
