/* ============================================
   Tram Dung Chill - Booking Form
   Doc SITE_CONFIG tu data/site-config.js
   ============================================ */

/**
 * Đọc cookie theo tên. Trả '' nếu không có.
 */
function getCookie(name) {
    const match = document.cookie.match(new RegExp('(?:^|;\\s*)' + name + '=([^;]+)'));
    return match ? decodeURIComponent(match[1]) : '';
}

/**
 * Lấy các click-ID / browser-ID để Meta + TikTok dedupe + match khách ads.
 * Ưu tiên cookie (Pixel đã set), fallback URL param (khách click ads lần đầu,
 * pixel chưa kịp set cookie trước khi submit form).
 *
 * Why: tăng Event Match Quality (Meta 5.2 → 7-8, TikTok tương tự) → attribution
 * chính xác hơn → ads optimizer biết đúng người convert.
 */
function getAdsClickIds() {
    const params = new URLSearchParams(window.location.search);

    // Meta Pixel cookies
    const fbp = getCookie('_fbp');
    let fbc = getCookie('_fbc');

    // Nếu không có _fbc cookie nhưng URL có fbclid → build format Meta chuẩn
    const fbclid = params.get('fbclid');
    if (!fbc && fbclid) {
        fbc = 'fb.1.' + Date.now() + '.' + fbclid;
    }

    // TikTok: ttclid từ URL, ttp (TikTok browser ID) từ cookie
    const ttclid = params.get('ttclid') || getCookie('ttclid') || '';
    const ttp = getCookie('_ttp') || getCookie('ttp') || '';

    return { fbp, fbc, ttclid, ttp };
}

/**
 * Get traffic source — first-touch attribution với persistence 30 ngày.
 *
 * Flow:
 *  1. URL có UTM → save first-touch (chỉ write nếu chưa có tdc_source_first)
 *  2. URL có UTM → save last-touch (overwrite mỗi lần)
 *  3. Không UTM → fallback: tdc_source_last → tdc_source_first → referrer detect → direct
 *
 * Store localStorage để survive close browser. TTL 30 ngày để tránh stale attribution.
 * Return last-touch (industry standard), nhưng payload gửi thêm first-touch cho analyst.
 */
function getTrafficSource() {
    const KEY_FIRST = 'tdc_source_first';
    const KEY_LAST = 'tdc_source_last';
    const TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 ngày

    function readStore(key) {
        try {
            const raw = localStorage.getItem(key);
            if (!raw) return null;
            const obj = JSON.parse(raw);
            if (!obj.ts || Date.now() - obj.ts > TTL_MS) {
                localStorage.removeItem(key);
                return null;
            }
            return obj;
        } catch (e) { return null; }
    }

    function writeStore(key, data) {
        try { localStorage.setItem(key, JSON.stringify({ ...data, ts: Date.now() })); } catch (e) {}
    }

    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get('utm_source');
    const utmMedium = params.get('utm_medium');
    const utmCampaign = params.get('utm_campaign');
    const utmContent = params.get('utm_content');

    if (utmSource) {
        const cur = { source: utmSource, medium: utmMedium || '', campaign: utmCampaign || '', content: utmContent || '' };
        if (!readStore(KEY_FIRST)) writeStore(KEY_FIRST, cur);
        writeStore(KEY_LAST, cur);
        const first = readStore(KEY_FIRST) || cur;
        return { ...cur, first_source: first.source, first_campaign: first.campaign };
    }

    // Click-ID fallback (khi ads không tag UTM đầy đủ): gclid/fbclid/ttclid
    // Ưu tiên hơn referrer vì click-ID là tín hiệu ads TRỰC TIẾP, không bị strip referrer
    const clickIdSources = [
        { param: 'gclid', source: 'google_ads' },
        { param: 'fbclid', source: 'facebook_ads' },
        { param: 'ttclid', source: 'tiktok_ads' }
    ];
    for (let i = 0; i < clickIdSources.length; i++) {
        const { param, source } = clickIdSources[i];
        if (params.get(param)) {
            const cur = { source, medium: 'cpc', campaign: '', content: '' };
            if (!readStore(KEY_FIRST)) writeStore(KEY_FIRST, cur);
            writeStore(KEY_LAST, cur);
            const first = readStore(KEY_FIRST) || cur;
            return { ...cur, first_source: first.source, first_campaign: first.campaign };
        }
    }

    const last = readStore(KEY_LAST);
    if (last) {
        const first = readStore(KEY_FIRST) || last;
        return { source: last.source, medium: last.medium, campaign: last.campaign, content: last.content, first_source: first.source, first_campaign: first.campaign };
    }

    // Referrer detection — ưu tiên hơn (Maps, Organic Search, Social)
    const ref = (document.referrer || '').toLowerCase();
    let detected = 'direct';
    if (/maps\.app\.goo\.gl|maps\.google\.|google\.[a-z.]+\/maps/.test(ref)) detected = 'google_maps';
    else if (/facebook\.com|fb\.com|l\.facebook/.test(ref)) detected = 'facebook_organic';
    else if (/instagram\.com/.test(ref)) detected = 'instagram_organic';
    else if (/tiktok\.com/.test(ref)) detected = 'tiktok_organic';
    else if (/google\.[a-z.]+/.test(ref)) detected = 'google_organic';
    else if (/bing\.com|duckduckgo|yahoo\./.test(ref)) detected = 'search_other';
    else if (/zalo\.[a-z]+/.test(ref)) detected = 'zalo';
    else if (/youtube\.com|youtu\.be/.test(ref)) detected = 'youtube';
    else if (ref && ref.indexOf('tramdungchill.vn') === -1) detected = new URL(ref).hostname;

    const fallback = { source: detected, medium: '', campaign: '', content: '' };
    writeStore(KEY_LAST, fallback);
    if (!readStore(KEY_FIRST)) writeStore(KEY_FIRST, fallback);
    const first = readStore(KEY_FIRST) || fallback;
    return { ...fallback, first_source: first.source, first_campaign: first.campaign };
}

