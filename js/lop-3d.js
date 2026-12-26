/* ============================================
   Tram Dung Chill - Lop 3D: the nghieng theo chuot (26/12/2026)
   CSS o cuoi css/style.css, muc "LOP 3D". File nay chi ghi hai bien --rx --ry.
   - Chi may co chuot that, khach khong bat giam chuyen dong. Dien thoai khong chay gi.
   - KHONG doc bo cuc luc tai trang (bug #26): kich thuoc chi do khi chuot di vao the,
     va moi khung hinh ghi toi da mot lan.
   ============================================ */
function initLop3D() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const nhom = [
        ['.exp-card, .perk-card, .review-card', 9],
        ['.story-image, .tiktok-item, .gallery-item', 12],
        ['.hero', 5]
    ];

    nhom.forEach(function (n) {
        document.querySelectorAll(n[0]).forEach(function (el) {
            const goc = n[1];
            let khung = null, x = 0, y = 0, cho = 0;

            function ve() {
                cho = 0;
                if (!khung) return;
                const px = (x - khung.left) / khung.width - 0.5;
                const py = (y - khung.top) / khung.height - 0.5;
                el.style.setProperty('--ry', (px * goc * 2).toFixed(2) + 'deg');
                el.style.setProperty('--rx', (-py * goc * 2).toFixed(2) + 'deg');
            }

            el.addEventListener('pointerenter', function (e) {
                if (e.pointerType !== 'mouse') return;
                khung = el.getBoundingClientRect();
                el.classList.add('nghieng');
            });
            el.addEventListener('pointermove', function (e) {
                if (!khung) return;
                x = e.clientX; y = e.clientY;
                if (!cho) cho = requestAnimationFrame(ve);
            }, { passive: true });
            el.addEventListener('pointerleave', function () {
                khung = null;
                el.classList.remove('nghieng');
                el.style.removeProperty('--rx');
                el.style.removeProperty('--ry');
            });
        });
    });
}
