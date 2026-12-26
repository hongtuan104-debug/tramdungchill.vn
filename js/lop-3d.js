/* ============================================
   Tram Dung Chill - Lop 3D: the nghieng theo chuot (26/12/2026)
   Trang chu + trang con. CSS: cuoi css/style.css, css/dip-landing.css, css/wow-blog-ds.css,
   muc "LOP 3D". File nay chi ghi hai bien --rx --ry va class "nghieng".
   - Chi may co chuot that, khach khong bat giam chuyen dong. Dien thoai khong chay gi.
   - Nghe o document (uy quyen) vi the bai o trang Blog do JS ve sau, loc bai la ve lai.
   - KHONG doc bo cuc luc tai trang (bug #26): kich thuoc chi do khi chuot di vao the,
     va moi khung hinh ghi toi da mot lan.
   ============================================ */
function initLop3D() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // [bo chon, goc toi da (do)]
    const nhom = [
        ['.exp-card, .perk-card, .review-card, .dip-feature, .dip-step', 9],
        ['.story-image, .tiktok-item, .gallery-item, .dip-photo', 12],
        ['.blog-grid > .blog-card', 6],
        ['.hero, .dip-hero, .menu-hero, .blog-hero, .directions-hero', 5]
    ];
    const tatCa = nhom.map(function (n) { return n[0]; }).join(', ');
    let the = null, goc = 0, khung = null, x = 0, y = 0, cho = 0;

    function ve() {
        cho = 0;
        if (!the) return;
        const px = (x - khung.left) / khung.width - 0.5;
        const py = (y - khung.top) / khung.height - 0.5;
        the.style.setProperty('--ry', (px * goc * 2).toFixed(2) + 'deg');
        the.style.setProperty('--rx', (-py * goc * 2).toFixed(2) + 'deg');
    }
    function roi() {
        if (!the) return;
        the.classList.remove('nghieng');
        the.style.removeProperty('--rx');
        the.style.removeProperty('--ry');
        the = null;
    }

    document.addEventListener('pointerover', function (e) {
        if (e.pointerType !== 'mouse') return;
        const moi = e.target.closest ? e.target.closest(tatCa) : null;
        if (moi === the) return;
        roi();
        if (!moi) return;
        the = moi;
        goc = nhom.find(function (n) { return moi.matches(n[0]); })[1];
        khung = moi.getBoundingClientRect();
        moi.classList.add('nghieng');
    }, { passive: true });
    document.addEventListener('pointermove', function (e) {
        if (!the) return;
        x = e.clientX; y = e.clientY;
        if (!cho) cho = requestAnimationFrame(ve);
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', roi);
}