function initBookingForm() {
    const form = document.getElementById('bookingForm');
    if (!form) return;

    const zaloOa = SITE_CONFIG.contact.zaloOa || '4465991983952548662';   // Zalo OA của quán (15/12/2026, CLAUDE.md #60)
    /* Trang tiếng nước ngoài (/en/, /zh/… — 21/10/2026): khách Singapore, Malaysia, Hàn… ít ai có Zalo,
       nên đơn đi qua WhatsApp cùng số hotline; số điện thoại nhận cả số quốc tế; tin nhắn gửi quán viết
       tiếng Anh vì quán xác nhận khách nước ngoài bằng tin nhắn tiếng Anh (sếp chốt). */
    const lang = maNgonNgu();
    const nuocNgoai = lang !== 'vi';
    const waNumber = SITE_CONFIG.contact.whatsapp || '84989765070';

    // Pre-fill date = today + set min = today (prevent past dates)
    const dateInput = form.querySelector('input[type="date"][name="date"]');
    if (dateInput) {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        const todayStr = yyyy + '-' + mm + '-' + dd;
        if (!dateInput.value) dateInput.value = todayStr;
        dateInput.min = todayStr;
    }

    /* Đánh dấu ô sai rồi đưa con trỏ về đúng ô đó.

       Trước đây khi thiếu trường, form chỉ bắn một toast chung ở góc TRÊN PHẢI
       màn hình — còn ô nào thiếu thì khách phải tự dò. Trên điện thoại, khối
       đặt bàn dài 7 ô và toast lại nằm ngoài tầm mắt khách đang nhìn nút Gửi ở
       cuối form, nên khách không biết phải sửa gì (checklist Mobile #142).

       focus() giải quyết cả hai: cuộn đúng ô vào tầm nhìn VÀ mở sẵn bàn phím
       đúng loại (type=tel ra bàn phím số). aria-invalid để trình đọc màn hình
       và CSS cùng biết ô nào đang sai. */
    function clearInvalid() {
        form.querySelectorAll('[aria-invalid="true"]').forEach(function (el) {
            el.removeAttribute('aria-invalid');
        });
    }
    function markInvalid(name) {
        const el = form.querySelector('[name="' + name + '"]');
        if (!el) return;
        el.setAttribute('aria-invalid', 'true');
        el.focus();
    }
    // Khách vừa gõ lại là gỡ dấu đỏ ngay, không bắt chờ tới lượt Gửi sau
    form.addEventListener('input', clearInvalid);
    form.addEventListener('change', clearInvalid);

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitBtn = document.getElementById('submitBtn');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoading = submitBtn.querySelector('.btn-loading');

        const formData = new FormData(form);
        const data = Object.fromEntries(formData);

        // Validation
        clearInvalid();
        const oThieu = ['name', 'phone', 'date', 'time', 'guests'].find(function (k) { return !data[k]; });
        if (oThieu) {
            showNotification(t('notify.required', 'Vui lòng điền đầy đủ thông tin bắt buộc!'), 'error');
            markInvalid(oThieu);
            return;
        }

        /* Nghỉ Tết 2027 (sếp chốt 02/11/2026, facts.json nghiTet): 30/01 (23 tháng Chạp) → hết 06/02 (Mùng 1),
           mở lại Mùng 2. So chuỗi YYYY-MM-DD của ô date nên không dính múi giờ. 4 trang dịp có khối tương tự
           trong script inline. Qua Tết thì gỡ khối này hoặc đổi sang ngày của Tết sau. */
        if (data.date >= '2027-01-30' && data.date <= '2027-02-06') {
            showNotification(t('notify.nghiTet', 'Quán nghỉ Tết từ 30/01 đến hết 06/02/2027 (23 tháng Chạp – Mùng 1), mở lại Mùng 2. Bạn chọn ngày khác giúp quán nhé.'), 'error', 9000);
            markInvalid('date');
            return;
        }

        /* Số điện thoại (22/10/2026, js/so-dien-thoai.js): số Việt giữ dạng 0… như cũ; số có mã nước giữ "+…";
           số nội địa nước ngoài không mã nước (Malaysia "0175233899"…) → KHÔNG cho gửi: điền sẵn số đã thêm mã nước
           đoán được để khách kiểm rồi bấm Gửi lại. Luật cũ coi mọi số "0 + 9 chữ số" là số Việt nên số Malaysia lọt
           qua — 90 ngày tới 21/10: ~13 đơn khách nước ngoài nhân viên không nhắn được, 10 đơn bị huỷ. */
        // Bấm đúp (soát chéo 22/10): cú bấm thứ hai tới ngay sau khi form vừa điền số đoán thì bỏ qua — khách chưa kịp xem số
        if (form.dataset.goiYLuc && Date.now() - Number(form.dataset.goiYLuc) < 1500) return;
        const kqSo = SoDienThoai.phanTich(data.phone, undefined, lang);
        if (kqSo.loai === 'sai') {
            if (kqSo.goiY.length) {
                form.querySelector('[name="phone"]').value = kqSo.goiY[0].hienThi;
                form.dataset.goiYLuc = String(Date.now());
            }
            showNotification(SoDienThoai.cauBao(kqSo, lang), 'error', 9000);
            markInvalid('phone');
            return;
        }
        // Số đã ổn: gỡ thông báo lỗi đỏ (9 giây) còn đang hiện, kẻo nó đè lên hộp "đã gửi"
        const toastLoi = document.querySelector('.toast-notification.toast-error');
        if (toastLoi) toastLoi.remove();
        const cleanPhone = kqSo.so;
        // Apps Script + tin nhắn: số Việt gửi y như khách gõ (như cũ); số quốc tế gửi dạng "+60 175233899" cho dễ đọc
        if (kqSo.loai === 'quocte') data.phone = kqSo.hienThi;
        // Nhân viên đọc đơn trên Telegram / Sheet: biết ngay khách dùng tiếng gì để nhắn lại cho đúng
        const ghiChu = nuocNgoai ? '[' + lang.toUpperCase() + '] ' + (data.note || '') : (data.note || '');

        // Show loading
        btnText.style.display = 'none';
        btnLoading.style.display = 'inline';
        submitBtn.disabled = true;

        // Format message — bản tiếng Việt cho nhân viên (Apps Script)
        const message = formatZaloMessage(Object.assign({}, data, { note: ghiChu }));

        // Get traffic source (UTM or referrer)
        const trafficSource = getTrafficSource();

        // Shared event_id cho browser pixel + server CAPI (Meta/TikTok dedupe)
        const eventId = 'tdc_' + Date.now() + '_' + Math.random().toString(36).slice(2, 10);

        // Ads click-IDs để CAPI match với người click ads (boost match quality)
        const clickIds = getAdsClickIds();

        /* ── Hai đường đưa đơn tới quán, theo dõi RIÊNG (sửa 17/09/2026, CLAUDE.md #35) ──
           appOk   = đơn đã vào app đặt bàn (biết chắc, đọc được mã trả về)
           sheetOk = Apps Script đã nhận (Sheet + Telegram + Zalo nhóm)
           Chuyển đổi chỉ được bắn khi CÓ ÍT NHẤT MỘT đường thành công — trước đây
           bắn vô điều kiện, nên lúc cả hai webhook chết thì khách đọc "lưu đặt bàn
           tạm lỗi" mà Google Ads vẫn đếm xong một chuyển đổi. Đúng loại lỗi bug #4
           từng gây ra: deployment Apps Script sai quyền, đơn rớt sạch, số vẫn đẹp. */
        let appOk = false;
        let sheetOk = false;
        let donTrung = false;
        try {
            const appRes = await fetch('https://app.tramdungchill.vn/api/webhook/booking', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: data.name,
                    phone: cleanPhone,
                    date: data.date,
                    time: data.time,
                    guests: parseInt(data.guests) || 2,
                    occasion: data.occasion || '',
                    note: ghiChu,
                    source: trafficSource.source,
                    medium: trafficSource.medium,
                    campaign: trafficSource.campaign,
                    content: trafficSource.content || '',
                    first_source: trafficSource.first_source || '',
                    first_campaign: trafficSource.first_campaign || '',
                    referrer: document.referrer || '',
                    landing_url: window.location.href,
                    event_id: eventId,
                    fbp: clickIds.fbp,
                    fbc: clickIds.fbc,
                    ttclid: clickIds.ttclid,
                    ttp: clickIds.ttp
                })
            });
            // fetch KHÔNG ném lỗi khi máy chủ trả 4xx/5xx — phải tự kiểm mã trả về,
            // không thì đơn rớt mà khách vẫn thấy màn hình cảm ơn (lỗi rơi âm thầm).
            // Đơn TRÙNG được máy chủ trả 200 kèm deduped:true ⇒ không báo động oan.
            if (appRes.ok) {
                appOk = true;
                /* deduped:true = cùng khách gửi lại trong 5 phút. Đơn không mất (bản đầu đã
                   nằm trong app) nhưng cũng KHÔNG phải lead mới: đo 19/09/2026 (Chrome, webhook
                   giả lập) cả 4 nền tảng vẫn đếm chuyển đổi lần hai — checklist #30 mục 279. */
                try { const kq = await appRes.json(); donTrung = !!(kq && kq.deduped); } catch (e) {}
            }
            else console.warn('App webhook trả mã lỗi:', appRes.status);
        } catch (e) {
            console.warn('App webhook skip:', e);
        }

        // Send data via webhook (Google Apps Script → Google Sheet) — AFTER để dedup 5min catch sendToApp
        const webhookUrl = SITE_CONFIG.webhookUrl;
        if (webhookUrl) {
            try {
                /* ⚠️ KHÔNG dùng mode:'no-cors' (bản cũ dùng). Với no-cors trình duyệt trả
                   "opaque response": promise resolve kể cả khi máy chủ trả 500 hay URL
                   deployment đã chết, res.ok luôn false, status luôn 0 — tức mình MÙ,
                   không cách nào biết đơn có tới hay không.
                   Deployment này trả CORS thật (đo 17/09/2026: GET → type "cors",
                   Access-Control-Allow-Origin có, đọc được thân JSON), và Content-Type
                   text/plain là "simple request" nên không sinh preflight → bỏ no-cors đi
                   là đọc được kết quả thật mà không phải đổi gì phía Apps Script. */
                const sheetRes = await fetch(webhookUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'text/plain' },
                    body: JSON.stringify({
                        brand: 'tram',
                        name: data.name,
                        phone: data.phone,
                        date: data.date,
                        time: data.time,
                        guests: data.guests,
                        occasion: data.occasion || '',
                        note: ghiChu,
                        message: message,
                        source: trafficSource.source,
                        medium: trafficSource.medium,
                        campaign: trafficSource.campaign,
                        timestamp: new Date().toISOString()
                    })
                });
                /* ⚠️ res.ok CHƯA đủ với Apps Script (sửa 19/09/2026, checklist #30 mục 279):
                   ContentService không đặt được mã HTTP, nên doPost bắt lỗi rồi trả
                   {"status":"error"} vẫn là 200 (xem doPost trong docs/google-apps-script.js;
                   bản đang chạy trả đúng quy ước {"status":...} đó cho GET). Đo 19/09/2026 bằng
                   Chrome, webhook giả lập: app 500 + Apps Script {"status":"error"} → cả 4 nền
                   tảng vẫn đếm chuyển đổi. Chỉ coi là hỏng khi thân trả lời nói rõ là lỗi; thân
                   lạ hay không đọc được thì vẫn tin res.ok, để một lần đổi định dạng phía Apps
                   Script không tắt sạch chuyển đổi. */
                if (sheetRes.ok) {
                    let kq = null;
                    try { kq = await sheetRes.json(); } catch (e) {}
                    if (kq && kq.status === 'error') console.warn('Apps Script báo lỗi:', kq.message || '');
                    else sheetOk = true;
                }
                else console.warn('Apps Script trả mã lỗi:', sheetRes.status);
            } catch (err) {
                console.warn('Webhook failed:', err);
            }
        }

        // Telegram notification is handled by Google Apps Script webhook

        /* Hai câu hỏi KHÁC NHAU, đừng gộp làm một cờ:
           - webhookOk (mọi đường đều thông) quyết định có cảnh báo khách hay không.
             Chỉ cần Apps Script hỏng là nhân viên KHÔNG nhận Telegram/Zalo, dù đơn
             đã nằm trong app — khách vẫn phải được nhắc nhắn Zalo cho chắc.
           - daLuuDuoc (ít nhất một đường thông) quyết định có đếm chuyển đổi hay
             không: đơn đã vào được hệ thống thì đó là lead thật. */
        const webhookOk = appOk && sheetOk;
        const daLuuDuoc = appOk || sheetOk;

        // ============================================
        // CONVERSION TRACKING — All platforms
        // CHỈ bắn khi đơn thật sự vào được hệ thống (17/09/2026).
        // Cả hai đường chết ⇒ khách được nhắc nhắn Zalo, và KHÔNG có chuyển đổi nào
        // được đếm — số trong Google Ads / Meta / TikTok khớp với đơn có thật.
        // Đơn trùng (app báo deduped) cũng không đếm lại (19/09/2026).
        // ============================================
        if (daLuuDuoc && !donTrung) {
            // 1. Google Ads conversion
            if (typeof gtag === 'function') {
                gtag('event', 'conversion_event_submit_lead_form', {});
            }

            // 2. GA4 — generate_lead event (for GA4 reporting + conversion)
            if (typeof gtag === 'function') {
                gtag('event', 'generate_lead', {
                    currency: 'VND',
                    value: 0,
                    event_category: 'booking',
                    event_label: trafficSource.source,
                    guests: data.guests,
                    occasion: data.occasion || ''
                });
            }

            // 3. Meta/Facebook Pixel — Lead event (eventID match với server CAPI)
            if (typeof fbq === 'function') {
                fbq('track', 'Lead', {
                    content_name: 'Booking Form',
                    content_category: 'restaurant_reservation',
                    num_guests: data.guests,
                    source: trafficSource.source
                }, { eventID: eventId });
            }

            // 4. TikTok Pixel — CompleteRegistration event (event_id match với server Events API)
            if (typeof ttq !== 'undefined') {
                ttq.track('CompleteRegistration', {
                    content_name: 'Booking Form',
                    content_type: 'restaurant_reservation',
                    quantity: parseInt(data.guests) || 1
                }, { event_id: eventId });
            }
        }

        // Trang tiếng Việt: mở Zalo OA, link trơn (Zalo không điền sẵn tin được, OA cũng không thấy số điện thoại khách
        // → hộp thoại nhờ khách nhắn kèm số). Trang nước ngoài: WhatsApp kèm tin nhắn tiếng Anh.
        // Số nước ngoài gõ ở trang tiếng Việt cũng đi WhatsApp (17/12/2026, CLAUDE.md #61): khách Malaysia, Singapore, Ấn Độ…
        // ít ai có Zalo, mà tin Zalo quán tự gửi cũng không tới được số nước ngoài → "nhắn quán trên Zalo" là ngõ cụt.
        const soNuocNgoai = !nuocNgoai && kqSo.loai === 'quocte';
        const zaloUrl = nuocNgoai || soNuocNgoai
            ? 'https://wa.me/' + waNumber + '?text=' + encodeURIComponent(formatTinNhanTiengAnh(data))
            : 'https://zalo.me/' + zaloOa;

        setTimeout(() => {
            btnText.style.display = 'inline';
            btnLoading.style.display = 'none';
            submitBtn.disabled = false;

            // Đơn đã vào app nhưng Apps Script hỏng (hoặc ngược lại): nhân viên có thể không nhận
            // Telegram/Zalo nhóm → vẫn nhắc khách nhắn Zalo. Cả hai cùng hỏng thì chính hộp thoại
            // đã nói rõ, không cần thêm toast.
            // Trang nước ngoài: chỉ nhắc khi Apps Script (đường báo Telegram cho nhân viên) hỏng. App đặt bàn có thể
            // chưa nhận số quốc tế, mà Apps Script đã nhận thì nhân viên vẫn thấy đơn — nhắc nữa là báo động oan.
            // Số nước ngoài ở trang tiếng Việt: bỏ qua, vì toast bảo "nhắn Zalo" trong khi hộp thoại đã bảo nhắn WhatsApp.
            if (daLuuDuoc && !soNuocNgoai && (nuocNgoai ? !sheetOk : !webhookOk)) {
                showNotification(
                    t('notify.webhook_fail', 'Lưu đặt bàn tạm lỗi — vui lòng nhắn Zalo để xác nhận!'),
                    'error'
                );
            }

            moHopThoaiDatBan(daLuuDuoc, zaloUrl, soNuocNgoai);
            // Đơn chưa lưu được thì GIỮ nguyên chữ khách đã gõ: Zalo bị chặn hay khách lỡ đóng
            // tab Zalo thì họ vẫn bấm Gửi lại được, không phải điền lại từ đầu.
            if (daLuuDuoc) form.reset();

            window.open(zaloUrl, '_blank', 'noopener,noreferrer');
        }, 1000);
    });
}

