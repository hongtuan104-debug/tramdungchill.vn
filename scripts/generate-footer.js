/***
 * generate-footer.js
 * MỘT nguồn duy nhất cho footer của toàn site.
 *
 * Trước đây website có 5 footer khác nhau viết ở 5 chỗ: components/footer.html
 * (trang chủ), components/footer-simple.html (menu/blog/đường đi), footer cứng
 * trong templates/blog-post.html (141 bài), .dip-footer trong 4 trang dịp, và
 * .error-footer trong 404.html. Hệ quả thật, không phải chuyện thẩm mỹ:
 *   - 141 bài blog — nhóm trang hút tìm kiếm nhiều nhất — chỉ trỏ ra 3 link,
 *     không hề liên kết tới 4 trang dịp và trang đường đi. Đó là các trang có
 *     ý định đặt bàn cao nhất mà lại không nhận được liên kết nội bộ nào từ blog.
 *   - NAP (tên - địa chỉ - điện thoại) mỗi trang một kiểu, trong khi local SEO
 *     đối chiếu chuỗi này giữa các trang với Google Business Profile.
 *   - Khách đọc hết bài blog rồi không có đường đi tiếp: không số gọi, không Zalo.
 *
 * Cách chạy:  node scripts/generate-footer.js
 * (bundle-js.js gọi sẵn ở cuối, nên `node scripts/bundle-js.js` cũng cập nhật)
 *
 * Chữ lấy từ data/translations.js, thông tin quán lấy từ data/site-config.js —
 * sửa footer thì sửa 2 file đó rồi chạy lại script, đừng sửa HTML đã sinh.
 */

"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const START = "<!-- FOOTER:START — sinh bởi scripts/generate-footer.js, ĐỪNG sửa tay -->";
const END = "<!-- FOOTER:END -->";

// ── Nạp dữ liệu nguồn ────────────────────────────────────────
// Cả hai file đều là script trình duyệt (không module.exports), nên chạy trong
// vm rồi tự gán biến ra sandbox — giống cách generate-blog-pages.js đọc blog-data.
function loadGlobal(relFile, varName) {
    const src = fs.readFileSync(path.join(ROOT, relFile), "utf8");
    const sandbox = {};
    vm.runInNewContext(src + "\n;this." + varName + " = " + varName + ";", sandbox);
    if (!sandbox[varName]) throw new Error("Không đọc được " + varName + " từ " + relFile);
    return sandbox[varName];
}

const CFG = loadGlobal("data/site-config.js", "SITE_CONFIG");
const T = loadGlobal("data/translations.js", "TRANSLATIONS");

// ── Ba "khẩu vị" footer ──────────────────────────────────────
// mode "i18n"     → giữ data-i18n, chữ mặc định tiếng Việt. CHỈ dùng cho trang
//                   có nút EN/VI (trang nạp components/nav.html).
// mode "vi"       → chữ tiếng Việt cố định, không data-i18n. Dùng cho trang dịp
//                   và 404: chúng có nạp js/i18n.js nhưng KHÔNG có nút đổi ngôn
//                   ngữ, nên khách từng chọn EN ở trang chủ sẽ thấy footer tiếng
//                   Anh dán dưới một trang toàn tiếng Việt.
// mode "template" → nhả ra {{I18N:key}} để generate-blog-pages.js thay bằng chữ
//                   đúng ngôn ngữ CỦA BÀI. Bài blog không nạp i18n.js nên chữ
//                   phải cố định lúc sinh trang, nếu không 2 bài tiếng Anh sẽ
//                   hiện footer tiếng Việt.
function txt(key, mode) {
    if (mode === "template") return "{{I18N:" + key + "}}";
    const v = T.vi[key];
    if (v === undefined) throw new Error("Thiếu khoá dịch: " + key);
    return v;
}

function i18nAttr(key, mode) {
    return mode === "i18n" ? ' data-i18n="' + key + '"' : "";
}

