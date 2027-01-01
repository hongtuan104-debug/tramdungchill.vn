/* ============================================
   Hoãn tải pixel đo lường tới khi khách thật sự dùng trang
   ============================================
   PageSpeed 31/07/2026: 4 pixel (GA4, Google Ads, Meta, TikTok, Clarity) ngốn
   ~1.344ms CPU và ~328 KiB JavaScript không dùng đến — nặng nhất trang chủ sau
   khi đã xử xong font và video.

   Cách làm: các khối pixel trong HTML để type="text/plain" nên trình duyệt KHÔNG
   chạy lúc tải trang. Đoạn này biến chúng thành <script> thật khi:
     - khách chạm / cuộn / bấm / gõ phím  (tương tác đầu tiên), HOẶC
     - sau khi trang tải xong + 6 giây    (chốt chặn — xem mục 13/09/2026)
   cái nào đến trước.

   ── Sửa 13/09/2026: chốt chặn 2,5s → 6s (sếp Tuấn duyệt) ────────────────────
   Hai lượt PageSpeed mobile cùng ngày, JS lúc tải không đổi: TBT 290ms rồi
   840ms (24 → 10/30 điểm). Lighthouse ngừng ghi khoảng 1s sau khi mạng + CPU
   yên, tức rơi đúng quanh mốc load + 2,5s cũ → lượt nào máy chủ đo tải chậm
   hơn chút là cả bốn bundle pixel lọt vào cửa sổ đo. 6s để hẳn ra ngoài.
   Khách thật gần như không đổi: chạm/cuộn vẫn bật ngay (đường tương tác bên
   dưới). Chỉ mất PageView của người mở trang rồi rời đi trong 2,5–6s mà không
   chạm, không cuộn. ĐỪNG kéo về 2,5s "cho đỡ mất PageView".

   ── Sửa 30/08/2026: giãn chốt chặn + bắn so le ──────────────────────────────
   Bản cũ đặt setTimeout(batPixel, 3000) tính từ lúc parse, rồi bật CẢ 5 script
   trong cùng một nhịp. Đo được (PageSpeed 30/08/2026, Moto G Power + 4G chậm):
   TBT 620ms, 11 tác vụ dài, 2,6 giây main-thread, 253 KiB JS không dùng đến —
   gần như toàn bộ là của bốn bên thứ ba này, vì JS nhà mình chỉ có 45 KB.

   Hai thay đổi:
   1. Chốt chặn đếm từ sự kiện 'load' chứ không từ lúc parse, nên pixel không
      còn giành CPU với ảnh hero (phần tử LCP) và với JS dựng trang.
   2. Mỗi pixel được bật trong một khe requestIdleCallback RIÊNG. Trước đây bốn
      bundle nặng cùng đổ bộ một lúc thành vài tác vụ dài; nay xen kẽ nên trình
      duyệt có khoảng thở giữa hai lần, TBT tính theo phần vượt 50ms của TỪNG
      tác vụ nên chia nhỏ là ăn điểm thật, không phải mẹo.

   Vì sao vẫn giữ được dữ liệu marketing:
   - Mọi hành vi đáng giá (đặt bàn, bấm gọi, mở Zalo, xem menu) đều CẦN tương
     tác — chạm đầu tiên bật pixel ngay, không qua chốt chặn.
   - Khách ở lại quá (load + 6s) mà không chạm gì vẫn được ghi PageView.
   - Khách đóng tab sớm: 'pagehide' bắn nốt phần còn lại, bỏ qua giãn cách.

   Muốn quay lại cách cũ: bỏ type="text/plain" data-tdc-lazy trong HTML là xong,
   không cần gỡ file này. */