/* Hộp thoại sau khi bấm Gửi — HAI trạng thái (sửa 30/09/2026).

   Trước đây hộp thoại luôn ghi "Đã gửi thông tin thành công!", kể cả khi cả app lẫn Apps
   Script đều hỏng: khách đọc chữ "thành công" rồi đi, quán không nhận được gì, form lại
   bị xoá sạch. Đơn rớt kiểu này không để lại dấu vết nào — không chuyển đổi, không Sheet.

   Và cửa sổ Zalo tự mở ở cuối hàm submit chạy SAU hai lần chờ máy chủ + 1 giây: trình
   duyệt hay coi đó không còn là cú bấm của khách nên chặn (Safari trên iPhone chặt nhất).
   Nên hộp thoại luôn có nút Zalo khách tự bấm — cú bấm tay thì không trình duyệt nào chặn.
   Nút đó là <a href> trỏ zalo.me nên bộ nghe chung ở utils.js đếm nó là click_zalo /
   Contact, đúng một lần như mọi nút Zalo khác.

   Đơn lưu được cũng KHÔNG báo "thành công" nữa (17/12/2026, CLAUDE.md #61 — sếp chốt theo ý nhân viên
   tư vấn): khách đọc "thành công, quán xác nhận trong 15 phút" là ngồi chờ, trong khi quán cần khách nhắn
   để xem bàn và gửi định vị. Nên hộp thoại là "Còn một bước", dấu ✓ đổi thành bong bóng chat, và tiêu
   điểm luôn nằm ở nút nhắn quán.

   Chữ đổi bằng cách gắn lại data-i18n rồi lấy bản dịch: đổi ngôn ngữ khi hộp thoại đang
   mở thì applyTranslations() dịch đúng trạng thái đang hiện (bug #0).

   soNuocNgoai = khách để số nước ngoài ở trang tiếng Việt (17/12/2026, CLAUDE.md #61): nút sang WhatsApp, tin viết
   sẵn, lời dặn kèm một câu tiếng Anh vì phần lớn là khách nước ngoài. Lời này viết thẳng ở đây, KHÔNG thành khoá bản
   dịch: trang dịch đã có lời WhatsApp riêng, thêm khoá là bắt dịch thừa 6 thứ tiếng. */