// Link nội bộ: thêm tiền tố thư mục, và với trang dùng layout-loader thì giữ
// data-home-href để loader đổi về neo (#booking) khi đang đứng ở trang chủ.
function navItem(href, key, opts) {
    const homeHash = (opts.mode === "i18n" && opts.homeHash) ?
        ' data-home-href="' + opts.homeHash + '"' : "";
    // Link trang chủ viết tuyệt đối ("/" · "/#booking") nên KHÔNG cộng tiền tố thư
    // mục — cộng vào thành "../#booking" là hỏng. Xem generate-nav.js: bản nav cũng
    // bỏ qua href bắt đầu bằng "/" đúng như fixLinksIn() làm lúc chạy.
    const duong = /^(\/|https?:|#|tel:|mailto:)/.test(href) ? href : opts.prefix + href;
    return '                    <li><a href="' + duong + '"' + homeHash +
        i18nAttr(key, opts.mode) + ">" + txt(key, opts.mode) + "</a></li>";
}

const SVG = {
    facebook: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>',
    tiktok: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1 0-5.78 2.92 2.92 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 3 15.57 6.33 6.33 0 0 0 9.37 22a6.33 6.33 0 0 0 6.33-6.33V9.19a8.16 8.16 0 0 0 4.29 1.2V6.69z"/></svg>',
    // Zalo không có biểu tượng một màu gọn như FB/TikTok → chữ Zalo đậm, cùng cỡ ô 20px (26/09/2026)
    zalo: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><text x="12" y="15.6" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="10.5" font-weight="800" letter-spacing="-0.3">Zalo</text></svg>',
    maps: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>'
};

function buildFooter(opts) {
    const mode = opts.mode;
    const prefix = opts.prefix;
    // Zalo OA của quán, không phải số cá nhân (15/12/2026, CLAUDE.md #60) → nhãn là tên quán, không ghi số điện thoại.
    // Đổi nhãn thì sửa cả NHAN_ZALO_CHAN_TRANG trong ngon-ngu.js + khoá cùng chữ trong data/ban-dich/*.json.
    if (!CFG.contact.zaloOa) throw new Error("data/site-config.js thiếu contact.zaloOa");
    const zaloUrl = "https://zalo.me/" + CFG.contact.zaloOa;

    return [
        '<footer class="footer">',
        '    <div class="container">',
        '        <div class="footer-top">',
        '            <div class="footer-brand">',
        // Nhãn footer là <p>, KHÔNG phải heading (15/09/2026, checklist #10 mục 71): footer lặp trên
        // mọi trang, để h3/h4 là cả 4 nhãn chen vào dàn bài của trang, nối đuôi section cuối.
        '                <p class="footer-logo">' + CFG.name + "</p>",
        '                <p' + i18nAttr("footer.desc", mode) + ">" + txt("footer.desc", mode) + "</p>",
        '                <div class="footer-social">',
        '                    <a href="' + CFG.social.facebook + '" target="_blank" rel="noopener" aria-label="Facebook" title="Facebook">' + SVG.facebook + "</a>",
        '                    <a href="' + zaloUrl + '" target="_blank" rel="noopener" aria-label="Zalo" title="Zalo">' + SVG.zalo + "</a>",
        '                    <a href="' + CFG.social.tiktok + '" target="_blank" rel="noopener" aria-label="TikTok" title="TikTok">' + SVG.tiktok + "</a>",
        '                    <a href="' + CFG.social.googleMaps + '" target="_blank" rel="noopener" aria-label="Google Maps" title="Google Maps">' + SVG.maps + "</a>",
        "                </div>",
        "            </div>",
        '            <div class="footer-nav">',
        '                <p class="footer-title"' + i18nAttr("footer.link.title", mode) + ">" + txt("footer.link.title", mode) + "</p>",
        "                <ul>",
        navItem("/", "nav.home", { prefix: prefix, mode: mode, homeHash: "#home" }),
        navItem("/#experience", "nav.experience", { prefix: prefix, mode: mode, homeHash: "#experience" }),
        navItem("menu.html", "nav.menu", { prefix: prefix, mode: mode }),
        navItem("/#gallery", "nav.gallery", { prefix: prefix, mode: mode, homeHash: "#gallery" }),
        navItem("blog.html", "nav.blog", { prefix: prefix, mode: mode }),
        navItem("/#booking", "nav.booking", { prefix: prefix, mode: mode, homeHash: "#booking" }),
        // Chính sách dữ liệu (02/11/2026, CLAUDE.md #55): link tuyệt đối để navItem giữ nguyên trên mọi trang;
        // dich-trang.js tự trỏ sang bản /<mã>/chinh-sach-du-lieu/ ở trang dịch.
        navItem("/chinh-sach-du-lieu/", "footer.policy", { prefix: prefix, mode: mode }),
        opts.home ? '                    <!-- CHI-VI:START --><li><a href="/tuyen-dung/">Tuyển dụng</a></li><!-- CHI-VI:END -->' : null,
        "                </ul>",
        "            </div>",
        '            <div class="footer-nav">',
        '                <p class="footer-title"' + i18nAttr("footer.occasion.title", mode) + ">" + txt("footer.occasion.title", mode) + "</p>",
        "                <ul>",
        navItem("dip/san-tau-da-lat.html", "footer.occasion.train", { prefix: prefix, mode: mode }),
        navItem("dip/sinh-nhat.html", "footer.occasion.birthday", { prefix: prefix, mode: mode }),
        navItem("dip/cau-hon-hen-ho.html", "footer.occasion.date", { prefix: prefix, mode: mode }),
        navItem("dip/team-building.html", "footer.occasion.team", { prefix: prefix, mode: mode }),
        navItem("duong-di/", "footer.occasion.directions", { prefix: prefix, mode: mode }),
        "                </ul>",
        "            </div>",
        '            <div class="footer-contact">',
        '                <p class="footer-title"' + i18nAttr("footer.contact.title", mode) + ">" + txt("footer.contact.title", mode) + "</p>",
        "                <ul>",
        '                    <li><a href="tel:' + CFG.contact.phone + '">' + CFG.contact.phoneDisplay + "</a></li>",
        '                    <li><a href="' + zaloUrl + '" target="_blank" rel="noopener">Zalo ' + CFG.name + "</a></li>",
        "                    <li" + i18nAttr("footer.hours.value", mode) + ">" + txt("footer.hours.value", mode) + "</li>",
        '                    <li><a href="' + CFG.social.googleMaps + '" target="_blank" rel="noopener"' + i18nAttr("footer.address", mode) + ">" + txt("footer.address", mode) + "</a></li>",
        "                </ul>",
        "            </div>",
        "        </div>",
        '        <div class="footer-bottom">',
        "            <p" + i18nAttr("footer.copyright", mode) + ">" + txt("footer.copyright", mode) + "</p>",
        "        </div>",
        "    </div>",
        "</footer>"
    ].filter((d) => d !== null).join("\n");
}

// ── Đích ghi ─────────────────────────────────────────────────
// whole:true  → cả file CHỈ chứa footer (component để layout-loader fetch).
// còn lại     → thay phần giữa FOOTER:START/END. Lần chạy đầu chưa có mốc thì
//               nuốt trọn thẻ <footer>…</footer> cũ và đặt mốc vào chỗ đó.
const targets = [
    { file: "components/footer.html", prefix: "", mode: "i18n", whole: true },
    // Bản rút gọn cũ. Không code nào gọi nữa, NHƯNG service worker phục vụ
    // dist/common.min.js theo kiểu cache-first, nên máy khách vào từ trước vẫn
    // chạy bản JS cũ và vẫn fetch đúng tên file này ở lần ghé kế tiếp. Ghi đè
    // bằng footer đầy đủ để họ không rơi vào chân trang trống. Xoá được sau
    // vài tuần, khi cache cũ đã hết vòng đời.
    { file: "components/footer-simple.html", prefix: "", mode: "i18n", whole: true },
    { file: "templates/blog-post.html", prefix: "../", mode: "template" },
    { file: "404.html", prefix: "", mode: "vi" },
    // Bốn trang dưới đây trước 31/08/2026 chỉ có <div id="footer-placeholder">
    // rỗng, footer do layout-loader fetch về. Đó là vòng khứ hồi thứ hai (nối
    // tiếp ngay sau nav) nằm trên đường tới LCP — xem scripts/generate-nav.js.
    // baked:true → tự áp dụng phép biến đổi link mà loader vẫn làm lúc chạy.
    { file: "index.html",          prefix: "",     mode: "i18n", baked: true, home: true },
    { file: "menu.html",           prefix: "",     mode: "i18n", baked: true },
    { file: "blog.html",           prefix: "",     mode: "i18n", baked: true },
    { file: "duong-di/index.html", prefix: "../",  mode: "i18n", baked: true },
    { file: "chinh-sach-du-lieu/index.html", prefix: "../", mode: "i18n", baked: true },
    { file: "tuyen-dung/index.html", prefix: "../", mode: "i18n", baked: true },
    { file: "tuyen-dung/phuc-vu.html", prefix: "../", mode: "i18n", baked: true },
    { file: "tuyen-dung/bep-chinh.html", prefix: "../", mode: "i18n", baked: true },
    { file: "tuyen-dung/phu-bep.html", prefix: "../", mode: "i18n", baked: true },
    { file: "tuyen-dung/viec-lam-da-lat-bao-an-o.html", prefix: "../", mode: "i18n", baked: true }
];

for (const name of fs.readdirSync(path.join(ROOT, "dip"))) {
    if (name.endsWith(".html")) {
        targets.push({ file: "dip/" + name, prefix: "../", mode: "vi" });
    }
}

// Trang tác giả (13/09/2026): khuôn duong-di — có nút EN/VI nên mode i18n, footer nướng sẵn.
if (fs.existsSync(path.join(ROOT, "tac-gia"))) {
    for (const name of fs.readdirSync(path.join(ROOT, "tac-gia"))) {
        if (name.endsWith(".html")) {
            targets.push({ file: "tac-gia/" + name, prefix: "../", mode: "i18n", baked: true });
        }
    }
}

function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
/* Trang nướng tĩnh (baked) KHÔNG có layout-loader chạy sau, nên phải tự áp dụng
   đúng phép biến đổi mà fixLinksIn() làm lúc chạy. Tiền tố thư mục đã do
   navItem() gắn sẵn qua opts.prefix; ở đây chỉ còn việc đổi link về mục trên
   trang chủ thành neo. Đổi fixLinksIn thì đổi cả hàm này. */
function bakeLinks(html, isHome) {
    if (!isHome) return html;
    return html.replace(/<a\s[^>]*>/g, function (tag) {
        const m = tag.match(/data-home-href="([^"]*)"/);
        if (!m) return tag;
        return tag.replace(/href="[^"]*"/, 'href="' + m[1] + '"');
    });
}

