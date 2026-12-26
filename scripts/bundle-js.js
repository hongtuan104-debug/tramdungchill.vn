/***
 * bundle-js.js
 * Bundles and minifies JavaScript files for production.
 * Zero npm dependencies — only Node built-ins (fs, path).
 *
 * Output:
 *   dist/common.min.js  — shared modules (layout-loader, utils, schema-generator, navbar, i18n, scroll-ui, app)
 *   dist/index.min.js   — index page specific (hero, gallery, booking)
 *   dist/blog.min.js    — blog page specific (blog-renderer)
 *   dist/menu.min.js    — menu page specific (menu-flipbook)
 *   dist/lazy-tracking.min.js — hoãn pixel (mọi trang)
 *   dist/do-khach-that.min.js — đo Core Web Vitals khách thật, lazy-tracking nạp sau pixel
 */

"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");

// ── File groups ──────────────────────────────────────────────

const COMMON_FILES = [
    "components/layout-loader.js",
    "js/utils.js",
    "js/so-dien-thoai.js",   // kiểm số điện thoại dùng chung: form trang chủ + 4 trang dịp (22/10/2026)
    "js/navbar.js",
    "js/i18n.js",
    "js/scroll-ui.js",
    "js/fab-contact.js",
    "js/thanh-dat-ban.js",   // thanh đặt bàn + nút lên đầu cho trang con (26/09/2026)
    "js/lop-3d.js",          // the nghieng theo chuot, moi trang tru bai blog (26/12/2026)
    "js/app.js"
];

const INDEX_FILES = [
    "js/hero.js",
    "js/gallery.js",
    "js/booking.js",
    "js/sticky-tiktok.js"
];

const BLOG_FILES = [
    "js/blog-renderer.js"
];

const MENU_FILES = [
    "js/menu-flipbook.js"
];

/* lazy-tracking chạy trên cả 152 trang (kể cả bài blog, trang dịp) nên tách bundle
   riêng thay vì gộp vào common. Trước 13/09/2026 trang nạp thẳng js/lazy-tracking.js
   chưa nén — PageSpeed mục "Rút gọn JavaScript": 3,3 KiB, phí 2,7 KiB, gần như toàn
   là chú thích giải thích lịch sử sửa. Chú thích vẫn giữ nguyên ở file nguồn. */
const TRACKING_FILES = [
    "js/lazy-tracking.js"
];

// ── Simple minifier (no npm deps) ───────────────────────────