function moHopThoaiDatBan(daLuu, zaloUrl, soNuocNgoai) {
    const modal = document.getElementById('successModal');
    if (!modal) return;

    const CHU = soNuocNgoai ? (daLuu ? {
        'successModalTitle': [null, 'Còn một bước: nhắn quán trên WhatsApp'],
        'successModalDesc': [null, 'Quán đã nhận thông tin nhưng bàn <strong>chưa được xác nhận</strong>. Bạn bấm nút bên dưới rồi <strong>bấm Gửi trong WhatsApp</strong> (tin đã viết sẵn) để nhân viên kiểm tra bàn và gửi định vị cho bạn nhé.<span lang="en" style="display:block;margin-top:8px">Your table is <strong>not confirmed yet</strong>. Tap the button, then <strong>press Send in WhatsApp</strong>. During opening hours (15:00–23:00), we reply within 15 minutes.</span>'],
        'modalZaloBtn': [null, 'Nhắn WhatsApp · Message us']
    } : {
        'successModalTitle': [null, 'Chưa gửi được đơn đặt bàn'],
        'successModalDesc': [null, 'Hệ thống lưu đơn đang lỗi nên quán <strong>chưa nhận được</strong> đơn của bạn. Bạn bấm nút bên dưới rồi <strong>bấm Gửi trong WhatsApp</strong> (tin đã viết sẵn), hoặc gọi hotline.<span lang="en" style="display:block;margin-top:8px">We <strong>haven\'t received</strong> your booking yet. Tap the button, then <strong>press Send in WhatsApp</strong>, or call our hotline.</span>'],
        'modalZaloBtn': [null, 'Gửi qua WhatsApp · Send']
    }) : daLuu ? {
        'successModalTitle': ['modal.title', 'Còn một bước: nhắn quán trên Zalo'],
        'successModalDesc': ['modal.desc', 'Quán đã nhận thông tin nhưng bàn <strong>chưa được xác nhận</strong>. Bạn bấm nút bên dưới, nhắn quán một câu <strong>kèm số điện thoại vừa điền</strong> để nhân viên kiểm tra bàn và gửi định vị cho bạn nhé. Trong giờ mở cửa (15:00–23:00), quán trả lời trong vòng 15 phút.'],
        'modalZaloBtn': ['modal.zalo', 'Nhắn Zalo cho quán']
    } : {
        'successModalTitle': ['modal.fail.title', 'Chưa gửi được đơn đặt bàn'],
        'successModalDesc': ['modal.fail.desc', 'Hệ thống lưu đơn đang lỗi nên quán <strong>chưa nhận được</strong> đơn của bạn. Bấm nút bên dưới để mở Zalo của quán, rồi nhắn giúp quán tên, số điện thoại, ngày, giờ và số khách để quán giữ bàn, hoặc gọi hotline.'],
        'modalZaloBtn': ['modal.fail.zalo', 'Gửi đơn qua Zalo']
    };
    Object.keys(CHU).forEach(function (id) {
        const el = document.getElementById(id);
        if (!el) return;
        // Không khoá = lời viết thẳng: gỡ data-i18n kẻo applyTranslations() ghi đè lại thành lời Zalo
        if (!CHU[id][0]) { el.removeAttribute('data-i18n'); el.innerHTML = CHU[id][1]; return; }
        el.setAttribute('data-i18n', CHU[id][0]);
        el.innerHTML = t(CHU[id][0], CHU[id][1]);
    });

    modal.classList.toggle('modal--loi', !daLuu);
    const icon = modal.querySelector('.modal-icon');
    if (icon) icon.innerHTML = daLuu
        ? '<svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 5.94 2 10.8c0 2.79 1.49 5.27 3.84 6.88-.13.93-.6 2.2-1.2 3.04-.18.25.02.6.32.53 1.86-.42 3.2-1.06 4.02-1.55.96.22 1.97.3 3.02.3 5.52 0 10-3.94 10-8.8S17.52 2 12 2z"/></svg>'
        : '!';

    /* Link WhatsApp mang tên + số khách trong ?text=, mà pixel Meta (SubscribedButtonClick) và TikTok (Click) tự chép href
       của nút khách vừa bấm (17/12/2026, CLAUDE.md #61). Nên href trên nút để TRƠN; lúc bấm mới mở link đủ tin bằng một
       thẻ <a> không gắn vào trang — pixel không thấy, còn trình duyệt vẫn coi là cú bấm link thật (window.open hay bị
       trình duyệt trong app Facebook / TikTok chặn). Chuột phải "mở thẻ mới" thì ra ô chat trống: chấp nhận. */
    const zaloBtn = document.getElementById('modalZaloBtn');
    if (zaloBtn) {
        const linkTron = zaloUrl.split('?')[0];
        zaloBtn.href = linkTron;
        zaloBtn.onclick = zaloUrl === linkTron ? null : function (e) {
            e.preventDefault();
            const a = document.createElement('a');
            a.href = zaloUrl;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            a.click();
        };
    }

    modal.classList.add('active');
    // Đưa tiêu điểm vào hộp thoại: khách dùng bàn phím / trình đọc màn hình nghe ngay kết
    // quả. Tiêu điểm vào nút Zalo ở cả hai trạng thái — đó là việc khách cần làm tiếp.
    // Nút thừa hưởng visibility:hidden của modal (transition 0,3s) nên thử lại vài nhịp
    // 50ms tới khi focus() ăn.
    let lanThu = 0;
    (function thu() {
        if (!zaloBtn) return;
        zaloBtn.focus();
        if (document.activeElement !== zaloBtn && ++lanThu < 10) setTimeout(thu, 50);
    })();
}

