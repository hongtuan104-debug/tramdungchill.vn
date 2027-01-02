/**
 * seo-geo-verify.js
 * Kiểm tra các điều kiện SEO + GEO 2026 mà site PHẢI giữ, theo hướng dẫn chính chủ
 * Google "Optimizing your website for generative AI features" (10/07/2026).
 *
 * Chạy: node scripts/seo-geo-verify.js
 * Thoát khác 0 nếu có mục FAIL → dùng được trong pre-commit / CI.
 */
"use strict";
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
// templates/ chứa {{PLACEHOLDER}} nên JSON-LD chưa parse được — và robots.txt
// đã Disallow /templates/, nên không nằm trong phạm vi kiểm tra.
const SKIP_DIRS = /^(node_modules|\.git|dist|docs|plans|dev|templates)$/;

function allHtml(dir, acc) {
    acc = acc || [];
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        if (e.isDirectory()) {
            if (!SKIP_DIRS.test(e.name)) allHtml(path.join(dir, e.name), acc);
        } else if (e.name.endsWith(".html")) {
            acc.push(path.join(dir, e.name));
        }
    }
    return acc;
}

const rel = (p) => path.relative(ROOT, p).replace(/\\/g, "/");
const files = allHtml(ROOT);

// Các trang "chính" cần chuẩn a11y đầy đủ (blog dùng template riêng, kiểm tách)
const KEY_PAGES = [
    "index.html", "menu.html", "blog.html", "duong-di/index.html",
    "dip/san-tau-da-lat.html", "dip/sinh-nhat.html",
    "dip/team-building.html", "dip/cau-hon-hen-ho.html"
    // trang tác giả (tac-gia/): đã GỠ 21/10/2026 — sếp Tuấn bỏ tên tác giả khỏi web
];

const results = [];
const add = (name, ok, detail) => results.push({ name, ok, detail });

// ── R1. Điều kiện CỨNG của AI Overviews: không thẻ chặn snippet ──────────
{
    const offenders = [];
    for (const f of files) {
        const s = fs.readFileSync(f, "utf8");
        if (/\b(nosnippet|max-snippet|noarchive|noimageindex)\b|data-nosnippet/.test(s)) {
            offenders.push(rel(f));
        }
    }
    add("Không thẻ chặn snippet (nosnippet/max-snippet/data-nosnippet)",
        offenders.length === 0,
        offenders.length ? offenders.slice(0, 5).join(", ") : files.length + " trang sạch");
}