const PLACEHOLDER = '<div id="footer-placeholder"></div>';
const BLOCK_RE = new RegExp(escapeRe(START) + "[\\s\\S]*?" + escapeRe(END));

let written = 0;
for (const t of targets) {
    const abs = path.join(ROOT, t.file);
    let footer = buildFooter(t);
    if (t.baked) footer = bakeLinks(footer, t.home);
    const before = fs.readFileSync(abs, "utf8");
    let after;

    if (t.whole) {
        after = "<!-- Footer dùng chung — sinh bởi scripts/generate-footer.js, ĐỪNG sửa tay -->\n" + footer + "\n";
    } else {
        const block = START + "\n    " + footer.replace(/\n/g, "\n    ") + "\n    " + END;
        if (BLOCK_RE.test(before)) {
            after = before.replace(BLOCK_RE, block);
        } else if (before.indexOf(PLACEHOLDER) !== -1) {
            after = before.replace(PLACEHOLDER, block);
        } else if (/<footer[\s\S]*?<\/footer>/.test(before)) {
            after = before.replace(/<footer[\s\S]*?<\/footer>/, block);
        } else {
            console.error("  ✗ " + t.file + " — không thấy mốc FOOTER:START, #footer-placeholder lẫn thẻ <footer>, bỏ qua");
            continue;
        }
    }

    if (after !== before) {
        fs.writeFileSync(abs, after, "utf8");
        written++;
        console.log("  ✓ " + t.file);
    } else {
        console.log("  = " + t.file + " (không đổi)");
    }
}

console.log("\nFooter đồng bộ: " + written + "/" + targets.length + " file được ghi.");
console.log("Bài blog lấy footer từ templates/blog-post.html — nhớ chạy:");
console.log("  node scripts/generate-blog-pages.js");