function minify(source) {
    let out = source;

    // Remove multi-line comments (but keep conditional / license comments starting with /*!)
    out = out.replace(/\/\*(?!\!)[\s\S]*?\*\//g, "");

    // Remove single-line comments (careful not to strip URLs like https://)
    // Only remove // comments that appear at the start of a line or after whitespace/semicolons
    out = out.replace(/(^|[\s;,{}()])\/\/(?![\/\*]).*$/gm, "$1");

    // Collapse multiple blank lines into one newline
    out = out.replace(/\n{3,}/g, "\n\n");

    // Trim trailing whitespace on each line
    out = out.replace(/[ \t]+$/gm, "");

    // Collapse runs of spaces/tabs (but not newlines) into a single space
    out = out.replace(/[ \t]{2,}/g, " ");

    // Remove leading whitespace on each line (indentation)
    out = out.replace(/^[ \t]+/gm, "");

    // Remove empty lines
    out = out.replace(/^\s*\n/gm, "");

    return out.trim() + "\n";
}

// ── Concatenate & minify a list of relative paths ────────────

function bundle(files, outName) {
    const parts = [];
    for (const rel of files) {
        const abs = path.join(ROOT, rel);
        if (!fs.existsSync(abs)) {
            console.error("  WARNING: file not found — " + rel);
            continue;
        }
        const src = fs.readFileSync(abs, "utf8");
        // Add a separator comment so we can debug later
        parts.push("/* --- " + rel + " --- */");
        parts.push(src);
    }
    const concatenated = parts.join("\n");
    const minified = minify(concatenated);
    const outPath = path.join(DIST, outName);
    fs.writeFileSync(outPath, minified, "utf8");

    const origSize = Buffer.byteLength(concatenated, "utf8");
    const minSize = Buffer.byteLength(minified, "utf8");
    const pct = origSize ? Math.round((1 - minSize / origSize) * 100) : 0;
    console.log(
        "  " + outName + "  " +
        (origSize / 1024).toFixed(1) + " KB → " +
        (minSize / 1024).toFixed(1) + " KB  (" + pct + "% smaller)"
    );
    return outPath;
}

// ── Main ─────────────────────────────────────────────────────

console.log("Bundling JavaScript...");

if (!fs.existsSync(DIST)) {
    fs.mkdirSync(DIST, { recursive: true });
    console.log("  Created dist/ directory");
}

const outputs = [];
outputs.push(bundle(COMMON_FILES, "common.min.js"));
outputs.push(bundle(INDEX_FILES, "index.min.js"));
outputs.push(bundle(BLOG_FILES, "blog.min.js"));
outputs.push(bundle(MENU_FILES, "menu.min.js"));
/* Đo Core Web Vitals của khách thật (15/09/2026, checklist #13 mục 103 — xem js/do-khach-that.js).
   Thư viện web-vitals đã nén sẵn nên ghép NGUYÊN VĂN, không cho qua minify(): bộ nén tự viết ở trên
   bỏ "// ..." bằng regex, gặp code đã nén có chuỗi/regex chứa "//" là cắt hỏng mà không báo.
   Phải sinh TRƯỚC lazy-tracking.min.js: file đó mang tên + vân tay của bundle này. */
const RUM_THU_VIEN = "js/vendor/web-vitals.attribution.iife.js";
const RUM_FILES = ["js/do-khach-that.js"];
{
    const thuVien = fs.readFileSync(path.join(ROOT, RUM_THU_VIEN), "utf8").replace(/^\/\/# sourceMappingURL=.*$/gm, "").trim();
    const baoCao = RUM_FILES.map((f) => fs.readFileSync(path.join(ROOT, f), "utf8")).join("\n");
    const ra = path.join(DIST, "do-khach-that.min.js");
    fs.writeFileSync(ra, thuVien + "\n" + minify(baoCao), "utf8");
    console.log("  do-khach-that.min.js  " + (fs.statSync(ra).size / 1024).toFixed(1) + " KB  (web-vitals nguyên văn + bộ gửi GA4)");
    outputs.push(ra);
}
outputs.push(bundle(TRACKING_FILES, "lazy-tracking.min.js"));
{
    const lazyPath = path.join(DIST, "lazy-tracking.min.js");
    const s = fs.readFileSync(lazyPath, "utf8");
    const v = require("./van-tay").bamFile(path.join(DIST, "do-khach-that.min.js"));
    if (!s.includes("'__DO_KHACH_THAT__'") || !v) {
        console.error("  FAIL  lazy-tracking.min.js: không thấy chỗ giữ chỗ '__DO_KHACH_THAT__' để gắn file đo khách thật");
        process.exit(1);
    }
    fs.writeFileSync(lazyPath, s.replace("'__DO_KHACH_THAT__'", "'do-khach-that.min.js?v=" + v + "'"), "utf8");
}

// ── Syntax-check each bundle ─────────────────────────────────

console.log("\nVerifying syntax...");
const { execSync } = require("child_process");
let allOk = true;
for (const filePath of outputs) {
    try {
        execSync("node -c " + JSON.stringify(filePath), { stdio: "pipe" });
        console.log("  OK  " + path.basename(filePath));
    } catch (e) {
        console.error("  FAIL  " + path.basename(filePath));
        console.error(e.stderr ? e.stderr.toString() : e.message);
        allOk = false;
    }
}

if (!allOk) {
    console.error("\nSyntax errors found! Please fix before deploying.");
    process.exit(1);
}

console.log("\nDone! " + outputs.length + " JS bundles written to dist/");

// ── CSS Minification ─────────────────────────────────────────

console.log("\nMinifying CSS...");

function minifyCSS(source) {
    let out = source;
    // Remove CSS comments
    out = out.replace(/\/\*[\s\S]*?\*\//g, "");
    // Remove newlines
    out = out.replace(/\n/g, "");
    // Collapse whitespace
    out = out.replace(/\s{2,}/g, " ");

    /* Cất riêng nội dung trong NGOẶC TRÒN trước khi bỏ dấu cách quanh dấu câu.
       Bên trong calc()/min()/max()/clamp(), dấu + và - là TOÁN TỬ và CSS bắt buộc
       phải có dấu cách hai bên: "calc(50%+20px)" là biểu thức hỏng. Bản cũ xoá
       cách quanh "+" (vốn để nén bộ chọn anh em "a + b") trên toàn file, nên từ
       lúc có rule đó production chạy 2 calc hỏng (phát hiện 13/09/2026):
         - .hero-scroll-hint{bottom:calc(16px+env(...))} — có env() nên trình duyệt
           chỉ thấy hỏng lúc tính giá trị → "unset" luôn cả bottom:30px gốc → chữ
           "Cuộn xuống" trên mobile bị căn GIỮA hero, đè lên dòng mô tả, và nhảy
           365px khi CSS async về (layout shift 0,019).
         - .lightbox-next{left:calc(50%+20px)} — nút "ảnh tiếp" trên mobile mất vị trí.
       Trong ngoặc chỉ gộp khoảng trắng và bỏ cách quanh "," ":" (an toàn ở mọi
       ngữ cảnh: rgba(), media query, :not()...). Máy canh: R8n trong seo-geo-verify.js. */
    const trongNgoac = [];
    out = out.replace(/\((?:[^()]|\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\))*\)/g, (m) => {
        trongNgoac.push(m.replace(/\s+/g, " ").replace(/\s*([,:])\s*/g, "$1").replace(/\(\s+/g, "(").replace(/\s+\)/g, ")"));
        return "\u0001" + (trongNgoac.length - 1) + "\u0001";
    });
    // Bỏ dấu cách quanh dấu câu (ngoài ngoặc tròn). Riêng dấu ":" chỉ bỏ cách phía SAU nó:
    // cách phía TRƯỚC ":" trong bộ chọn là tổ hợp con cháu, ".the :is(a, b)" khác hẳn ".the:is(a, b)".
    // Bản cũ xoá cả hai phía nên mọi rule dạng "cha :is(...)" / "cha :where(...)" hỏng lặng lẽ
    // (gặp 09/2026 khi đưa giao diện A+C vào: thẻ FAQ tối không lên màu). Khai báo "color : red"
    // còn lại "color :red", vẫn hợp lệ. Trên CSS cũ (không có bộ chọn nào như vậy) đầu ra y hệt.
    out = out.replace(/\s*([{};,>~+])\s*/g, "$1");
    out = out.replace(/:\s+/g, ":");
    out = out.replace(/\u0001(\d+)\u0001/g, (_, i) => trongNgoac[+i]);
    if (/\u0001/.test(out)) throw new Error("minifyCSS: còn sót dấu giữ chỗ trong CSS đã nén");

    // Remove trailing semicolons before }
    out = out.replace(/;}/g, "}");
    // Remove leading/trailing whitespace
    out = out.trim();
    return out + "\n";
}

// style.min.css  — dùng cho trang chủ, menu, blog index, các landing dịp.
// blog-post.min.css — style cho NỘI DUNG bài viết. Trước đây css/blog-post.css
//   nằm trong repo nhưng KHÔNG file nào nạp: template bài chỉ <link> tới
//   css/style.css, mà file đó không hề chứa .blog-post-body. Hệ quả là 64
//   selector định dạng h2/h3/đoạn văn/danh sách/bảng trong bài đều vô hiệu,
//   nội dung bài rơi về style mặc định của trình duyệt.
const CSS_BUNDLES = [
    { src: "style.css", out: "style.min.css" },
    { src: "blog-post.css", out: "blog-post.min.css" },
    // dip-landing.css chi 4 trang dip dung, nen giu file rieng thay vi gop
    // vao style.css — gop se bat 147 trang con lai tai them 8,9 KB CSS chet.
    // Truoc 05/09/2026 no duoc nap thang tu css/ nen khong minify va khong
    // co van tay: sua CSS xong khach cu van thay ban cu.
    { src: "dip-landing.css", out: "dip-landing.min.css" },
    // Lop wow cua blog (25/09/2026): ~3,5 KB gzip moi file. Nam trong style.min.css thi moi
    // trang nap CSS dong bo (menu, dip, duong di, 141 bai...) deu phai tai + tinh ca lop cua
    // trang khac. Link dat NGAY SAU style.min.css de cascade giu nguyen.
    { src: "wow-blog-ds.css", out: "wow-blog-ds.min.css" },   // blog.html + tac-gia/
    { src: "wow-blog-bai.css", out: "wow-blog-bai.min.css" }, // templates/blog-post.html
    // Giao diện mùa (27/09/2026, CLAUDE.md #48): KHÔNG trang nào link thẳng. Đoạn script đầu
    // trang (scripts/mua-le.js) chỉ nạp trong mùa, sau sự kiện load → ngoài mùa khách tải 0 byte.
    { src: "mua-noel.css", out: "mua-noel.min.css" },
    { src: "mua-tet.css", out: "mua-tet.min.css" }
];

for (const b of CSS_BUNDLES) {
    const cssFile = path.join(ROOT, "css", b.src);
    if (!fs.existsSync(cssFile)) {
        console.error("  WARNING: khong tim thay css/" + b.src);
        continue;
    }
    const cssSource = fs.readFileSync(cssFile, "utf8");
    const cssMinified = minifyCSS(cssSource);
    fs.writeFileSync(path.join(DIST, b.out), cssMinified, "utf8");

    const cssOrig = Buffer.byteLength(cssSource, "utf8");
    const cssMin = Buffer.byteLength(cssMinified, "utf8");
    const cssPct = cssOrig ? Math.round((1 - cssMin / cssOrig) * 100) : 0;
    console.log(
        "  " + b.out + "  " +
        (cssOrig / 1024).toFixed(1) + " KB → " +
        (cssMin / 1024).toFixed(1) + " KB  (" + cssPct + "% smaller)"
    );
}
// CSS mùa: ghép hình tàu mùa + nhúng hình css/mua/*.svg. Lỗi ở đây phải DỪNG build: để lọt
// thì dist/mua-*.min.css còn chỗ giữ "TAU-MUA", vào mùa khách thấy tàu trống.
require("./mua-le").hoanTatCss(DIST);

// ── Footer dùng chung cho mọi trang ──────────────────────────────
// Chạy ở đây để không ai quên: footer nằm trong 7 file (component + template bài
// + 404 + 4 trang dịp), sửa tay từng file là cách cũ đã đẻ ra 5 footer lệch nhau.
// Nướng thanh nav vào 4 trang còn nạp nav lúc chạy (index/menu/blog/đường-đi).
// Phải chạy TRƯỚC generate-footer.js: cả hai cùng sửa các file đó, chạy sau thì
// bản đọc vào của script kia đã cũ.
console.log("");
console.log("Đồng bộ nav...");
try {
    require("child_process").execSync("node " + JSON.stringify(path.join(__dirname, "generate-nav.js")), { stdio: "inherit" });
} catch (e) {
    console.error("  Bước này lỗi (khong chan build): " + e.message);
}

console.log("\nĐồng bộ footer...");
try {
    require("child_process").execSync("node " + JSON.stringify(path.join(__dirname, "generate-footer.js")), { stdio: "inherit" });
} catch (e) {
    console.error("  Bước này lỗi (khong chan build): " + e.message);
}

// ── Preconnect + vân tay CSS cho các trang tĩnh ──────────────────
// Chạy SAU khi có dist/style.min.css để băm được nội dung. Không có bước này
// thì sửa CSS xong người dùng vẫn thấy bản cũ trong cache.
console.log("\nGắn preconnect + vân tay CSS/JS...");
try {
    require("child_process").execSync("node " + JSON.stringify(path.join(__dirname, "toi-uu-tai-trang.js")), { stdio: "inherit" });
} catch (e) {
    console.error("  Bước này lỗi (khong chan build): " + e.message);
}


// ── Sinh menu.html (JSON-LD MenuItem + danh sach mon tinh) tu data/menu-data.js ──
console.log("\nGenerating menu.html (schema + static list)...");
try {
    require("./generate-menu").generateMenu();
} catch (e) {
    console.error("  Menu generation failed (khong chan build): " + e.message);
}

// ── Chen quyen menu anh (26 trang) vao menu.html ────────────────
// Chay SAU generate-menu de khong bi ghi de lan nhau (hai script sua cung file,
// moi script chi dong vao vung marker cua minh).
console.log("\nChen quyen menu anh (flipbook)...");
try {
    const flip = require("./generate-menu-flipbook");
    flip.generateMenuFlipbook();
    flip.generateMenuPreview();
} catch (e) {
    console.error("  Flipbook generation failed (khong chan build): " + e.message);
}

// Chen width/height that vao moi <img> con thieu. Khong co cap nay, trinh duyet
// khong biet ti le anh nen danh cho no chieu cao 0px roi bung ra khi tai xong,
// day chu ben duoi xuong — dung dinh nghia CLS. Ra soat 04/09/2026 dem duoc 770
// the <img> thieu. Chay duoc nhieu lan: the nao du width+height thi bo qua.
console.log("");
console.log("Chen kich thuoc anh...");
try {
    require("./chen-kich-thuoc-anh").chay();
} catch (e) {
    console.error("  Buoc nay loi (khong chan build): " + e.message);
}

// ── Đồng bộ danh sách precache của service worker ────────────────
// Chạy SAU MỌI bước sửa HTML, vì hai lý do:
//  1) toi-uu-tai-trang.js vừa đổi URL trong HTML sang dạng mang ?v=, mà bộ xử lý
//     fetch của sw.js khớp URL CHÍNH XÁC. Lệch nhau thì bản precache trỏ vào URL
//     không ai gọi — tải về rồi vứt đi, mất luôn vỏ offline (bài học v9).
//  2) CACHE_NAME băm từ nội dung các file precache, trong đó có index.html —
//     mà generate-menu-preview và chen-kich-thuoc-anh còn sửa file đó ở trên.
//     Đặt bước này lên trước chúng thì hash tính từ bản cũ, phải build hai lần
//     mới ra đúng tên cache.
console.log("");
console.log("Dong bo service worker...");
try {
    require("./cap-nhat-sw").chay();
} catch (e) {
    console.error("  Buoc nay loi (khong chan build): " + e.message);
}

// ── Trang dịch sẵn 6 thứ tiếng (21/10/2026) ──────────────────────
// Sinh /en/, /zh/… từ trang tiếng Việt vừa build xong + data/ban-dich/<mã>.json. Chạy TRƯỚC cắt
// phông (để bộ ký tự có cả chữ Latin của bản dịch: dấu nháy cong, chữ có dấu trong tên riêng…) và
// chạy LẠI ở cuối (vân tay phông/CSS đổi sau cắt phông thì trang dịch phải mang vân tay mới).
function chayDichTrang() {
    try {
        require("child_process").execSync("node " + JSON.stringify(path.join(__dirname, "dich-trang.js")), { stdio: "inherit" });
    } catch (e) {
        console.error("  Bước dịch trang lỗi: " + e.message);
        process.exitCode = 1;
    }
}
console.log("\nSinh trang dịch...");
chayDichTrang();

// Cat nho phong xuong dung ky tu site dung. Chay CUOI CUNG: no quet chu tu cac
// file .html, ma nav/footer/menu deu vua duoc sinh o cac buoc tren.
console.log("");
console.log("Cat nho phong...");
try {
    require("child_process").execSync("node " + JSON.stringify(path.join(__dirname, "cat-phong.js")), { stdio: "inherit" });
} catch (e) {
    console.error("  Buoc nay loi (khong chan build): " + e.message);
}

// Cắt phông xong thì file phông có thể đã đổi nội dung (bộ ký tự site đổi) → vân tay phông
// trong dist/*.css + thẻ preload phải tính lại, kéo theo vân tay CSS và precache sw.js
// (14/09/2026, CLAUDE.md bug #27). Chạy lại được nhiều lần: không đổi gì thì không ghi gì.
console.log("");
console.log("Gan lai van tay phong + CSS sau khi cat phong...");
try {
    require("child_process").execSync("node " + JSON.stringify(path.join(__dirname, "toi-uu-tai-trang.js")), { stdio: "pipe" });
    require("./cap-nhat-sw").chay();
} catch (e) {
    console.error("  Buoc nay loi (khong chan build): " + e.message);
}

console.log("\nSinh lại trang dịch (vân tay phông/CSS mới)...");
chayDichTrang();

console.log("\nAll done!");