function formatZaloMessage(data) {
    const occasionMap = {
        'birthday': 'Sinh nhật',
        'anniversary': 'Kỷ niệm',
        'date': 'Hẹn hò',
        'gathering': 'Họp mặt bạn bè',
        'company': 'Công ty / team',
        'other': 'Khác'
    };

    const [y, m, d] = data.date.split('-');
    const dateStr = d + '/' + m + '/' + y;

    let msg = '--- ĐẶT BÀN ONLINE ---\n';
    msg += 'Tên: ' + data.name + '\n';
    msg += 'SĐT: ' + data.phone + '\n';
    msg += 'Ngày: ' + dateStr + '\n';
    msg += 'Giờ: ' + data.time + '\n';
    msg += 'Số khách: ' + data.guests + '\n';
    if (data.occasion) msg += 'Dịp: ' + (occasionMap[data.occasion] || data.occasion) + '\n';
    if (data.note) msg += 'Ghi chú: ' + data.note + '\n';
    // Append traffic source if available
    const src = (typeof getTrafficSource === 'function') ? getTrafficSource() : null;
    if (src && src.source && src.source !== 'direct') {
        msg += 'Nguồn: ' + src.source + '\n';
    }
    msg += '---\nĐặt qua website tramdungchill.vn';

    return msg;
}