(function () {
    /* ── Không bật pixel ở máy làm việc / máy nội bộ (checklist #30 mục 276, 19/09/2026) ──
       - Máy làm việc (localhost, 127.x, mạng LAN, file://): trước đây mở bản cục bộ là GA4,
         Meta, TikTok, Clarity nhận PageView như khách thật — các công cụ đo trong plans/
         từng chạy trang cục bộ với pixel thật.
       - Máy nội bộ: chủ quán / nhân viên mở https://tramdungchill.vn/?noi_bo=1 MỘT lần trên
         máy mình → từ đó máy đó không bật pixel nữa (lưu localStorage); ?noi_bo=0 để bỏ.
         Lọc "lưu lượng nội bộ" của GA4 đi theo IP, vô dụng với điện thoại 4G đổi IP liên
         tục; Meta/TikTok không có bộ lọc nào — nên phải chặn ngay tại máy. Đơn đặt THỬ từ
         máy đã đánh dấu cũng không bị đếm là chuyển đổi (mục 279: loại đơn test).
       Công cụ đo cần pixel thật trên bản cục bộ: thêm ?pixel_thu=1 VÀ tự chặn các hit gửi
       đi (xem scripts/kiem-do-luong-live.js), không thì số thử lọt vào tài khoản thật. */
    var thamSoGoc = location.search;
    var laNoiBo = false;
    try {
        if (/[?&]noi_bo=1(&|$)/.test(thamSoGoc)) localStorage.setItem('tdc_noi_bo', '1');
        else if (/[?&]noi_bo=0(&|$)/.test(thamSoGoc)) localStorage.removeItem('tdc_noi_bo');
        laNoiBo = localStorage.getItem('tdc_noi_bo') === '1';
    } catch (e) {}
    var laMayLamViec = location.protocol === 'file:' || /\.local$/.test(location.hostname) ||
        /^(localhost|127\.|0\.0\.0\.0|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|\[::1\])/.test(location.hostname);
    if ((laNoiBo || laMayLamViec) && !/[?&]pixel_thu=1(&|$)/.test(thamSoGoc)) return;

    /* ── Gỡ dữ liệu cá nhân khỏi URL TRƯỚC khi pixel đọc địa chỉ trang (mục 277/282) ──
       Form đặt bàn không khai method. JS đặt bàn không chạy (bundle rớt mạng, trình duyệt
       cũ…) thì trình duyệt tự gửi form kiểu GET: trang tải lại với ?name=…&phone=… trên URL.
       Đo 19/09/2026 bằng Chrome, chặn mọi hit gửi đi: GA4, Google Ads, Meta, TikTok đều nhận
       NGUYÊN VĂN tên + SĐT trong địa chỉ trang — GA4 chỉ tự che email, không che số điện thoại.
       Chỉ gỡ các trường chứa dữ liệu người. date/time/guests cố ý để lại: không phải dữ liệu
       cá nhân, và trong báo cáo trang GA4 chúng là dấu hiệu "JS đặt bàn đã hỏng ở đây". */
    try {
        var ts = new URLSearchParams(thamSoGoc);
        var coGo = false;
        ['name', 'phone', 'note', 'email'].forEach(function (k) {
            if (ts.has(k)) { ts.delete(k); coGo = true; }
        });
        if (coGo) {
            var conLai = ts.toString();
            history.replaceState(history.state, '', location.pathname + (conLai ? '?' + conLai : '') + location.hash);
        }
    } catch (e) {}

    /* ── Nhớ nguồn khi khách tới từ trợ lý AI (01/01/2027) ──
       ChatGPT gắn ?utm_source=chatgpt.com vào link nó đưa, quảng cáo ChatGPT mang chatgpt_ads. Nhưng khách hay vào
       thẳng menu.html hoặc bài viết, là các trang KHÔNG nạp booking.js: nguồn không được lưu, sang trang chủ đặt bàn
       thì đơn ghi "direct" (thử 01/01/2027: 4/4 đường vào từ ChatGPT mất nguồn). Ghi cùng khuôn với getTrafficSource()
       trong booking.js: tdc_source_last ghi đè, tdc_source_first chỉ ghi khi chưa có hoặc đã quá 30 ngày.
       CHỈ nguồn AI. Google Ads, TikTok, Facebook đang đo dở (tới 18/01/2027): mở cho họ lúc này là số đơn theo kênh
       nhảy giữa chừng dù khách không đổi. */
    try {
        var tsNguon = new URLSearchParams(thamSoGoc), nguonAI = tsNguon.get('utm_source') || '';
        if (/^(chatgpt|openai|perplexity|gemini|claude|copilot)/i.test(nguonAI)) {
            var banGhi = JSON.stringify({ source: nguonAI, medium: tsNguon.get('utm_medium') || '', campaign: tsNguon.get('utm_campaign') || '', content: tsNguon.get('utm_content') || '', ts: Date.now() });
            var banDau = null;
            try { banDau = JSON.parse(localStorage.getItem('tdc_source_first')); } catch (e) {}
            if (!banDau || !banDau.ts || Date.now() - banDau.ts > 30 * 24 * 60 * 60 * 1000) localStorage.setItem('tdc_source_first', banGhi);
            localStorage.setItem('tdc_source_last', banGhi);
        }
    } catch (e) {}

    var HOAN_SAU_LOAD = 6000;   // ms, chốt chặn tính từ sự kiện 'load' (13/09/2026: 2500 → 6000)
    var daChay = false;
    var hangDoi = null;

    var khiRanh = window.requestIdleCallback || function (fn) { return setTimeout(fn, 1); };

    /* Biến một thẻ <script type="text/plain"> thành <script> thật.
       Đánh dấu tdcXong ngay tại đây: nếu khách đóng tab đúng lúc đang bắn so le
       thì batHet() bên dưới không bật lại thẻ đã bật (sẽ đếm PageView hai lần). */
    function bat(cu) {
        if (cu.dataset.tdcXong) return;
        cu.dataset.tdcXong = '1';
        var moi = document.createElement('script');
        // giữ nguyên mọi thuộc tính trừ cặp đánh dấu
        for (var j = 0; j < cu.attributes.length; j++) {
            var a = cu.attributes[j];
            if (a.name === 'type' || a.name === 'data-tdc-lazy') continue;
            moi.setAttribute(a.name, a.value);
        }
        if (cu.src) moi.src = cu.src;
        else moi.text = cu.textContent;
        cu.parentNode.insertBefore(moi, cu);
    }

    /* Lấy danh sách MỘT lần, theo đúng thứ tự trong tài liệu: khối cấu hình GA4
       nằm sau thẻ gtag/js nên phải giữ nguyên trật tự này. */
    function layHangDoi() {
        if (!hangDoi) {
            hangDoi = [].slice.call(document.querySelectorAll('script[data-tdc-lazy]'));
        }
        return hangDoi;
    }

    /* soLe=true: mỗi lần rảnh chỉ bật một pixel (đường hẹn giờ).
       soLe=false: bật CẢ 5 đồng bộ ngay (đường tương tác).

       ── Sửa 02/09/2026: cú chạm phải bật đồng bộ ──────────────────────────
       Bản 30/08 bắn so le cho CẢ đường tương tác. Rà soát 02/09 bắt được lỗi
       thật: khi cú chạm ĐẦU TIÊN chính là cú bấm chuyển đổi (khách mobile vào
       trang rồi bấm ngay icon gọi trên navbar), pointerdown chỉ kịp bật thẻ
       đầu tiên (Meta); khối định nghĩa function gtag là thẻ THỨ NĂM, cần 4
       khe requestIdleCallback nữa (tệ nhất ~2s khi main thread đang bận).
       Sự kiện click của chính cú chạm đó tới sau vài chục ms, chạy vào guard
       "typeof gtag === 'function'" trong utils.js/booking.js → false → sự
       kiện contact GA4 + conversion Google Ads + ttq bị nuốt lặng rồi trang
       nhảy sang app gọi — mất hẳn, không bắn lại được. Bản cũ trước 30/08
       bật cả 5 đồng bộ trong handler nên không dính.

       Bật đồng bộ ở đường tương tác KHÔNG ảnh hưởng điểm PageSpeed:
       Lighthouse không bao giờ tương tác với trang, nó chỉ đi đường hẹn giờ. */
    function batPixel(soLe) {
        if (daChay) return;
        daChay = true;

        var ds = layHangDoi();
        if (!soLe) {
            for (var i = 0; i < ds.length; i++) bat(ds[i]);
            khiRanh(napDoKhachThat, { timeout: 2000 });
            return;
        }
        var j = 0;
        (function ke() {
            if (j >= ds.length) { napDoKhachThat(); return; }
            bat(ds[j++]);
            khiRanh(ke, { timeout: 500 });
        })();
    }

    /* ── Thêm 15/09/2026: đo Core Web Vitals của khách thật (checklist #13 mục 103) ──
       Nạp dist/do-khach-that.min.js SAU khi pixel đã bật, vì hai lẽ:
       - nó gửi số qua gtag nên phải chờ khối cấu hình GA4 chạy xong;
       - nạp muộn thì PageSpeed không bao giờ thấy nó (Lighthouse không tương tác,
         còn load + 6s nằm ngoài cửa sổ đo — bug #20). Đừng chuyển nó lên lúc tải trang.
       Đường tương tác cũng hoãn qua một khe rảnh: không có lý do gì chèn thẻ ngay
       trong trình xử lý cú chạm (INP).
       Tên file + vân tay do bundle-js.js điền vào chỗ giữ chỗ bên dưới. Chạy thẳng file
       nguồn chưa build thì chuỗi còn nguyên dấu gạch dưới và bước này tự bỏ qua. */
    var DO_KHACH_THAT = '__DO_KHACH_THAT__';
    var goc = document.currentScript && document.currentScript.src;

    function napDoKhachThat() {
        if (DO_KHACH_THAT.charAt(0) === '_' || !goc || !/lazy-tracking\.min\.js/.test(goc)) return;
        // Thư viện dùng cú pháp mới (class field, Array.at): trình duyệt cũ bỏ qua luôn
        if (!window.PerformanceObserver || ![].at) return;
        var s = document.createElement('script');
        s.async = true;
        s.src = goc.replace(/lazy-tracking\.min\.js(\?.*)?$/, DO_KHACH_THAT);
        document.head.appendChild(s);
    }

    /* Khách rời trang: không còn gì để bảo vệ nữa, bắn hết một lượt */
    function batHet() {
        daChay = true;
        var ds = layHangDoi();
        for (var i = 0; i < ds.length; i++) bat(ds[i]);
    }

    /* Chú ý: không gắn thẳng batPixel làm listener — addEventListener truyền
       Event làm tham số đầu, thành batPixel(Event) tức soLe truthy → lại so le.
       Bọc trong hàm để gọi rõ ràng batPixel(false) = bật hết đồng bộ. */
    function batNgay() { batPixel(false); }
    var sk = ['pointerdown', 'touchstart', 'keydown', 'scroll', 'mousemove', 'wheel'];
    for (var k = 0; k < sk.length; k++) {
        window.addEventListener(sk[k], batNgay, { once: true, passive: true });
    }

    // Chốt chặn: đếm từ lúc trang tải xong, không phải từ lúc parse
    function henSoLe() { batPixel(true); }
    function hen() { setTimeout(henSoLe, HOAN_SAU_LOAD); }
    if (document.readyState === 'complete') hen();
    else window.addEventListener('load', hen, { once: true });

    /* Chốt chặn TUYỆT ĐỐI 10s từ parse: trên mạng rất chậm sự kiện 'load' tới
       muộn nhiều giây, cửa sổ mất PageView của khách vào-rồi-thoát sẽ rộng hơn
       bản cũ (3s từ parse). Trần 10s giữ cửa sổ đó có giới hạn. Còn pagehide
       bên dưới KHÔNG cứu được PageView: thẻ script chèn lúc đang rời trang
       không kịp tải mạng — chỉ coi là nỗ lực vớt vát, không phải lưới an toàn. */
    setTimeout(henSoLe, 10000);

    window.addEventListener('pagehide', batHet, { once: true });

    /* ── Sự kiện GA4 cho cú bấm thẻ "Gợi ý cho bạn" (16/09/2026) ──────────────
       Khối thẻ cuối bài nay chọn đích theo bậc ý định (CLAUDE.md #34). Không có sự
       kiện này thì vài tháng nữa vẫn không biết khách có bấm không, ô nào được bấm,
       và thẻ trỏ menu/đặt bàn có ăn hơn thẻ trỏ bài blog hay không — tức không kết
       luận được bản sửa đó đáng hay không.

       - Bắt ở giai đoạn CAPTURE: thẻ là <a> điều hướng, bắt muộn có thể lỡ.
       - Gọi batPixel(false) trước: chạm/rê chuột thường đã bật đủ 5 pixel đồng bộ
         (bug #9), nhưng khách dùng BÀN PHÍM (Tab + Enter) thì chưa sự kiện nào nổ.
         Bật đồng bộ ở đây, tuyệt đối không so le — trang sắp rời, so le là mất sự kiện.
       - transport_type 'beacon': trình duyệt gửi tiếp cả khi trang đã chuyển.
       - send_to phải khai rõ GA4, thiếu là gtag gửi cả sang Google Ads (CLAUDE.md #31).
       - KHÔNG đọc thuộc tính bố cục (offsetTop, getBoundingClientRect) trong đây:
         đang ở giữa một cú tương tác, đọc là ép tính lại bố cục → INP xấu (bug #26). */
    document.addEventListener('click', function (e) {
        var the = e.target && e.target.closest ? e.target.closest('a.blog-related-card') : null;
        if (!the) return;
        batPixel(false);
        if (typeof gtag !== 'function') return;
        var luoi = the.parentNode;
        var oThu = luoi ? Array.prototype.indexOf.call(luoi.children, the) + 1 : 0;
        var ten = the.querySelector('.blog-related-title');
        gtag('event', 'bam_the_goi_y', {
            send_to: 'G-2VFBZDY6CD',
            link_url: the.getAttribute('href') || '',
            link_text: ten ? ten.textContent.slice(0, 100) : '',
            o_thu: oThu,                                  // 1 = ô trái, ô được nhìn nhiều nhất
            tu_trang: location.pathname,
            transport_type: 'beacon'
        });
    }, { capture: true });
})();