// ── R2. Trang chủ + trang tiền phải index được ───────────────────────────
{
    const bad = [];
    for (const p of KEY_PAGES) {
        const s = fs.readFileSync(path.join(ROOT, p), "utf8");
        const m = s.match(/<meta\s+name=["']robots["']\s+content=["']([^"']+)["']/i);
        if (m && /noindex/i.test(m[1])) bad.push(p + " → " + m[1]);
    }
    add("Trang chính đều index được", bad.length === 0,
        bad.length ? bad.join(", ") : KEY_PAGES.length + " trang index,follow");
}

// ── R3. Landmark <main> cho accessibility tree ───────────────────────────
{
    const bad = [];
    for (const p of KEY_PAGES) {
        const s = fs.readFileSync(path.join(ROOT, p), "utf8");
        const o = (s.match(/<main[\s>]/g) || []).length;
        const c = (s.match(/<\/main>/g) || []).length;
        if (o !== 1 || c !== 1) bad.push(p + " (" + o + "/" + c + ")");
    }
    add("Mỗi trang chính có đúng 1 <main>", bad.length === 0,
        bad.length ? bad.join(", ") : KEY_PAGES.length + " trang đạt");
}

// ── R4. Không dùng <div onclick> thay cho nút/link thật ──────────────────
{
    const offenders = [];
    for (const f of files) {
        const s = fs.readFileSync(f, "utf8");
        if (/<div[^>]*\sonclick=/i.test(s)) offenders.push(rel(f));
    }
    add("Không có <div onclick> (nút/link phải là element thật)",
        offenders.length === 0,
        offenders.length ? offenders.slice(0, 5).join(", ") : "sạch");
}

// ── R5. Heading không nhảy cấp trên trang chính ──────────────────────────
{
    const bad = [];
    for (const p of KEY_PAGES) {
        const s = fs.readFileSync(path.join(ROOT, p), "utf8");
        const levels = [...s.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
        if (levels.filter((l) => l === 1).length !== 1) {
            bad.push(p + ": " + levels.filter((l) => l === 1).length + " thẻ h1");
            continue;
        }
        for (let i = 1; i < levels.length; i++) {
            if (levels[i] - levels[i - 1] > 1) {
                bad.push(p + ": h" + levels[i - 1] + " → h" + levels[i]);
                break;
            }
        }
    }
    add("Heading: đúng 1 h1, không nhảy cấp", bad.length === 0,
        bad.length ? bad.join("; ") : KEY_PAGES.length + " trang đạt");
}

// ── R5b. Blog: <main> + heading không nhảy cấp (143 trang sinh từ template) ──
{
    const dir = path.join(ROOT, "blog");
    const posts = fs.readdirSync(dir).filter((f) => f.endsWith(".html"));
    let noMain = 0;
    const skips = [];
    for (const f of posts) {
        const s = fs.readFileSync(path.join(dir, f), "utf8");
        if (!/<main[\s>]/.test(s)) noMain++;
        const lv = [...s.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
        for (let i = 1; i < lv.length; i++) {
            if (lv[i] - lv[i - 1] > 1) { skips.push(f + " h" + lv[i - 1] + "→h" + lv[i]); break; }
        }
    }
    add("Blog: mọi bài có <main> và heading không nhảy cấp",
        noMain === 0 && skips.length === 0,
        (noMain || skips.length)
            ? "thiếu main: " + noMain + " · nhảy cấp: " + skips.length + " (" + skips.slice(0, 3).join(", ") + ")"
            : posts.length + " bài đạt");
}

// ── R5c. Thẻ <title> không được chứa "..." do site tự cắt ────────────────
// Generator từng ghép "{title cắt 60 ký tự} — Trạm Dừng Chill Đà Lạt" nên
// 86/143 bài có dấu ba chấm giữa title, nuốt mất keyword ở đuôi.
{
    const dir = path.join(ROOT, "blog");
    const posts = fs.readdirSync(dir).filter((f) => f.endsWith(".html"));
    const bad = [];
    for (const f of posts) {
        const t = (fs.readFileSync(path.join(dir, f), "utf8").match(/<title>([^<]+)<\/title>/) || [])[1] || "";
        if (t.includes("...")) bad.push(f.replace(".html", ""));
    }
    add("Thẻ <title> blog không bị cắt cụt bằng \"...\"", bad.length === 0,
        bad.length ? bad.length + " bài bị cắt (" + bad.slice(0, 3).join(", ") + ")"
                   : posts.length + " bài giữ title đầy đủ");
}

// ── R5d. Tín hiệu ngôn ngữ phải nhất quán trên từng bài ──────────────────
// <html lang> nằm trong accessibility tree (screen reader chọn giọng theo nó).
// Trước đây template hardcode lang="vi" nên 2 bài tiếng Anh tự mâu thuẫn với
// hreflang="en" + schema inLanguage="en" của chính mình, và hiện nav/CTA tiếng Việt.
// Từ 13/09/2026 hreflang chỉ khai trong sitemap.xml (xem R13d) nên đọc mã ở đó;
// bài noindex không có trong sitemap thì không có hreflang để so.
{
    const dir = path.join(ROOT, "blog");
    const posts = fs.readdirSync(dir).filter((f) => f.endsWith(".html"));
    const VN_UI = ["Trang chủ", "Thực đơn", "Câu hỏi thường gặp", "Bài viết liên quan", "Đặt bàn ngay"];
    const hreSitemap = {};   // "/blog/x.html" -> mã hreflang tự khai trong sitemap.xml
    for (const k of fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8").match(/<url>[\s\S]*?<\/url>/g) || []) {
        const loc = (k.match(/<loc>https:\/\/tramdungchill\.vn([^<]*)<\/loc>/) || [])[1];
        if (!loc) continue;
        const tu = [...k.matchAll(/hreflang="([^"]+)"\s+href="([^"]+)"/g)]
            .find((m) => m[1] !== "x-default" && m[2] === "https://tramdungchill.vn" + loc);
        hreSitemap[loc] = tu ? tu[1] : undefined;
    }
    const bad = [];
    for (const f of posts) {
        const s = fs.readFileSync(path.join(dir, f), "utf8");
        const lang = (s.match(/<html lang="([^"]+)"/) || [])[1];
        const trongSm = ("/blog/" + f) in hreSitemap;
        const hre = hreSitemap["/blog/" + f];
        const inl = (s.match(/"inLanguage":\s*"([^"]+)"/) || [])[1];
        const og = (s.match(/og:locale" content="([^"]+)"/) || [])[1];
        if ((trongSm && lang !== hre) || lang !== inl || og !== (lang === "en" ? "en_US" : "vi_VN")) {
            bad.push(f.replace(".html", "") + " (lang=" + lang + " hreflang=" + hre + " schema=" + inl + " og=" + og + ")");
            continue;
        }
        if (lang === "en") {
            const body = (s.split(/<body[^>]*>/)[1] || "").replace(/<script[\s\S]*?<\/script>/g, "");
            const leak = VN_UI.filter((k) => body.includes(k));
            if (leak.length) bad.push(f.replace(".html", "") + " còn UI tiếng Việt: " + leak.join(","));
        }
    }
    add("Tín hiệu ngôn ngữ nhất quán (html lang · hreflang sitemap · og · schema · UI)",
        bad.length === 0,
        bad.length ? bad.slice(0, 3).join(" | ") : posts.length + " bài nhất quán");
}

// ── R6. JSON-LD phải parse được ──────────────────────────────────────────
{
    let total = 0;
    const bad = [];
    for (const f of files) {
        const s = fs.readFileSync(f, "utf8");
        for (const m of s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
            total++;
            try { JSON.parse(m[1]); } catch (e) { bad.push(rel(f)); }
        }
    }
    add("Mọi khối JSON-LD parse được", bad.length === 0,
        bad.length ? [...new Set(bad)].slice(0, 5).join(", ") : total + " khối hợp lệ");
}

// ── R7. FAQPage schema khớp 1:1 với text hiển thị (quy tắc cốt lõi) ──────
{
    const FAQ_PAGES = [
        "index.html", "menu.html", "duong-di/index.html", "tuyen-dung/index.html", "tuyen-dung/viec-lam-da-lat-bao-an-o.html",
        "dip/san-tau-da-lat.html", "dip/sinh-nhat.html",
        "dip/team-building.html", "dip/cau-hon-hen-ho.html"
    ];
    const strip = (x) => x.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&")
        .replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();

    const bad = [];
    let totalQ = 0;
    for (const p of FAQ_PAGES) {
        const s = fs.readFileSync(path.join(ROOT, p), "utf8");
        const domQ = [...s.matchAll(/<summary>\s*<h3[^>]*>([\s\S]*?)<\/h3>\s*<\/summary>/g)].map((m) => strip(m[1]));

        let schemaQ = null;
        for (const m of s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
            try {
                const j = JSON.parse(m[1]);
                if (j["@type"] === "FAQPage") schemaQ = (j.mainEntity || []).map((q) => q.name);
            } catch (e) { /* đã báo ở R6 */ }
        }

        if (domQ.length === 0) { bad.push(p + ": không có FAQ hiển thị"); continue; }
        if (schemaQ === null) { bad.push(p + ": có text nhưng thiếu FAQPage schema"); continue; }
        const onlySchema = schemaQ.filter((q) => !domQ.includes(q));
        const onlyDom = domQ.filter((q) => !schemaQ.includes(q));
        if (onlySchema.length || onlyDom.length) {
            bad.push(p + ": chỉ-schema " + onlySchema.length + " / chỉ-DOM " + onlyDom.length);
        }
        totalQ += domQ.length;
    }
    add("FAQPage schema khớp 1:1 với text hiển thị (mọi trang)", bad.length === 0,
        bad.length ? bad.join(" | ") : FAQ_PAGES.length + " trang · " + totalQ + " câu, khớp hoàn toàn");
}

// ── R7b. Không trang nào bị mất schema ngoài FAQPage ─────────────────────
// Chốt chặn cho lỗi từng gặp: regex gỡ FAQPage cũ nuốt nhầm Restaurant/Menu.
{
    const EXPECTED = {
        // index.html KHONG con BreadcrumbList: trang chu khong co phan cap dieu huong
        // de the hien, va breadcrumb 1 phan tu thi Google bo qua (go 12/09/2026).
        "index.html": ["Restaurant,LocalBusiness", "WebSite", "WebPage", "FAQPage"],
        "menu.html": ["Menu", "BreadcrumbList", "WebPage", "FAQPage"],
        "blog.html": ["CollectionPage", "Blog", "BreadcrumbList"],
        "duong-di/index.html": ["WebPage", "BreadcrumbList", "FAQPage"],
        "chinh-sach-du-lieu/index.html": ["WebPage", "BreadcrumbList"],
        "tuyen-dung/index.html": ["WebPage", "BreadcrumbList", "FAQPage"],   // JobPosting: R37
        "tuyen-dung/phuc-vu.html": ["WebPage", "BreadcrumbList", "JobPosting"],
        "tuyen-dung/bep-chinh.html": ["WebPage", "BreadcrumbList", "JobPosting"],
        "tuyen-dung/phu-bep.html": ["WebPage", "BreadcrumbList", "JobPosting"],
        "tuyen-dung/viec-lam-da-lat-bao-an-o.html": ["WebPage", "BreadcrumbList", "FAQPage"],   // bài viết, nhắc cả 3 việc nên không gắn JobPosting: R37
        "dip/san-tau-da-lat.html": ["WebPage", "BreadcrumbList", "FAQPage"],
        "dip/sinh-nhat.html": ["WebPage", "BreadcrumbList", "Service", "FAQPage"],
        "dip/team-building.html": ["WebPage", "BreadcrumbList", "FAQPage"],
        "dip/cau-hon-hen-ho.html": ["WebPage", "BreadcrumbList", "FAQPage"]
    };
    const bad = [];
    for (const [p, want] of Object.entries(EXPECTED)) {
        const s = fs.readFileSync(path.join(ROOT, p), "utf8");
        const got = [];
        for (const m of s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
            try {
                const t = JSON.parse(m[1])["@type"];
                got.push(Array.isArray(t) ? t.join(",") : t);
            } catch (e) { got.push("PARSE-ERR"); }
        }
        const missing = want.filter((t) => !got.includes(t));
        if (missing.length) bad.push(p + " thiếu " + missing.join(","));
    }
    add("Không trang nào mất schema (Restaurant/Menu/WebPage/Breadcrumb)",
        bad.length === 0,
        bad.length ? bad.join(" | ") : Object.keys(EXPECTED).length + " trang giữ đủ schema");
}

// ── R7c. Schema không trùng, không có node doanh nghiệp "rời rạc" ───────
// Ba lỗi THẬT gặp ngày 12/09/2026:
//  1) blog.html vừa có node Blog inline, vừa bị js/schema-generator.js inject
//     thêm một node Blog nữa lúc chạy -> 2 thực thể cho cùng 1 trang.
//  2) menu.html/blog.html khai breadcrumb HAI lần: microdata trong <nav> và JSON-LD.
//  3) Trang dịp + bài blog để node Organization/Restaurant cùng tên quán mà
//     KHÔNG có @id -> Google đọc thành nhiều doanh nghiệp khác nhau.
{
    const TEN_QUAN = "Tiệm Nướng Trạm Dừng Chill";
    const ID_QUAN = "https://tramdungchill.vn/#restaurant";
    const TRANG = ["index.html", "menu.html", "blog.html", "duong-di/index.html",
        "dip/sinh-nhat.html", "dip/team-building.html", "dip/cau-hon-hen-ho.html",
        "dip/san-tau-da-lat.html", "blog/top-quan-nuong-da-lat.html"];
    const bad = [];
    for (const p of TRANG) {
        const abs = path.join(ROOT, p);
        if (!fs.existsSync(abs)) continue;
        const s = fs.readFileSync(abs, "utf8");

        // (a) breadcrumb không được khai cả microdata lẫn JSON-LD
        const micro = /itemtype=["']https?:\/\/schema\.org\/BreadcrumbList/.test(s);
        const jsonldBc = /"@type"\s*:\s*"BreadcrumbList"/.test(s);
        if (micro && jsonldBc) bad.push(p + ": breadcrumb khai 2 lần (microdata + JSON-LD)");

        // (b) mọi node mang tên quán phải có @id trỏ về đúng thực thể chung
        const loai = [];
        for (const m of s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
            let j;
            try { j = JSON.parse(m[1]); } catch (e) { bad.push(p + ": JSON-LD hỏng"); continue; }
            const tt = Array.isArray(j["@type"]) ? j["@type"].join(",") : j["@type"];
            loai.push(tt);
            (function di(o) {
                if (Array.isArray(o)) return o.forEach(di);
                if (!o || typeof o !== "object") return;
                const ty = Array.isArray(o["@type"]) ? o["@type"].join(",") : o["@type"];
                if (/Restaurant|LocalBusiness|Organization/.test(ty || "") && o.name === TEN_QUAN && !o["@id"]) {
                    bad.push(p + ": node " + ty + " tên quán nhưng thiếu @id");
                }
                if (o["@id"] === ID_QUAN && /Organization/.test(ty || "") && !/Restaurant|LocalBusiness/.test(ty || "")) {
                    bad.push(p + ": @id #restaurant khai @type Organization (phải là Restaurant)");
                }
                Object.values(o).forEach(di);
            })(j);
        }
        // (e) BreadcrumbList trong schema phải có bản HIỂN THỊ khớp tên.
        // Schema mô tả thứ khách nhìn thấy; 4 trang dịp từng khai breadcrumb cho
        // Google đọc mà trên trang không có gì (sửa 12/09/2026).
        if (jsonldBc) {
            let tenSchema = null;
            for (const m of s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
                let j;
                try { j = JSON.parse(m[1]); } catch (e) { continue; }
                if (j["@type"] === "BreadcrumbList") tenSchema = (j.itemListElement || []).map((x) => x.name);
            }
            const nav = s.match(/<nav class="breadcrumb"[\s\S]*?<\/nav>/);
            if (!nav) {
                bad.push(p + ": có BreadcrumbList nhưng trang không hiển thị breadcrumb nào");
            } else if (tenSchema) {
                // Hai kiểu markup cùng tồn tại: trang chính dùng <ol><li>…</li></ol>
                // (dấu › do CSS ::after vẽ, không nằm trong HTML), bài blog dùng
                // một hàng <a> › <a> › <span>. Đọc thiếu một kiểu là báo lệch oan.
                const chuoi = (x) => x.replace(/<[^>]*>/g, " ")
                    .replace(/&amp;/g, "&").replace(/&nbsp;/g, " ")
                    .replace(/\s+/g, " ").trim();
                const li = [...nav[0].matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)];
                const tenDom = li.length
                    ? li.map((x) => chuoi(x[1]))
                    : chuoi(nav[0]).split("›").map((x) => x.trim()).filter(Boolean);
                const lech = tenSchema.filter((x) => !tenDom.includes(x))
                    .concat(tenDom.filter((x) => !tenSchema.includes(x)));
                if (lech.length) bad.push(p + ": breadcrumb schema ≠ hiển thị (" + lech.join(", ") + ")");
            }
        }

        // (c) không trang nào có 2 node cùng @type ở cấp cao nhất
        const dem = {};
        loai.forEach((x) => { dem[x] = (dem[x] || 0) + 1; });
        for (const [x, n] of Object.entries(dem)) {
            if (n > 1 && x !== "VideoObject") bad.push(p + ": " + n + " node " + x + " trùng nhau");
        }
    }
    // (d) không được sinh schema bằng JS lúc chạy nữa. js/schema-generator.js đã
    // xoá 12/09/2026; data/schema-data.js vẫn còn TRÊN ĐĨA vì các script build chạy
    // bằng Node đọc nó (generate-menu, check-facts, chính file này), nhưng không
    // trang nào được tải nó về trình duyệt — tải là dấu hiệu ai đó dựng lại đường
    // inject cũ, thứ từng đẻ ra 2 node Blog trên blog.html.
    if (fs.existsSync(path.join(ROOT, "js", "schema-generator.js"))) {
        bad.push("js/schema-generator.js đã sống lại — schema phải nằm inline trong HTML");
    }
    for (const f of ["index.html", "menu.html", "blog.html"]) {
        const s = fs.readFileSync(path.join(ROOT, f), "utf8");
        if (/<script[^>]*src="[^"]*schema-data\.js/.test(s)) {
            bad.push(f + ": còn tải data/schema-data.js về trình duyệt (chỉ script build cần nó)");
        }
    }
    // Quét MỌI file JS, không riêng common.min.js: 12/09/2026 phát hiện
    // js/blog-renderer.js vẫn chèn 18 node BlogPosting lúc chạy trên blog.html —
    // trùng với BlogPosting thật của từng bài, lại thiếu @id, sai logo và sai
    // @type cho @id #restaurant. Nó lọt qua mọi vòng kiểm trước đó vì các luật
    // chỉ đọc HTML tĩnh, mà node đó chỉ hiện ra sau khi JS chạy.
    for (const d of ["js", "dist"]) {
        for (const f of fs.readdirSync(path.join(ROOT, d))) {
            if (!f.endsWith(".js")) continue;
            const s = fs.readFileSync(path.join(ROOT, d, f), "utf8");
            // chỉ tính code thật, bỏ chú thích khối để ghi chú "đừng dựng lại" không bị bắt nhầm
            const code = s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^[ \t]*\/\/.*$/gm, "");
            if (/application\/ld\+json/.test(code)) {
                bad.push(d + "/" + f + ": chèn JSON-LD lúc chạy — schema phải nằm inline trong HTML");
            }
        }
    }

    // (f) bài blog ĐANG INDEX phải có node WebPage đầy đủ, @id khớp canonical.
    // Trước 12/09/2026 mainEntityOfPage chỉ có @type + @id — một node trống, không
    // nói được trang là gì và không nối vào WebSite. Bài noindex cố ý giữ dạng gọn.
    for (const f of fs.readdirSync(path.join(ROOT, "blog")).filter((x) => x.endsWith(".html"))) {
        const s = fs.readFileSync(path.join(ROOT, "blog", f), "utf8");
        const robots = (s.match(/<meta[^>]*name=["']robots["'][^>]*content=["']([^"']*)["']/i) || [])[1] || "";
        if (/noindex/i.test(robots)) continue;
        const can = (s.match(/rel=["']canonical["'][^>]*href=["']([^"']+)["']/i) || [])[1];
        for (const m of s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
            let j;
            try { j = JSON.parse(m[1]); } catch (e) { continue; }
            if (j["@type"] !== "BlogPosting") continue;
            const mep = j.mainEntityOfPage || {};
            if (!mep.url || !mep.name || !mep.isPartOf) {
                bad.push("blog/" + f + ": bài đang index mà WebPage thiếu url/name/isPartOf");
            } else if (mep["@id"] !== can || mep.url !== can) {
                bad.push("blog/" + f + ": WebPage url/@id không khớp canonical");
            }
        }
    }

    add("Schema không trùng / không có node doanh nghiệp rời rạc",
        bad.length === 0,
        bad.length ? bad.join(" | ") : TRANG.length + " trang: 1 thực thể quán duy nhất, breadcrumb khai 1 kiểu");
}

// ── R7d. Địa chỉ: đúng số nhà, đúng tên phường SAU sáp nhập 2025 ────────
// Phường 11 đã đổi tên thành PHƯỜNG XUÂN TRƯỜNG. Khách tra "Phường 11" hay
// "Ward 11" trên bản đồ bây giờ bị lệch đường — quán còn phải đi nhắc mấy trang
// báo sửa hộ (docs/thu-xin-nhac-ten-2026-08.md), trong khi 12/09/2026 phát hiện
// chính blog nhà mình vẫn còn 3 chỗ khai tên cũ.
// Số 113 Huỳnh Tấn Phát là Xóm Lèo — QUÁN RIÊNG, không được gán cho quán này.
// Tên phường mới là "Xuân Trường - Đà Lạt" ("- Đà Lạt" thuộc tên phường, sếp chốt 29/09/2026).
// Viết dấu phẩy là coi Đà Lạt như thành phố — 29/09 còn 62 chỗ, có 3 chỗ trong llms.txt (file AI đọc).
{
    const bad = [];
    const walk = (d, out = []) => {
        for (const e of fs.readdirSync(d, { withFileTypes: true })) {
            const fp = path.join(d, e.name);
            if (e.isDirectory()) {
                if (["node_modules", ".git", "assets", "dist", "scripts", "docs", "plans", "dev"].includes(e.name)) continue;
                walk(fp, out);
            } else if (/\.(html|js)$/.test(e.name) || e.name === "llms.txt") out.push(fp);
        }
        return out;
    };
    for (const f of walk(ROOT)) {
        const rel = path.relative(ROOT, f).split(path.sep).join("/");
        const s = fs.readFileSync(f, "utf8");
        s.split(/\r?\n/).forEach((l, i) => {
            // tên phường cũ dùng như phường HIỆN TẠI (kèm "cũ"/"formerly" thì được)
            if (/(?:Ward\s*1[12]\b|[Pp]hường\s*1[12]\b)/.test(l) && !/cũ|formerly/i.test(l)) {
                bad.push(rel + ":" + (i + 1) + " khai phường cũ");
            }
            // số nhà khác gán cho quán này
            const m = l.match(/(\d{1,4})\s*(?:Huỳnh\s+Tấn\s+Phát|Huynh\s+Tan\s+Phat)/);
            if (m && m[1] !== "111" && !/Xóm\s*Lèo|quán riêng|QUÁN RIÊNG/i.test(l)) {
                bad.push(rel + ":" + (i + 1) + " số nhà " + m[1] + " (quán ở 111)");
            }
            // tên phường viết tách bằng dấu phẩy
            if (/Xuân Trường\s*,\s*(?:TP\.?\s*|thành phố\s*)?Đà Lạt|Xuan Truong(?: Ward)?\s*,\s*Da ?Lat/i.test(l)) {
                bad.push(rel + ":" + (i + 1) + " viết \"Xuân Trường, Đà Lạt\" (đúng: \"Xuân Trường - Đà Lạt\")");
            }
        });
    }
    add("Địa chỉ đúng số nhà 111 · đúng tên phường sau sáp nhập",
        bad.length === 0,
        bad.length ? bad.slice(0, 6).join(" | ") : "toàn site: 111 Huỳnh Tấn Phát, Phường Xuân Trường - Đà Lạt");
}

// ── R7e. Đủ thuộc tính Google cần cho từng loại schema (checklist #23) ──
// Schema Markup Validator chỉ soi cú pháp schema.org: rà 13/09/2026 nó báo
// 0 lỗi · 0 cảnh báo cho cả 27 URL, trong khi tài liệu Google (bản 08/09/2026)
// vẫn chỉ ra 2 chỗ thiếu thật — geo chỉ 4 chữ số thập phân (Google cần ≥ 5) và
// VideoObject không có duration. Nên luật này đọc theo TÀI LIỆU GOOGLE, không
// theo validator. Chỉ xét trang index được (Google không đọc schema trang
// noindex); riêng (a) quét mọi trang.
// FAQPage: Google bỏ hẳn FAQ rich result từ 07/05/2026 (được phép để markup),
// nên chỉ kiểm tối thiểu — việc khớp chữ hiển thị đã có R7.
{
    const bad = [];
    const dem = {};
    let soTrang = 0;
    const ISO = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:?\d{2})?)?$/;
    const soLe = (x) => (String(x).split(".")[1] || "").length;
    const coChu = (x) => typeof x === "string" && x.trim().length > 0;
    const videoDaGap = new Map(); // name/description -> @id: Google cần mỗi video một tên, một mô tả riêng
    const hoSo = new Map();       // @id của mainEntity trên trang ProfilePage -> đường dẫn trang
    const tacGiaTro = [];         // author.url khai trong bài viết, đối chiếu sau vòng lặp

    for (const f of files) {
        const p = rel(f);
        const s = fs.readFileSync(f, "utf8");

        // (a) mục 196/197: không còn data-vocabulary, không microdata/RDFa — site chỉ khai JSON-LD
        if (/data-vocabulary\.org/i.test(s)) bad.push(p + ": còn markup data-vocabulary.org");
        if (/\s(itemscope|itemtype=|itemprop=|vocab=|typeof=)/i.test(s)) bad.push(p + ": có microdata/RDFa — site chỉ khai JSON-LD");

        if (/<meta[^>]+name=["']robots["'][^>]*noindex/i.test(s)) continue;
        if (/application\/ld\+json/.test(s)) soTrang++; // components/ + file xác minh GSC không phải trang

        for (const m of s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
            let j;
            try { j = JSON.parse(m[1]); } catch (e) { continue; } // R6 đã báo
            const loai = [].concat(j["@type"] || []);
            const t = loai.join(",");
            dem[loai[0]] = (dem[loai[0]] || 0) + 1;

            // (b) LocalBusiness: bắt buộc name + address; geo ≥ 5 chữ số thập phân
            if (loai.some((x) => /Restaurant|LocalBusiness/.test(x))) {
                const a = j.address || {};
                if (!coChu(j.name) || !coChu(a.streetAddress) || !coChu(a.addressLocality) || !coChu(a.addressCountry)) {
                    bad.push(p + ": " + t + " thiếu name/address (Google bắt buộc)");
                }
                const g = j.geo;
                if (!g) bad.push(p + ": " + t + " thiếu geo");
                else if (soLe(g.latitude) < 5 || soLe(g.longitude) < 5) {
                    bad.push(p + ": geo " + g.latitude + ", " + g.longitude + " — Google cần ≥ 5 chữ số thập phân");
                }
                if (coChu(j.priceRange) && j.priceRange.length >= 100) bad.push(p + ": priceRange dài ≥ 100 ký tự");
                for (const k of ["telephone", "url", "menu", "servesCuisine", "openingHoursSpecification"]) {
                    if (!j[k]) bad.push(p + ": " + t + " thiếu " + k);
                }
            }

            // (c) VideoObject: bắt buộc name/thumbnailUrl/uploadDate; khuyến nghị duration, contentUrl|embedUrl
            if (t === "VideoObject") {
                for (const k of ["name", "thumbnailUrl", "uploadDate", "description"]) {
                    if (!coChu(j[k])) bad.push(p + ": VideoObject thiếu " + k);
                }
                if (coChu(j.uploadDate) && !ISO.test(j.uploadDate)) bad.push(p + ": VideoObject uploadDate không theo ISO 8601");
                if (!/^PT(?=\d)(\d+H)?(\d+M)?(\d+(\.\d+)?S)?$/.test(j.duration || "")) {
                    bad.push(p + ": VideoObject \"" + j.name + "\" thiếu/sai duration (ISO 8601, vd PT16S)");
                }
                if (!j.contentUrl && !j.embedUrl) bad.push(p + ": VideoObject thiếu cả contentUrl lẫn embedUrl");
                // so trùng trong CÙNG thứ tiếng — bản dịch cùng một video ở /en/, /zh/… là video khác @id, tên khác tiếng
                const tiengTrang = ((s.match(/<html[^>]*\blang="([^"]+)"/) || [])[1] || "vi").toLowerCase();
                for (const k0 of [j.name, j.description]) {
                    const k = tiengTrang + "|" + k0;
                    if (videoDaGap.has(k) && videoDaGap.get(k) !== j["@id"]) bad.push(p + ": 2 video trùng name/description \"" + k0 + "\"");
                    videoDaGap.set(k, j["@id"]);
                }
            }

            // (d) Article/BlogPosting: headline, image, 2 ngày ISO, author.name
            if (/^(Article|BlogPosting|NewsArticle)$/.test(t)) {
                for (const k of ["headline", "image", "datePublished", "dateModified"]) {
                    if (!j[k]) bad.push(p + ": " + t + " thiếu " + k);
                }
                for (const k of ["datePublished", "dateModified"]) {
                    if (coChu(j[k]) && !ISO.test(j[k])) bad.push(p + ": " + t + " " + k + " không theo ISO 8601");
                }
                if (Date.parse(j.dateModified) < Date.parse(j.datePublished)) bad.push(p + ": dateModified trước datePublished");
                const tacGia = [].concat(j.author || []);
                if (!tacGia.length || tacGia.some((x) => !coChu(x.name))) bad.push(p + ": " + t + " thiếu author.name");
                // Chỉ tác giả là NGƯỜI mới phải có trang hồ sơ. Từ 21/10/2026 (sếp bỏ tên tác giả khỏi web) mọi bài
                // khai tác giả là chính quán — Restaurant @id #restaurant, url trang chủ — không phải ProfilePage.
                tacGia.filter((x) => x.url && [].concat(x["@type"]).includes("Person"))
                    .forEach((x) => tacGiaTro.push({ p: p, id: x["@id"], url: x.url }));
            }

            // (e) BreadcrumbList: position chạy 1..n, có name, có item (trừ chặng cuối)
            if (t === "BreadcrumbList") {
                const li = j.itemListElement || [];
                if (!li.length) bad.push(p + ": BreadcrumbList rỗng");
                li.forEach((x, i) => {
                    if (Number(x.position) !== i + 1) bad.push(p + ": breadcrumb chặng " + (i + 1) + " có position=" + x.position);
                    if (!coChu(x.name)) bad.push(p + ": breadcrumb chặng " + (i + 1) + " thiếu name");
                    if (i < li.length - 1 && !x.item) bad.push(p + ": breadcrumb chặng " + (i + 1) + " thiếu item");
                });
            }

            // (f) FAQPage tối thiểu
            if (t === "FAQPage" && [].concat(j.mainEntity || []).some((q) => !coChu(q.name) || !coChu((q.acceptedAnswer || {}).text))) {
                bad.push(p + ": FAQPage có câu thiếu name hoặc acceptedAnswer.text");
            }

            // (h) ProfilePage (trang tác giả): mainEntity phải là Person/Organization có name
            if (t === "ProfilePage") {
                const me = j.mainEntity || {};
                if (!/Person|Organization/.test([].concat(me["@type"] || []).join(",")) || !coChu(me.name)) {
                    bad.push(p + ": ProfilePage thiếu mainEntity Person/Organization có name");
                } else if (me["@id"]) {
                    hoSo.set(me["@id"], p);
                }
            }

            // (g) AggregateRating / Review ở mọi cấp lồng
            (function di(o) {
                if (Array.isArray(o)) return o.forEach(di);
                if (!o || typeof o !== "object") return;
                const ty = [].concat(o["@type"] || []).join(",");
                if (ty === "AggregateRating") {
                    const v = Number(o.ratingValue), best = Number(o.bestRating || 5), worst = Number(o.worstRating || 1);
                    if (!(v >= worst && v <= best)) bad.push(p + ": AggregateRating " + o.ratingValue + " nằm ngoài thang " + worst + "–" + best);
                    if (!(Number(o.reviewCount) > 0 || Number(o.ratingCount) > 0)) bad.push(p + ": AggregateRating thiếu reviewCount/ratingCount");
                }
                if (ty === "Review") {
                    const ten = (o.author || {}).name;
                    if (!coChu(ten) || ten.length >= 100) bad.push(p + ": Review thiếu author.name hợp lệ");
                    if (!o.reviewRating || o.reviewRating.ratingValue === undefined) bad.push(p + ": Review thiếu reviewRating.ratingValue");
                }
                Object.values(o).forEach(di);
            })(j);
        }
    }

    // (i) author.url phải trỏ trang có thật, và trang đó là ProfilePage của ĐÚNG người
    //     (@id khớp) — trỏ nhầm trang hay trang bị xoá thì Google mất mối nối tác giả.
    for (const x of tacGiaTro) {
        const duoi = x.url.replace("https://tramdungchill.vn/", "");
        if (!fs.existsSync(path.join(ROOT, duoi))) bad.push(x.p + ": author.url trỏ trang không tồn tại " + duoi);
        else if (!x.id || hoSo.get(x.id) !== duoi) bad.push(x.p + ": author @id không khớp ProfilePage trên " + duoi);
    }

    add("Schema đủ thuộc tính Google cần (LocalBusiness/Video/Article/Breadcrumb/Rating/Profile)",
        bad.length === 0,
        bad.length ? bad.slice(0, 4).join(" | ") + (bad.length > 4 ? " … +" + (bad.length - 4) + " lỗi nữa" : "")
                   : soTrang + " trang index · " + Object.entries(dem).map(([k, v]) => k + " " + v).join(", ")
                     + " · 0 microdata/data-vocabulary");
}

// Mức chi/người lấy từ nguồn chuẩn data/facts.json (giaMin–giaMax) — 24/10/2026 đổi 95K–300K → 150K–400K theo số đo bill;
// trước đó 3 luật dưới ghi cứng "95" nên đổi giá là phải nhớ sửa tay ở đây.
const GIA_NGUOI = (() => {
    const f = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "facts.json"), "utf8"));
    return { min: f.giaMin, max: f.giaMax, nghinMin: String(f.giaMin / 1000) };
})();

// ── R8. Bộ câu hỏi query fan-out phải có text đọc được trên trang chủ ────
{
    const s = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
    // Chỉ lấy phần <body>, và bỏ mọi khối <script> để không tính nhầm schema
    const body = (s.split(/<body[^>]*>/)[1] || "")
        .replace(/<script[\s\S]*?<\/script>/g, "");
    const TOPICS = {
        "địa chỉ": /Huỳnh Tấn Phát/i,
        "khoảng cách trung tâm": /\b7\s*km\b/i,
        "giờ mở cửa": /15:00/,
        "giá": new RegExp(GIA_NGUOI.nghinMin + "[.,]000"),
        "đặt bàn": /đặt bàn/i,
        "đỗ xe": /đỗ xe|đậu xe|bãi đỗ/i,
        "trẻ em / gia đình": /trẻ nhỏ|trông giúp bé|gia đình/i,
        "trong nhà / ngoài trời": /mái che|ngoài trời/i,
        "nhóm đông": /team building|nhóm đông|60 khách/i,
        "thú cưng": /thú cưng/i,
        "thanh toán": /chuyển khoản/i,
        "menu tiếng Anh": /tiếng Anh/i
    };
    const missing = Object.entries(TOPICS).filter(([, re]) => !re.test(body)).map(([k]) => k);
    add("Fan-out: mọi chủ đề có text đọc được trên trang chủ",
        missing.length === 0,
        missing.length ? "THIẾU: " + missing.join(", ")
                       : Object.keys(TOPICS).length + "/" + Object.keys(TOPICS).length + " chủ đề có text");
}

// ── R8b. Fan-out trên các trang tiền (menu / đường đi / 4 landing dịp) ───
{
    const PAGES = [
        "menu.html", "duong-di/index.html",
        "dip/san-tau-da-lat.html", "dip/sinh-nhat.html",
        "dip/team-building.html", "dip/cau-hon-hen-ho.html"
    ];
    const TOPICS = {
        "địa chỉ": /Huỳnh Tấn Phát/i,
        "khoảng cách": /\b7\s*km\b/i,
        "giờ mở": /15:00/,
        "giá": new RegExp(GIA_NGUOI.nghinMin + "\\.000"),   // giaMin của facts.json, viết kiểu Việt "150.000"
        "đỗ xe": /đỗ xe|đậu xe|bãi đỗ|bãi đậu/i,
        "mái che/mưa": /mái che|trời mưa/i,
        "thanh toán": /chuyển khoản/i,
        "đặt bàn": /đặt bàn/i
    };
    const bad = [];
    for (const p of PAGES) {
        const s = fs.readFileSync(path.join(ROOT, p), "utf8");
        const body = (s.split(/<body[^>]*>/)[1] || "")
            .replace(/<script[\s\S]*?<\/script>/g, "")
            .replace(/<style[\s\S]*?<\/style>/g, "");
        const missing = Object.entries(TOPICS).filter(([, re]) => !re.test(body)).map(([k]) => k);
        if (missing.length) bad.push(p + " thiếu " + missing.join(","));
    }
    add("Fan-out trên trang tiền (menu · đường đi · 4 landing dịp)",
        bad.length === 0,
        bad.length ? bad.join(" | ") : PAGES.length + " trang đủ " + Object.keys(TOPICS).length + " chủ đề");
}

// ── R8c. Fan-out trên các bài blog ĐANG INDEX (trang được crawl thật) ────
{
    const dir = path.join(ROOT, "blog");
    const indexed = fs.readdirSync(dir).filter((f) => f.endsWith(".html")).filter((f) => {
        const m = fs.readFileSync(path.join(dir, f), "utf8").match(/name="robots" content="([^"]+)"/);
        return m && !/noindex/i.test(m[1]);
    });
    // "<giaMin>[.,]000" — bài tiếng Việt viết 150.000, bài tiếng Anh viết 150,000 (số lấy từ facts.json)
    const TOPICS = {
        // Trang đích QC tiếng Anh (23/10/2026) ghi mức chi bình quân đo từ bill thật ("about 260,000đ per person") thay
        // cho khoảng giá — câu đó vẫn trả lời "ăn hết bao nhiêu" nên cũng tính là có giá.
        "giá": new RegExp(GIA_NGUOI.nghinMin + "[.,]000|\\d{3}[.,]000đ per person"),
        // Bài tiếng Anh viết KHÔNG DẤU ("111 Huynh Tan Phat") — trước 12/09/2026
        // chúng lọt lưới này nhờ footer còn để tiếng Việt; nay footer bài EN đã dịch
        // nên phải nhận cả hai cách viết, không thì báo thiếu oan.
        "địa chỉ": /Huỳnh Tấn Phát|Huynh Tan Phat/i,
        "giờ mở": /15:00/,
        "khoảng cách": /\b7\s*km\b/i,
        "đỗ xe": /đỗ xe|đậu xe|bãi đỗ|parking/i
    };
    const bad = [];
    for (const f of indexed) {
        const body = (fs.readFileSync(path.join(dir, f), "utf8").split(/<body[^>]*>/)[1] || "")
            .replace(/<script[\s\S]*?<\/script>/g, "")
            .replace(/<style[\s\S]*?<\/style>/g, "");
        const missing = Object.entries(TOPICS).filter(([, re]) => !re.test(body)).map(([k]) => k);
        if (missing.length) bad.push(f.replace(".html", "") + " thiếu " + missing.join(","));
    }
    add("Fan-out trên " + indexed.length + " bài blog đang index",
        bad.length === 0,
        bad.length ? bad.slice(0, 4).join(" | ") : indexed.length + " bài đủ " + Object.keys(TOPICS).length + " chủ đề");
}

// ── R8d. Citation nguồn uy tín trên bài pillar (Princeton GEO: cite +115%) ──
// Chỉ đếm link ra ngoài trong <article>, và chặn domain lạ — rải citation bừa
// là pattern spam Google nêu đích danh từ 05/2026.
//
// Link mang rel="nofollow" KHÔNG tính là citation và không bị whitelist chặn:
// nofollow tự nó đã tuyên bố "dẫn để bạn đọc tham khảo, không bảo chứng", nên
// nó không mang ý nghĩa trích nguồn mà check này đang canh. Thực tế đang dùng:
// các bài nhắc Xóm Lèo (113 Huỳnh Tấn Phát — quán cùng chủ, hồ sơ Maps riêng) đều để
// nofollow: có link cho khách bấm, không phải trích nguồn. Xem thêm R8m.
{
    // 14/09/2026: thêm 2 báo chính thống — bài "Đà Lạt mùa nào đẹp" trích nguyên văn VnExpress (24/9/2022)
    // và Tuổi Trẻ (7/11/2023) về mùa dã quỳ; trước đó ghi tên báo mà không có link để người đọc kiểm.
    const ALLOWED = /^https:\/\/((vi|en)\.wikipedia\.org|vnexpress\.net|tuoitre\.vn)\//;
    const dir = path.join(ROOT, "blog");
    const indexed = fs.readdirSync(dir).filter((f) => f.endsWith(".html")).filter((f) => {
        const m = fs.readFileSync(path.join(dir, f), "utf8").match(/name="robots" content="([^"]+)"/);
        return m && !/noindex/i.test(m[1]);
    });

    let withCite = 0;
    const offDomain = [];
    for (const f of indexed) {
        const art = (fs.readFileSync(path.join(dir, f), "utf8").match(/<article[\s\S]*?<\/article>/) || [""])[0];
        const ext = [...art.matchAll(/<a\s[^>]*href="(https?:\/\/[^"]+)"[^>]*>/g)]
            .filter((m) => !/rel="[^"]*nofollow/i.test(m[0]))   // nofollow ≠ citation
            .map((m) => m[1])
            // Kênh của chính quán không phải trích nguồn. m.me = Messenger của quán (mục đặt bàn bài tiếng Anh, 21/10/2026);
            // wa.me/84989765070 = WhatsApp của quán, cùng số hotline (dòng WhatsApp mục đặt bàn, 23/10/2026) — chỉ ĐÚNG số
            // quán, số khác / viết kiểu nội địa vẫn bị bắt như link ngoài.
            .filter((u) => !/tramdungchill\.vn|facebook|m\.me\/|wa\.me\/84989765070(?!\d)|instagram|tiktok|youtube|threads|zalo|goo\.gl|google\.com/i.test(u));
        if (ext.length) withCite++;
        for (const u of ext) if (!ALLOWED.test(u)) offDomain.push(f.replace(".html", "") + " → " + u.slice(0, 50));
    }

    const ok = withCite >= 5 && offDomain.length === 0;
    add("Citation nguồn uy tín trên bài pillar (domain đã whitelist)", ok,
        offDomain.length ? "domain ngoài whitelist: " + offDomain.slice(0, 3).join(", ")
                         : withCite + "/" + indexed.length + " bài có citation Wikipedia");
}

// ── R8e. Số món quảng cáo không được vượt số món thật trong menu ─────────
// Site từng ghi "khoảng 100 món" ở 8 chỗ trong khi menu-data.js chỉ có 73 và
// trang menu cũng chỉ liệt kê 73 — nội dung không khớp thứ khách nhìn thấy.
{
    let real = 0;
    try {
        const vm = require("vm");
        const sb = {};
        vm.runInNewContext(
            fs.readFileSync(path.join(ROOT, "data/menu-data.js"), "utf8") +
            "\n;this.C = MENU_CATEGORIES; this.I = MENU_ITEMS;", sb);
        for (const c of sb.C) real += (sb.I[c.id] || []).length;
    } catch (e) { real = 0; }

    const offenders = [];
    if (real > 0) {
        for (const f of files) {
            const s = fs.readFileSync(f, "utf8");
            for (const m of s.matchAll(/(khoảng |hơn |gần |~|over |about )?([0-9]{2,3})\+? (?:món|dishes)\b/gi)) {
                const n = parseInt(m[2], 10);
                // chỉ soi các con số ở tầm "tổng menu" (>= 60); số nhỏ hơn thường là nhóm con
                if (n >= 60 && n > real) {
                    offenders.push(rel(f) + ": \"" + m[0].trim() + "\" > " + real);
                }
            }
        }
    }
    add("Số món quảng cáo ≤ số món thật trong menu-data.js",
        real > 0 && offenders.length === 0,
        real === 0 ? "không đọc được menu-data.js"
                   : (offenders.length ? offenders.slice(0, 3).join(" | ")
                                       : "menu thật " + real + " món, không chỗ nào thổi phồng"));
}

// ── R8e2. Không gán cho quán món KHÔNG có trong menu ─────────────────────
// Mục R8e chỉ chặn THỔI PHỒNG SỐ LƯỢNG, không đối chiếu TÊN MÓN — nên suốt một
// thời gian dài site ghi "lẩu nấm 85-120K/nồi", "bò Mỹ", "tôm sú", "set combo
// 600K" trong khi menu-data.js không có món nào như vậy và lẩu rẻ nhất là 300K.
// Nặng nhất: FAQ schema của index.html và menu.html (Google hiển thị thẳng trong
// kết quả tìm kiếm) liệt kê tôm sú, sò điệp, lẩu Thái, lẩu riêu cua, cá hồi.
// Dọn ngày 30/07/2026. Mục này chặn tái diễn.
//
// Cách kiểm: chỉ soi câu có nhắc "Trạm Dừng Chill" — bài nói về ẩm thực Đà Lạt
// nói chung được phép nhắc món quán không bán.
{
    // món hay bị bịa, đã đối chiếu là KHÔNG có trong menu-data.js
    const CAM = [
        "bò mỹ", "bò úc", "ribeye", "sirloin", "tôm sú", "mực ống", "mực lá",
        "sò điệp", "nghêu", "cá basa", "cá hồi", "lẩu nấm", "lẩu thái",
        "lẩu riêu cua", "lẩu kim chi", "gà nướng mật ong", "gà nướng sả",
        "nấm nướng", "đậu hũ nướng",
    ];
    const files = [];
    for (const d of ["blog", "dip"]) {
        const dir = path.join(ROOT, d);
        if (fs.existsSync(dir)) {
            for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".html"))) files.push(path.join(dir, f));
        }
    }
    for (const f of ["index.html", "menu.html"]) {
        const p = path.join(ROOT, f);
        if (fs.existsSync(p)) files.push(p);
    }

    // Soi 2 vùng riêng, KHÔNG soi cả <head>: các thẻ meta nằm sát nhau nên tách
    // câu qua chúng sẽ dính nhầm (tiêu đề bài "Cá Tầm, Cá Hồi Nướng" là nói về
    // cá Đà Lạt nói chung, không phải khai quán có món đó).
    const vungSoi = (html) => {
        const v = [];
        const than = html.match(/<article[\s\S]*?<\/article>/) || html.match(/<main[\s\S]*?<\/main>/);
        // Bỏ <nav> cùng lý do bỏ <script>: đó là ĐIỀU HƯỚNG, không phải câu khẳng
        // định về quán. Mục lục nối các tiêu đề thành khối text không dấu chấm, nên
        // phép tách câu bên dưới dính mục "Cá nướng tại Trạm Dừng Chill" vào câu mở
        // bài "...vùng nuôi cá tầm và cá hồi" thành MỘT câu và báo oan (12/08/2026).
        if (than) v.push(than[0]
            .replace(/<script[\s\S]*?<\/script>/g, " ")
            .replace(/<nav[\s\S]*?<\/nav>/g, " "));
        // câu hỏi/đáp trong FAQPage schema — chỗ Google hiển thị thẳng ra SERP
        for (const m of html.matchAll(/<script[^>]*ld\+json[^>]*>([\s\S]*?)<\/script>/g)) {
            if (!/FAQPage/.test(m[1])) continue;
            for (const t of m[1].matchAll(/"(?:name|text)"\s*:\s*"((?:[^"\\]|\\.)*)"/g)) v.push(t[1]);
        }
        return v;
    };

    const bad = [];
    for (const f of files) {
        const html = fs.readFileSync(f, "utf8");
        for (const vung of vungSoi(html)) {
            const plain = vung.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");
            for (const cau of plain.split(/(?<=[.!?])\s+/)) {
                if (!/Trạm Dừng Chill/i.test(cau)) continue;
                const low = cau.toLowerCase();
                for (const mon of CAM) {
                    if (low.includes(mon)) {
                        bad.push(rel(f) + ': "' + mon + '" — ' + cau.trim().slice(0, 60));
                        break;
                    }
                }
            }
        }
    }
    // Bản dịch cũng phải sạch. Mục này trước chỉ soi HTML nên bỏ lọt data/translations.js:
    // applyTranslations() ghi đè innerHTML của mọi [data-i18n] NGAY CẢ khi đang ở tiếng
    // Việt, nên FAQ index.html đã dọn ngày 30/07/2026 vẫn bị chuỗi cũ đè ngược lại lúc
    // JS chạy — khách thật vẫn đọc "tôm sú, sò điệp, lẩu Thái, riêu cua" suốt 5 ngày.
    // Dọn 04/08/2026. HTML tĩnh sạch mà bản dịch bẩn thì trang vẫn bẩn.
    const CAM_EN = ["tiger prawn", "scallop", "salmon", "thai seafood", "sea bass"];
    const dichBan = [];
    {
        const tFile = path.join(ROOT, "data", "translations.js");
        if (fs.existsSync(tFile)) {
            const sb = {};
            try {
                require("vm").runInNewContext(fs.readFileSync(tFile, "utf8"), sb);
                const T = sb.TRANSLATIONS || {};
                for (const lang of Object.keys(T)) {
                    for (const key of Object.keys(T[lang])) {
                        const low = String(T[lang][key]).toLowerCase();
                        for (const mon of CAM.concat(CAM_EN)) {
                            if (low.includes(mon)) {
                                dichBan.push("translations.js [" + lang + "] " + key + ': "' + mon + '"');
                                break;
                            }
                        }
                    }
                }
            } catch (e) {
                dichBan.push("translations.js: doc loi — " + e.message);
            }
        }
    }

    const tatCa = bad.concat(dichBan);
    add("Không gán cho quán món không có trong menu",
        tatCa.length === 0,
        tatCa.length ? tatCa.slice(0, 3).join(" | ")
                     : files.length + " trang + bản dịch vi/en · không chỗ nào gán món lạ cho quán");
}

// ── R8f. Meta description không được khai giá món lẻ như "giá quán" ──────
// Bug thật đo được 19/06/2026: hỏi ChatGPT/Perplexity "giá bao nhiêu một người"
// thì AI trả lời "29.000đ" — vì og/twitter description của menu.html ghi
// "Giá từ 29.000đ" (giá đồ uống rẻ nhất). AI đọc thẳng meta tag làm giá quán,
// JSON-LD priceRange đúng cũng không thắng nổi.
{
    const PRICE_TAGS = /<meta[^>]*(?:name="(?:description|twitter:description)"|property="og:description")[^>]*content="([^"]*)"/gi;
    const offenders = [];
    for (const f of files) {
        const s = fs.readFileSync(f, "utf8");
        for (const m of s.matchAll(PRICE_TAGS)) {
            const c = m[1];
            if (!/[Gg]iá|price/i.test(c)) continue;
            // bắt "giá từ 29.000đ" / "từ 10K" — con số nhỏ đứng ở vai trò "giá quán"
            const low = c.match(/(?:giá\s+)?từ\s+([0-9]{1,3})(?:[.,]000)?\s*[KkĐđ]/i);
            if (low && parseInt(low[1], 10) < GIA_NGUOI.min / 1000) {
                offenders.push(rel(f) + ': "' + low[0] + '"');
            }
        }
    }
    add("Meta description không khai giá món lẻ thành giá/người",
        offenders.length === 0,
        offenders.length ? offenders.slice(0, 3).join(" | ")
                         : "mọi meta mô tả dùng mức chi " + GIA_NGUOI.min.toLocaleString("vi-VN") + "–" + GIA_NGUOI.max.toLocaleString("vi-VN") + "đ/người");
}

// ── R8g. Chưa khai chuyện lối vào cho xe lăn trên web ────────────────────
//
// ⚠️ HAI LỜI KHAI NGƯỢC NHAU CỦA CHỦ QUÁN — đọc kỹ trước khi đụng:
//   • 29/07/2026: "quán có bậc thềm/dốc khó, xe lăn vào không tiện."
//   • 12/08/2026: "người đi xe lăn đi vào quán bình thường, mặt bằng không dốc."
//     (trả lời khi được hỏi thẳng, có liệt kê sẵn 4 ô tiếp cận đang bật trên Maps)
//
// Lời 12/08 là lời MỚI NHẤT và trực tiếp nhất ⇒ nhiều khả năng quán CÓ vào được,
// và ghi chép 29/07 mới là cái sai. Hồ sơ Google Maps đang khai CÓ đủ 4 ô
// (đỗ xe · chỗ ngồi · lối vào · nhà vệ sinh) — đã soi 12/08, KHÔNG tắt, vì khai
// đúng. Xóm Lèo không khai ô nào.
//
// Vì sao vẫn giữ chốt chặn này: hai lời khai ngược nhau thì chưa đủ chắc để
// ĐĂNG LÊN WEB. Riêng ô "nhà vệ sinh cho xe lăn" thì chủ quán chưa xác nhận
// lần nào. Khai sai chiều này hại người thật: có người lọc đúng tiêu chí đó,
// đi 7 km lên Trại Mát rồi mới biết không dùng được.
// ⇒ Chốt giữ nguyên. Muốn gỡ thì phải hỏi chủ quán XÁC NHẬN LẠI TỪNG Ô một lần
//   nữa, rồi mới bỏ chốt và thêm vào web (đây là điểm cộng thật, đối thủ không có).
{
    const CLAIMS = /wheelchair|xe lăn|người khuyết tật|accessible entrance|isAccessibleForFree/i;
    const offenders = [];
    for (const f of files) {
        const s = fs.readFileSync(f, "utf8");
        for (const m of s.matchAll(/[^\n<>]{0,60}(wheelchair[^\n<>]{0,40}|xe lăn[^\n<>]{0,40})/gi)) {
            // bỏ qua chính dòng chú thích trong tài liệu/script
            if (/KHÔNG|không tiện|bậc thềm|đừng/i.test(m[0])) continue;
            if (CLAIMS.test(m[0])) offenders.push(rel(f) + ': "' + m[0].trim().slice(0, 60) + '"');
        }
    }
    add("Không khai sai quán có lối vào cho xe lăn",
        offenders.length === 0,
        offenders.length ? offenders.slice(0, 3).join(" | ")
                         : "không trang nào khai thuộc tính tiếp cận sai");
}

// ── R8h. Mọi ảnh/video khai trong JSON-LD phải có file thật ──────────────
// Schema trỏ ảnh 404 thì Google bỏ qua cả khối, và với VideoObject thì mất
// luôn suất rich result. Lỗi này đã xảy ra thật: publisher.logo trỏ
// logo-gold.svg — file không tồn tại — được chép nguyên từ generator cũ sang
// khối VideoObject mới mà không ai kiểm.
{
    const missing = new Set();
    let checked = 0;
    for (const f of files) {
        const s = fs.readFileSync(f, "utf8");
        for (const m of s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
            let j;
            try { j = JSON.parse(m[1]); } catch (e) { continue; }
            for (const mm of JSON.stringify(j).matchAll(
                /https:\/\/tramdungchill\.vn\/([\w\/.-]+\.(?:jpg|jpeg|png|webp|svg|mp4))/g)) {
                checked++;
                if (!fs.existsSync(path.join(ROOT, mm[1]))) missing.add(rel(f) + " → " + mm[1]);
            }
        }
    }
    add("Ảnh/video khai trong JSON-LD đều có file thật",
        missing.size === 0,
        missing.size ? [...missing].slice(0, 3).join(" | ")
                     : checked + " tham chiếu, không cái nào 404");
}

// ── R8i. Mọi class trong template bài viết phải có CSS thật ──────────────
// Lỗi đã xảy ra: template dùng .nav-links và .blog-post-body nhưng KHÔNG file
// CSS nào định nghĩa chúng, nên nav dính liền một cục và thân bài rơi về style
// mặc định trình duyệt. Lưới cũ soi schema/ngày/ngôn ngữ/ảnh 404 — không mục
// nào biết trang trông ra sao, phải có người mở mắt nhìn mới thấy.
{
    const tpl = path.join(ROOT, "templates/blog-post.html");
    if (!fs.existsSync(tpl)) {
        add("Class trong template bài viết đều có CSS", false, "không thấy templates/blog-post.html");
    } else {
        const t = fs.readFileSync(tpl, "utf8");
        const cssFiles = ["css/style.css"].map((f) => path.join(ROOT, f))
            .filter((f) => fs.existsSync(f))
            .map((f) => fs.readFileSync(f, "utf8")).join("\n");
        const inline = (t.match(/<style>[\s\S]*?<\/style>/g) || []).join("");
        const classes = [...new Set(
            [...t.matchAll(/class="([^"]+)"/g)].flatMap((m) => m[1].split(/\s+/))
        )].filter((c) => c && !/^\{\{/.test(c));

        const missing = classes.filter((c) => !cssFiles.includes("." + c) && !inline.includes("." + c));
        add("Class trong template bài viết đều có CSS",
            missing.length === 0,
            missing.length ? "thiếu: " + missing.slice(0, 5).map((c) => "." + c).join(", ")
                           : classes.length + " class đều có định nghĩa");
    }
}

// ── R8j. Mọi id mà JS gọi phải tồn tại trong HTML ────────────────────────
// Bug thật: sau khi nav dựng lại theo components/nav.html, id "navLinks" biến
// mất nhưng script vẫn getElementById("navLinks") → addEventListener trên null
// → nút hamburger lỗi, MENU DI ĐỘNG KHÔNG MỞ trên cả 143 bài. Lưới cũ đối chiếu
// class với CSS nhưng chưa từng kiểm id mà JS gọi.
{
    const PAGES = ["index.html", "menu.html", "blog.html", "blog/top-quan-nuong-da-lat.html",
        "dip/san-tau-da-lat.html", "duong-di/index.html"];
    const bad = [];
    for (const p of PAGES) {
        const abs = path.join(ROOT, p);
        if (!fs.existsSync(abs)) continue;
        const s = fs.readFileSync(abs, "utf8");
        const ids = new Set([...s.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
        // chỉ soi script inline trong chính trang (bundle ngoài dùng cho nhiều trang)
        for (const sc of s.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)) {
            for (const m of sc[1].matchAll(/getElementById\(\s*["']([^"']+)["']\s*\)/g)) {
                if (!ids.has(m[1])) bad.push(p + " → #" + m[1]);
            }
        }
    }
    add("id mà script inline gọi đều tồn tại trong HTML",
        bad.length === 0,
        bad.length ? [...new Set(bad)].slice(0, 4).join(" | ")
                   : PAGES.length + " trang không có id chết");
}

// ── R8k. Link CSS phải kèm ?v= khớp vân tay file thật ────────────────────
// Không có ?v= thì trình duyệt giữ CSS cũ trong cache: sửa CSS xong người dùng
// vẫn thấy bản trước. Đã xảy ra thật — bảng giá trong bài blog có CSS đúng,
// markup đúng, mà màn hình vẫn hiện bản cũ. Vân tay phải KHỚP md5 của file,
// nếu lệch thì có nghĩa ai đó sửa CSS mà chưa chạy lại build.
{
    const cssFile = path.join(ROOT, "dist/style.min.css");
    if (!fs.existsSync(cssFile)) {
        add("Link CSS kèm vân tay khớp file thật", false, "chưa có dist/style.min.css");
    } else {
        // Moi bundle dist/*.min.css, khong rieng style.min.css: tu 25/09/2026 lop wow cua blog
        // nam o dist/wow-blog-ds.min.css + dist/wow-blog-bai.min.css, cung phai mang van tay dung.
        const bamCss = {};
        const vanTay = (ten) => {
            if (!(ten in bamCss)) {
                const p = path.join(ROOT, "dist", ten);
                bamCss[ten] = fs.existsSync(p) ? require("crypto").createHash("md5")
                    .update(fs.readFileSync(p)).digest("hex").slice(0, 8) : null;
            }
            return bamCss[ten];
        };
        const want = vanTay("style.min.css");
        const bad = [];
        let checked = 0;
        for (const f of files) {
            const s = fs.readFileSync(f, "utf8");
            for (const m of s.matchAll(/href="(?:\.\.\/)?dist\/([a-z0-9.-]+\.min\.css)(\?v=([^"]*))?"/g)) {
                checked++;
                const w = vanTay(m[1]);
                if (!w) bad.push(rel(f) + ": dist/" + m[1] + " không có file");
                else if (!m[3]) bad.push(rel(f) + ": " + m[1] + " thiếu ?v=");
                else if (m[3] !== w) bad.push(rel(f) + ": " + m[1] + " ?v=" + m[3] + " ≠ " + w);
            }
        }
        add("Link CSS kèm vân tay khớp file thật", bad.length === 0,
            bad.length ? [...new Set(bad)].slice(0, 3).join(" | ")
                       : checked + " link CSS đều mang vân tay khớp file (style.min.css " + want + ")");
    }
}

// ── R8l. Thẻ <script src> nội bộ phải kèm ?v= khớp vân tay file thật ─────
// Cùng lý do R8k, nhưng JS mới là chỗ đau hơn: nhánh JS/CSS trong sw.js chạy
// cache-first, nên trước 06/09/2026 cách duy nhất để khách cũ nhận bundle mới là
// đổi CACHE_NAME BẰNG TAY — và đã quên thật 3 commit liền (chú thích v11 trong
// sw.js tự ghi nhận). Nặng nhất không phải bundle mà là data/site-config.js và
// data/translations.js: sửa số điện thoại hay chữ footer xong mà khách giữ bản cũ.
{
    const bad = [];
    let checked = 0;
    for (const f of files) {
        const s = fs.readFileSync(f, "utf8");
        for (const m of s.matchAll(
            /<script\b[^>]*\ssrc="((?:\.\.\/)*(?:dist|js|data)\/[A-Za-z0-9._-]+\.js)(?:\?v=([a-f0-9]+))?"/g)) {
            checked++;
            const thuc = path.resolve(path.dirname(f), m[1]);
            if (!fs.existsSync(thuc)) continue;      // link hỏng đã có mục khác lo
            const want = require("crypto").createHash("md5")
                .update(fs.readFileSync(thuc)).digest("hex").slice(0, 8);
            if (!m[2]) bad.push(rel(f) + ": " + m[1] + " thiếu ?v=");
            else if (m[2] !== want) bad.push(rel(f) + ": " + m[1] + " ?v=" + m[2] + " ≠ " + want);
        }
    }
    add("Thẻ script JS kèm vân tay khớp file thật", bad.length === 0,
        bad.length ? [...new Set(bad)].slice(0, 3).join(" | ")
                   : checked + " thẻ script nội bộ đều mang vân tay đúng");
}

// ── R8m. STATIC_ASSETS trong sw.js phải khớp URL trang thật gọi ──────────
// Bộ xử lý fetch của sw.js khớp URL CHÍNH XÁC (caches.match(event.request)).
// Ghi '/dist/common.min.js' trần trong khi trang gọi '...?v=e8c99505' thì bản
// precache không bao giờ được dùng: tải về rồi vứt đi, và mất luôn vỏ offline.
// Đã dính đúng lỗi này một lần với style.min.css (bài học v9 ghi trong sw.js).
{
    const swFile = path.join(ROOT, "sw.js");
    if (!fs.existsSync(swFile)) {
        add("Precache sw.js khớp URL trang thật gọi", false, "không thấy sw.js");
    } else {
        const khoi = (fs.readFileSync(swFile, "utf8")
            .match(/SW-ASSETS:START[\s\S]*?SW-ASSETS:END/) || [""])[0];
        const pre = [...khoi.matchAll(/'(\/[^']+)'/g)].map((m) => m[1])
            .filter((u) => /\.(?:js|css)$/.test(u.split("?")[0]));
        // mọi URL js/css mà các trang thật sự gọi, quy về dạng gốc "/..."
        const goi = new Set();
        for (const f of files) {
            for (const m of fs.readFileSync(f, "utf8")
                .matchAll(/\s(?:src|href)="((?:\.\.\/)*(?:dist|js|data)\/[^"]+\.(?:js|css)(?:\?v=[a-f0-9]+)?)"/g)) {
                goi.add("/" + m[1].replace(/^(?:\.\.\/)+/, ""));
            }
        }
        const bad = pre.filter((u) => !goi.has(u));
        add("Precache sw.js khớp URL trang thật gọi",
            pre.length > 0 && bad.length === 0,
            bad.length ? "precache trỏ URL không trang nào gọi: " + bad.slice(0, 3).join(" | ")
                       : pre.length + " tài sản precache đều khớp URL thật");
    }
}

// ── R9. Mọi key data-i18n đều có bản dịch vi + en ────────────────────────
{
    const src = fs.readFileSync(path.join(ROOT, "data/translations.js"), "utf8");
    let T;
    try {
        // eslint-disable-next-line no-eval
        T = eval(src + "; TRANSLATIONS");
    } catch (e) {
        T = null;
    }
    if (!T) {
        add("Bản dịch i18n đầy đủ", false, "không đọc được translations.js");
    } else {
        const used = new Set();
        for (const p of KEY_PAGES) {
            const s = fs.readFileSync(path.join(ROOT, p), "utf8");
            for (const m of s.matchAll(/data-i18n="([^"]+)"/g)) used.add(m[1]);
        }
        const missVi = [...used].filter((k) => !(k in T.vi));
        const missEn = [...used].filter((k) => !(k in T.en));
        add("Bản dịch i18n đầy đủ cho mọi data-i18n",
            missVi.length === 0 && missEn.length === 0,
            (missVi.length || missEn.length)
                ? "thiếu vi: " + missVi.slice(0, 6).join(",") + " | thiếu en: " + missEn.slice(0, 6).join(",")
                : used.size + " key đủ cả vi/en");
    }
}

// ── R10. TRANSLATIONS phải khai bằng var (const làm hỏng language switcher) ──
{
    const src = fs.readFileSync(path.join(ROOT, "data/translations.js"), "utf8");
    add("TRANSLATIONS khai bằng var (không phải const)",
        /^var TRANSLATIONS/m.test(src),
        /^var TRANSLATIONS/m.test(src) ? "đúng" : "PHẢI dùng var — const không tạo window property");
}

// ── R11. Số lượng đánh giá phải nhất quán giữa text và schema ────────────
{
    const shown = {};
    const schema = {};
    // Quét cả data/*.js: blog-seo.js là NGUỒN sinh ra bài blog, schema-data.js
    // nuôi JSON-LD. Bản trước chỉ quét .html nên hai file này vô hình → lọt số cũ.
    const dataJs = fs.readdirSync(path.join(ROOT, "data"))
        .filter((n) => n.endsWith(".js"))
        .map((n) => path.join(ROOT, "data", n));
    for (const f of files.concat(dataJs)) {
        const s = fs.readFileSync(f, "utf8");
        // Cho phép thẻ đóng và MỘT từ đệm chen giữa số và chữ "đánh giá"/"reviews"
        // — thực tế site viết "6,000 Google reviews", bản trước đòi chữ phải dính
        // ngay sau dấu cách nên trượt hết, dẫn tới BÁO PASS OAN.
        for (const m of s.matchAll(
            /([0-9][0-9.,]{2,6})\+?(?:<\/(?:strong|b|em|span)>)?\s+(?:lượt\s+)?(?:Google\s+)?(?:đánh giá|reviews?)\b/gi
        )) {
            const n = m[1].replace(/[.,]/g, "");
            shown[n] = (shown[n] || 0) + 1;
        }
        // schema-data.js khai kiểu rating:{count:'6816'} chứ không phải JSON-LD
        for (const m of s.matchAll(/rating\s*:\s*\{[^}]*count\s*:\s*['"]([0-9]+)['"]/g)) {
            schema[m[1]] = (schema[m[1]] || 0) + 1;
        }
        for (const m of s.matchAll(/"reviewCount"\s*:\s*"?([0-9]+)/g)) {
            schema[m[1]] = (schema[m[1]] || 0) + 1;
        }
    }
    const shownVals = Object.keys(shown).filter((n) => +n >= 1000);
    const schemaVals = Object.keys(schema);
    const consistent = shownVals.length <= 1 &&
        schemaVals.every((v) => shownVals.length === 0 || shownVals.includes(v));
    add("Số lượt đánh giá nhất quán (text ↔ schema)", consistent,
        consistent ? "một con số duy nhất: " + (shownVals[0] || schemaVals[0])
                   : "text: " + shownVals.join("/") + " · schema: " + schemaVals.join("/"));
}

// ── R12 + R13. Ngày tháng và sitemap phải khớp thực tế ───────────────────
// Bối cảnh 29/07/2026: bài "ăn nướng Đà Lạt bao nhiêu tiền" mở cho Google đọc,
// được link từ blog.html và là đích canonical của 7 bài gộp — nhưng khai ngày
// đăng 29/12/2026 (tương lai 5 tháng) nên máy tạo bài âm thầm loại nó khỏi
// sitemap. Không ai biết cho tới khi soát tay. Hai phép kiểm dưới bịt lỗ đó.
{
    // Mảnh giao diện dùng chung và file xác minh của Google không phải "trang".
    const KHONG_PHAI_TRANG = (p) =>
        p.startsWith("components/") || p === "404.html" || /^google[0-9a-z]+\.html$/i.test(p);

    const smText = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
    const trongSitemap = new Set(
        (smText.match(/<loc>([^<]*)<\/loc>/g) || [])
            .map((m) => m.replace(/<\/?loc>/g, "").replace("https://tramdungchill.vn/", ""))
            .map((d) => (d === "" || d.endsWith("/") ? d + "index.html" : d))
    );

    const homNay = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Ho_Chi_Minh",
        year: "numeric", month: "2-digit", day: "2-digit"
    }).format(new Date());

    const thieuKhai = [];   // cho Google đọc mà không khai trong sitemap
    const khaiThua = [];    // chặn Google mà vẫn khai trong sitemap
    const ngayXau = [];     // ngày đăng ở tương lai / sửa trước khi đăng

    for (const f of files) {
        const p = rel(f);
        if (KHONG_PHAI_TRANG(p)) continue;
        const s = fs.readFileSync(f, "utf8");
        const m = s.match(/<meta\s+name=["']robots["']\s+content=["']([^"']+)["']/i);
        const chanGoogle = !!(m && /noindex/i.test(m[1]));
        const coKhai = trongSitemap.has(p);

        if (!chanGoogle && !coKhai) thieuKhai.push(p);
        if (chanGoogle && coKhai) khaiThua.push(p);

        const dp = (s.match(/"datePublished"\s*:\s*"(\d{4}-\d{2}-\d{2})/) || ["", ""])[1];
        const dm = (s.match(/"dateModified"\s*:\s*"(\d{4}-\d{2}-\d{2})/) || ["", ""])[1];
        // Ngày đăng ở tương lai chỉ là lỗi khi trang ĐANG cho Google đọc. Bài
        // đang noindex nằm trong lịch đăng dần thì để yên — đó là chủ ý.
        if (!chanGoogle && dp && dp > homNay) ngayXau.push(p + " đăng " + dp + " (tương lai)");
        // Sửa trước khi đăng thì vô lý ở mọi trang, kể cả trang đang noindex.
        if (dp && dm && dm < dp) ngayXau.push(p + " sửa " + dm + " trước khi đăng " + dp);
    }

    const soTrang = files.filter((f) => !KHONG_PHAI_TRANG(rel(f))).length;

    add("Trang cho Google đọc ↔ sitemap khớp nhau",
        thieuKhai.length === 0 && khaiThua.length === 0,
        (thieuKhai.length || khaiThua.length)
            ? [thieuKhai.length ? "thiếu khai: " + thieuKhai.slice(0, 5).join(", ") : "",
               khaiThua.length ? "khai thừa (đang noindex): " + khaiThua.slice(0, 5).join(", ") : ""]
                .filter(Boolean).join(" · ")
            : soTrang + " trang · " + trongSitemap.size + " URL trong sitemap, không lệch");

    add("Ngày đăng / ngày sửa hợp lệ",
        ngayXau.length === 0,
        ngayXau.length ? ngayXau.slice(0, 5).join(" · ") : soTrang + " trang, không trang nào khai ngày ở tương lai hay sửa-trước-khi-đăng");
}

// ── R26. Search Console: dấu xác minh + sitemap gửi đi phải sạch (checklist #29) ──
// Checklist #29 hầu hết nằm TRONG Search Console (phải đăng nhập mới xem được) —
// nhưng ba thứ quyết định báo cáo đó có đúng hay không lại nằm ngay trong repo, và
// hỏng thì không màn hình nào ở đây kêu:
// (a) Dấu xác minh quyền sở hữu. Property đang xác minh bằng FILE HTML ở gốc
//     (google…html, xác minh 22/03/2026). Google kiểm lại file đó định kỳ: xoá
//     nhầm một lần dọn thư mục là mất property — mất luôn báo cáo, quyền gửi
//     sitemap và quyền nhận thư cảnh báo. File phải còn, nội dung phải khớp tên
//     file, và robots.txt không được chặn nó (Google phải tải được).
// (b) Mục 266: sitemap chỉ được chứa URL canonical, trả 200, không noindex,
//     KHÔNG redirect. Trên GitHub Pages "https://…/duong-di" (thiếu dấu gạch
//     chéo cuối) trả 301 sang bản có gạch chéo — khai kiểu đó là mỗi lần Google
//     đọc sitemap lại ăn một cú chuyển hướng. R13 đã canh chiều "trang nào được
//     khai"; ở đây canh HÌNH DẠNG từng URL và canonical của trang có tự trỏ về
//     đúng URL đã khai không (khai một đằng canonical một nẻo là Google chọn
//     trang chính khác với trang mình khai — đúng mục 268).
// (c) Link nội bộ không được tự đẻ chuyển hướng: trỏ http:// hay www. của chính
//     miền mình, hay trỏ thư mục mà quên dấu gạch chéo. Mỗi cú 301 là một lượt
//     crawl phí — site này chỉ được ~0,9 lượt khám phá/ngày.
// (d) Không link nội bộ nào được trỏ "index.html". Trang chủ có MỘT địa chỉ đúng là
//     "/" — đó là thứ canonical và sitemap khai. Trước 18/09/2026 toàn site có 1.960
//     link trỏ "index.html": hai URL cùng nội dung, mà mọi link nội bộ lại trỏ bản
//     KHÔNG phải bản mình khai, trong khi Google dùng chính link nội bộ làm một tín
//     hiệu chọn canonical (mục 268). Luật này bắt cả "/duong-di/index.html" — thư mục
//     thì link tới "duong-di/", đừng gọi thẳng tên file index.
{
    const pham = [];

    // (a) dấu xác minh quyền sở hữu
    const dauXacMinh = fs.readdirSync(ROOT).filter((f) => /^google[0-9a-z]+\.html$/i.test(f));
    if (dauXacMinh.length !== 1) {
        pham.push("gốc repo có " + dauXacMinh.length + " file xác minh Search Console, phải đúng 1");
    } else {
        const noiDung = fs.readFileSync(path.join(ROOT, dauXacMinh[0]), "utf8").trim();
        if (noiDung !== "google-site-verification: " + dauXacMinh[0]) {
            pham.push(dauXacMinh[0] + ": nội dung không phải 'google-site-verification: " + dauXacMinh[0] + "'");
        }
    }

    const robotsTxt = fs.readFileSync(path.join(ROOT, "robots.txt"), "utf8");
    if (dauXacMinh.length === 1 &&
        new RegExp("^\s*Disallow:\s*/" + dauXacMinh[0].replace(".", "\."), "mi").test(robotsTxt)) {
        pham.push("robots.txt chặn chính file xác minh Search Console");
    }

    // (c1) robots.txt phải khai đúng một sitemap, đúng URL thật
    const dongSitemap = (robotsTxt.match(/^\s*Sitemap:\s*(\S+)/gmi) || [])
        .map((d) => d.replace(/^\s*Sitemap:\s*/i, "").trim());
    if (dongSitemap.length !== 1) {
        pham.push("robots.txt khai " + dongSitemap.length + " dòng Sitemap, phải đúng 1");
    } else if (dongSitemap[0] !== "https://tramdungchill.vn/sitemap.xml") {
        pham.push("robots.txt khai sitemap sai địa chỉ: " + dongSitemap[0]);
    }
    if (/^\s*Disallow:\s*\/sitemap\.xml/mi.test(robotsTxt)) pham.push("robots.txt chặn chính sitemap.xml");

    // (b) hình dạng + tình trạng từng URL trong sitemap
    const smText = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
    const locs = [...smText.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    const daGap = new Set();
    for (const u of locs) {
        if (daGap.has(u)) { pham.push("sitemap khai trùng URL: " + u); continue; }
        daGap.add(u);
        if (!u.startsWith("https://tramdungchill.vn/")) {
            pham.push("URL sai giao thức/tên miền (phải https + không www): " + u);
            continue;
        }
        if (/[?#]/.test(u)) { pham.push("URL mang tham số hoặc neo: " + u); continue; }

        const duoi = u.replace("https://tramdungchill.vn/", "");
        // thư mục mà quên dấu gạch chéo cuối → GitHub Pages trả 301
        if (duoi && !duoi.endsWith("/") && fs.existsSync(path.join(ROOT, duoi)) &&
            fs.statSync(path.join(ROOT, duoi)).isDirectory()) {
            pham.push("URL thư mục thiếu dấu / cuối, sẽ bị 301: " + u);
            continue;
        }
        const tep = path.join(ROOT, duoi === "" || duoi.endsWith("/") ? duoi + "index.html" : duoi);
        if (!fs.existsSync(tep)) { pham.push("URL không có file thật: " + u); continue; }

        const s = fs.readFileSync(tep, "utf8");
        const can = (s.match(/<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)["']/i) || [])[1];
        if (!can) pham.push("trang không khai canonical: " + u);
        else if (can !== u) pham.push("canonical lệch URL khai trong sitemap: " + u + " ≠ " + can);
        if (/<meta\s+name=["']robots["']\s+content=["'][^"']*noindex/i.test(s)) {
            pham.push("trang noindex mà vẫn nằm trong sitemap: " + u);
        }
    }
    if (locs.length > 50000) pham.push("sitemap vượt 50.000 URL — phải tách file");

    // (c2) link nội bộ tự đẻ chuyển hướng
    let tuChuyenHuong = 0;
    for (const f of files) {
        const s = fs.readFileSync(f, "utf8");
        const than = (s.match(/<body[^>]*>([\s\S]*)<\/body>/i) || ["", ""])[1];
        for (const m of than.matchAll(/href="([^"]+)"/g)) {
            const h = m[1];
            if (/^http:\/\/tramdungchill\.vn/i.test(h) || /^https?:\/\/www\.tramdungchill\.vn/i.test(h)) {
                tuChuyenHuong++;
                pham.push(rel(f) + ": link tự trỏ bản http/www của chính miền → 301 (" + h + ")");
                continue;
            }
            if (/^(https?:|mailto:|tel:|#|javascript:)/i.test(h)) continue;
            const goc = h.split("#")[0].split("?")[0];
            // Trang chủ chỉ có một địa chỉ đúng: "/" — xem (d) ở đầu luật.
            if (/(^|\/)index\.html$/.test(goc)) {
                pham.push(rel(f) + ': link trỏ "' + goc + '" thay vì địa chỉ canonical (' + h + ')');
                continue;
            }
            if (!goc || goc.endsWith("/")) continue;
            const dich = path.resolve(path.dirname(f), goc);
            if (fs.existsSync(dich) && fs.statSync(dich).isDirectory()) {
                tuChuyenHuong++;
                pham.push(rel(f) + ": link tới thư mục thiếu dấu / cuối → 301 (" + h + ")");
            }
        }
    }

    add("Dấu xác minh Search Console còn nguyên · sitemap gửi đi chỉ có URL canonical, không redirect",
        pham.length === 0,
        pham.length ? pham.length + " chỗ: " + pham.slice(0, 4).join(" | ")
                    : (dauXacMinh[0] || "?") + " khớp · " + locs.length +
                      " URL sitemap đều https, có file, canonical tự trỏ, không noindex · " +
                      tuChuyenHuong + " link nội bộ tự đẻ 301 · 0 link trỏ index.html");
}

// ── R13c. Dấu vân lastmod không được đếm thay đổi CHỈ-LÀ-LINK trong schema ──
// 13/09/2026: thêm "@id"/"url" tác giả vào BlogPosting → cap-nhat-lastmod.js đóng
// dấu "Cập nhật 13/09/2026" cho 18 bài không đổi một chữ nào, vì dấu vân chỉ xoá
// GIÁ TRỊ URL mà giữ tên khoá. Phép này chạy ĐÚNG hàm chuHienThi của con bot trên
// mẫu: thêm thuộc tính link (giữa hay cuối object) thì dấu vân phải đứng yên, đổi
// chữ thì phải đổi — để lần sau không ai "sửa" hàm đó mà đẻ lại ngày sửa giả.
{
    const src = fs.readFileSync(path.join(ROOT, "scripts/cap-nhat-lastmod.js"), "utf8");
    const dau = src.indexOf("function chuHienThi");
    const cuoi = src.indexOf("function dauVan");
    let ok = false;
    let chiTiet = "không tách được hàm chuHienThi khỏi scripts/cap-nhat-lastmod.js";
    if (dau !== -1 && cuoi > dau) {
        const chuHienThi = new Function(src.slice(dau, cuoi) + ";return chuHienThi;")();
        const mau = (truoc, sau, chu) =>
            '<html><head><title>T</title><script type="application/ld+json">' +
            '{"@type":"BlogPosting","author":{"@type":"Person",' + truoc + '"name":"A"' + sau + "}}" +
            "</script></head><body><p>" + chu + "</p></body></html>";
        const goc = chuHienThi(mau("", "", "Chữ bài"));
        const linkGiua = chuHienThi(mau('"@id":"https://tramdungchill.vn/tac-gia/a.html#person",', "", "Chữ bài"));
        const linkCuoi = chuHienThi(mau("", ',"url":"https://tramdungchill.vn/tac-gia/a.html"', "Chữ bài"));
        const doiChu = chuHienThi(mau("", "", "Chữ bài mới"));
        // 15/09/2026: ảnh bài đổi từ 1 URL sang mảng 3 tỉ lệ (16:9/4:3/1:1); mảng link ở cuối object (sameAs)
        const anhMot = chuHienThi(mau('"image":"https://tramdungchill.vn/a.webp",', "", "Chữ bài"));
        const anhMang = chuHienThi(mau('"image":["https://tramdungchill.vn/a-16x9.webp", "https://tramdungchill.vn/a-4x3.webp","https://tramdungchill.vn/a-1x1.webp"],', "", "Chữ bài"));
        const mangCuoi = chuHienThi(mau("", ',"sameAs":["https://a.vn","https://b.vn"]', "Chữ bài"));
        ok = goc === linkGiua && goc === linkCuoi && goc === anhMot && goc === anhMang && goc === mangCuoi && goc !== doiChu;
        chiTiet = ok
            ? "thêm thuộc tính link (giữa/cuối, đơn hay mảng) không đổi dấu vân · đổi chữ thì có đổi"
            : goc !== doiChu
                ? "thêm @id/url vào schema làm đổi dấu vân → bot sẽ đóng dấu ngày sửa oan"
                : "đổi chữ mà dấu vân đứng yên → bot sẽ bỏ sót bài sửa thật";
    }
    add("Dấu vân lastmod bỏ qua thay đổi chỉ-là-link trong schema", ok, chiTiet);
}

// ── R13e. Dấu vân lastmod bỏ qua khung nav/footer và việc bọc chữ vào link ──
// 14/09/2026 (checklist #18): đổi nhãn "Menu" → "Thực đơn" ở footer suýt đóng dấu
// "Cập nhật" cho cả 27 trang sitemap; đổi đường dẫn trần "../menu.html" thành link
// cũng thế. Chạy ĐÚNG hàm chuHienThi của bot trên mẫu, như R13c.
{
    const src = fs.readFileSync(path.join(ROOT, "scripts/cap-nhat-lastmod.js"), "utf8");
    const dau = src.indexOf("function chuHienThi");
    const cuoi = src.indexOf("function dauVan");
    let ok = false;
    let chiTiet = "không tách được hàm chuHienThi khỏi scripts/cap-nhat-lastmod.js";
    if (dau !== -1 && cuoi > dau) {
        const chuHienThi = new Function(src.slice(dau, cuoi) + ";return chuHienThi;")();
        const mau = (nhan, than) =>
            '<html><head><title>T</title></head><body>' +
            '<nav class="navbar scrolled" id="navbar"><a href="menu.html">' + nhan + '</a></nav>' +
            '<p>' + than + '</p>' +
            '<footer class="footer"><a href="menu.html">' + nhan + '</a></footer></body></html>';
        const goc = chuHienThi(mau("Menu", "Xem thực đơn tại đây."));
        const doiNhan = chuHienThi(mau("Thực đơn", "Xem thực đơn tại đây."));
        const bocLink = chuHienThi(mau("Menu", 'Xem <a href="menu.html">thực đơn</a> tại đây.'));
        const doiChu = chuHienThi(mau("Menu", "Xem thực đơn ở đây."));
        // 08/10/2026 (CLAUDE.md #52): icon emoji đổi sang SVG không được đổi dấu vân; và hàm KHÔNG được dùng
        // \p{...} — tập đó đổi theo bản Unicode của Node, CI (Node 20, Unicode 17) với máy làm việc (Node 22,
        // Unicode 16) ra hai dấu vân khác nhau cho cùng một trang (bot đã đóng dấu oan 10 trang ngày 05/10).
        const coIcon = chuHienThi(mau("Menu", "🚂 Xem thực đơn tại đây. ▶"));
        // bỏ chú thích trước khi quét — chính lời dặn "không dùng \p{…}" cũng chứa chuỗi đó (bài học bug #10/#35)
        const maThuan = src.slice(dau, cuoi).replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
        const dungPropEscape = /\\p\{/.test(maThuan);
        ok = goc === doiNhan && goc === bocLink && goc !== doiChu && goc === coIcon && !dungPropEscape;
        chiTiet = ok
            ? "đổi nhãn nav/footer · bọc chữ vào link · bỏ icon emoji: dấu vân đứng yên · đổi chữ thì có đổi · tập ký hiệu viết cứng"
            : dungPropEscape ? "chuHienThi dùng \\p{...} — tập đó đổi theo bản Unicode của Node, CI và máy làm việc sẽ ra dấu vân khác nhau"
            : goc === doiChu ? "đổi chữ mà dấu vân đứng yên → bot bỏ sót trang sửa thật"
            : goc !== doiNhan ? "đổi nhãn nav/footer làm đổi dấu vân → cả site bị đóng dấu ngày sửa oan"
            : goc !== coIcon ? "icon emoji làm đổi dấu vân → đổi icon sang SVG là trang bị đóng dấu oan"
            : "bọc chữ vào link làm đổi dấu vân → trang bị đóng dấu ngày sửa oan";
    }
    add("Dấu vân lastmod bỏ qua khung nav/footer + bọc link + icon emoji (tập ký hiệu viết cứng, không theo bản Node)", ok, chiTiet);
}

// ── R18. Điều hướng (checklist #18, 14/09/2026) ─────────────────────────
// (a) Không in đường dẫn file trần thành chữ: FAQ blog từng ghi "Xem thực đơn tại
//     ../menu.html" — khách đọc thấy tên file mà bấm không được (27 chỗ).
// (b) Nhãn mục thực đơn trên nav khớp bản dịch cùng ngôn ngữ trang: HTML tĩnh ghi
//     "Thực đơn" mà translations.js ghi "Menu" thì JS đổi chữ ngay sau khi tải, footer lệch.
// (c) Mọi biến thể menu mobile (navbar.js, bài blog, 404) đóng được bằng ESC.
// (d) Không escape u-hex trỏ vào dấu kết hợp trong js/ css/ components/: cat-phong.js
//     giải mã escape vào bộ ký tự, kéo bảng đặt dấu vào 8 phông (+4,3 KB).
{
    const bad = [];
    let T = null;
    try {
        // eslint-disable-next-line no-eval
        T = eval(fs.readFileSync(path.join(ROOT, "data/translations.js"), "utf8") + "; TRANSLATIONS");
    } catch (e) { /* R9 đã báo */ }

    const trang = ["index.html", "menu.html", "blog.html", "404.html", "duong-di/index.html"]
        .concat(fs.readdirSync(path.join(ROOT, "dip")).filter((f) => f.endsWith(".html")).map((f) => "dip/" + f))
        .concat(fs.readdirSync(path.join(ROOT, "blog")).filter((f) => f.endsWith(".html")).map((f) => "blog/" + f));
    const RE_TRAN = /(\.\.\/|\s\/|\()(dip\/[a-z-]+\.html|menu\.html|blog\.html|index\.html#booking|duong-di\/)/;
    let soNav = 0;
    for (const p of trang) {
        const html = fs.readFileSync(path.join(ROOT, p), "utf8");
        const than = (html.split(/<body[^>]*>/)[1] || "")
            .replace(/<script[\s\S]*?<\/script>/g, " ")
            .replace(/<style[\s\S]*?<\/style>/g, " ")
            .replace(/<!--[\s\S]*?-->/g, " ");
        const tran = than.replace(/<[^>]+>/g, " ").match(RE_TRAN);
        if (tran) bad.push(p + ": in trần \"" + tran[0].trim() + "\"");

        const nav = (than.match(/<nav class="navbar[\s\S]*?<\/nav>/) || [""])[0];
        const lang = (html.match(/<html[^>]*lang="([a-z]+)/) || [])[1] || "vi";
        if (nav && T && T[lang]) {
            soNav++;
            // bài gốc tiếng Anh trỏ bản /en/menu.html (dich-trang.js suaBaiGocTiengAnh)
            const muc = nav.match(/<a [^>]*href="(\.\.\/|\/en\/)?menu\.html"[^>]*>([^<]*)<\/a>/);
            if (!muc) bad.push(p + ": nav thiếu mục thực đơn");
            else if (muc[2].trim() !== T[lang]["nav.menu"]) {
                bad.push(p + ": nav ghi \"" + muc[2].trim() + "\" ≠ bản dịch " + lang + " \"" + T[lang]["nav.menu"] + "\"");
            }
        }
    }

    for (const [f, id] of [["js/navbar.js", "navMenu"], ["templates/blog-post.html", "navMenu"], ["404.html", "navLinks"]]) {
        const s = fs.readFileSync(path.join(ROOT, f), "utf8");
        if (!/key === ["']Escape["']/.test(s) || s.indexOf(id) === -1) bad.push(f + ": menu mobile không đóng được bằng ESC");
    }

    const BS = String.fromCharCode(92);
    const RE_DAU = new RegExp(BS + BS + "u(03[0-6][0-9a-fA-F])|" + BS + BS + "u" + BS + "{0*(3[0-6][0-9a-fA-F])" + BS + "}");
    for (const d of ["js", "css", "components"]) {
        for (const f of fs.readdirSync(path.join(ROOT, d))) {
            const full = path.join(ROOT, d, f);
            if (!fs.statSync(full).isFile()) continue;
            if (RE_DAU.test(fs.readFileSync(full, "utf8"))) bad.push(d + "/" + f + ": có escape dấu kết hợp (cat-phong kéo vào phông)");
        }
    }

    add("Điều hướng: không in đường dẫn trần · nhãn nav khớp bản dịch · menu mobile đóng bằng ESC · không escape dấu kết hợp",
        bad.length === 0,
        bad.length ? bad.slice(0, 5).join(" | ")
            : trang.length + " trang không in đường dẫn trần · " + soNav + " nav khớp bản dịch · 3 biến thể menu đóng bằng ESC");
}

// ── R13d. hreflang: MỘT nguồn (sitemap), đúng ngôn ngữ, cụm hai chiều ─────
// 13/09/2026: 2 bài tiếng Anh khai hreflang="en" trong HTML nhưng sitemap khai "vi"
// cho CHÍNH URL đó (generator ghi cứng) — hai cách khai đá nhau đúng ở 2 trang duy
// nhất dành cho khách nước ngoài; 123 bài noindex còn khai hreflang trỏ chính nó
// trong khi canonical trỏ bài khác. Google coi HTML / HTTP header / sitemap là tương
// đương, dùng nhiều cách "no benefit" → site chỉ khai trong sitemap.xml.
// Theo tài liệu Google (localized-versions, cập nhật 22/12/2025):
//  (a) không trang HTML nào tự khai hreflang — tránh hai nguồn lệch nhau
//  (b) URL có hreflang phải tự khai chính nó, mã khớp <html lang> của trang
//  (c) mọi URL trong cụm phải nằm trong sitemap (tức index được, canonical chính nó)
//  (d) hai chiều: A khai B thì B phải khai lại A — "If two pages don't both point to
//      each other, the tags will be ignored."
{
    const bad = [];
    for (const f of files) {
        if (/<link[^>]+hreflang=/i.test(fs.readFileSync(f, "utf8"))) {
            bad.push(rel(f) + ": khai hreflang trong HTML (chỉ khai ở sitemap.xml)");
        }
    }
    const cum = {};   // loc -> { mã: href }
    for (const k of fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8").match(/<url>[\s\S]*?<\/url>/g) || []) {
        const loc = (k.match(/<loc>([^<]+)<\/loc>/) || [])[1];
        if (!loc) continue;
        cum[loc] = {};
        for (const m of k.matchAll(/hreflang="([^"]+)"\s+href="([^"]+)"/g)) cum[loc][m[1]] = m[2];
    }
    let soCheo = 0;
    for (const [loc, ds] of Object.entries(cum)) {
        const ma = Object.keys(ds).filter((x) => x !== "x-default");
        if (!ma.length) continue;                      // URL không khai hreflang: hợp lệ
        const tuKhai = ma.find((x) => ds[x] === loc);
        if (!tuKhai) { bad.push(loc + ": thiếu tự khai (self-reference)"); continue; }
        let duoi = loc.replace("https://tramdungchill.vn/", "");
        if (duoi === "" || duoi.endsWith("/")) duoi += "index.html";
        const abs = path.join(ROOT, duoi);
        const lang = ((fs.existsSync(abs) ? fs.readFileSync(abs, "utf8") : "").match(/<html lang="([^"]+)"/) || [])[1];
        if (lang && tuKhai.split("-")[0] !== lang.split("-")[0]) {
            bad.push(loc + ": sitemap khai hreflang=" + tuKhai + " nhưng trang <html lang=" + lang + ">");
        }
        for (const [x, href] of Object.entries(ds)) {
            if (href === loc) continue;
            soCheo++;
            if (!cum[href]) { bad.push(loc + ": hreflang " + x + " trỏ URL không có trong sitemap (noindex/không tồn tại): " + href); continue; }
            if (!Object.values(cum[href]).includes(loc)) bad.push(loc + " → " + href + ": không khai ngược lại, Google bỏ qua cặp này");
        }
    }
    add("hreflang một nguồn (sitemap) · đúng ngôn ngữ · hai chiều", bad.length === 0,
        bad.length ? bad.slice(0, 4).join(" | ") + (bad.length > 4 ? " … +" + (bad.length - 4) + " lỗi nữa" : "")
                   : Object.keys(cum).length + " URL · 0 thẻ hreflang trong HTML · " + soCheo +
                     " liên kết chéo (chưa trang nào có bản dịch ở URL riêng)");
}

// ── R13b. Ngày sửa phải khớp ở CẢ BA chỗ: nguồn ↔ trang ↔ sitemap ────────
// Bối cảnh 30–31/07/2026: `scripts/cap-nhat-lastmod.js` đóng ngày mới vào trang
// HTML + sitemap, nhưng KHÔNG ghi `data/blog-seo.js` — mà đó mới là chỗ
// `scripts/generate-blog-pages.js` đọc lại khi dựng bài. Nên chỉ cần có người
// chạy máy tạo bài sau con bot là ngày bị KÉO LÙI về giá trị cũ. Âm thầm: dựng
// xong thì trang và sitemap lại khớp nhau nên soát hai chỗ đó không ra gì.
// (Đã dính thật: quan-nuong-da-lat-view-nha-long, 30/07 bị kéo về 27/07.)
//
// Phép kiểm này canh đúng cái khe đó — soát NGUỒN chứ không chỉ soát bản dựng.
// Rớt phép này nghĩa là: hoặc con bot ghi thiếu nguồn, hoặc có người sửa tay một
// trong ba chỗ. Cách sửa: `node scripts/generate-blog-pages.js` (nếu nguồn đúng)
// hoặc `node scripts/cap-nhat-lastmod.js` (nếu trang mới là đúng).
{
    const vm = require("vm");
    const lech = [];
    let soBai = 0;

    try {
        const hop = {};
        vm.runInNewContext(
            fs.readFileSync(path.join(ROOT, "data/blog-seo.js"), "utf8") + "\n;this.BLOG_SEO = BLOG_SEO;",
            hop
        );
        const truCot = (hop.BLOG_SEO || {}).pillars || {};

        const smText = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
        const lastmod = new Map();
        for (const k of smText.match(/<url>[\s\S]*?<\/url>/g) || []) {
            const loc = (k.match(/<loc>([^<]*)<\/loc>/) || ["", ""])[1].trim();
            const lm = (k.match(/<lastmod>([^<]*)<\/lastmod>/) || ["", ""])[1].trim();
            if (loc) lastmod.set(loc.replace("https://tramdungchill.vn/", ""), lm);
        }

        for (const ma of Object.keys(truCot)) {
            const nguon = truCot[ma].dateModified;
            const duong = "blog/" + ma + ".html";
            const day = path.join(ROOT, duong);
            // Bài trụ cột chưa dựng ra trang thì không có gì để đối chiếu.
            if (!nguon || !fs.existsSync(day)) continue;
            soBai++;

            const s = fs.readFileSync(day, "utf8");
            const trenTrang = (s.match(/"dateModified"\s*:\s*"(\d{4}-\d{2}-\d{2})/) || ["", ""])[1];
            if (trenTrang && trenTrang !== nguon) {
                lech.push(duong + ": nguồn " + nguon + " ≠ trang " + trenTrang);
            }
            // Bài đang noindex không nằm trong sitemap — không có gì để so.
            const trongMap = lastmod.get(duong);
            if (trongMap && trenTrang && trongMap !== trenTrang) {
                lech.push(duong + ": trang " + trenTrang + " ≠ sitemap " + trongMap);
            }
        }
    } catch (e) {
        lech.push("không đọc được data/blog-seo.js hoặc sitemap.xml — " + e.message);
    }

    add("Ngày sửa khớp cả 3 chỗ (blog-seo.js ↔ trang ↔ sitemap)",
        lech.length === 0 && soBai > 0,
        lech.length
            ? lech.length + " chỗ lệch — chạy generate-blog-pages.js sẽ kéo lùi ngày: " + lech.slice(0, 5).join(" · ")
            : soBai > 0
                ? soBai + " bài trụ cột · ngày sửa khớp nhau ở cả nguồn, trang và sitemap"
                : "KHÔNG đối chiếu được bài nào — nghi phép kiểm hỏng, không phải 'sạch'");
}

// ── R14. Mọi ảnh / logo phải trỏ tới file CÓ THẬT ────────────────────────
// Bối cảnh 29/07/2026: `assets/images/logo-gold.svg` được khai trong
// publisher.logo của schema trên 143 bài — mà file đó CHƯA BAO GIỜ tồn tại,
// gọi ra 404. Kèm 18 tên ảnh blog bịa, cũng chưa từng có. Không ai thấy vì
// ảnh hỏng nằm giữa bài và logo thì chỉ máy tìm kiếm đọc.
//
// Hai chỗ dễ BÁO OAN đã xử:
//  1. components/*.html là MẢNH ghép — link bên trong tính theo trang chủ nhà,
//     không phải theo thư mục components/.
//  2. srcset tách bằng dấu phẩy, mà `data:image/svg+xml,%3Csvg…` cũng có phẩy
//     → phải loại data: TRƯỚC khi tách.
{
    const MIEN = "https://tramdungchill.vn/";
    const thieu = [];

    const giai = (tuTrang, duongDan) => {
        let d = String(duongDan).split("#")[0].split("?")[0].trim();
        if (!d) return null;
        if (/^data:/i.test(d)) return null;
        if (d.startsWith(MIEN)) d = "/" + d.slice(MIEN.length);
        else if (/^(https?:|\/\/|mailto:|tel:|javascript:)/i.test(d)) return null;
        const goc = tuTrang.startsWith("components/") ? "/" : "/" + path.posix.dirname(tuTrang);
        const ra = d.startsWith("/") ? d : path.posix.normalize(path.posix.join(goc, d));
        return ra.replace(/^\//, "");
    };

    for (const f of files) {
        const tu = rel(f);
        const s = fs.readFileSync(f, "utf8");

        for (const m of s.matchAll(/<(?:img|source)\b[^>]*\b(?:src|srcset)=["']([^"']+)["']/gi)) {
            if (/^\s*data:/i.test(m[1])) continue;
            for (const phan of m[1].split(",")) {
                const d = giai(tu, phan.trim().split(/\s+/)[0]);
                if (d && !fs.existsSync(path.join(ROOT, d))) thieu.push(tu + " → " + d);
            }
        }
        // Ảnh/logo khai trong schema cũng phải tải được, không thì rich result hỏng.
        for (const m of s.matchAll(/"(?:logo|image|contentUrl|thumbnailUrl)"\s*:\s*"([^"]+)"/g)) {
            const d = giai(tu, m[1]);
            if (d && /^assets\//.test(d) && !fs.existsSync(path.join(ROOT, d))) thieu.push(tu + " → " + d);
        }
    }

    const rieng = [...new Set(thieu.map((x) => x.split(" → ")[1]))];
    add("Mọi ảnh / logo trỏ tới file có thật", thieu.length === 0,
        thieu.length
            ? rieng.length + " file thiếu (" + rieng.slice(0, 4).join(", ") + ") · " + thieu.length + " chỗ gọi"
            : files.length + " trang · không chỗ nào gọi ảnh không tồn tại");
}

// ── R15. Danh sách link tĩnh trong blog.html phải khớp nguồn ─────────────
// Bối cảnh 31/07/2026: blog.html vẽ danh sách bài bằng JavaScript. Bot AI
// (GPTBot/ClaudeBot/PerplexityBot) KHÔNG chạy JS nên chỉ đọc được khối tĩnh
// giữa 2 mốc BLOG-LINKS. Khối đó đứng yên ở 13 bài trong khi nguồn đã có 19 —
// tức 6 bài mở index vô hình với bot, suốt nhiều đợt đăng bài.
//
// Vì sao KHÔNG lưới nào bắt được: khối tĩnh là bản CHÉP TAY của nguồn, mà lưới
// cũ chỉ soi trang ↔ sitemap. Cả hai đều đúng, chỉ bản chép là cũ. Đúng kiểu
// bẫy của R13b — phải soi NGUỒN, không soi bản dựng.
//
// Công cụ vá đã có sẵn: scripts/generate-blog-links.js. Mục này canh để không
// ai quên chạy nó (CI cũng đã gọi sẵn trong kiem-so-lieu.yml).
{
    const nguon = (() => {
        const src = fs.readFileSync(path.join(ROOT, "data", "blog-data-light.js"), "utf8");
        return new Function(src + '\n;return typeof BLOG_ARTICLES!=="undefined"?BLOG_ARTICLES:[];')();
    })();

    const html = fs.readFileSync(path.join(ROOT, "blog.html"), "utf8");
    const khoi = html.match(/<!-- BLOG-LINKS:START -->([\s\S]*?)<!-- BLOG-LINKS:END -->/);

    if (!khoi) {
        add("Danh sách blog tĩnh cho bot khớp nguồn", false,
            "KHÔNG thấy mốc BLOG-LINKS:START/END trong blog.html — bot AI không đọc được bài nào");
    } else {
        const trongKhoi = [...khoi[1].matchAll(/href="blog\/([^"]+)\.html"/g)].map((m) => m[1]);
        const idNguon = nguon.map((a) => a.id);

        const thieu = idNguon.filter((id) => !trongKhoi.includes(id));
        const thua = trongKhoi.filter((id) => !idNguon.includes(id));

        // Nguồn rỗng nghĩa là phép đọc hỏng, KHÔNG phải "mọi thứ khớp" — đó đúng
        // kiểu pass giả mà lưới số liệu từng dính hồi 28/07.
        const doDuoc = idNguon.length > 0;

        add("Danh sách blog tĩnh cho bot khớp nguồn", doDuoc && thieu.length === 0 && thua.length === 0,
            !doDuoc
                ? "đọc data/blog-data-light.js ra 0 bài — phép đọc hỏng, không kết luận được"
                : thieu.length || thua.length
                    ? "lệch: thiếu " + thieu.length + " (" + thieu.slice(0, 4).join(", ") + ")"
                      + (thua.length ? " · thừa " + thua.length + " (" + thua.slice(0, 4).join(", ") + ")" : "")
                      + " — chạy: node scripts/generate-blog-links.js"
                    : idNguon.length + " bài đang index đều có link tĩnh cho bot đọc");
    }
}

// ── R16. Không trang nào được khai quán CÓ bán combo / set cố định ───────
// Bối cảnh 31/07/2026: chủ quán sửa menu.html cho đúng — "quán gọi món lẻ,
// không bán combo hay set cố định" — nhưng SÁU trang khác đang mở index vẫn
// khai ngược lại. Nặng nhất là dip/team-building.html hỏi thẳng "Có combo
// riêng cho đoàn không?" rồi trả lời "Có combo cho nhóm 2, 4, 6 và trên 10
// khách" — nằm trong FAQPage schema, tức Google hiện thẳng ra kết quả tìm.
//
// 🔑 Đây là lần thứ hai vấp đúng một kiểu: sửa đúng cho MỘT trang rồi tưởng
// xong (y như vụ ngày-sửa-bị-kéo-lùi hôm 31/07). Mục này để lần sau máy nhắc.
//
// Chỗ dễ BÁO OAN đã xử:
//  1. Câu PHỦ ĐỊNH ("không bán combo", "không bắt gọi combo") là ĐÚNG — bỏ qua.
//  2. "combo" nghĩa "cách phối món" trong bài lẩu-nướng là cách nói bình thường
//     của tiếng Việt, và bài đó ghi rõ "giá lẻ từng món" ngay bên dưới ⇒ chỉ
//     bắt khi câu văn gắn combo với NHÓM NGƯỜI hoặc với chuyện RẺ HƠN gọi lẻ,
//     tức là đang bán một gói.
//  3. Trang noindex không xét (Google không đọc).
{
    const KHAI_CO_COMBO = [
        // "combo cho nhóm 4", "combo nhóm 4 người", "set cho đoàn"…
        /\b(?:combo|set)\s+(?:riêng\s+)?(?:cho\s+)?(?:nhóm|đoàn|gia đình|bàn)\b/i,
        // "menu combo", "combo view" — nghe như một mặt hàng quán bán
        /\bmenu\s+combo\b|\bcombo\s+view\b/i,
        // "tiết kiệm hơn gọi lẻ" — chỉ đúng khi có gói để so
        /combo[^.]{0,80}(?:tiết kiệm|rẻ hơn|lợi hơn)\s+(?:hơn\s+)?gọi lẻ/i,
        // "tuỳ combo" — hàm ý giá phụ thuộc gói
        /\btuỳ\s+combo\b|\btùy\s+combo\b/i,
    ];
    // Câu phủ định thì hợp lệ — phải loại TRƯỚC khi xét.
    const PHU_DINH = /không\s+(?:bán|có|bắt gọi|yêu cầu)\s+[^.]{0,40}combo|combo[^.]{0,30}(?:cố định)?\s*(?:—|-)?\s*bạn trả đúng/i;

    const pham = [];
    for (const f of files) {
        const tu = rel(f);
        const s = fs.readFileSync(f, "utf8");
        if (/<meta[^>]+name=["']robots["'][^>]*noindex/i.test(s)) continue;
        if (tu.startsWith("components/")) continue;

        // Xét theo từng CÂU để câu phủ định không che cho câu khai sai nằm cạnh.
        const chu = s.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<[^>]+>/g, " ");
        for (const cau of chu.split(/(?<=[.!?])\s+/)) {
            if (!/combo|\bset\b/i.test(cau)) continue;
            if (PHU_DINH.test(cau)) continue;
            if (KHAI_CO_COMBO.some((r) => r.test(cau))) {
                pham.push(tu + " → " + cau.trim().replace(/\s+/g, " ").slice(0, 90));
            }
        }
    }

    const trang = [...new Set(pham.map((x) => x.split(" → ")[0]))];
    add("Không trang nào khai quán bán combo / set cố định", pham.length === 0,
        pham.length
            ? trang.length + " trang khai sai (" + trang.slice(0, 3).join(", ") + ") · "
              + pham.length + " câu — quán gọi món lẻ, xem menu.html"
            : "trang đang cho Google đọc · không câu nào khai quán bán combo");
}

// ── R8k. Không gọi tuyến Đà Lạt – Trại Mát là "đường sắt răng cưa" ────────
// Rà E-E-A-T 13/09/2026 (checklist #209): 11 bài đang index ghi "đường sắt răng
// cưa Đà Lạt – Trại Mát", hai bài còn gắn link Wikipedia làm nguồn. Chính trang
// Wikipedia đó (và bản tiếng Anh) đặt các đoạn răng cưa ở quãng vượt đèo từ Sông
// Pha lên cao nguyên — tuyến gốc, đã ngừng khai thác. Đoạn 7 km Đà Lạt – Trại Mát
// còn chạy tàu KHÔNG phải đường răng cưa. Dẫn nguồn mà nguồn không nói điều đó
// còn hại hơn không dẫn: người đọc bấm vào kiểm là mất lòng tin cả bài.
// Câu kể lịch sử tuyến gốc ("từng có", "không phải đường răng cưa") thì hợp lệ.
{
    const NGUON = [...files, "data/translations.js", "llms.txt", "data/blog-seo.js", "data/blog-data.js"]
        .map((f) => path.resolve(ROOT, f)).filter((f) => fs.existsSync(f));
    const pham = [];
    for (const f of NGUON) {
        const chu = fs.readFileSync(f, "utf8").replace(/<!--[\s\S]*?-->/g, " ").replace(/<[^>]+>/g, " ");
        for (const cau of chu.split(/(?<=[.!?])\s+|\\n/)) {
            // "cog (rack) railway" lọt mẫu cũ suốt tới 14/09/2026 (bài EN train-view) → bắt cả dạng có ngoặc
            if (!/răng cưa|rack[ -]?rail|cog[ -]?rail|cog \(rack\)|rack \(cog\)/i.test(cau)) continue;
            if (/không phải|từng có|đã ngừng|tháo dỡ|not a rack|once had|formerly/i.test(cau)) continue;
            pham.push(rel(f) + " → " + cau.trim().replace(/\s+/g, " ").slice(0, 90));
        }
    }
    add("Không gọi tuyến Đà Lạt – Trại Mát là đường sắt răng cưa", pham.length === 0,
        pham.length ? pham.length + " câu: " + pham.slice(0, 2).join(" | ")
                    : "răng cưa là của tuyến gốc qua đèo, đoạn 7 km còn chạy thì không");
}

// ── R8l. KHÔNG dùng chữ "duy nhất" / "số một" — ở bất kỳ đâu ────────────
// Rà E-E-A-T 13/09/2026 (checklist #208): 17 bài index giới thiệu quán số 113 kế
// bên "cũng nhìn xuống thung lũng và ngắm được tàu" — có bài viết câu đó NGAY SAU
// câu "quán nướng duy nhất ngắm trọn 3 view". Tuyên bố độc quyền mà chính trang
// tự phủ nhận là nội dung thiếu tin cậy.
// Cùng ngày SẾP TUẤN CHỐT RỘNG HƠN: không dùng chữ "duy nhất" hay "số một" ở đâu
// cả — kể cả câu không tự xưng ("cách duy nhất", "tiêu chí số 1", "best-seller số 1",
// "#1 rated") và kể cả bài noindex (khách vẫn mở đọc được). Viết lại câu, đừng lách
// bằng từ đồng nghĩa: "độc nhất", "No.1", "top 1", "hạng 1" cũng bị chặn.
// Quét: mọi trang HTML (cả noindex) + alt/title/meta + JSON-LD + dữ liệu gốc sinh bài.
{
    const CAM = /duy nhất|độc nhất|số một|số 1(?!\d)|#1(?![\w-])|\btop ?1(?!\d)|hạng 1(?!\d)|\bno\.\s?1(?!\d)|number (?:one|1(?!\d))|chỉ có (?:ở|tại) (?:Trạm|quán)|only at Tram|one-of-a-kind|\bthe only\b/i;
    const NGUON = [...files, ...["data/translations.js", "llms.txt", "data/blog-seo.js", "data/blog-data.js"]
        .map((f) => path.join(ROOT, f))];
    const pham = [];
    for (const f of NGUON) {
        const tu = rel(f);
        let s = fs.readFileSync(f, "utf8");
        if (f.endsWith(".js")) s = s.replace(/\/\*[\s\S]*?\*\//g, " ").replace(/^\s*\/\/.*$/gm, " ");
        const thuocTinh = [...s.matchAll(/\s(?:alt|content|title)="([^"]*)"/g)].map((m) => m[1] + ".").join(" ");
        s = s.replace(/<!--[\s\S]*?-->/g, " ")
             .replace(/<script(?![^>]*ld\+json)[\s\S]*?<\/script>/gi, " ")
             .replace(/<style[\s\S]*?<\/style>/gi, " ")
             .replace(/<[^>]+>/g, " ") + " " + thuocTinh;
        for (const cau of s.split(/(?<=[.!?])\s+|\\n/)) {
            if (CAM.test(cau)) pham.push(tu + " → " + cau.trim().replace(/\s+/g, " ").slice(0, 90));
        }
    }
    add("Không dùng chữ \"duy nhất\" / \"số một\" (sếp cấm 13/09/2026)", pham.length === 0,
        pham.length ? pham.length + " câu: " + pham.slice(0, 2).join(" | ")
                    : "mọi trang (cả noindex) + dữ liệu gốc sạch");
}

// ── R8m. Nhắc Xóm Lèo thì phải nói rõ là quán cùng chủ ──────────────────
// Rà E-E-A-T 13/09/2026 (checklist #208): 17 bài giới thiệu Xóm Lèo (113 Huỳnh
// Tấn Phát) như quán hàng xóm để khách "tham khảo thêm / so thử", không nói đó là
// quán thứ hai của chính chủ — người đọc biết ra sẽ thấy bị dắt. Sếp Tuấn chốt
// 13/09/2026: GHI RÕ cùng chủ, chỉ trong câu chữ. KHÔNG khai alternateName/sameAs
// (hai hồ sơ Maps riêng, xem docs/digital-pr-outreach.md).
// Câu khách viết "ăn nhiều quán ở Xóm Lèo" là ĐỊA DANH, không có link → không xét.
// Trang dịch sẵn (21/10/2026): "cùng chủ" ở 6 thứ tiếng, và tiếng Trung/Nhật/Hàn/Thái hay đặt cụm đó TRƯỚC tên quán
// ("同一老板的姐妹店 Xóm Lèo") → trang dịch soi cả 80 ký tự đứng trước link.
{
    const CUNG_CHU = /cùng chủ|sister restaurant|same owner|同一老板|姐妹店|系列店|同じオーナー|같은 주인|자매 식당|побратим|т(?:от|ого) же владел|ในเครือ|เจ้าของเดียวกัน/i;
    const pham = [];
    for (const f of files) {
        const tu = rel(f);
        if (tu.startsWith("components/")) continue;
        const s = fs.readFileSync(f, "utf8");
        const laDich = require("./ngon-ngu").laTrangDich(tu);
        for (const m of s.matchAll(/<a\s[^>]*href="https?:\/\/(?:www\.)?xomleo\.vn[^"]*"[^>]*>[\s\S]*?<\/a>([^.<]{0,80})/gi)) {
            const truoc = laDich ? s.slice(Math.max(0, m.index - 300), m.index).replace(/<[^>]+>/g, "").slice(-80) : "";
            if (!CUNG_CHU.test(truoc + " " + m[1])) pham.push(tu + " → " + m[0].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").slice(0, 70));
        }
    }
    add("Nhắc Xóm Lèo thì nói rõ quán cùng chủ", pham.length === 0,
        pham.length ? pham.length + " chỗ: " + pham.slice(0, 2).join(" | ")
                    : "mọi link sang xomleo.vn đều kèm chữ \"cùng chủ\"");
}

// ── R8n. calc()/min()/max()/clamp() trong CSS đã nén phải còn dấu cách quanh + - ──
// 13/09/2026: minifyCSS trong bundle-js.js xoá cách quanh "+" trên toàn file
// (định nén bộ chọn "a + b"), biến calc(16px + env(...)) thành calc(16px+env(...))
// — biểu thức HỎNG. Không báo lỗi gì: trình duyệt lặng lẽ bỏ khai báo, nên chữ
// "Cuộn xuống" trên mobile bị căn giữa hero đè lên mô tả và nút "ảnh tiếp" của
// lightbox mất vị trí, suốt từ lúc có hai rule đó. Bản gốc css/style.css thì đúng,
// nên chỉ soi được ở file ĐÃ NÉN.
{
    const pham = [];
    const dist = path.join(ROOT, "dist");
    const fileCss = fs.existsSync(dist) ? fs.readdirSync(dist).filter((f) => f.endsWith(".css")) : [];
    let tong = 0;
    for (const f of fileCss) {
        const s = fs.readFileSync(path.join(dist, f), "utf8");
        for (const m of s.matchAll(/(?:calc|min|max|clamp)\(((?:[^()]|\((?:[^()]|\([^()]*\))*\))*)\)/g)) {
            tong++;
            const trong = m[1].replace(/var\(--[\w-]+/g, "V").replace(/env\([\w-]+/g, "E");
            if (/[^\s(,]\+|\+[^\s]/.test(trong) || /[\d%a-z)]-(?=[\d.(]|V|E)/i.test(trong)) pham.push(f + ": " + m[0].slice(0, 60));
        }
    }
    add("calc() trong CSS đã nén còn đủ dấu cách quanh + −", pham.length === 0,
        pham.length ? pham.length + " biểu thức hỏng: " + pham.slice(0, 3).join(" | ")
                    : tong + " biểu thức calc/min/max/clamp trong dist/*.css đều hợp lệ");
}

// ── R8o. CSS async không được kích transition lúc tải · FAB không dời bằng bottom ──
// 13/09/2026: PageSpeed mobile báo "100 phần tử ảnh động không được ghép". Đo CDP:
// lúc dist/style.min.css (tải async) về, ~280 transition tự chạy cùng lúc — 30 rule
// `transition: all` (thẻ ưu đãi, link nav, thẻ trải nghiệm…) trượt từ giá trị lúc
// chưa có CSS (padding 0, viền 0, cỡ chữ mặc định) sang giá trị thật trong 0,3–0,4s,
// tức padding/viền/cỡ chữ đổi từng khung hình = tính lại bố cục liên tục.
// Chữa: <style id="chan-transition"> tắt transition tới khi onload của link gắn class
// tdc-css sau 2 khung hình (CLAUDE.md bug #21). Trang nạp CSS đồng bộ không dính.
// Cùng đợt: FAB + nút lên đầu từng dời bằng `bottom` khi thanh đặt bàn hiện/ẩn — mỗi
// khung hình là một layout shift lúc khách cuộn (PageSpeed không cuộn nên không thấy).
{
    const pham = [];
    let soTrang = 0;
    for (const f of files) {
        const s = fs.readFileSync(f, "utf8");
        const link = (s.match(/<link\b[^>]*dist\/style\.min\.css[^>]*>/g) || []).find((l) => /media="print"/.test(l));
        if (!link) continue;
        soTrang++;
        const coChan = /<style id="chan-transition">[^<]*:root:not\(\.tdc-css\) \*[^<]*transition:none!important/.test(s);
        const coGo = /classList\.add\('tdc-css'\)/.test(link);
        if (!coChan || !coGo) pham.push(rel(f) + (coChan ? "" : " thiếu khối chặn") + (coGo ? "" : " · onload không gắn tdc-css"));
    }
    const css = fs.readFileSync(path.join(ROOT, "css", "style.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    const dayBottom = (css.match(/sticky-bar-active[^{]*\{[^}]*\bbottom\s*:/g) || []).length;
    if (dayBottom) pham.push("css/style.css: " + dayBottom + " rule sticky-bar-active còn đẩy nút bằng bottom");
    add("CSS async không kích transition lúc tải · FAB không dời bằng bottom", pham.length === 0 && soTrang > 0,
        pham.length ? pham.slice(0, 4).join(" | ")
                    : soTrang + " trang nạp CSS async đều chặn transition · FAB/nút lên đầu dời bằng translate");
}

// ── R8p. Ảnh có srcset (kể cả data-srcset lazy) phải khai sizes ──────────────
// Thiếu sizes thì trình duyệt coi ảnh rộng 100vw → vẫn chọn bản to, srcset thành vô
// ích. Kèm chặn ảnh gallery lazy quay về JPG 1200px (PageSpeed 13/09/2026: gallery-1.jpg
// 153 KB hiện ở 372px; nay WebP 480/800/1200 do scripts/tao-anh-webp.js sinh).
{
    const pham = [];
    let tong = 0;
    for (const f of files) {
        const s = fs.readFileSync(f, "utf8");
        for (const m of s.matchAll(/<(?:img|source)\b[^>]*\b(?:data-)?srcset=["'][^"']*\d+w[^"']*["'][^>]*>/gi)) {
            tong++;
            if (!/\bsizes=/.test(m[0])) pham.push(rel(f) + ": " + m[0].slice(0, 70));
        }
        for (const m of s.matchAll(/<img\b[^>]*\bdata-src="[^"]*gallery-\d+\.jpg"/gi)) pham.push(rel(f) + ": ảnh gallery lazy còn trỏ JPG");
    }
    add("Ảnh srcset có sizes · gallery lazy dùng WebP", pham.length === 0,
        pham.length ? pham.length + " chỗ: " + pham.slice(0, 3).join(" | ")
                    : tong + " thẻ ảnh srcset đều khai sizes");
}

// ── R8q. Dựng chữ nhanh (tắt kerning + ligature) ở style.css VÀ critical CSS ──
// 13/09/2026: TBT mobile của trang gần hết là tính bố cục toàn trang lúc CSS async về và lúc
// phông về; phần nặng là dựng chữ. Lighthouse A/B 2 đợt × 3 lượt: text-rendering:optimizeSpeed +
// font-kerning:none + font-variant-ligatures:none bớt ~20% Style&Layout, TBT −24–25%, FCP/LCP
// không đổi, giao diện gần như y hệt (CLAUDE.md bug #24). Critical CSS PHẢI có cùng rule: thiếu
// thì lúc CSS về, chữ đang vẽ bằng phông lót bị dựng lại không kerning → lệch vài px → có thể
// đổi chỗ xuống dòng → layout shift. button/input/select/textarea khai riêng vì trình duyệt
// đặt `font:` viết tắt cho chúng, làm kerning bật lại thay vì kế thừa từ html.
{
    const pham = [];
    const RULE = /html,button,input,select,textarea\{text-rendering:optimizeSpeed;font-kerning:none;font-variant-ligatures:none;?\}/;
    const css = fs.readFileSync(path.join(ROOT, "css", "style.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, "");
    if (!RULE.test(css)) pham.push("css/style.css thiếu rule dựng chữ nhanh");
    let soTrang = 0;
    for (const f of files) {
        const s = fs.readFileSync(f, "utf8");
        const crit = (s.match(/<style>[\s\S]*?<\/style>/) || [""])[0];
        if (!/Fallback/.test(crit)) continue;          // chỉ trang có critical CSS phông lót
        soTrang++;
        if (!RULE.test(crit)) pham.push(rel(f) + " critical CSS thiếu rule dựng chữ nhanh");
    }
    add("Dựng chữ nhanh (tắt kerning/ligature) khớp style.css ↔ critical CSS", pham.length === 0 && soTrang > 0,
        pham.length ? pham.slice(0, 4).join(" | ")
                    : "style.css + " + soTrang + " trang có critical CSS đều khai cùng rule");
}

// ── R8r. Nội dung AEO: không tự mâu thuẫn với dữ kiện chuẩn (checklist #25, 14/09/2026) ──
// Rà Content AEO (mục 214–223) thấy cùng một dữ kiện được ghi nhiều kiểu trái nhau giữa trang chủ,
// trang dịp, llms.txt và blog. AI trích đoạn nào thì trả lời khách theo đoạn đó:
//  - Tết: facts.json + 4 trang dịp + llms.txt ghi "giữ nguyên giá kể cả Tết", 5 bài blog ghi phụ thu
//    10% Mùng 2–8 Âm lịch. Sếp Tuấn chốt 14/09/2026: CÓ phụ thu 10% Mùng 2–8 (menu-data.js đúng).
//  - Hoàng hôn: "hoàng hôn từ 15:00", "quán khác mở 16–17h nên bỏ lỡ hoàng hôn". Tính theo toạ độ
//    quán (thuật toán NOAA): mặt trời lặn 17:18 (giữa tháng 11) → 18:15 (tháng 7). 15:00 là giờ MỞ CỬA.
//  - Lịch tàu: "cứ khoảng một tiếng một chuyến" ngay trên bảng chỉ có 2 chuyến chiều; llms.txt ghi
//    14:30/15:30/16:30/17:30; bài EN ghi 2:30–5:30 PM; 30 bài noindex ghi tàu "khoảng 18h". Nguồn giờ
//    tàu của site là dip/san-tau-da-lat.html: hằng ngày ~16:30·17:15; T6–CN thêm ~18:35·19:20;
//    ~20:40·21:25 không cố định.
//  - "7.060 lượt đánh giá 5 sao" (thật là điểm TB 4,8); "13 triệu người" (thật là lượt xem);
//    "rated by 7,060 guests" (lượt đánh giá ≠ số khách); "50+ món signature" khi menu có 44 món ăn.
//  - "Mang theo nước cho tiết kiệm" — menu in ghi rõ không nhận đồ ăn/thức uống mang từ ngoài vào.
// Mẫu viết theo đúng các câu SAI đã gặp. Câu đúng có chung từ khoá ("không phụ thu Valentine hay đêm
// 24/12. Riêng Tết Nguyên đán, từ Mùng 2…") phải lọt qua — đừng nới mẫu thành bắt cả chữ "Tết".
const CAU_AEO = (() => {
    const NGUON = [...files, ...["data/translations.js", "llms.txt", "data/blog-seo.js", "data/blog-data.js"]
        .map((f) => path.join(ROOT, f))];
    const out = [];
    for (const f of NGUON) {
        let s = fs.readFileSync(f, "utf8");
        if (f.endsWith(".js")) s = s.replace(/\/\*[\s\S]*?\*\//g, " ").replace(/^\s*\/\/.*$/gm, " ");
        s = s.replace(/<!--[\s\S]*?-->/g, " ")
             .replace(/<script(?![^>]*ld\+json)[\s\S]*?<\/script>/gi, " ")
             .replace(/<style[\s\S]*?<\/style>/gi, " ")
             .replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ");
        for (const cau of s.split(/(?<=[.!?])\s+|\\n|\n/)) {
            const c = cau.replace(/\s+/g, " ").trim();
            if (c) out.push({ tu: rel(f), c });
        }
    }
    return out;
})();
{
    const SAI = [
        ["Tết giữ nguyên giá", (c) => /\bTết\b|\bTet\b/.test(c) && /giữ nguyên|không phụ thu|không tăng giá|no (?:holiday )?surcharge|same price/i.test(c) && !/Mùng 2|2nd[–-]8th|10%/i.test(c)],
        ["phụ thu Tết thiếu điều kiện Mùng 2–8", (c) => /phụ thu[^.]{0,25}10%|10% surcharge/i.test(c) && !/Mùng 2|2nd(?:[–-]| to (?:the )?)8th/i.test(c)],
        ["hoàng hôn lúc 15h", (c) => /hoàng hôn[^.]{0,15}\b(?:từ|lúc|bắt đầu)\s*(?:~|khoảng )?15(?::00|h)(?![0-9])|sunset (?:from|at) (?:~|around )?(?:3(?::00)? ?PM|15:00)|15:00[^.]{0,12}bắt đầu hoàng hôn|From ~?15:00 \| Golden sunset/i.test(c)],
        // "mẹo xếp giờ để khỏi bỏ lỡ hoàng hôn" là lời khuyên bình thường — chỉ bắt khi đem quán khác ra so
        ["so giờ mở cửa với quán khác", (c) => /sớm nhất khu|earliest on Huynh/i.test(c)
                                             || (/bỏ lỡ (?:khung )?hoàng hôn|miss the (?:best )?golden hour/i.test(c) && /quán cùng khu|quán khác|nearby restaurants|mở 16/i.test(c))],
        ["lịch tàu sai", (c) => /cứ khoảng một tiếng lại có một chuyến|one train (?:passes )?(?:by )?every hour|14:30, 15:30, 16:30, 17:30|2:30 PM · 3:30 PM|(?:4:30 and 5:30|16:30 and 17:30) departures|đón tàu đầu|first train rolls in/i.test(c)
                                || (/tàu|train/i.test(c) && /(?:khoảng|tầm|chừng|~)\s?18h(?![0-9h])|~?17:30\s*[–-]\s*18:30/.test(c))],
        // Sếp Tuấn chốt 14/09/2026 (sau lượt sửa đầu): CHỈ ghi khung tàu 16:30–21:25, bỏ giờ từng chuyến và điều kiện
        // theo ngày; hoàng hôn từ khoảng 16:30 (số tự tính theo toạ độ 17:18–18:15 không trừ đồi che nắng → bỏ).
        ["ghi giờ từng chuyến tàu (sếp chỉ cho ghi khung 16:30–21:25)", (c) => /tàu|train|chuyến|runs?\b|pass/i.test(c)
                                && /\b(?:17:15|17h15|18:35|18h35|19:20|19h20|20:40|20h40|5:15 PM|6:35 PM|7:20 PM|8:40 PM)\b|\bDL\d{1,2}\b/.test(c)],
        ["giờ mặt trời lặn tự tính (sếp chốt hoàng hôn từ khoảng 16:30)", (c) => /17[:h]20\s*[–-]\s*18[:h]15|5:20 PM \(November|sunset (?:falls )?around 17:20|mặt trời lặn khoảng 17/i.test(c)],
        ["số đánh giá / lượt xem bị đọc sai nghĩa", (c) => /đánh giá\s*5 sao trên Google|reviews\s*5 stars on Google|by over [0-9.,]+ guests|từ hơn [0-9.,]+ khách\b|13 triệu người|13 million people/i.test(c)],
        ["số món / món signature khai sai", (c) => /\b50\+?\s*Món signature|\b50\+?\s*Signature dishes|(?:khoảng|~)\s?81 món|around 73 (?:items|dishes)/i.test(c)],
        ["khuyên mang đồ ăn/uống từ ngoài vào", (c) => /mang theo nước|mang đồ (?:ăn|uống)|bring (?:your own|outside) (?:drinks|food)/i.test(c) && /tiết kiệm|quán|Trạm|restaurant/i.test(c) && !/không nhận|không được mang|not allowed/i.test(c)],
        // Sếp Tuấn chốt 23/09/2026: hoa của quán là hoa NHỰA, và không setup nào (cầu hôn / sinh nhật / kỷ niệm)
        // có nến. Trước đó ~70 câu hứa "hoa tươi, nến", trang cầu hôn còn hứa "bó hoa hồng tươi" + "hàng nến".
        // "Thổi nến" là nến trên bánh kem của khách → bỏ ra trước khi soi. Câu về hoa ngoài quán (lễ hội hoa,
        // hoa khô làm quà, "than hoa tươi") không có chữ setup/trang trí nên tự lọt qua.
        ["setup hứa hoa tươi / nến / hoa hồng (hoa là hoa nhựa, không có nến)", (c) => {
            const k = c.replace(/thổi nến|blow(?:ing)? out (?:the )?candles/gi, "");
            return /setup|trang trí|bàn tiệc|decorat/i.test(k)
                && /hoa tươi|fresh flowers?|\bnến\b|candles?|hoa hồng|bông hồng|\broses?\b/i.test(k);
        }],
    ];
    const pham = [];
    for (const { tu, c } of CAU_AEO) for (const [ten, f] of SAI) if (f(c)) pham.push(ten + ": " + tu + " → " + c.slice(0, 80));
    add("Nội dung AEO không tự mâu thuẫn dữ kiện chuẩn (Tết · hoàng hôn · lịch tàu · cách ghi số)", pham.length === 0,
        pham.length ? pham.length + " câu: " + pham.slice(0, 3).join(" | ")
                    : CAU_AEO.length + " câu (mọi trang + bản dịch + llms.txt + dữ liệu blog) · " + SAI.length + " kiểu câu sai đã gặp đều sạch");
}

// ── R8s. Câu khẳng định phải kèm điều kiện + ngày đọc số (checklist #25 mục 217, 221, 222) ──
// (a) "Xác nhận qua Zalo trong 15 phút" ở 32 chỗ không kèm điều kiện, đặt bàn lúc 1h sáng cũng hứa
//     15 phút. Sếp chốt 14/09/2026: chỉ trong giờ mở cửa 15:00–23:00. Nhãn ngắn (< 45 ký tự, vd thanh
//     "Setup miễn phí • Phản hồi 15 phút") được miễn vì không đủ chỗ — câu đầy đủ thì phải có.
// (b) Số đánh giá kèm "(số đọc ngày dd/mm/yyyy)" / "(as of D Mon YYYY)" phải trùng
//     facts.json ngayDocSoDanhGia. Đổi số bằng normalize-review-count.js <số> <YYYY-MM-DD> để đổi luôn ngày.
{
    const facts = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "facts.json"), "utf8"));
    const d = facts.ngayDocSoDanhGia || "";
    const THANG = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const vn = d.split("-").reverse().join("/");
    const en = d ? (+d.slice(8)) + " " + THANG[+d.slice(5, 7) - 1] + " " + d.slice(0, 4) : "";
    const pham = [];
    let so15 = 0, soNgay = 0;
    for (const { tu, c } of CAU_AEO) {
        // Dòng translations.js mang theo tên khoá ('sticky.sub': '…') — bỏ đi rồi mới đếm độ dài nhãn
        const chu = c.replace(/^'[\w.]+':\s*'/, "").replace(/',?$/, "");
        if (/15 phút|15 minutes/i.test(chu) && /xác nhận|phản hồi|confirm|liên hệ|báo giá/i.test(chu) && chu.length >= 45) {
            so15++;
            if (!/giờ mở cửa|opening hours/i.test(c)) pham.push("15 phút thiếu điều kiện: " + tu + " → " + c.slice(0, 70));
        }
        for (const m of c.matchAll(/số đọc ngày (\d{2}\/\d{2}\/\d{4})|as of (\d{1,2} [A-Z][a-z]{2} \d{4})/g)) {
            soNgay++;
            if ((m[1] && m[1] !== vn) || (m[2] && m[2] !== en)) pham.push("ngày đọc số lệch facts.json (" + d + "): " + tu + " → " + m[0]);
        }
    }
    if (!d) pham.push("data/facts.json thiếu ngayDocSoDanhGia");
    add("Câu khẳng định kèm điều kiện (xác nhận 15 phút · ngày đọc số đánh giá)", pham.length === 0,
        pham.length ? pham.length + " chỗ: " + pham.slice(0, 3).join(" | ")
                    : so15 + " câu hứa 15 phút đều ghi giờ mở cửa · " + soNgay + " chỗ ghi ngày đọc số đều khớp " + d);
}

// ── R8t. Phông tự chứa mang vân tay ?v= khớp file thật, ở MỌI chỗ gọi ──────
// 14/09/2026 (CLAUDE.md bug #27): chuẩn bị cho bộ nhớ đệm dài (Google đòi >= 30 ngày).
// cat-phong.js viết lại phông mà tên file không đổi → thiếu vân tay thì khách cũ giữ bản
// phông thiếu glyph. Preload và url() trong CSS phải CÙNG ?v=, lệch là tải phông hai lần.
// Template bài blog cố ý không mang ?v= (generate-blog-pages.js gắn lúc sinh bài) nên bỏ qua.
{
    const pham = [];
    let tong = 0;
    const PHONG = path.join(ROOT, "assets", "fonts");
    const bam = {};
    const md5 = (ten) => {
        if (!(ten in bam)) {
            try { bam[ten] = require("crypto").createHash("md5").update(fs.readFileSync(path.join(PHONG, ten))).digest("hex").slice(0, 8); }
            catch (e) { bam[ten] = null; }
        }
        return bam[ten];
    };
    const nguon = files.filter((f) => !/^templates\//.test(rel(f)));
    const distDir = path.join(ROOT, "dist");
    if (fs.existsSync(distDir)) for (const f of fs.readdirSync(distDir)) if (f.endsWith(".css")) nguon.push(path.join(distDir, f));
    for (const f of nguon) {
        const s = fs.readFileSync(f, "utf8");
        for (const m of s.matchAll(/assets\/fonts\/([A-Za-z0-9._-]+\.woff2)(\?v=([a-f0-9]+))?/g)) {
            tong++;
            const dung = md5(m[1]);
            if (!dung) continue;                       // file thiếu: R14 lo
            if (m[3] !== dung) pham.push(rel(f) + ": " + m[1] + (m[3] ? " ?v=" + m[3] + " ≠ " + dung : " thiếu ?v="));
        }
    }
    add("Phông mang vân tay ?v= khớp file thật (preload + CSS)", pham.length === 0 && tong > 0,
        pham.length ? pham.length + " chỗ: " + pham.slice(0, 3).join(" | ")
                    : tong + " chỗ gọi phông đều đúng vân tay");
}

// ── R8u. Đo khách thật (RUM): chỉ nạp SAU pixel, vân tay khớp, chỉ gửi GA4 ────
// 15/09/2026 (checklist #13 mục 103, js/do-khach-that.js). Ba cách hỏng lặng lẽ:
//  (a) chỗ giữ chỗ trong lazy-tracking.min.js không được bundle-js điền → không đo gì cả,
//      hoặc vân tay lệch file thật → service worker (cache-first) giữ bản cũ mãi;
//  (b) ai đó "cho gọn" gắn thẳng <script src=do-khach-that> vào trang → chạy lúc tải,
//      đè lên LCP/TBT mà cả đợt 13–14/09 mới kéo xuống;
//  (c) bỏ send_to → mỗi lượt xem bắn 4 sự kiện sang cả Google Ads AW-18038463990.
{
    const pham = [];
    const distRum = path.join(ROOT, "dist", "do-khach-that.min.js");
    const distLazy = path.join(ROOT, "dist", "lazy-tracking.min.js");
    if (!fs.existsSync(distRum)) {
        pham.push("thiếu dist/do-khach-that.min.js — chạy node scripts/bundle-js.js");
    } else {
        const s = fs.readFileSync(distRum, "utf8");
        if (!/var webVitals=/.test(s)) pham.push("bundle không có thư viện web-vitals");
        if (!/send_to:\s*'G-2VFBZDY6CD'/.test(s)) pham.push("sự kiện không khoá send_to vào GA4");
        for (const ham of ["onLCP", "onINP", "onCLS"]) {
            if (!new RegExp("wv\\." + ham + "\\(gui\\)").test(s)) pham.push("không gọi " + ham);
        }
        const dung = require("crypto").createHash("md5").update(fs.readFileSync(distRum)).digest("hex").slice(0, 8);
        const lazy = fs.existsSync(distLazy) ? fs.readFileSync(distLazy, "utf8") : "";
        const m = lazy.match(/'do-khach-that\.min\.js\?v=([a-f0-9]{8})'/);
        if (!m) pham.push("dist/lazy-tracking.min.js không nạp do-khach-that (chỗ giữ chỗ chưa được điền)");
        else if (m[1] !== dung) pham.push("lazy-tracking gọi ?v=" + m[1] + " ≠ vân tay thật " + dung);
    }
    for (const f of files.concat(path.join(ROOT, "templates", "blog-post.html"))) {
        if (fs.existsSync(f) && /<script[^>]*do-khach-that/.test(fs.readFileSync(f, "utf8"))) {
            pham.push(rel(f) + " nạp do-khach-that ngay lúc tải trang");
        }
    }
    add("Đo khách thật (RUM) nạp sau pixel, vân tay khớp, chỉ gửi GA4", pham.length === 0,
        pham.length ? pham.slice(0, 3).join(" | ")
                    : "lazy-tracking chèn do-khach-that.min.js sau khi bật pixel · 0 trang nạp thẳng");
}

// ── R19. Meta description (checklist #09 mục 54–62, 15/09/2026) ─────────────
// Mỗi URL trong sitemap: đúng 1 thẻ, 110–160 ký tự, không cắt cụt bằng "..."/"…" ở cuối, không trùng
// nguyên title, không trùng mô tả URL khác. Bài blog lấy "metaDescription" trong blog-seo.js; thiếu thì
// generator cắt excerpt ở 160 ký tự kèm "..." — đúng lỗi 7/18 bài index từng dính (Google hiện mô tả
// đứt giữa câu). Viết bài index mới có excerpt > 160 ký tự thì PHẢI kèm metaDescription.
{
    const pham = [];
    const loc = [...fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    const giai = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
    const chuan = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
    const daGap = new Map();
    for (const u of loc) {
        let f = u.replace("https://tramdungchill.vn/", "");
        if (f === "" || f.endsWith("/")) f += "index.html";
        // URL sitemap hỏng hình dạng (trỏ thư mục / không có file) đã do R26 báo — ở đây
        // bỏ qua để luật còn in được kết quả, thay vì ném EISDIR làm tắt cả bộ kiểm.
        if (!fs.existsSync(path.join(ROOT, f)) || !fs.statSync(path.join(ROOT, f)).isFile()) continue;
        const s = fs.readFileSync(path.join(ROOT, f), "utf8").replace(/<!--[\s\S]*?-->/g, "");
        const the = [...s.matchAll(/<meta\s+name="description"\s+content="([^"]*)"/gi)];
        if (the.length !== 1) { pham.push(f + ": " + the.length + " thẻ description"); continue; }
        const d = giai(the[0][1]).trim();
        const n = [...d].length;
        // Trang dịch (21/10/2026): chữ Hán/Hàn rộng gấp đôi chữ Latin trên kết quả tìm kiếm → khung ngắn hơn
        const ngonNgu = ((s.match(/<html[^>]*\blang="([^"]+)"/) || [])[1] || "vi").toLowerCase().split("-")[0];
        const [toiThieu, toiDa] = { zh: [35, 90], ja: [35, 90], ko: [45, 110], th: [60, 160], en: [90, 160], ru: [90, 170] }[ngonNgu] || [110, 160];
        if (n < toiThieu || n > toiDa) pham.push(f + ": " + n + " ký tự (" + ngonNgu + ": " + toiThieu + "–" + toiDa + ")");
        if (/(\.\.\.|…)$/.test(d)) pham.push(f + ": mô tả bị cắt cụt");
        const t = giai((s.match(/<title>([^<]*)<\/title>/) || ["", ""])[1]);
        if (chuan(d) === chuan(t)) pham.push(f + ": mô tả trùng title");
        const k = ngonNgu + "|" + chuan(d);   // so trùng trong CÙNG thứ tiếng
        if (daGap.has(k)) pham.push(f + ": trùng mô tả với " + daGap.get(k)); else daGap.set(k, f);
    }
    add("Meta description: đủ, 110–160 ký tự, không cắt cụt, không trùng title / trang khác", pham.length === 0,
        pham.length ? pham.slice(0, 4).join(" | ") : loc.length + " URL sitemap đều đạt");
}

// ── R20. Heading ngoài dàn bài chính (checklist #10 mục 66, 70, 71, 73 — 15/09/2026) ──
// (a) footer + khối "Bài viết liên quan" KHÔNG chứa h1–h6. Hai vùng này lặp trên mọi trang: trước đó
//     4 nhãn footer là h3/h4 và 3 tiêu đề thẻ bài liên quan là h3 không có nội dung bên dưới — nối đuôi
//     dàn bài của section cuối ("Liên hệ" thành mục con của "Đặt bàn"). Nay là <p>, kiểu chữ giữ nguyên.
// (b) không heading rỗng (không chữ, không aria-label, không ảnh có alt).
// (c) id không trùng trong một trang (bỏ vùng <noscript>); mục lục bài blog trỏ đúng id có thật.
{
    const pham = [];
    let soTrang = 0;
    for (const f of files) {
        const s = fs.readFileSync(f, "utf8").replace(/<!--[\s\S]*?-->/g, "");
        const than = s.replace(/<script\b[\s\S]*?<\/script>/gi, "").replace(/<style\b[\s\S]*?<\/style>/gi, "");
        soTrang++;
        // Riêng khối bài liên quan: h2 "Bài viết liên quan" của section là đúng — chỉ cấm heading TRONG từng thẻ.
        for (const m of than.matchAll(/<footer class="footer"[\s\S]*?<\/footer>|<a [^>]*class="blog-related-card"[\s\S]*?<\/a>/gi)) {
            if (/<h[1-6][\s>]/i.test(m[0])) { pham.push(rel(f) + ": heading trong " + (m[0].startsWith("<footer") ? "footer" : "thẻ bài liên quan")); break; }
        }
        for (const m of than.matchAll(/<h([1-6])\b([^>]*)>([\s\S]*?)<\/h\1>/gi)) {
            const chu = m[3].replace(/<[^>]+>/g, "").replace(/&nbsp;|\s/g, "");
            if (!chu && !/aria-label="[^"]+"/.test(m[2]) && !/<img[^>]*alt="[^"]+"/.test(m[3])) pham.push(rel(f) + ": h" + m[1] + " rỗng");
        }
        const dem = {};
        for (const m of than.replace(/<noscript\b[\s\S]*?<\/noscript>/gi, "").matchAll(/(?:^|[\s"'])id="([^"]+)"/g)) dem[m[1]] = (dem[m[1]] || 0) + 1;
        const trung = Object.keys(dem).filter((k) => dem[k] > 1);
        if (trung.length) pham.push(rel(f) + ": id trùng " + trung.slice(0, 3).join(","));
        const coId = new Set([...s.matchAll(/(?:^|[\s"'])(?:id|name)="([^"]+)"/g)].map((m) => m[1]));
        const toc = (than.match(/<nav[^>]*class="toc"[\s\S]*?<\/nav>/i) || [""])[0];
        for (const m of toc.matchAll(/href="#([^"]+)"/g)) if (!coId.has(decodeURIComponent(m[1]))) pham.push(rel(f) + ": mục lục trỏ #" + m[1] + " không có");
    }
    add("Heading: footer/bài liên quan không dùng h1–h6 · không heading rỗng · id không trùng · mục lục đúng đích", pham.length === 0,
        pham.length ? pham.length + " chỗ: " + pham.slice(0, 4).join(" | ") : soTrang + " trang đạt");
}

// ── R21. Ảnh (checklist #11 mục 74–80, 15/09/2026) ──────────────────────────
// (a) mọi <img> có thuộc tính alt (ảnh trang trí dùng alt=""), không có src="" rỗng;
// (b) hero 4 trang dịp là <img fetchpriority="high"> thật — Google không lập chỉ mục ảnh nền CSS, trước
//     đó 3/4 trang dịp không có tấm ảnh nào tìm được qua Google Images;
// (c) ảnh LCP không lazy: hero bài blog mang fetchpriority="high"; 2 thẻ bài đầu trang tác giả không lazy
//     (bản trước lazy đúng ảnh LCP);
// (d) thẻ bài liên quan có srcset + sizes (bản trước tải ảnh 1200px cho ô 317px);
// (e) tên file ảnh chữ thường nối gạch ngang — không chữ hoa, dấu cách, gạch dưới, IMG_/DSC_/screenshot.
{
    const pham = [];
    let soAnh = 0;
    for (const f of files) {
        const s = fs.readFileSync(f, "utf8").replace(/<!--[\s\S]*?-->/g, "");
        for (const m of s.matchAll(/<img\b[^>]*>/gi)) {
            soAnh++;
            if (!/\salt=/.test(m[0])) pham.push(rel(f) + ": img thiếu alt " + m[0].slice(0, 60));
            if (/\ssrc=""/.test(m[0])) pham.push(rel(f) + ": img src rỗng");
        }
        if (/^dip\//.test(rel(f))) {
            if (/<section class="dip-hero"[^>]*background-image/i.test(s)) pham.push(rel(f) + ": hero dịp quay về nền CSS");
            if (!/<section class="dip-hero"[^>]*>\s*<img class="dip-hero-anh"[^>]*fetchpriority="high"/.test(s)) pham.push(rel(f) + ": hero dịp thiếu <img fetchpriority=high>");
        }
        if (/^blog\//.test(rel(f))) {
            for (const m of s.matchAll(/<a [^>]*class="blog-related-card"[^>]*>\s*<img\b[^>]*>/gi)) {
                if (!/\ssrcset=/.test(m[0]) || !/\ssizes=/.test(m[0])) { pham.push(rel(f) + ": ảnh bài liên quan thiếu srcset/sizes"); break; }
            }
        }
    }
    const tpl = fs.readFileSync(path.join(ROOT, "templates", "blog-post.html"), "utf8");
    if (!/<img src="\.\.\/\{\{IMAGE\}\}"[^>]*fetchpriority="high"/.test(tpl)) pham.push("templates/blog-post.html: ảnh hero bài (LCP) thiếu fetchpriority=high");
    const thuMucTacGia = path.join(ROOT, "tac-gia");
    for (const t of (fs.existsSync(thuMucTacGia) ? fs.readdirSync(thuMucTacGia) : []).filter((x) => x.endsWith(".html"))) {
        const dau = [...fs.readFileSync(path.join(ROOT, "tac-gia", t), "utf8").matchAll(/<div class="blog-card-img"><img\b[^>]*>/g)].slice(0, 2);
        if (dau.some((m) => /loading="lazy"/.test(m[0]))) pham.push("tac-gia/" + t + ": thẻ bài đầu (ảnh LCP) đang lazy");
    }
    const tenSai = [];
    (function duyet(d) {
        for (const e of fs.readdirSync(d, { withFileTypes: true })) {
            if (e.isDirectory()) { if (!/^(_goc|fonts)$/.test(e.name)) duyet(path.join(d, e.name)); }
            else if (/\.(jpe?g|png|webp|avif|gif|svg)$/i.test(e.name)
                && (!/^[a-z0-9]+(?:-[a-z0-9]+)*\.[a-z]+$/.test(e.name) || /^(img|dsc|dcim|screenshot|untitled)\d/i.test(e.name.replace(/-/g, "")))) tenSai.push(e.name);
        }
    })(path.join(ROOT, "assets"));
    if (tenSai.length) pham.push("tên file ảnh sai quy ước: " + tenSai.slice(0, 4).join(", "));
    add("Ảnh: đủ alt · hero dịp là <img> · ảnh LCP không lazy · bài liên quan có srcset · tên file chuẩn", pham.length === 0,
        pham.length ? pham.length + " chỗ: " + pham.slice(0, 4).join(" | ") : soAnh + " thẻ img đạt");
}

// ── R22. Ảnh chia sẻ ngang + ảnh bài nhiều tỉ lệ (checklist #11 mục 82, 15/09/2026) ──
// (a) og:image của mọi URL sitemap là ảnh NGANG ~1,91:1, file có thật, og:image:width/height khớp cỡ file,
//     twitter:image (nếu có) trùng og:image. Trước đó 5 trang dùng hero-sunset.jpg DỌC 1200×1802 — Facebook/Zalo
//     cắt giữa ảnh còn mảng trời — mà index/menu/blog còn khai 1200×630.
// (b) BlogPosting của bài index khai image là mảng 3 tỉ lệ 16:9 · 4:3 · 1:1, mỗi ảnh ≥ 50.000 điểm ảnh (tài liệu
//     Article của Google). Thêm bài index mới: đưa ảnh đại diện vào bảng ANH của scripts/tao-anh-chia-se.js.
{
    const { kichThuocAnh } = require("./kich-thuoc-anh.js");
    const MIEN = "https://tramdungchill.vn/";
    const pham = [];
    const loc = [...fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    let soBai = 0;
    for (const u of loc) {
        let f = u.replace(MIEN, "");
        if (f === "" || f.endsWith("/")) f += "index.html";
        // URL sitemap hỏng hình dạng (trỏ thư mục / không có file) đã do R26 báo — ở đây
        // bỏ qua để luật còn in được kết quả, thay vì ném EISDIR làm tắt cả bộ kiểm.
        if (!fs.existsSync(path.join(ROOT, f)) || !fs.statSync(path.join(ROOT, f)).isFile()) continue;
        const s = fs.readFileSync(path.join(ROOT, f), "utf8");
        const og = (s.match(/<meta property="og:image" content="([^"]+)"/) || [])[1];
        if (!og || !og.startsWith(MIEN)) { pham.push(f + ": thiếu og:image"); continue; }
        const kt = kichThuocAnh(path.join(ROOT, og.slice(MIEN.length)));
        if (!kt) { pham.push(f + ": og:image không đọc được " + og.slice(MIEN.length)); continue; }
        const r = kt.w / kt.h;
        if (r < 1.85 || r > 1.95) pham.push(f + ": og:image tỉ lệ " + r.toFixed(2) + " (" + kt.w + "×" + kt.h + ") — cần ảnh ngang ~1,91:1");
        const w = (s.match(/<meta property="og:image:width" content="(\d+)"/) || [])[1];
        const h = (s.match(/<meta property="og:image:height" content="(\d+)"/) || [])[1];
        if (Number(w) !== kt.w || Number(h) !== kt.h) pham.push(f + ": og:image:width/height " + w + "×" + h + " ≠ file " + kt.w + "×" + kt.h);
        const tw = (s.match(/<meta name="twitter:image" content="([^"]+)"/) || [])[1];
        if (tw && tw !== og) pham.push(f + ": twitter:image khác og:image");
        if (!/^blog\//.test(f)) continue;
        for (const m of s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
            let j;
            try { j = JSON.parse(m[1]); } catch (e) { continue; }
            if (j["@type"] !== "BlogPosting") continue;
            soBai++;
            const anh = [].concat(j.image || []);
            const kts = anh.map((a) => kichThuocAnh(path.join(ROOT, String(a).replace(MIEN, ""))));
            const can = [16 / 9, 4 / 3, 1];
            if (anh.length !== 3 || kts.some((k, i) => !k || Math.abs(k.w / k.h - can[i]) > 0.02)) {
                pham.push(f + ": BlogPosting.image chưa đủ 3 tỉ lệ 16:9 · 4:3 · 1:1");
            } else if (kts.some((k) => k.w * k.h < 50000)) {
                pham.push(f + ": BlogPosting.image có ảnh dưới 50.000 điểm ảnh");
            }
        }
    }
    add("Ảnh chia sẻ ngang 1,91:1 khai đúng cỡ · ảnh bài index đủ 3 tỉ lệ 16:9/4:3/1:1", pham.length === 0 && soBai > 0,
        pham.length ? pham.length + " chỗ: " + pham.slice(0, 4).join(" | ")
                    : loc.length + " URL sitemap · " + soBai + " bài index đủ 3 tỉ lệ");
}

// ── R23. Đường cho máy AI tìm thấy site + bộ đo độ hiển thị (checklist #26) ──
// (a) Chìa khoá IndexNow: đúng MỘT file ở gốc, tên file = nội dung bên trong, và robots.txt
//     không chặn nó. Sai một trong ba là IndexNow trả 403 — im lặng, chỉ lộ ở log workflow.
// (b) robots.txt vẫn mở cho bot của Bing và các máy trả lời AI. Chặn nhầm một dòng ở đây là
//     mất đường vào của ChatGPT Search / Copilot / Perplexity mà không trang nào báo lỗi.
// (c) Bộ câu hỏi benchmark (mục 237): sửa câu chữ thì PHẢI tăng phienBan + cập nhật bamCauHoi,
//     không thì số đo tháng này gộp nhầm với tháng trước mà không ai biết. urlKyVong phải là
//     URL có thật trong sitemap — trỏ vào trang không index được thì kỳ vọng đó vô nghĩa.
{
    const pham = [];

    const khoa = fs.readdirSync(ROOT).filter((f) => /^[0-9a-f]{8,128}\.txt$/i.test(f));
    if (khoa.length !== 1) {
        pham.push("gốc repo có " + khoa.length + " file chìa khoá IndexNow, phải đúng 1");
    } else if (khoa[0].replace(/\.txt$/i, "") !== fs.readFileSync(path.join(ROOT, khoa[0]), "utf8").trim()) {
        pham.push(khoa[0] + ": tên file khác nội dung bên trong");
    }

    const robots = fs.readFileSync(path.join(ROOT, "robots.txt"), "utf8");
    if (khoa.length === 1 && new RegExp("^\\s*Disallow:\\s*/" + khoa[0].replace(".", "\\."), "mi").test(robots)) {
        pham.push("robots.txt chặn chính file chìa khoá IndexNow");
    }
    for (const bot of ["Bingbot", "GPTBot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot", "Google-Extended"]) {
        // Soi MỌI khối mang tên bot, không chỉ khối đầu: thêm một khối "Disallow: /" ở cuối file
        // là chuyện dễ xảy ra nhất, mà khối Allow ở trên vẫn khớp nên find() sẽ bỏ lọt.
        const khoi = robots.split(/^User-agent:/mi).filter((k) => new RegExp("^\\s*" + bot + "\\s*$", "mi").test(k.split("\n")[0]));
        if (khoi.length === 0) pham.push("robots.txt không còn khối cho " + bot);
        else if (khoi.some((k) => /^\s*Disallow:\s*\/\s*$/mi.test(k))) pham.push("robots.txt chặn sạch " + bot);
    }
    // Khối "User-agent: *" áp cho mọi bot chưa có khối riêng — chặn ở đây là chặn tất.
    const khoiSao = robots.split(/^User-agent:/mi).filter((k) => /^\s*\*\s*$/m.test(k.split("\n")[0]));
    if (khoiSao.some((k) => /^\s*Disallow:\s*\/\s*$/mi.test(k))) pham.push("robots.txt chặn sạch mọi bot ở khối User-agent: *");

    const tepBo = path.join(ROOT, "docs", "do-hien-thi-ai", "cau-hoi-benchmark.json");
    const bo = JSON.parse(fs.readFileSync(tepBo, "utf8"));
    const bam = require("crypto").createHash("md5").update(JSON.stringify(bo.cauHoi)).digest("hex");
    if (bam !== bo.bamCauHoi) {
        pham.push("cau-hoi-benchmark.json: câu hỏi đã đổi (bam đúng là " + bam + ") — tăng phienBan rồi cập nhật bamCauHoi");
    }
    const trongSitemapR23 = new Set([...fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8")
        .matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
    const daThay = new Set();
    for (const c of bo.cauHoi) {
        if (daThay.has(c.ma)) pham.push("bộ câu hỏi trùng mã " + c.ma);
        daThay.add(c.ma);
        if (!c.cau || !c.loai || !c.intent || !c.ngonNgu) pham.push(c.ma + ": thiếu cau/loai/intent/ngonNgu");
        for (const u of c.urlKyVong || []) {
            if (!trongSitemapR23.has(u)) pham.push(c.ma + ": urlKyVong không có trong sitemap — " + u);
        }
    }

    add("Đường cho AI tìm thấy site (chìa khoá IndexNow · robots.txt) · bộ câu hỏi đo hiển thị khoá đúng phiên bản",
        pham.length === 0,
        pham.length ? pham.length + " chỗ: " + pham.slice(0, 4).join(" | ")
                    : "chìa khoá IndexNow khớp · 6 bot Bing/AI đều được vào · bộ câu hỏi " + bo.phienBan + " (" + bo.cauHoi.length + " câu) khớp bam");
}

// ── R24. Thẻ "Bài viết liên quan" — điều hướng theo bậc ý định (16/09/2026) ──
// Bản cũ chọn thẻ theo "cùng chuyên mục, bài mới nhất trước". Đo trên 141 file HTML
// production: bài mới nhất toàn site hứng 113/423 thẻ, bài chủ lực được 9, và 30 thẻ
// trỏ sang bài khác ngôn ngữ. Không có luật nào kêu vì mọi thẻ đều là link hợp lệ.
// (a) Mọi đích phải nằm trong DICH VÀ đang index THẬT lúc chạy. Cố ý đọc lại
//     data/blog-seo.js chứ không suy từ bảng: nằm trong DICH không chứng minh được
//     là còn index — cho một bài thành noindex mà quên xoá dòng trong DICH thì hàng
//     chục trang bơm link vào trang noindex, build vẫn im.
// (b) Không thẻ nào tự trỏ chính nó, không trùng trong cùng một trang.
// (c) Không rò ngôn ngữ: khách đọc bản tiếng Anh bấm vào mà rơi trúng trang tiếng Việt
//     là cú bấm hỏng.
// (d) Không đích nào hứng quá 15% tổng số thẻ. CỐ Ý là ngưỡng thô chứ không chép lại
//     công thức trần trong generator — chép công thức là đẻ ra chỗ thứ hai phải giữ
//     đồng bộ tay, đúng loại lỗi repo này đã dính nhiều lần. Ngưỡng này bắt được
//     hồi quy về kiểu cũ (113/423 = 27%) mà không cần biết trần chính xác là bao nhiêu.
// (e) data-so trên lưới phải khớp số thẻ thật — lệch là CSS canh lưới sai.
// (f) ≥ 90% trang có ít nhất một thẻ dẫn LÊN bậc cao hơn. Đây mới là mục đích của lần
//     sửa này; thiếu mục (f) thì ai đó đổi bảng bậc làm tỉ lệ rơi về mức cũ (46%) mà
//     không máy canh nào kêu. Ngưỡng 90% dung thứ cụm tiếng Anh (3 trang) + bài bậc A.
{
    const pham = [];
    let tongThe = 0, trangCoLen = 0, trangTong = 0;
    const demDich = {};

    try {
        // vm ở file này được require trong block khác (khối kiểm menu), không thấy từ đây.
        const vm = require("vm");
        const DLN = require(path.join(ROOT, "data", "dln-map.js"));
        const hopSeo = {};
        vm.runInNewContext(
            fs.readFileSync(path.join(ROOT, "data/blog-seo.js"), "utf8") + "\n;this.BLOG_SEO = BLOG_SEO;",
            hopSeo
        );
        const noidx = (hopSeo.BLOG_SEO || {}).noindex || {};
        const RANK = DLN.BAC_RANK;

        // Bậc của bài NGUỒN: là bài đích thì lấy bậc chuẩn, không thì kế thừa bài nó
        // gộp vào (canonical), cuối cùng mới tới bảng chuyên mục. Giống hệt generator.
        const hopData = {};
        vm.runInNewContext(
            fs.readFileSync(path.join(ROOT, "data/blog-data.js"), "utf8") + "\n;this.BLOG_ARTICLES = BLOG_ARTICLES;",
            hopData
        );
        const catTheoId = {};
        (hopData.BLOG_ARTICLES || []).forEach((a) => { catTheoId[a.id] = a.category; });
        const truCotR24 = (hopSeo.BLOG_SEO || {}).pillars || {};
        Object.keys(truCotR24).forEach((p) => {
            if (truCotR24[p].category) catTheoId[p] = truCotR24[p].category;
            else if (!catTheoId[p]) catTheoId[p] = "Blog";
        });

        const bacNguon = (id) => {
            if (DLN.DICH[id]) return DLN.DICH[id].bac;
            const t = noidx[id];
            const goc = t && t !== "/" && t !== id ? DLN.DICH[t] : null;
            if (goc) return goc.bac;
            return DLN.BAC_DANH_MUC[catTheoId[id]] || "O";
        };
        // Ngôn ngữ đích đọc thẳng từ bảng (khoá `lang`), không suy từ tên file.
        const nnDich = (id) => (DLN.DICH[id] && DLN.DICH[id].lang === "en" ? "en" : "vi");

        // Đích ngoài blog tra theo href (../menu.html, ../index.html#booking).
        const theoHref = {};
        Object.keys(DLN.DICH_NGOAI || {}).forEach((k) => { theoHref[DLN.DICH_NGOAI[k].href] = k; });
        // Trả về { ma, bac, ngoai } hoặc null nếu href không phải đích hợp lệ.
        const traDich = (href) => {
            if (theoHref[href]) {
                const n = DLN.DICH_NGOAI[theoHref[href]];
                // lang null = phục vụ cả hai cụm, miễn phép kiểm ngôn ngữ.
                // Khai lang thì vẫn phải khớp — trang nhiều chữ không được trộn cụm.
                return { ma: theoHref[href], bac: n.bac, ngoai: true, lang: n.lang == null ? null : n.lang };
            }
            const m = /^([a-z0-9-]+)\.html$/.exec(href);
            if (m && DLN.DICH[m[1]]) return { ma: m[1], bac: DLN.DICH[m[1]].bac, ngoai: false };
            return null;
        };

        for (const f of fs.readdirSync(path.join(ROOT, "blog")).filter((x) => x.endsWith(".html"))) {
            const id = f.replace(/\.html$/, "");
            const html = fs.readFileSync(path.join(ROOT, "blog", f), "utf8");
            const the = [...html.matchAll(/<a href="([^"]+)" class="blog-related-card"/g)].map((m) => m[1]);
            if (!the.length) continue;
            trangTong++;
            tongThe += the.length;

            const khaiSo = (html.match(/class="blog-related-grid" data-so="(\d+)"/) || [])[1];
            if (String(the.length) !== khaiSo) pham.push(f + ": data-so=" + khaiSo + " nhưng có " + the.length + " thẻ");
            if (new Set(the).size !== the.length) pham.push(f + ": có thẻ trùng nhau");
            if (the.includes(id + ".html")) pham.push(f + ": thẻ tự trỏ chính nó");

            const nnNguon = /<html[^>]*\slang="en"/.test(html) ? "en" : "vi";
            const rs = RANK[bacNguon(id)];
            let coLen = false;
            for (const href of the) {
                // bài gốc tiếng Anh: dich-trang.js đổi link sang bản /en/ (vd /en/menu.html) — tra theo đích gốc
                const d = traDich(nnNguon === "en" ? href.replace(/^\/en\//, "../") : href);
                if (!d) { pham.push(f + ": thẻ trỏ " + href + " — không phải đích khai trong data/dln-map.js"); continue; }
                demDich[d.ma] = (demDich[d.ma] || 0) + 1;
                if (!d.ngoai) {
                    if (Object.prototype.hasOwnProperty.call(noidx, d.ma)) pham.push(f + ": thẻ trỏ " + d.ma + " — bài đó đang NOINDEX");
                    if (nnDich(d.ma) !== nnNguon) pham.push(f + ": thẻ " + d.ma + " khác ngôn ngữ với trang (" + nnNguon + ")");
                } else if (d.lang !== null && d.lang !== nnNguon) {
                    pham.push(f + ": thẻ ngoài blog " + d.ma + " khai lang=" + d.lang + " nhưng trang là " + nnNguon);
                }
                if (RANK[d.bac] > rs) coLen = true;
            }
            if (coLen) trangCoLen++;
        }

        const tran15 = tongThe * 0.15;
        Object.keys(demDich).forEach((d) => {
            if (demDich[d] > tran15) {
                pham.push(d + " hứng " + demDich[d] + "/" + tongThe + " thẻ (" +
                    (demDich[d] / tongThe * 100).toFixed(1) + "%) — quá 15%, link nội bộ đang dồn cục");
            }
        });

        const tiLeLen = trangTong ? trangCoLen / trangTong : 0;
        if (tiLeLen < 0.90) {
            pham.push("chỉ " + trangCoLen + "/" + trangTong + " trang (" + (tiLeLen * 100).toFixed(1) +
                "%) có thẻ dẫn lên bậc cao hơn — dưới ngưỡng 90%, thẻ đang dẫn khách đi ngang");
        }
    } catch (e) {
        pham.push("không chạy được phép kiểm — " + e.message);
    }

    const soDich = Object.keys(demDich).length;
    const max = soDich ? Math.max(...Object.values(demDich)) : 0;
    add("Thẻ Bài viết liên quan: đúng ngôn ngữ · không dồn cục · dẫn lên bậc ý định cao hơn",
        pham.length === 0,
        pham.length ? pham.length + " chỗ: " + pham.slice(0, 4).join(" | ")
                    : tongThe + " thẻ / " + trangTong + " trang · " + soDich + " đích · nhiều nhất " +
                      max + " thẻ (" + (max / tongThe * 100).toFixed(1) + "%) · " +
                      trangCoLen + "/" + trangTong + " trang có thẻ dẫn lên bậc cao hơn");
}

// ── R25. Đo lường: mỗi cú bấm đếm MỘT lần · chuyển đổi chỉ đếm khi đơn lưu được ──
// 17/09/2026 (checklist #28 GTM — site không dùng GTM nhưng các luật 257–259 vẫn đúng
// cho cài trực tiếp; CLAUDE.md #35). Bốn cách hỏng, cả bốn đều lặng lẽ vì không lỗi nào
// hiện ra trên trang, chỉ số trong Ads Manager sai:
//  (a) initContactTracking bắt click ở cấp document cho MỌI <a> tel:/zalo.me. Nút nào đã
//      có bộ đếm riêng mà không được loại trừ là đếm hai lần — đo trên production 17/09:
//      1 cú bấm nút Zalo trên FAB = 2 × Contact cho cả Meta lẫn TikTok, tức tín hiệu tối
//      ưu quảng cáo phồng gấp đôi ở đúng các nút mạnh nhất.
//  (b) mode:'no-cors' khi gửi đơn: promise resolve kể cả khi máy chủ trả 500 hoặc
//      deployment đã chết ⇒ không cách nào biết đơn có tới. Đây là thứ cho phép (c).
//  (c) bắn conversion ngoài nhánh điều kiện ⇒ đơn rớt mà Google Ads vẫn đếm.
//  (d) trang dịp vừa nạp js/booking.js vừa có handler submit inline ⇒ HAI bộ xử lý trên
//      cùng #bookingForm: đơn gửi 2 lần, conversion đếm 2 lần (dip/sinh-nhat 17/09).
// (e) đơn rớt không được báo thành công · (f) nút Zalo trang tiếng Việt mở đúng Zalo OA — giải thích ngay tại chỗ.
{
    const pham = [];
    const utils = fs.readFileSync(path.join(ROOT, "js", "utils.js"), "utf8");

    // (a) bộ nghe chung phải loại trừ nút đã có bộ đếm riêng
    const mDs = utils.match(/CO_BO_DEM_RIENG\s*=\s*'([^']+)'/);
    if (!mDs) pham.push("js/utils.js không còn danh sách CO_BO_DEM_RIENG");
    else if (!/if \(link\.closest\(CO_BO_DEM_RIENG\)\) return;/.test(utils)) {
        pham.push("initContactTracking không còn bỏ qua nút có bộ đếm riêng → đếm hai lần");
    }
    const dsLoaiTru = mDs ? mDs[1] : "";

    // mọi nút có bộ đếm riêng (bắn Contact ngoài utils.js) phải nằm trong danh sách đó
    const nguonCoBoDem = [
        ["js/fab-contact.js", /className\s*=\s*'(fab-contact)'/],
        ["js/fab-contact.js", /className\s*=\s*'(thanh-lien-he)'/],
        ["index.html", /getElementById\('(zaloQuickBook)'\)[\s\S]{0,900}?fbq\('track', 'Contact'/]
    ];
    for (const [f, re] of nguonCoBoDem) {
        const p = path.join(ROOT, f);
        if (!fs.existsSync(p)) continue;
        const m = fs.readFileSync(p, "utf8").match(re);
        if (m && dsLoaiTru.indexOf(m[1]) === -1) {
            pham.push(f + " bắn Contact riêng cho \"" + m[1] + "\" nhưng nó không có trong CO_BO_DEM_RIENG");
        }
    }

    /* Bỏ chú thích TRƯỚC khi quét — chính chú thích giải thích "đừng dùng no-cors" cũng
       chứa chuỗi đó, quét thô là luật tự báo phạm chính lời dặn của mình (bài học bug #10). */
    const boChuThich = (s) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:'"\w])\/\/[^\n]*/g, "$1");

    // (b) + (c) + (d) trên mọi trang có form đặt bàn
    const coForm = [path.join(ROOT, "js", "booking.js")]
        .concat(fs.readdirSync(path.join(ROOT, "dip")).filter(f => f.endsWith(".html")).map(f => path.join(ROOT, "dip", f)));
    for (const p of coForm) {
        const s = boChuThich(fs.readFileSync(p, "utf8"));
        const ten = rel(p);

        if (/mode:\s*['"]no-cors['"]/.test(s)) {
            pham.push(ten + " còn gửi đơn bằng mode:'no-cors' — không đọc được máy chủ trả gì");
        }

        // conversion phải nằm trong nhánh điều kiện, không ở thẳng thân hàm xử lý
        const viTri = s.indexOf("conversion_event_submit_lead_form");
        if (viTri !== -1) {
            const truoc = s.slice(Math.max(0, viTri - 600), viTri);
            if (!/if \((luuOk|daLuuDuoc)\b[^)]*\) \{/.test(truoc)) {
                pham.push(ten + ": conversion không nằm trong nhánh if(luuOk)/if(daLuuDuoc) — bắn cả khi đơn rớt");
            }
        }

        // (d) chỉ áp cho trang dịp: nạp booking.js + handler inline = hai bộ xử lý
        if (/[\\/]dip[\\/]/.test(p) && /<script[^>]+js\/booking\.js/.test(s) &&
            /getElementById\('bookingForm'\)\.addEventListener\('submit'/.test(s)) {
            pham.push(ten + " vừa nạp js/booking.js vừa có handler submit inline → đơn gửi 2 lần, conversion đếm 2 lần");
        }
    }

    /* (e) đơn rớt KHÔNG được báo "thành công" (30/09/2026). Trang chủ từng hiện "Đã gửi thông
       tin thành công!" cả khi app lẫn Apps Script đều hỏng, rồi xoá form. Cửa sổ Zalo tự mở
       chạy sau lúc chờ máy chủ nên trình duyệt hay chặn → phải có nút Zalo khách tự bấm.
       Trang dịp: cửa sổ bị chặn thì chuyển thẳng sang Zalo trong tab đang mở (đơn rớt lẫn đơn lưu được).

       17/12/2026 (CLAUDE.md #61, sếp chốt theo ý nhân viên tư vấn): đơn LƯU ĐƯỢC cũng không được báo "thành công" hay hứa
       "quán xác nhận trong 15 phút" — khách đọc xong là ngồi chờ, trong khi bàn chưa được xác nhận và quán cần khách
       nhắn để xem bàn + gửi định vị. Soi đủ 3 nơi giữ câu này: chữ dự phòng trong booking.js · translations.js (vi + en) ·
       câu báo của 4 trang dịp. */
    {
        const bk = boChuThich(fs.readFileSync(path.join(ROOT, "js", "booking.js"), "utf8"));
        if (!/moHopThoaiDatBan\(daLuuDuoc,/.test(bk)) pham.push("js/booking.js: hộp thoại sau khi gửi không còn phân biệt đơn lưu được / đơn rớt");
        if (/form\.reset\(\)/.test(bk) && !/if \(daLuuDuoc\) form\.reset\(\)/.test(bk)) pham.push("js/booking.js: xoá form cả khi đơn rớt — khách mất chữ đã gõ");
        const idx = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
        if (!/<a [^>]*id="modalZaloBtn"[^>]*href="https:\/\/zalo\.me\//.test(idx)) pham.push("index.html: hộp thoại đặt bàn thiếu nút Zalo bấm tay (#modalZaloBtn)");
        // câu khách đọc khi đơn đã lưu: phải bảo NHẮN QUÁN + nói rõ chưa xác nhận, cấm "thành công" / hẹn giờ quán tự xác nhận
        const BAO_XONG = /thành công|(?:xác nhận|liên hệ)[^.!?]{0,40}15 phút|successful|we confirm within/i;
        const soiCau = (noi, tieuDe, than) => {
            if (BAO_XONG.test(tieuDe + " " + than)) pham.push(noi + ": đơn vừa lưu mà đã báo như xong việc — khách ngồi chờ, không nhắn quán");
            else if (!/nhắn quán|message us/i.test(tieuDe)) pham.push(noi + ": tiêu đề sau khi gửi đơn không bảo khách nhắn quán");
            else if (!/chưa (?:được xác nhận|chốt bàn)|not confirmed yet/i.test(than)) pham.push(noi + ": không nói rõ bàn chưa được xác nhận");
        };
        {
            const lay = (k) => (bk.match(new RegExp("'" + k.replace(".", "\\.") + "', '((?:[^'\\\\]|\\\\.)*)'")) || [])[1] || "";
            soiCau("js/booking.js", lay("modal.title"), lay("modal.desc"));
            const ctx = {};
            require("vm").runInNewContext(fs.readFileSync(path.join(ROOT, "data", "translations.js"), "utf8") + ";this.T = TRANSLATIONS;", ctx);
            for (const l of ["vi", "en"]) soiCau("data/translations.js (" + l + ")", ctx.T[l]["modal.title"], ctx.T[l]["modal.desc"]);
            // chữ dự phòng trong JS ≠ translations.js là hai thứ tiếng Việt khác nhau tuỳ file nào tải xong trước (bug #0)
            for (const k of ["modal.title", "modal.desc", "modal.zalo"]) {
                if (lay(k) !== ctx.T.vi[k]) pham.push("js/booking.js: chữ dự phòng " + k + " khác data/translations.js");
            }
            /* Số nước ngoài ở trang tiếng Việt đi WhatsApp (17/12/2026, CLAUDE.md #61): tin Zalo của quán không tới được số nước
               ngoài. Lời viết thẳng trong booking.js (khoá null) nên luật khoá bản dịch ở trên không thấy — soi riêng. */
            if (!/const soNuocNgoai = !nuocNgoai && kqSo\.loai === 'quocte';\s*const zaloUrl = nuocNgoai \|\| soNuocNgoai\s*\? 'https:\/\/wa\.me\//.test(bk)) pham.push("js/booking.js: số nước ngoài ở trang tiếng Việt không còn đi WhatsApp");
            if (!/moHopThoaiDatBan\(daLuuDuoc, zaloUrl, soNuocNgoai\)/.test(bk)) pham.push("js/booking.js: hộp thoại không biết khách để số nước ngoài — nút WhatsApp mà lời bảo nhắn Zalo");
            // Pixel Meta / TikTok tự chép href của nút khách bấm → link trên nút không được mang ?text= (tên + số khách, CLAUDE.md #61)
            const doanNut = (bk.match(/getElementById\('modalZaloBtn'\);([\s\S]*?)modal\.classList\.add\('active'\)/) || [])[1] || "";
            if (!/const linkTron = zaloUrl\.split\('\?'\)\[0\];\s*zaloBtn\.href = linkTron;/.test(doanNut) || (doanNut.match(/zaloBtn\.href\s*=/g) || []).length !== 1 || /setAttribute\(\s*['"]href/.test(doanNut)) {
                pham.push("js/booking.js: nút trong hộp thoại gắn link mang ?text= — tên + số khách lọt sang pixel Meta / TikTok");
            }
            const cauNN = [...bk.matchAll(/\[null, '((?:[^'\\]|\\.)*)'\]/g)].map((m) => m[1]);
            if (cauNN.length !== 6) pham.push("js/booking.js: cần đúng 6 câu cho khách số nước ngoài, thấy " + cauNN.length);
            else {
                soiCau("js/booking.js (số nước ngoài)", cauNN[0], cauNN[1]);
                if (!/not confirmed yet/i.test(cauNN[1]) || !/haven\\?'t received/i.test(cauNN[4])) pham.push("js/booking.js (số nước ngoài): thiếu câu tiếng Anh");
                if (cauNN.some((c) => /zalo/i.test(c))) pham.push("js/booking.js (số nước ngoài): lời còn nhắc Zalo trong khi nút sang WhatsApp");
            }
        }
        for (const f of fs.readdirSync(path.join(ROOT, "dip")).filter(f => f.endsWith(".html"))) {
            const s = boChuThich(fs.readFileSync(path.join(ROOT, "dip", f), "utf8"));
            if (!/window\.open\(/.test(s)) continue;
            if (!/var cuaSoZalo = window\.open\(/.test(s) || !/location\.href = zaloUrl/.test(s)) {
                pham.push("dip/" + f + ": Zalo bị chặn mà đơn rớt thì khách không còn đường tới quán");
            }
            const nhanh = (s.match(/if \(luuOk\) \{\s*alert\('((?:[^'\\]|\\.)*)'\);([\s\S]*?)\} else if \(cuaSoZalo\)/) || []);
            if (!nhanh[1]) { pham.push("dip/" + f + ": không đọc được câu báo khi đơn đã lưu"); continue; }
            const i = nhanh[1].indexOf(". ");
            soiCau("dip/" + f, nhanh[1].slice(0, i), nhanh[1].slice(i + 1));
            if (!/if \(!cuaSoZalo\) location\.href = zaloUrl;/.test(nhanh[2])) pham.push("dip/" + f + ": bảo khách nhắn Zalo mà cửa sổ Zalo bị chặn thì không mở lại giúp khách");
        }

        /* Chữ quanh form cũng không được hứa QUÁN tự xác nhận / tự gọi lại: khách đọc câu đó trước khi gửi form thì đọc
           câu báo xong vẫn ngồi chờ. 17/12 sửa 14 câu vẫn sót "Trạm xác nhận và giữ bí mật" ở trang cầu hôn (người soát
           độc lập bắt được, luật trên không thấy). Soi cả trang chủ + trang dịp tiếng Việt và tiếng Anh, cộng mọi câu
           trong translations.js kể cả khoá chưa trang nào dùng. "để được xác nhận bàn" / "khi xác nhận" thì không dính. */
        const HUA = /(?:quán|Trạm) (?:sẽ )?(?:xác nhận|liên hệ lại|gọi lại)|\bwe(?:['’]ll| will)? (?:confirm|contact you|call you back)\b/i;
        for (const p of files) {
            const r = rel(p);
            if (!/^(?:en\/)?(?:index\.html|dip\/[^/]+\.html)$/.test(r)) continue;
            const m = fs.readFileSync(p, "utf8").replace(/<!--[\s\S]*?-->/g, " ").replace(/<\/?(?:strong|b|em|i|a|span|br)\b[^>]*>/gi, "").match(HUA);
            if (m) pham.push(r + ": còn hứa \"" + m[0] + "\" — khách ngồi chờ, không nhắn quán");
        }
        const ctx2 = {};
        require("vm").runInNewContext(fs.readFileSync(path.join(ROOT, "data", "translations.js"), "utf8") + ";this.T = TRANSLATIONS;", ctx2);
        for (const l of ["vi", "en"]) for (const k of Object.keys(ctx2.T[l])) {
            const m = String(ctx2.T[l][k]).match(HUA);
            if (m) pham.push("data/translations.js (" + l + ") " + k + ": còn hứa \"" + m[0] + "\"");
        }
    }

    /* (f) nút Zalo trên trang tiếng Việt mở Zalo OA, không mở số cá nhân (sếp chốt 15/12/2026, CLAUDE.md #60).
       Mã OA nằm ở bốn kiểu chỗ (site-config.js · ngon-ngu.js · HTML viết tay · script trong trang dịp): lệch một chỗ
       là khách nhắn vào hai nơi khác nhau mà không lỗi nào hiện ra. Link phải TRƠN: Zalo không điền sẵn tin, để ?text=
       chỉ làm người đọc mã tưởng là có. zalo.me/share (nút chia sẻ bài) không tính. Trang nước ngoài: R33(d) canh. */
    let soOa = 0;
    {
        const N = require("./ngon-ngu");
        /* Ngoại lệ DUY NHẤT (28/12/2026, sổ tay #65): các trang tuyển dụng dùng số riêng cho người xin việc. Tha đúng các trang
           trong tuyen-dung/ + đúng số đó; số này lọt sang trang khác là khách đặt bàn gọi nhầm chỗ tuyển người. */
        const laTuyenDung = (f) => /^tuyen-dung\/[a-z-]+\.html$/.test(rel(f)), SO_TUYEN_DUNG = "0982713149";
        const cfg = (fs.readFileSync(path.join(ROOT, "data", "site-config.js"), "utf8").match(/zaloOa:\s*'(\d+)'/) || [])[1];
        if (cfg !== N.ZALO_OA) pham.push("mã Zalo OA lệch: data/site-config.js " + cfg + " ≠ scripts/ngon-ngu.js " + N.ZALO_OA);
        const ds = files.filter((f) => !N.laTrangDich(rel(f)));
        for (const d of ["js", "dist"]) for (const x of fs.readdirSync(path.join(ROOT, d))) if (x.endsWith(".js")) ds.push(path.join(ROOT, d, x));
        for (const f of ds) {
            const s = fs.readFileSync(f, "utf8");
            for (const m of s.matchAll(/zalo\.me\/([^"'`\s<>)]*)/g)) {
                if (m[1] === N.ZALO_OA) { soOa++; continue; }
                if (m[1] === "" || /^share\b/.test(m[1])) continue;      // "" = JS ghép mã từ SITE_CONFIG, xét ở dòng dưới
                if (m[1] === SO_TUYEN_DUNG && laTuyenDung(f)) continue;
                pham.push(rel(f) + ": link zalo.me/" + m[1] + " — nút Zalo phải mở Zalo OA, link trơn");
                break;
            }
            for (const m of s.matchAll(/zaloOa\s*(?:\|\||=)\s*["'](\d+)["']/g)) if (m[1] !== N.ZALO_OA) pham.push(rel(f) + ": mã Zalo OA dự phòng " + m[1] + " ≠ " + N.ZALO_OA);
            if (/zalo\.me\/["'`]\s*\+[^;,\n]{0,80}\?text=/.test(s)) pham.push(rel(f) + ": JS ghép ?text= vào link Zalo — Zalo không điền sẵn tin, để link trơn");
            if (/\.zaloNumber\b/.test(s)) pham.push(rel(f) + ": còn đọc SITE_CONFIG.contact.zaloNumber (số cá nhân) — dùng zaloOa");
            if (!laTuyenDung(f) && /0982[.\s]?713[.\s]?149/.test(s)) pham.push(rel(f) + ": có số tuyển dụng 0982 713 149 — số này chỉ dùng ở các trang trong tuyen-dung/");
            // Câu chữ cũng vậy (26/12/2026): "nhắn Zalo 0989…" đưa khách về số cá nhân. Viết "nhắn Zalo của quán hoặc gọi 0989…".
            const cauSo = s.match(/Zalo(?:\s|&nbsp;|<(?!\/a\b)[^>]+>|số|qua|:)*0989[.\s]?765[.\s]?070/i);
            if (cauSo) pham.push(rel(f) + ": \"" + cauSo[0].replace(/<[^>]+>|\s+/g, " ").trim() + "\" — ghép Zalo với số điện thoại, khách sẽ nhắn vào số cá nhân");
        }
        if (!soOa) pham.push("không thấy link Zalo OA nào trên trang tiếng Việt");
    }

    add("Đo lường: một cú bấm đếm một lần · chuyển đổi chỉ đếm khi đơn lưu được · nút Zalo mở đúng Zalo OA",
        pham.length === 0,
        pham.length ? pham.slice(0, 3).join(" | ")
                    : "bộ nghe chung bỏ qua " + dsLoaiTru + " · 0 chỗ dùng no-cors · conversion đều trong nhánh điều kiện · đơn rớt không báo thành công · " + soOa + " link Zalo đều vào OA");
}

// ── R27. Công cụ theo dõi: đúng phạm vi · không rò dữ liệu người · lead phải là đơn THẬT ──
// 19/09/2026 (checklist #30 mục 276–279; CLAUDE.md #37). Đo bằng Chrome trên production,
// chặn mọi hit gửi đi (scripts/kiem-do-luong-live.js). Năm cách hỏng, đều lặng lẽ:
//  (a) pixel bật ở máy làm việc / máy nội bộ → PageView giả trong GA4, Meta, TikTok, Clarity.
//  (b) URL mang ?name=&phone= (form rơi về gửi GET khi JS hỏng) → 4 nền tảng nhận nguyên văn.
//  (c) tin res.ok của Apps Script: ContentService luôn trả 200, lỗi nằm trong thân
//      {"status":"error"} → chuyển đổi đếm cả khi đơn rớt. Tương tự đơn trùng (deduped).
//  (d) trang nội bộ (in QR, công cụ UTM) gắn pixel → khán giả remarketing lẫn nhân viên.
//  (e) form chứa tên + SĐT không che trong bản quay Clarity → phụ thuộc hoàn toàn vào
//      một công tắc trên dashboard, ai đổi sang "Relaxed" là lộ.
{
    const pham = [];
    const boCT = (s) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:'"\w])\/\/[^\n]*/g, "$1");

    // (a) + (b) trong nguồn VÀ trong bản dist trang thật nạp
    const lt = boCT(fs.readFileSync(path.join(ROOT, "js", "lazy-tracking.js"), "utf8"));
    const ltMin = fs.existsSync(path.join(ROOT, "dist", "lazy-tracking.min.js"))
        ? fs.readFileSync(path.join(ROOT, "dist", "lazy-tracking.min.js"), "utf8") : "";
    for (const [ten, s] of [["js/lazy-tracking.js", lt], ["dist/lazy-tracking.min.js", ltMin]]) {
        if (!/tdc_noi_bo/.test(s) || !/localhost\|127/.test(s)) pham.push(ten + " không còn chặn pixel ở máy nội bộ / máy làm việc");
        if (!/\['name',\s*'phone'/.test(s) || !/history\.replaceState/.test(s)) pham.push(ten + " không còn gỡ name/phone khỏi URL trước khi bật pixel");
    }
    // Chặn phải chạy TRƯỚC mọi thứ khác: return sớm nằm trước hàm bật pixel
    const iChan = lt.search(/pixel_thu=1/), iBat = lt.indexOf("function batPixel");
    if (iChan === -1 || iBat === -1 || iChan > iBat) pham.push("js/lazy-tracking.js: bước chặn máy nội bộ phải nằm TRƯỚC batPixel");

    // (c) mọi nơi gửi đơn tới Apps Script phải đọc thân trả lời
    const coForm = [path.join(ROOT, "js", "booking.js")]
        .concat(fs.readdirSync(path.join(ROOT, "dip")).filter(f => f.endsWith(".html")).map(f => path.join(ROOT, "dip", f)));
    for (const p of coForm) {
        const s = boCT(fs.readFileSync(p, "utf8"));
        if (!/webhookUrl/.test(s)) continue;
        if (!/status === 'error'/.test(s)) pham.push(rel(p) + " tin res.ok của Apps Script — lỗi trong thân {\"status\":\"error\"} vẫn đếm chuyển đổi");
        // dữ liệu người không được đi vào payload đo lường
        const reSk = /(fbq\('track'|ttq\.track\(|gtag\('event')[\s\S]{0,400}?\)\s*;/g;
        let m;
        while ((m = reSk.exec(s))) {
            if (/data\.(name|phone|note)\b|cleanPhone/.test(m[0])) pham.push(rel(p) + " đưa tên/SĐT/ghi chú vào sự kiện đo lường");
        }
    }
    const bk = boCT(fs.readFileSync(path.join(ROOT, "js", "booking.js"), "utf8"));
    if (!/if \(daLuuDuoc && !donTrung\) \{/.test(bk)) pham.push("js/booking.js: đơn trùng (deduped) vẫn đếm chuyển đổi");

    // (d) trang nội bộ không gắn công cụ theo dõi
    //     quan-tri/index.html (CLAUDE.md #53): lượt chủ quán mở trang thống kê không được tự đếm vào chính số đó,
    //     và trang mang ô nhập mật mã nên phải giữ noindex
    const noiBo = ["review-qr.html", "quan-tri/index.html"].concat(fs.existsSync(path.join(ROOT, "dev"))
        ? fs.readdirSync(path.join(ROOT, "dev")).filter(f => f.endsWith(".html")).map(f => "dev/" + f) : []);
    for (const f of noiBo) {
        if (!fs.existsSync(path.join(ROOT, f))) { pham.push(f + " không còn trên đĩa — sửa danh sách trang nội bộ trong R27"); continue; }
        const s = fs.readFileSync(path.join(ROOT, f), "utf8");
        if (/data-tdc-lazy|fbq\(|ttq\.load|clarity\.ms|googletagmanager\.com\/gtag|<script[^>]*src="[^"]*lazy-tracking/.test(s)) pham.push(f + " là trang nội bộ nhưng gắn pixel/GA4/Clarity");
        if (f.startsWith("quan-tri/") && !/<meta name="robots" content="noindex, nofollow">/.test(s)) pham.push(f + " thiếu noindex, nofollow");
    }

    // (e) mọi form đặt bàn che trong bản quay Clarity
    let soForm = 0;
    for (const f of ["index.html"].concat(fs.readdirSync(path.join(ROOT, "dip")).filter(x => x.endsWith(".html")).map(x => "dip/" + x))) {
        const s = fs.readFileSync(path.join(ROOT, f), "utf8");
        for (const the of s.match(/<form\b[^>]*id="bookingForm"[^>]*>/g) || []) {
            soForm++;
            if (!/data-clarity-mask="True"/.test(the)) pham.push(f + ": form đặt bàn thiếu data-clarity-mask=\"True\"");
        }
    }

    add("Công cụ theo dõi: đúng phạm vi · không rò dữ liệu người · lead là đơn thật",
        pham.length === 0,
        pham.length ? pham.slice(0, 3).join(" | ")
                    : "chặn máy nội bộ + gỡ PII khỏi URL · đọc thân Apps Script ở " + coForm.length + " nơi · "
                      + noiBo.length + " trang nội bộ sạch pixel · " + soForm + " form che trong Clarity");
}

// ── R28. Ảnh lấy từ Wikimedia Commons phải ghi công đúng chỗ hiện ──────────
// 23/09/2026 (CLAUDE.md #42). 28 ảnh CC BY / CC BY-SA / phạm vi công cộng cho các mục nói về
// nơi khác ngoài quán (chợ, hồ, đồi chè...). Giấy phép CC buộc ghi tác giả + giấy phép NGAY CHỖ
// DÙNG — chép ảnh sang bài khác mà bỏ chú thích là vi phạm giấy phép, không lỗi nào hiện ra.
//  (a) sổ data/anh-nguon-ngoai.json khớp file thật (đủ bản 400w/800w);
//  (b) ảnh trong sổ chỉ được hiện trong <figure class="anh-nguon"> có figcaption trỏ đúng trang
//      gốc trên Commons và ghi tên tác giả (+ link giấy phép nếu không phải phạm vi công cộng);
//  (c) khung anh-nguon chỉ chứa ảnh có trong sổ — ảnh của quán không đội lốt "ảnh nguồn ngoài";
//  (d) ảnh giữ NGUYÊN khung gốc (tỉ lệ khớp rongGoc/caoGoc). Sếp bỏ chữ "đã cắt khung" 23/09/2026;
//      CC BY / BY-SA 4.0 buộc khai khi chỉnh sửa ảnh, còn thu nhỏ + đổi định dạng thì không tính là
//      chỉnh sửa. Cắt lại ảnh mà không khai là vi phạm giấy phép — mục này chặn.
{
    const pham = [];
    const { kichThuocAnh } = require("./kich-thuoc-anh.js");
    const so = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "anh-nguon-ngoai.json"), "utf8")).anh;
    const theoTen = new Map(so.map((a) => [a.ten, a]));
    for (const a of so) {
        for (const duoi of [".webp", "-800w.webp", "-400w.webp"]) {
            const fp = path.join(ROOT, "assets", "images", "blog", a.ten + duoi);
            if (!fs.existsSync(fp)) { pham.push("thiếu file " + a.ten + duoi); continue; }
            const kt = kichThuocAnh(fp);
            if (!kt || !a.rongGoc || !a.caoGoc) { pham.push(a.ten + duoi + ": không đo được tỉ lệ để so khung gốc"); continue; }
            // lệch tối đa 1 điểm ảnh do làm tròn khi thu nhỏ
            if (Math.abs(kt.h - kt.w * a.caoGoc / a.rongGoc) > 1.01) pham.push(a.ten + duoi + ": đã bị cắt khỏi khung gốc " + a.rongGoc + "×" + a.caoGoc + " (" + kt.w + "×" + kt.h + ")");
        }
    }
    // tên gốc của ảnh từ một URL: bỏ thư mục, ?v=, đuôi -400w/-800w và .webp
    const tenGoc = (u) => u.split("?")[0].split("/").pop().replace(/(-400w|-800w)?\.webp$/i, "");
    const urlTrongThe = (the) => {
        const out = [];
        for (const m of the.matchAll(/\s(?:src|srcset|data-src|data-srcset)="([^"]+)"/g))
            for (const phan of m[1].split(",")) out.push(phan.trim().split(/\s+/)[0]);
        return out;
    };
    const trang = [];
    (function gom(dir) {
        for (const f of fs.readdirSync(dir)) {
            if ([".git", "node_modules", "dist", "plans", "docs"].includes(f)) continue;
            const fp = path.join(dir, f);
            if (fs.statSync(fp).isDirectory()) gom(fp); else if (f.endsWith(".html")) trang.push(fp);
        }
    })(ROOT);
    let soKhung = 0;
    for (const fp of trang) {
        const html = fs.readFileSync(fp, "utf8");
        const rel = path.relative(ROOT, fp).replace(/\\/g, "/");
        for (const k of html.matchAll(/<figure class="anh-nguon">([\s\S]*?)<\/figure>/g)) {
            soKhung++;
            const img = (k[1].match(/<img\b[^>]*>/) || [""])[0];
            const cap = (k[1].match(/<figcaption>([\s\S]*?)<\/figcaption>/) || ["", ""])[1];
            const ten = urlTrongThe(img).map(tenGoc)[0];
            const a = theoTen.get(ten);
            if (!a) { pham.push(rel + ": khung anh-nguon chứa ảnh ngoài sổ (" + ten + ")"); continue; }
            if (!cap.includes('href="' + a.trangGoc + '"')) pham.push(rel + ": " + ten + " thiếu link trang gốc Commons");
            if (!cap.includes(a.tacGia.replace(/&/g, "&amp;"))) pham.push(rel + ": " + ten + " thiếu tên tác giả " + a.tacGia);
            if (a.linkGiayPhep && !cap.includes('href="' + a.linkGiayPhep + '"')) pham.push(rel + ": " + ten + " thiếu link giấy phép " + a.giayPhep);
        }
        // ngoài khung: không được có ảnh nào trong sổ
        const ngoai = html.replace(/<figure class="anh-nguon">[\s\S]*?<\/figure>/g, "");
        for (const m of ngoai.matchAll(/<(?:img|source)\b[^>]*>/g)) {
            for (const u of urlTrongThe(m[0])) if (theoTen.has(tenGoc(u))) pham.push(rel + ": " + tenGoc(u) + " hiện ngoài khung ghi công");
        }
        for (const m of ngoai.matchAll(/<meta\s[^>]*content="([^"]+\.webp)"/g)) {
            if (theoTen.has(tenGoc(m[1]))) pham.push(rel + ": " + tenGoc(m[1]) + " dùng làm ảnh chia sẻ — og:image không mang được chú thích");
        }
    }
    add("Ảnh Wikimedia Commons: ghi tác giả + giấy phép ngay chỗ hiện, không lọt ra ngoài khung",
        pham.length === 0,
        pham.length ? pham.slice(0, 3).join(" | ")
                    : so.length + " ảnh trong sổ · " + soKhung + " khung anh-nguon đều trỏ đúng trang gốc + tác giả + giấy phép · ảnh giữ nguyên khung gốc");
}

// ── R29. Link không gạch chân cố định (sếp chốt 23/09/2026, toàn site) ─────────
// Gạch chân chỉ được bật khi rê chuột / Tab tới (:hover, :focus-visible). Link giữa câu mà màu
// sát chữ xung quanh (< 3:1) phải có dấu hiệu khác — chữ đậm — WCAG 1.4.1; mục này không đo
// màu hộ được, chỉ chặn gạch chân quay lại. Quét: CSS thật sự được nạp (dist/style.min.css,
// dist/dip-landing.min.css), khối <style> và thuộc tính style="" trong mọi trang + mẫu bài.
{
    const pham = [];
    const coGach = (d) => /text-decoration(-line)?\s*:[^;}]*underline/i.test(d);
    const xetCss = (ten, css) => {
        css = css.replace(/\/\*[\s\S]*?\*\//g, "");
        for (const m of css.matchAll(/([^{}@]+)\{([^{}]*)\}/g)) {
            if (!coGach(m[2])) continue;
            for (const sel of m[1].split(",")) {
                if (!/:hover|:focus/.test(sel)) pham.push(ten + ": " + sel.trim().slice(0, 60));
            }
        }
    };
    for (const f of ["style.min.css", "dip-landing.min.css", "wow-blog-ds.min.css", "wow-blog-bai.min.css"]) {
        const fp = path.join(ROOT, "dist", f);
        if (fs.existsSync(fp)) xetCss("dist/" + f, fs.readFileSync(fp, "utf8"));
    }
    const trang = [];
    (function gom(dir) {
        for (const f of fs.readdirSync(dir)) {
            if ([".git", "node_modules", "dist", "plans", "docs"].includes(f)) continue;
            const fp = path.join(dir, f);
            if (fs.statSync(fp).isDirectory()) gom(fp); else if (f.endsWith(".html")) trang.push(fp);
        }
    })(ROOT);
    for (const fp of trang) {
        const html = fs.readFileSync(fp, "utf8");
        const rel = path.relative(ROOT, fp).replace(/\\/g, "/");
        for (const m of html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)) xetCss(rel, m[1]);
        for (const m of html.matchAll(/<a\b[^>]*\sstyle="([^"]*)"/g)) if (coGach(m[1])) pham.push(rel + ": <a style> có gạch chân");
    }
    add("Link không gạch chân cố định (chỉ hiện khi rê chuột / Tab)",
        pham.length === 0,
        pham.length ? pham.slice(0, 4).join(" | ")
                    : "CSS nạp thật + " + trang.length + " trang: gạch chân link chỉ nằm trong :hover / :focus-visible");
}

// ── R30. Mọi bài blog đang index phải có link từ THÂN trang chủ (24/09/2026) ────
// Google chỉ ~1 lượt/ngày tìm trang mới trên site này; bài chỉ có lối vào ở nav/footer thì rất
// chậm được lập chỉ mục — Search Console báo 15 trang "đã phát hiện – chưa lập chỉ mục" lúc 11/17
// bài index không có link nào từ thân trang chủ. Nay mục "Cẩm nang" (#cam-nang) gánh phần này.
// Thêm bài index mới → thêm một dòng vào Cẩm nang (+ khoá guides.* cả 2 ngôn ngữ trong translations.js).
{
    const sm = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
    const bai = [...sm.matchAll(/<loc>https:\/\/tramdungchill\.vn\/blog\/([^<]+)\.html<\/loc>/g)].map((m) => m[1]);
    const than = fs.readFileSync(path.join(ROOT, "index.html"), "utf8")
        .replace(/<!--[\s\S]*?-->/g, "")
        .replace(/<nav[\s\S]*?<\/nav>/g, "")
        .replace(/<footer[\s\S]*?<\/footer>/g, "")
        .replace(/<noscript[\s\S]*?<\/noscript>/g, "");
    const thieu = bai.filter((b) => !new RegExp('href="(?:/)?blog/' + b.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + '\\.html"').test(than));
    add("Mọi bài blog đang index có link từ thân trang chủ (không tính nav/footer)",
        bai.length > 0 && thieu.length === 0,
        thieu.length ? "thiếu " + thieu.length + ": " + thieu.slice(0, 4).join(", ") + " — thêm vào mục Cẩm nang"
                     : bai.length + "/" + bai.length + " bài index trong sitemap đều có link từ thân trang chủ");
}

// ── R31. Giao diện mùa Noel / Tết (27/09/2026, CLAUDE.md #48) ────────────────
// Đoạn script đầu trang tự bật giao diện theo ngày giờ Việt Nam; CSS mùa chỉ nạp trong mùa, sau load.
// Canh: (a) mọi trang khách xem có ĐÚNG MỘT đoạn mùa, khớp bản sinh mới nhất (lịch + vân tay CSS),
// nằm ngay sau meta viewport và TRƯỚC mọi stylesheet (script nội tuyến sau stylesheet phải chờ CSS);
// (b) lịch âm đúng mốc đã biết + bảng còn phủ ≥ 1 năm tới; (c) dist/mua-*.min.css đã ghép xong,
// không trang nào link thẳng; (d) CSS mùa chỉ "thay áo" — không thuộc tính bố cục trên phần tử thật,
// chuyển động chỉ trong prefers-reduced-motion: no-preference và chỉ transform/opacity;
// (e) chữ mùa không chứa từ cấm; (f) style.css còn luật giấu tàu/đèn hero chờ mua-san, 3 nơi đọc TDC_MUA.
{
    const mua = require("./mua-le");
    const loi = [];
    const vers = mua.versHienTai();
    const doan = mua.doanDauTrang(vers);
    let soTrang = 0;
    for (const f of files) {
        const s = fs.readFileSync(f, "utf8");
        const r = rel(f);
        const coDoan = (s.match(/<!-- MUA:START/g) || []).length;
        if (!mua.trangCanMua(f) || !/<meta name="viewport"/.test(s)) {
            if (coDoan) loi.push(r + ": không được có đoạn mùa");
            continue;
        }
        soTrang++;
        if (coDoan !== 1) { loi.push(r + ": " + coDoan + " đoạn mùa (cần đúng 1) — chạy bundle-js.js + generate-blog-pages.js"); continue; }
        const i = s.indexOf("<!-- MUA:START");
        const khoi = s.slice(i, s.indexOf("<!-- MUA:END -->", i) + "<!-- MUA:END -->".length);
        // Trang dịch (/en/…, 21/10/2026) mang đoạn mùa chỉ có chữ của đúng thứ tiếng đó (scripts/dich-trang.js)
        const maDich = (r.match(/^(en|zh|ko|ja|ru|th)\//) || [])[1];
        const doanCan = maDich ? mua.doanDauTrang(vers, undefined, require("./dich-trang").chuMua(maDich)) : doan;
        if (khoi !== doanCan) loi.push(r + ": đoạn mùa cũ (lịch hoặc vân tay CSS lệch) — build lại");
        const css1 = s.search(/<link[^>]+rel="stylesheet"/);
        if (css1 >= 0 && css1 < i) loi.push(r + ": đoạn mùa đứng sau stylesheet");
        if (s.indexOf('<meta name="viewport"') > i) loi.push(r + ": đoạn mùa đứng trước meta viewport");
        if (/href="[^"]*mua-(noel|tet)\.min\.css/.test(s)) loi.push(r + ": link thẳng CSS mùa (chỉ đoạn script được nạp)");
    }
    // (b) lịch âm: mốc đã biết (Việt Nam, múi +7)
    const moc = [[[1, 1, 2026], "17/2/2026"], [[1, 1, 2027], "6/2/2027"], [[1, 1, 2030], "2/2/2030"], [[15, 12, 2026], "22/1/2027"]];
    for (const [[d, m, y], ky] of moc) {
        const kq = mua.amSangDuong(d, m, y).join("/");
        if (kq !== ky) loi.push("âm lịch " + d + "/" + m + "/" + y + " ra " + kq + ", đúng là " + ky);
    }
    const bang = mua.bangMua();
    const homNay = +new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10).replace(/-/g, "");
    const cuoi = Math.max(...bang.map((b) => b[3]));
    if (cuoi - homNay < 10000) loi.push("bảng mùa chỉ phủ tới " + cuoi + " — tăng soNam trong data/mua-le.json");
    for (const t of mua.TEN_MUA) if (!bang.some((b) => b[0] === t && b[3] >= homNay)) loi.push("bảng mùa không còn " + t + " nào sắp tới");
    // (c) CSS mùa đã ghép
    for (const t of mua.TEN_MUA) {
        const p = path.join(ROOT, "dist", "mua-" + t + ".min.css");
        if (!fs.existsSync(p)) { loi.push("thiếu dist/mua-" + t + ".min.css"); continue; }
        const c = fs.readFileSync(p, "utf8");
        if (/TAU-MUA|url\("mua\//.test(c)) loi.push("dist/mua-" + t + ".min.css còn chỗ giữ chưa ghép");
        if (!/--tau:url\("data:image\/svg\+xml/.test(c) || !/--tau-lui:url\("data:image\/svg\+xml/.test(c)) loi.push("dist/mua-" + t + ".min.css thiếu hình tàu");
    }
    // (d) CSS mùa chỉ thay áo
    const BO_CUC = /^(width|height|min-|max-|margin|padding|top|left|right|bottom|inset|position|display|float|flex|grid|gap|font|line-height|letter-spacing|border(?!-radius)|order|align|justify|columns|content)/;
    for (const t of mua.TEN_MUA) {
        const src = fs.readFileSync(path.join(ROOT, "css", "mua-" + t + ".css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
        const ngu = [];          // chồng các prelude đang mở
        let dau = 0;
        for (let k = 0; k < src.length; k++) {
            const ch = src[k];
            if (ch === "{") { ngu.push(src.slice(dau, k).trim()); dau = k + 1; }
            else if (ch === "}") {
                const than = src.slice(dau, k); dau = k + 1;
                const sel = ngu.pop() || "";
                if (!than.includes(":")) continue;
                const trongKhung = ngu.some((p) => /^@keyframes/.test(p));
                const chuyenDongDuoc = ngu.some((p) => /prefers-reduced-motion:\s*no-preference/.test(p));
                for (const kb of than.split(";")) {
                    const m = /^\s*([a-z-]+)\s*:/.exec(kb);
                    if (!m || m[1].startsWith("--")) continue;
                    const tp = m[1];
                    // translate / rotate / scale là dạng tách của transform — cũng ghép lớp được, không đụng bố cục
                    if (trongKhung) { if (!/^(transform|opacity|translate|rotate|scale)$/.test(tp)) loi.push("css/mua-" + t + ".css: @keyframes animate " + tp + " (chỉ transform/opacity)"); continue; }
                    if (/^animation/.test(tp) && !chuyenDongDuoc) loi.push("css/mua-" + t + ".css: " + sel.slice(0, 50) + " có " + tp + " ngoài prefers-reduced-motion: no-preference");
                    // position:relative KHÔNG kèm top/left/right/bottom/inset thì không dời gì — cho phép (mũ Noel / hoa trên nút cần nó)
                    const giaTri = kb.slice(kb.indexOf(":") + 1).trim();
                    if (tp === "position" && giaTri === "relative") continue;
                    if (BO_CUC.test(tp) && !/::?(before|after)\b/.test(sel) && !/\.particle\b/.test(sel)) loi.push("css/mua-" + t + ".css: " + sel.slice(0, 50) + " đổi " + tp + " trên phần tử thật");
                }
            }
        }
    }
    // (e) chữ mùa
    const cauHinh = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "mua-le.json"), "utf8"));
    for (const t of mua.TEN_MUA) for (const [k, v] of Object.entries(cauHinh[t].chu || {})) for (const [ng, chu] of Object.entries(v)) {
        if (/duy nhất|số một|số 1\b|\bnến\b|candle|hoa tươi|\bnhất\b/i.test(chu)) loi.push("data/mua-le.json " + t + "." + k + "." + ng + ": chữ cấm trong \"" + chu + "\"");
    }
    // (f) luật giấu hero + nơi đọc TDC_MUA
    if (!/:not\(\.mua-san\)/.test(fs.readFileSync(path.join(ROOT, "css", "style.css"), "utf8"))) loi.push("css/style.css mất luật giấu tàu/đèn hero chờ mua-san");
    for (const f of ["js/i18n.js", "js/thanh-dat-ban.js", "templates/blog-post.html"]) {
        if (!fs.readFileSync(path.join(ROOT, f), "utf8").includes("TDC_MUA")) loi.push(f + " không đọc chữ mùa (window.TDC_MUA)");
    }
    const sap = bang.filter((b) => b[3] >= homNay).slice(0, 2)
        .map((b) => (b[0] === "noel" ? "Noel " : "Tết ") + String(b[1]).slice(6) + "/" + String(b[1]).slice(4, 6) + "/" + String(b[1]).slice(0, 4));
    add("Giao diện mùa Noel / Tết: đoạn script đúng mọi trang · lịch âm đúng · CSS mùa chỉ thay áo",
        loi.length === 0,
        loi.length ? loi.slice(0, 4).join(" | ") + (loi.length > 4 ? " … (+" + (loi.length - 4) + ")" : "")
                   : soTrang + " trang có đoạn mùa khớp bản sinh · sắp bật: " + sap.join(", ") + " · xem trước: ?mua=noel / ?mua=tet");
}

// ── R32. Thẻ HTML cho SEO: thứ tự <head> · scope bảng · section có tiêu đề (08/10/2026, CLAUDE.md #52) ──
// (a) Google: gặp phần tử không hợp lệ trong <head> (img, iframe…) là coi như hết head, bỏ mọi thẻ phía sau.
//     <noscript><img> của Meta Pixel đang nằm trong head; trình phân tích HTML (khi tắt JS) đóng head ngay
//     tại đó. Hiện vô hại vì title/canonical/robots/description đều đứng TRƯỚC — luật này giữ nguyên thứ tự
//     ấy: thêm canonical/hreflang xuống dưới pixel là Google lặng lẽ bỏ qua, không báo gì.
// (b) Mọi <th> khai scope (col trong thead, row trong tbody) — generate-blog-pages.js ganScope() lo bài blog.
// (c) <section> phải có tiêu đề h1–h6 của CHÍNH nó (không tính section con) hoặc aria-label/labelledby —
//     section không tiêu đề là vùng không tên với trình đọc màn hình (W3C báo); không cần tiêu đề thì dùng div.
{
    const loi = [];
    const HOP_LE_HEAD = /^(title|meta|link|script|style|base|noscript|template)$/i;
    const QUAN_TRONG = [
        ["title", /<title[\s>]/i],
        ["canonical", /<link\b[^>]*rel=["']canonical["']/i],
        ["meta robots", /<meta\b[^>]*name=["']robots["']/i],
        ["meta description", /<meta\b[^>]*name=["']description["']/i],
        ["hreflang", /<link\b[^>]*hreflang=/i],
    ];
    let soTh = 0, soSection = 0;
    for (const f of files) {
        const r = rel(f);
        if (/^googlef[0-9a-f]+\.html$/.test(r)) continue;
        const s = fs.readFileSync(f, "utf8").replace(/<!--[\s\S]*?-->/g, (m) => " ".repeat(m.length));
        const iHead = s.search(/<\/head>/i);
        if (iHead > 0) {
            // vị trí phần tử không hợp lệ đầu tiên: thẻ lạ đứng thẳng trong head, hoặc noscript chứa thẻ lạ
            const head = s.slice(0, iHead).replace(/<(script|style|template)\b[\s\S]*?<\/\1>/gi, (m) => " ".repeat(m.length));
            let viTri = -1, ten = "";
            for (const m of head.matchAll(/<noscript\b[^>]*>([\s\S]*?)<\/noscript>|<([a-z][a-z0-9-]*)\b/gi)) {
                if (m[2] && !HOP_LE_HEAD.test(m[2]) && !/^(html|head)$/i.test(m[2])) { viTri = m.index; ten = "<" + m[2] + ">"; break; }
                const la = m[1] && [...m[1].matchAll(/<([a-z][a-z0-9-]*)\b/gi)].find((t) => !/^(link|style|meta)$/i.test(t[1]));
                if (la) { viTri = m.index; ten = "<noscript><" + la[1] + ">"; break; }
            }
            if (viTri >= 0) {
                const sau = head.slice(viTri);
                for (const [nhan, re] of QUAN_TRONG) if (re.test(sau)) loi.push(r + ": " + nhan + " đứng sau " + ten + " trong <head> — Google bỏ qua");
            }
        }
        const than = s.slice(Math.max(0, s.search(/<body[\s>]/i)))
            .replace(/<(script|style|noscript|template)\b[\s\S]*?<\/\1>/gi, " ");
        // (b) scope
        for (const tb of than.match(/<table\b[\s\S]*?<\/table>/gi) || []) {
            for (const th of tb.match(/<th\b[^>]*>/gi) || []) {
                soTh++;
                if (!/\sscope=["'](col|row|colgroup|rowgroup)["']/i.test(th)) { loi.push(r + ": <th> thiếu scope — " + th.slice(0, 50)); break; }
            }
        }
        // (c) section có tiêu đề của chính nó
        const chong = [];
        for (const m of than.matchAll(/<(\/?)(section|h[1-6])\b([^>]*)>/gi)) {
            const dong = m[1] === "/", the = m[2].toLowerCase();
            if (the === "section") {
                if (!dong) { soSection++; chong.push({ attrs: m[3], coTieuDe: /\saria-(label|labelledby)=/i.test(m[3]) }); }
                else {
                    const sec = chong.pop();
                    if (sec && !sec.coTieuDe) loi.push(r + ": <section" + (sec.attrs.match(/\sclass="[^"]*"/) || [""])[0] + "> không có tiêu đề h1–h6 — thêm tiêu đề hoặc đổi thành <div>");
                }
            } else if (!dong && chong.length) chong[chong.length - 1].coTieuDe = true;
        }
    }
    add("Thẻ HTML cho SEO: title/canonical/robots đứng trước phần tử lạ trong <head> · <th> có scope · <section> có tiêu đề",
        loi.length === 0,
        loi.length ? loi.slice(0, 4).join(" | ") + (loi.length > 4 ? " … (+" + (loi.length - 4) + ")" : "")
                   : files.length + " trang · thẻ SEO trong head đứng trước pixel · " + soTh + " ô <th> đều có scope · " + soSection + " section đều có tiêu đề");
}

// ── R33. Trang dịch sẵn 6 thứ tiếng (21/10/2026, sếp Tuấn: "dịch sẵn chứ không phải Google dịch") ──────
// /en/, /zh/, /ko/, /ja/, /ru/, /th/ do scripts/dich-trang.js sinh từ trang gốc + data/ban-dich/<mã>.json.
// (a) đủ câu — trang dịch không được mượn tạm tiếng Anh / giữ chữ gốc (tiếng Việt vừa sửa mà chưa dịch lại)
// (b) mọi câu đang dùng trong từ điển qua kiem-ban-dich.js: chỗ giữ chỗ, chữ số (giá, giờ, số đánh giá — check-facts.js
//     chỉ đọc được tiếng Việt), không tự xưng "duy nhất / số một", setup không hoa tươi / nến / hoa hồng
// (c) khuôn trang: <html lang> đúng thư mục, canonical + og:url tự trỏ, og:locale, nạp dist/chu-<mã>.js đúng vân tay,
//     không nạp data/translations.js, ô chọn ngôn ngữ đánh dấu đúng thứ tiếng của trang
// (d) WhatsApp thay Zalo (sếp chốt 21/10/2026): 0 link zalo.me của quán (số cá nhân lẫn Zalo OA, kể cả trong script),
//     0 chữ "Zalo" hiển thị, số gọi dạng +84
// (e) không sót tiếng Việt: không đoạn chữ hiển thị nào quá nửa là tiếng Việt (trừ tên quán, địa chỉ, chữ trong ngoặc)
//     — bản đầu đo tỉ lệ cả trang (≤ 2%) thì báo nhầm bài ẩm thực nhắc tên món ("bánh căn") và trang chữ Hán
// (f) link nội bộ tuyệt đối, trỏ file có thật; trang đích có bản dịch cùng tiếng thì phải trỏ bản dịch
// (g) sitemap: số trang dịch trong sitemap = số file trang dịch trên đĩa
// (h) bài viết GỐC tiếng Anh ở /blog/: WhatsApp thay Zalo, số +84, link nội bộ trỏ bản /en/ nếu có
// (i) trang gốc có link tới bài viết gốc tiếng Anh thì MỌI bản dịch phải còn link đó (17/12/2026: bản /en/ từng mất
//     sạch 8 link vì bộ sinh coi bài không có bản /en/ là "chưa dịch" rồi gỡ thẻ <a>)
{
    const loi = [];
    const MA = ["en", "zh", "ko", "ja", "ru", "th"];
    const N = require("./ngon-ngu");
    const kiem = require("./dich/kiem-ban-dich");
    const D = require("./dich-trang");
    const RE_ZALO_QUAN = new RegExp("zalo\\.me/" + N.ZALO_QUAN);
    const dangCo = MA.filter((ma) => fs.existsSync(path.join(ROOT, ma, "index.html")));
    const trangDich = [];
    const diTim = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) diTim(p); else if (p.endsWith(".html")) trangDich.push(p); } };
    for (const ma of dangCo) diTim(path.join(ROOT, ma));
    let soCau = 0, soCauLoi = 0;
    if (dangCo.length) {
        // (a) + (b)
        const cau = D.moiCau();
        for (const ma of dangCo) {
            const thieu = [];
            for (const c of cau) {
                if (c.langNguon === ma) continue;
                const d = D.dich(ma, c.khoa);
                if (d === null) { thieu.push(c.khoa); continue; }
                soCau++;
                const l = kiem.kiemCau(ma, c.khoa, d);
                if (l.length) { soCauLoi++; loi.push(ma + ": câu dịch lỗi (" + l[0] + ") — " + c.khoa.slice(0, 60)); }
            }
            if (thieu.length) loi.push(ma + ": thiếu " + thieu.length + " câu dịch (vd: " + thieu[0].slice(0, 60) + ") — node scripts/dich-trang.js --xuat " + ma);
        }
        // (c)–(f)
        // Tên quán, tên đường trong danh bạ "quán nướng ngon": giữ nguyên chữ Việt ở mọi thứ tiếng (khách đưa tài xế xem)
        const BO_TEN = [...kiem.TEN_DANH_BA, "Tiệm Nướng Trạm Dừng Chill", "Trạm Dừng Chill", "Tiệm Nướng", "TIỆM NƯỚNG", "Tiếng Việt",
            "111 Huỳnh Tấn Phát, Phường Xuân Trường - Đà Lạt, Lâm Đồng", "Huỳnh Tấn Phát", "Phường Xuân Trường", "Xuân Trường",
            "Đà Lạt", "Lâm Đồng", "Trại Mát", "Hồ Xuân Hương", "Xóm Lèo"];
        const VN = /[ạảãàáâậầấẩẫăắằặẳẵóòọõỏôộổỗồốơờớợởỡéèẻẹẽêếềệểễúùủũụưứừựửữíìỉĩịýỳỷỹỵđ]/i;
        const baiGocEn = N.trangNguon().filter((t) => t.lang === "en").map((t) => t.duongDan);
        for (const f of trangDich) {
            const r = rel(f);
            const ma = r.split("/")[0];
            // (i)
            const boChuThich = (p) => fs.readFileSync(p, "utf8").replace(/<!-- NGON-NGU:START[\s\S]*?NGON-NGU:END -->/, " ").replace(/<!--[\s\S]*?-->/g, " ");
            const fGoc = path.join(ROOT, r.slice(ma.length + 1));
            if (fs.existsSync(fGoc)) {
                const sGoc = boChuThich(fGoc), sDich = boChuThich(f);
                for (const p of baiGocEn) {
                    const re = new RegExp('<a\\s[^>]*?\\bhref="[^"]*' + path.posix.basename(p).replace(/\./g, "\\.") + '[#"?]');
                    if (re.test(sGoc) && !re.test(sDich)) loi.push(r + ": mất link tới " + p + " (trang gốc có)");
                }
            }
            const NG = N.THEO_MA[ma];
            const s = fs.readFileSync(f, "utf8");
            const urlTu = N.urlTuDuongDan(r);
            if (!new RegExp('<html[^>]*\\slang="' + NG.html + '"').test(s)) loi.push(r + ": <html lang> không phải " + NG.html);
            if (!s.includes('<link rel="canonical" href="' + urlTu + '">')) loi.push(r + ": canonical không tự trỏ " + urlTu);
            if (!s.includes('<meta property="og:url" content="' + urlTu + '">')) loi.push(r + ": og:url không tự trỏ");
            if (/<meta property="og:locale"/.test(s) && !s.includes('<meta property="og:locale" content="' + NG.og + '">')) loi.push(r + ": og:locale không phải " + NG.og);
            if (/data\/translations\.js/.test(s)) loi.push(r + ": còn nạp data/translations.js (trang dịch dùng dist/chu-" + ma + ".js)");
            const vChu = (s.match(new RegExp('/dist/chu-' + ma + '\\.js\\?v=([a-f0-9]{8})')) || [])[1];
            const fChu = path.join(ROOT, "dist", "chu-" + ma + ".js");
            const vThat = fs.existsSync(fChu) ? require("crypto").createHash("md5").update(fs.readFileSync(fChu, "utf8")).digest("hex").slice(0, 8) : null;
            if (!vChu || vChu !== vThat) loi.push(r + ": dist/chu-" + ma + ".js thiếu hoặc lệch vân tay");
            if (!new RegExp('<summary class="lang-toggle"[^>]*><svg[\\s\\S]*?<span class="lang-text">' + NG.ngan + "</span>").test(s)) loi.push(r + ": ô chọn ngôn ngữ không đánh dấu " + NG.ngan);
            // (d)
            if (RE_ZALO_QUAN.test(s)) loi.push(r + ": còn link Zalo của quán (trang nước ngoài dùng WhatsApp)");
            // Bỏ: chú thích HTML (chú thích có ">" làm regex thẻ cắt hụt, để lọt chữ tiếng Việt của chú thích) ·
            // phần tử translate="no" (tên khách viết đánh giá — cố ý giữ nguyên)
            // Thẻ nội dòng gỡ hẳn, thẻ khối thành xuống dòng → mỗi dòng là một đoạn chữ khách đọc liền
            const hien = s.replace(/<!-- NGON-NGU:START[\s\S]*?NGON-NGU:END -->/, " ").replace(/<!--[\s\S]*?-->/g, " ")
                .replace(/<(script|style|noscript|template)\b[\s\S]*?<\/\1>/gi, " ")
                .replace(/<([a-z][a-z0-9]*)\b[^>]*\stranslate="no"[^>]*>[^<]*<\/\1>/gi, " ")
                .replace(/<\/?(?:a|strong|em|b|i|span|small|sup|sub|abbr|time|mark|u|s|code|q|cite)\b[^>]*>/gi, "")
                .replace(/<[^>]+>/g, "\n").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");
            if (/\bZalo\b/i.test(hien)) loi.push(r + ": chữ \"Zalo\" còn hiển thị");
            if (/href="tel:0/.test(s)) loi.push(r + ": số gọi chưa có mã nước (tel:+84…)");
            // (e) theo TỪNG ĐOẠN, đếm theo chữ cái (chữ Hán / Thái không cách nhau bằng dấu cách): đoạn ≥ 20 chữ cái mà quá
            // nửa nằm trong từ Latin có dấu tiếng Việt → dịch sót. Tên món / địa danh lẻ ("bánh căn", "Cầu Đất") không vượt
            // nửa đoạn nên không bị bắt; tên tiếng Việt để TRONG NGOẶC sau bản dịch ("烤米纸（bánh tráng nướng）") là cố ý.
            for (const doan of hien.split("\n")) {
                const sach = BO_TEN.reduce((x, t) => x.split(t).join(" "), doan).replace(/[（(][^（）()]*[）)]/g, " ");
                const tongChu = (sach.match(/\p{L}/gu) || []).length;
                if (tongChu < 20) continue;
                const viet = (sach.match(/\p{Script=Latin}+/gu) || []).filter((w) => VN.test(w)).reduce((a, w) => a + w.length, 0);
                if (viet / tongChu > 0.5) { loi.push(r + ": đoạn chưa dịch — " + doan.trim().slice(0, 70)); break; }
            }
            // (f)
            // bỏ ô chọn ngôn ngữ: link "Tiếng Việt" trong đó CỐ Ý trỏ bản gốc
            const than = s.replace(/<!-- NGON-NGU:START[\s\S]*?NGON-NGU:END -->/, " ").replace(/<script[\s\S]*?<\/script>/g, " ");
            const dsUrl = [];
            for (const m of than.matchAll(/\s(?:href|src|data-src|poster)="([^"]+)"/g)) dsUrl.push(m[1]);
            for (const m of than.matchAll(/\s(?:srcset|data-srcset|imagesrcset)="([^"]+)"/g)) m[1].split(",").forEach((x) => dsUrl.push(x.trim().split(/\s+/)[0]));
            for (const u of dsUrl) {
                if (!u || /^(#|https?:|mailto:|tel:|data:|javascript:)/.test(u)) continue;
                if (!u.startsWith("/")) { loi.push(r + ": đường dẫn tương đối " + u); break; }
                let p = decodeURIComponent(u.split(/[?#]/)[0]).replace(/^\//, "");
                if (p === "" || p.endsWith("/")) p += "index.html";
                if (!fs.existsSync(path.join(ROOT, p))) { loi.push(r + ": trỏ file không có " + u); break; }
                if (/\.html$/.test(p) && !N.laTrangDich(p) && fs.existsSync(path.join(ROOT, ma, p))) {
                    loi.push(r + ": link " + u + " trỏ bản gốc trong khi có /" + ma + "/" + p); break;
                }
            }
        }
        // (h) bài viết GỐC tiếng Anh ở /blog/ cũng là trang cho khách nước ngoài: WhatsApp thay Zalo, số +84,
        //     link nội bộ trỏ bản /en/ nếu có (dich-trang.js suaBaiGocTiengAnh)
        for (const f of fs.readdirSync(path.join(ROOT, "blog")).filter((x) => x.endsWith(".html"))) {
            const r = "blog/" + f;
            const s = fs.readFileSync(path.join(ROOT, r), "utf8");
            if (!/<html[^>]*\slang="en"/.test(s)) continue;
            const than = s.slice(s.search(/<body\b/)).replace(/<!-- NGON-NGU:START[\s\S]*?NGON-NGU:END -->/, " ")
                .replace(/<!--[\s\S]*?-->/g, " ").replace(/<script\b[\s\S]*?<\/script>/gi, " ");
            if (RE_ZALO_QUAN.test(s)) loi.push(r + ": bài tiếng Anh còn link Zalo của quán");
            if (/\bZalo\b/.test(than.replace(/<[^>]+>/g, " "))) loi.push(r + ": bài tiếng Anh còn chữ \"Zalo\" hiển thị");
            if (/href="tel:0/.test(s)) loi.push(r + ": bài tiếng Anh: số gọi chưa có mã nước");
            for (const m of than.matchAll(/<a\s[^>]*?\bhref="\/([^"#?]*)/g)) {
                let p = m[1];
                if (p === "" || p.endsWith("/")) p += "index.html";
                if (/\.html$/.test(p) && !N.laTrangDich(p) && fs.existsSync(path.join(ROOT, "en", p))) {
                    loi.push(r + ": bài tiếng Anh trỏ /" + m[1] + " trong khi có /en/" + m[1]); break;
                }
            }
        }
        // (g)
        const sm = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
        const trongSm = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => N.duongDanTuUrl(m[1])).filter((p) => N.laTrangDich(p));
        if (trongSm.length !== trangDich.length) loi.push("sitemap có " + trongSm.length + " trang dịch, trên đĩa có " + trangDich.length);
    }
    add("Trang dịch sẵn: đủ câu · bản dịch giữ số + chỗ giữ chỗ · WhatsApp thay Zalo · không sót tiếng Việt · link đúng thứ tiếng",
        loi.length === 0,
        loi.length ? loi.slice(0, 4).join(" | ") + (loi.length > 4 ? " … (+" + (loi.length - 4) + ")" : "")
                   : (dangCo.length ? trangDich.length + " trang dịch (" + dangCo.join(", ") + ") · " + soCau + " lượt câu đều đạt · lỗi " + soCauLoi
                                    : "chưa có thứ tiếng nào được sinh trang"));
}

// ── R34. Answer-first: mỗi mục H2 trong bài index mở bằng một đoạn văn (02/11/2026, CLAUDE.md #54) ──
// AI Mode / AI Overviews trích đoạn nằm ngay dưới tiêu đề mục; mục mở bằng H3 / danh sách / bảng thì
// máy không có câu nào để trích. Luật chỉ đo CẤU TRÚC: thẻ đầu tiên sau </h2> phải là <p> và có ≥ 15 chữ.
// Đoạn đó có TRẢ LỜI đúng tiêu đề hay không là việc đọc bằng mắt (rà 02/11/2026: 157 mục / 17 bài,
// 6 mục phải viết thêm câu mở). Bỏ qua khối FAQ (section.blog-faq là H2 + hộp hỏi đáp, không phải mục văn);
// "Gợi ý cho bạn" và khối CTA nằm NGOÀI <article> nên không lọt vào.
{
    const dir = path.join(ROOT, "blog");
    const indexed = fs.readdirSync(dir).filter((f) => f.endsWith(".html")).filter((f) => {
        const m = fs.readFileSync(path.join(dir, f), "utf8").match(/name="robots" content="([^"]+)"/);
        return m && !/noindex/i.test(m[1]);
    });
    const chu = (s) => s.replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/gi, " ").replace(/\s+/g, " ").trim();
    const loi = [];
    let tong = 0, ngan = Infinity;
    for (const f of indexed) {
        const html = fs.readFileSync(path.join(dir, f), "utf8");
        const art = ((html.match(/<article class="blog-post-body[^"]*">([\s\S]*?)<\/article>/) || [])[1] || "")
            .replace(/<section class="blog-faq">[\s\S]*?<\/section>/, "");
        const re = /<h2[^>]*>([\s\S]*?)<\/h2>/g;
        let m;
        while ((m = re.exec(art))) {
            tong++;
            const tieuDe = chu(m[1]).slice(0, 50);
            const sau = art.slice(m.index + m[0].length).replace(/^\s+/, "");
            const the = ((sau.match(/^<([a-z0-9]+)/i) || [])[1] || "?").toLowerCase();
            if (the !== "p") { loi.push(f.replace(".html", "") + ": \"" + tieuDe + "\" mở bằng <" + the + ">"); continue; }
            const tu = chu(sau.split("</p>")[0]).split(" ").filter(Boolean).length;
            ngan = Math.min(ngan, tu);
            if (tu < 15) loi.push(f.replace(".html", "") + ": \"" + tieuDe + "\" đoạn mở chỉ " + tu + " chữ");
        }
    }
    add("Answer-first: mọi mục H2 của bài index mở bằng đoạn văn ≥ 15 chữ (không tính FAQ)",
        tong > 0 && loi.length === 0,
        loi.length ? loi.slice(0, 4).join(" | ") + (loi.length > 4 ? " … (+" + (loi.length - 4) + ")" : "")
                   : tong + " mục H2 / " + indexed.length + " bài đều mở bằng đoạn văn, ngắn nhất " + ngan + " chữ");
}

// ── R35. Thẻ X + schema trang dịch (20/11/2026, CLAUDE.md #58) ──────────────
// Rà schema toàn sitemap 20/11: validator.schema.org báo 0 lỗi mà vẫn sót 2 thứ nó không kiểm:
// (a) 42 trang (4 trang dịp + đường đi + chính sách dữ liệu × 7 thứ tiếng) thiếu twitter:card → X không dựng thẻ
//     ảnh lớn. Chỉ cần twitter:card: thiếu twitter:title/description/image thì X tự lấy og:* (6 trang đó đủ og:*).
// (b) Service.serviceType trên 24 trang dịp dịch còn tiếng Việt — khoá này không nằm trong KHOA_JSON_DICH của
//     dich-trang.js nên không ai dịch, mà R33 chỉ soát câu đã trích nên cũng không thấy.
//     Dấu hiệu của khoá bị bỏ sót: chuỗi trên trang dịch GIỐNG Y chuỗi trên trang tiếng Việt gốc mà còn chữ Việt.
//     Không quét "còn dấu tiếng Việt" chung chung: bản dịch cố ý giữ tên món kèm giải nghĩa ("bánh căn (mini rice
//     cakes)", "é leaves"), "à la carte", "café", địa danh "Suối Vàng" — thử 20/11 bắt nhầm 32 chuỗi như vậy.
//     Bỏ thực thể chung (#restaurant/#website cố ý giữ bản tiếng Việt — dich-trang.js THUC_THE_CHUNG), tên người
//     (review gốc), và chuỗi chỉ có danh từ riêng (areaServed "Đà Lạt").
{
    const N = require("./ngon-ngu");
    const sm = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
    const trang = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => N.duongDanTuUrl(m[1]));
    const THUC_THE_CHUNG = /^(Restaurant|LocalBusiness|FoodEstablishment|Organization|WebSite|PostalAddress|GeoCoordinates|Brand|Place)$/;
    const VN = /[ạảãàáâậầấẩẫăắằặẳẵóòọõỏôộổỗồốơờớợởỡéèẻẹẽêếềệểễúùủũụưứừựửữíìỉĩịýỳỷỹỵđ]/i;
    const RIENG = /(tiệm nướng )?trạm dừng chill|huỳnh tấn phát|phường xuân trường|xuân trường|đà lạt|lâm đồng|trại mát|xóm lèo/gi;
    const chuoiSchema = (s, goi) => {
        for (const m of s.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
            let o;
            try { o = JSON.parse(m[1]); } catch (e) { continue; }
            (function duyet(x) {
                if (Array.isArray(x)) return x.forEach(duyet);
                if (!x || typeof x !== "object") return;
                const loai = [].concat(x["@type"] || []);
                if (loai.some((t) => THUC_THE_CHUNG.test(t))) return;
                for (const [k, v] of Object.entries(x)) {
                    if (typeof v === "string") {
                        if (k[0] === "@" || /^https?:/.test(v) || (loai.includes("Person") && k === "name")) continue;
                        goi(v, loai.join("/") + "." + k);
                    } else duyet(v);
                }
            })(o);
        }
    };
    const thieuCard = [];
    const sotViet = [];
    let soChuoi = 0;
    for (const p of trang) {
        const f = path.join(ROOT, p);
        if (!fs.existsSync(f)) continue;
        const s = fs.readFileSync(f, "utf8");
        if (!/<meta name="twitter:card" content="summary(_large_image)?">/.test(s)) thieuCard.push(p);
        if (!N.laTrangDich(p)) continue;
        const goc = path.join(ROOT, p.replace(/^[a-z]{2}\//, ""));
        if (!fs.existsSync(goc)) continue;
        const tapGoc = new Set();
        chuoiSchema(fs.readFileSync(goc, "utf8"), (v) => tapGoc.add(v));
        chuoiSchema(s, (v, cho) => {
            soChuoi++;
            if (tapGoc.has(v) && VN.test(v.replace(RIENG, ""))) sotViet.push(p + " " + cho + ": " + v.slice(0, 50));
        });
    }
    add("Thẻ X (twitter:card) đủ mọi trang sitemap · schema trang dịch không sót chữ Việt (ngoài thực thể chung + danh từ riêng)",
        thieuCard.length === 0 && sotViet.length === 0,
        thieuCard.length || sotViet.length
            ? [...thieuCard.slice(0, 3).map((x) => x + ": thiếu twitter:card"), ...sotViet.slice(0, 3)].join(" | ") +
              " (thiếu thẻ X " + thieuCard.length + " · sót chữ Việt " + sotViet.length + ")"
            : trang.length + " trang có twitter:card · " + soChuoi + " chuỗi schema trên trang dịch đều đã dịch");
}

// ── R36. Mọi bài blog đang index có CHỖ để bot ghi ngày sửa (20/11/2026, CLAUDE.md #58) ──
// cap-nhat-lastmod.js (CI sau mỗi lần push .html) đóng ngày ngược vào nguồn: bài trụ cột → "dateModified" trong khối
// của nó ở data/blog-seo.js; bài thường → "_dateModified" trong khối ở data/blog-data.js. Thiếu chỗ là script dừng
// lỗi → bot đứng HẲN (không đóng ngày, không báo IndexNow cho bất kỳ trang nào). Đã xảy ra 15–20/11/2026: 4 bài Noel
// là bài thường, chưa có ô nào, 5 lần push liền bot đỏ mà không ai thấy. Luật dò bằng ĐÚNG regex ranh giới khối của bot.
{
    const sm = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
    const bai =[...sm.matchAll(/<loc>https:\/\/tramdungchill\.vn\/blog\/([^/<]+)\.html<\/loc>/g)].map((m) => m[1]);
    const khoiTheoMa = (txt, re) => {
        const moc = [...txt.matchAll(re)].map((m) => ({ ma: m[1], dau: m.index }));
        const out = {};
        moc.forEach((k, i) => { out[k.ma] = txt.slice(k.dau, i + 1 < moc.length ? moc[i + 1].dau : txt.length); });
        return out;
    };
    const truCot = khoiTheoMa(fs.readFileSync(path.join(ROOT, "data/blog-seo.js"), "utf8"), /^ {4}"([^"]+)"\s*:\s*\{[ \t]*$/gm);
    const thuong = khoiTheoMa(fs.readFileSync(path.join(ROOT, "data/blog-data.js"), "utf8"), /^ {4}\{[ \t]*\r?\n {8}id: "([^"]+)",/gm);
    const loi = [];
    let soTruCot = 0, soThuong = 0;
    for (const ma of bai) {
        if (truCot[ma]) {
            soTruCot++;
            if (!/"dateModified"\s*:\s*"\d{4}-\d{2}-\d{2}"/.test(truCot[ma])) loi.push(ma + ": khối trụ cột thiếu \"dateModified\"");
        } else if (thuong[ma]) {
            soThuong++;
            const o = (thuong[ma].match(/"?_dateModified"?\s*:\s*"(\d{4}-\d{2}-\d{2})"/) || [])[1];
            if (!o) loi.push(ma + ": bài thường thiếu _dateModified trong blog-data.js");
        } else loi.push(ma + ": không có khối nào trong blog-seo.js lẫn blog-data.js");
    }
    add("Mọi bài blog đang index có chỗ cho bot ghi ngày sửa (trụ cột: dateModified · bài thường: _dateModified)",
        bai.length > 0 && loi.length === 0,
        loi.length ? loi.slice(0, 4).join(" | ") + (loi.length > 4 ? " … (+" + (loi.length - 4) + ")" : "")
                   : bai.length + " bài index · " + soTruCot + " trụ cột + " + soThuong + " bài thường đều có ô ngày");
}

// ── R37. Các trang tuyển dụng: JobPosting khớp chữ hiện trên trang (28/12/2026, sổ tay #65) ──
// Google chỉ cho gắn JobPosting ở trang có ĐÚNG một việc ⇒ trang chung /tuyen-dung/ (3 việc) không được có, mỗi trang việc có đúng một khối.
// Lương, giờ làm nằm ở BA chỗ (thẻ ở trang chung · thẻ ở trang việc · khối JOB_JSONLD), sửa một chỗ quên chỗ kia là Google thấy tin khác người đọc.
// Kèm: trong thân trang chỉ có số tuyển dụng, không lẫn số đặt bàn của quán.
{
    const TRANG_VIEC = ["phuc-vu", "bep-chinh", "phu-bep"];
    // Bài viết cho người tìm việc (01/01/2027): nhắc lương cả 3 việc ở đầu trang và trong bảng, đổi lương mà quên bài là báo đỏ.
    const TRANG_BAI = ["viec-lam-da-lat-bao-an-o.html"];
    const mucLuong = [];
    const doc = (p) => fs.readFileSync(path.join(ROOT, "tuyen-dung", p), "utf8");
    const thanCua = (s) => (s.match(/<main[\s\S]*<\/main>/) || [""])[0].replace(/<!--[\s\S]*?-->/g, " ");
    const chu = (x) => String(x).replace(/<\/?(?:span|strong|a|time)\b[^>]*>/g, "").replace(/<[^>]+>/g, " ")
        .replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
    const theViec = (than, ma) => (than.match(new RegExp('<article[^>]*\\bid="' + ma + '"[\\s\\S]*?</article>')) || [""])[0];
    const viecTrong = (s) => [...s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
        .map((m) => { try { return JSON.parse(m[1]); } catch (e) { return {}; } })   // hỏng thì R6 đã báo
        .filter((j) => j["@type"] === "JobPosting");
    const trieu = (n) => String(n / 1e6).replace(".", ",");
    const bad = [];
    const chung = doc("index.html"), thanChung = thanCua(chung);
    if (viecTrong(chung).length) bad.push("index.html: có JobPosting — trang này có 3 việc, Google chỉ cho gắn ở trang có đúng một việc");
    for (const ma of TRANG_VIEC) {
        const p = ma + ".html", s = doc(p), than = thanCua(s), ds = viecTrong(s), the = theViec(than, ma);
        if (ds.length !== 1 || (than.match(/<article\b/g) || []).length !== 1) { bad.push(p + ": phải có đúng một thẻ việc và một khối JobPosting (đang " + ds.length + " khối)"); continue; }
        if (!the) { bad.push(p + ": không có thẻ việc id=" + ma); continue; }
        const j = ds[0], v = (j.baseSalary || {}).value || {};
        if (chu(the) !== chu(theViec(thanChung, ma))) bad.push(p + ": thẻ việc khác thẻ cùng tên ở trang chung /tuyen-dung/");
        if (!thanChung.includes('href="' + p + '"')) bad.push("index.html: không có link sang " + p);
        if (j.url !== "https://tramdungchill.vn/tuyen-dung/" + p) bad.push(p + ": url trong JobPosting là " + j.url);
        // Google loại cả tin nếu nơi tuyển chỉ khai Restaurant (thử máy Google 29/12/2026); validator.schema.org không bắt được lỗi này.
        const noi = j.hiringOrganization || {}, loaiNoi = [].concat(noi["@type"] || []);
        if (!loaiNoi.includes("Organization") || !loaiNoi.includes("Restaurant") || noi["@id"] !== "https://tramdungchill.vn/#restaurant") bad.push(p + ": hiringOrganization phải khai @type [\"Organization\", \"Restaurant\"] và @id #restaurant (đang " + JSON.stringify(noi["@type"]) + ")");
        if (!chu((the.match(/<h3[^>]*>([\s\S]*?)<\/h3>/) || [])[1]).startsWith(j.title)) bad.push(p + ": title \"" + j.title + "\" khác tên việc trên trang");
        const muc = trieu(v.minValue) + "–" + trieu(v.maxValue) + " triệu đồng/tháng";
        mucLuong.push([ma, j.title, trieu(v.minValue) + "–" + trieu(v.maxValue) + " triệu"]);
        if (v.unitText !== "MONTH" || (j.baseSalary || {}).currency !== "VND" || !chu(the).includes(muc)) bad.push(p + ": lương \"" + muc + "\" không có trong thẻ việc");
        for (const k of ["datePosted", "validThrough"]) if ((k === "datePosted" || j[k]) && !than.includes('<time datetime="' + j[k] + '">')) bad.push(p + ": " + k + " " + j[k] + " không hiện trên trang");
        for (const cau of String(j.description).split(/<[^>]+>/).map(chu).filter(Boolean)) if (!chu(than).includes(cau)) bad.push(p + ": mô tả có \"" + cau.slice(0, 50) + "\" mà trang không có");
    }
    for (const p of TRANG_BAI) {
        const s = doc(p), than = thanCua(s);
        if (viecTrong(s).length) bad.push(p + ": có JobPosting — bài nhắc cả 3 việc, Google chỉ cho gắn ở trang có đúng một việc");
        if (!thanChung.includes('href="' + p + '"')) bad.push("index.html: không có link sang " + p);
        const dau = chu((than.match(/<ul class="td-luong">[\s\S]*?<\/ul>/) || [""])[0]), bang = [...than.matchAll(/<tr>[\s\S]*?<\/tr>/g)].map((m) => m[0]);
        for (const [ma, ten, muc] of mucLuong) {
            if (!dau.includes(ten + " " + muc)) bad.push(p + ": dòng lương đầu trang của " + ten + " khác trang việc (" + muc + ")");
            const dong = bang.find((r) => r.includes('href="' + ma + '.html"')) || "";
            if (!chu(dong).includes(muc)) bad.push(p + ": bảng ba việc ghi lương " + ten + " khác trang việc (" + muc + ")");
        }
    }
    for (const p of ["index.html"].concat(TRANG_VIEC.map((x) => x + ".html"), TRANG_BAI)) {
        for (const m of thanCua(doc(p)).matchAll(/href="(?:tel:|https:\/\/zalo\.me\/)([^"]+)"/g)) if (m[1] !== "0982713149") bad.push(p + ": thân trang có nút gọi / Zalo tới " + m[1] + " — chỉ dùng số tuyển dụng");
    }
    add("Trang tuyển dụng: mỗi việc một trang, JobPosting khớp chữ hiện trên trang, chỉ một số liên hệ", bad.length === 0,
        bad.length ? bad.slice(0, 4).join(" | ") : TRANG_VIEC.length + " việc khớp tên, lương, ngày đăng và từng câu mô tả; trang chung không gắn JobPosting");
}

// ── In kết quả ───────────────────────────────────────────────────────────
console.log("\n🔎 SEO + GEO VERIFY — tramdungchill.vn");
console.log("   Chuẩn: Google AI optimization guide (10/07/2026)\n");

let fails = 0;
for (const r of results) {
    if (!r.ok) fails++;
    console.log("  " + (r.ok ? "✅" : "❌") + "  " + r.name);
    console.log("        " + r.detail);
}

console.log("\n  " + (results.length - fails) + "/" + results.length + " mục PASS" +
    (fails ? "  —  " + fails + " mục cần sửa" : "  —  tất cả đạt"));

process.exit(fails ? 1 : 0);