/* Tin nhắn WhatsApp khách nước ngoài gửi quán (21/10/2026). Luôn tiếng Anh dù trang tiếng Trung, Hàn, Nhật…:
   khách đọc được trước khi bấm Gửi, nhân viên đọc được để nhắn xác nhận (sếp chốt: xác nhận bằng tiếng Anh). */
function formatTinNhanTiengAnh(data) {
    const dip = { birthday: 'Birthday', anniversary: 'Anniversary', date: 'Date night', gathering: 'Friends gathering', company: 'Company / team', other: 'Other' };
    const [y, m, d] = data.date.split('-');
    let msg = '--- TABLE BOOKING ---\n';
    msg += 'Name: ' + data.name + '\n';
    msg += 'Phone: ' + data.phone + '\n';
    msg += 'Date: ' + d + '/' + m + '/' + y + '\n';
    msg += 'Time: ' + data.time + '\n';
    msg += 'Guests: ' + data.guests + '\n';
    if (data.occasion) msg += 'Occasion: ' + (dip[data.occasion] || data.occasion) + '\n';
    if (data.note) msg += 'Note: ' + data.note + '\n';
    msg += 'Language: ' + maNgonNgu().toUpperCase() + '\n';
    msg += '---\nBooked on tramdungchill.vn';
    return msg;
}
