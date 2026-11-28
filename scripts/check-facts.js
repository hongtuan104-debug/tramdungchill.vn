#!/usr/bin/env node
/**
 * LUOI CANH SO LIEU - Tram Dung Chill
 * ===================================
 * Muc dich: bat cac con so tren website mau thuan voi nguon chuan.
 *
 * Vi sao can: so danh gia Google, so mon, gia, gio mo cua... nam rai rac
 * hang chuc file. Sua 1 cho quen 1 cho -> Google va AI (ChatGPT, Claude,
 * Perplexity) doc phai so cu roi noi sai voi khach.
 *
 * Cach chay:  node scripts/check-facts.js
 * Thoat 0 = sach. Thoat 1 = co so sai (in ro file:dong).
 *
 * Nguon chuan: data/facts.json
 * Rieng SO MON: khong khai tay - script tu dem tu data/menu-data.js.
 */

'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

// Thu muc bo qua:
//  - dist/    : file may sinh tu js/, kiem ban goc la du
//  - scripts/ : khong phuc vu nguoi doc (robots.txt da Disallow), va chu thich
//               trong script co nhac lai so CU cho muc dich lich su -> bao oan
//  - docs, plans, dev : tai lieu noi bo, robots.txt da Disallow
const SKIP_DIRS = new Set([
  '.git', 'node_modules', 'dist', 'assets', '.claude',
  'scripts', 'docs', 'plans', 'dev',
  // data/ban-dich: tu dien dich giu ca cau CU (khoa = cau tieng Viet truoc khi sua) nen doi so o nguon la cau cu
  // trong tu dien "sai" hang loat (24/10/2026: 500 cho). Khach khong doc tu dien — trang dich /en/ /zh/… van duoc quet.
  'ban-dich',
]);
// File bo qua: chinh nguon chuan (khop hien nhien, kiem se vo nghia)
const SKIP_FILES = new Set([path.join('data', 'facts.json')]);
const EXTS = new Set(['.html', '.js', '.txt', '.json']);

const errors = [];
const warnings = [];

function fail(msg) {
  console.error('\nLOI NGHIEM TRONG: ' + msg);
  process.exit(2);
}

// ---------------------------------------------------------------- nguon chuan
let FACTS;
try {
  FACTS = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'facts.json'), 'utf8'));
} catch (e) {
  fail('khong doc duoc data/facts.json — ' + e.message);
}

// ------------------------------------------------- dem so mon that tu menu-data
function demSoMon() {
  const src = fs.readFileSync(path.join(ROOT, 'data', 'menu-data.js'), 'utf8');
  let MENU_CATEGORIES, MENU_ITEMS;
  try {
    ({ MENU_CATEGORIES, MENU_ITEMS } = new Function(
      src + '; return { MENU_CATEGORIES, MENU_ITEMS };'
    )());
  } catch (e) {
    fail('khong doc duoc data/menu-data.js — ' + e.message);
  }
  if (!Array.isArray(MENU_CATEGORIES) || !MENU_ITEMS) {
    fail('data/menu-data.js thieu MENU_CATEGORIES hoac MENU_ITEMS');
  }
  const ten = new Set();
  for (const c of MENU_CATEGORIES) {
    for (const it of MENU_ITEMS[c.id] || []) {
      if (it && it.name) ten.add(it.name.trim().toLowerCase());
    }
  }
  if (ten.size === 0) fail('dem duoc 0 mon tu menu-data.js — chac chan sai');
  return ten.size;
}

const SO_MON = demSoMon();

// ------------------------------------------------------------------ tien ich
/** So kieu Viet: 6816 -> "6.816" */
function dinhDangVN(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}
/** So kieu Anh: 6816 -> "6,816" */
function dinhDangEN(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}
/** Bo dau phan cach: "6.816" | "6,816" -> 6816 */
function boPhanCach(s) {
  return parseInt(String(s).replace(/[.,\s]/g, ''), 10);
}
function soDong(noiDung, viTri) {
  return noiDung.slice(0, viTri).split('\n').length;
}

function liet_ke_file(dir, ra) {
  for (const ten of fs.readdirSync(dir)) {
    const day_du = path.join(dir, ten);
    const rel = path.relative(ROOT, day_du);
    let st;
    try { st = fs.statSync(day_du); } catch { continue; }
    if (st.isDirectory()) {
      if (SKIP_DIRS.has(ten)) continue;
      liet_ke_file(day_du, ra);
    } else if (EXTS.has(path.extname(ten)) && !SKIP_FILES.has(rel)) {
      ra.push(day_du);
    }
  }
  return ra;
}

const FILES = liet_ke_file(ROOT, []);
if (FILES.length === 0) fail('khong quet duoc file nao');

// ------------------------------------------------------------ dinh nghia phep kiem
/**
 * Moi phep kiem: quet toan bo file, moi lan khop thi goi kiemTra(giaTriBatDuoc).
 * kiemTra tra ve null = dat, tra ve chuoi = ly do sai.
 *
 * batBuocCoKhop: neu true ma quet ca repo khong khop lan nao -> bao loi
 * (mau do da ruong, khong duoc im lang cho qua).
 */
const PHEP_KIEM = [
  {
    ten: 'So danh gia Google trong JSON-LD ("reviewCount")',
    mau: /"reviewCount"\s*:\s*"?(\d+)"?/g,
    batBuocCoKhop: true,
    kiemTra: (m) => {
      const n = parseInt(m[1], 10);
      return n === FACTS.soDanhGiaGoogle
        ? null
        : `ghi ${n}, nguon chuan la ${FACTS.soDanhGiaGoogle}`;
    },
  },
  {
    ten: 'So danh gia trong data/schema-data.js (rating.count)',
    mau: /rating\s*:\s*\{[^}]*count\s*:\s*['"](\d+)['"]/g,
    batBuocCoKhop: false,
    kiemTra: (m) => {
      const n = parseInt(m[1], 10);
      return n === FACTS.soDanhGiaGoogle
        ? null
        : `ghi ${n}, nguon chuan la ${FACTS.soDanhGiaGoogle}`;
    },
  },
  {
    // Nhan lay so THAT tu facts.json, khong ghi cung: nhan tung ke "6.816"
    // trong khi nguon da len 6.889 (31/07/2026) — do nghe do ma tu noi sai so
    // thi nguoi doc mat long tin vao ca luoi.
    ten: `So danh gia dang chu tieng Viet ("${dinhDangVN(FACTS.soDanhGiaGoogle)} danh gia")`,
    // Yeu cau co chu "danh gia" ngay sau -> khong the khop nham "165000"
    mau: /(\d{1,3}(?:\.\d{3})+|\d{4,})\+?\s*(?:lượt\s+)?đánh giá/gi,
    batBuocCoKhop: true,
    kiemTra: (m) => {
      const n = boPhanCach(m[1]);
      return n === FACTS.soDanhGiaGoogle
        ? null
        : `ghi ${m[1]}, nguon chuan la ${dinhDangVN(FACTS.soDanhGiaGoogle)}`;
    },
  },
  {
    ten: `So danh gia dang chu tieng Anh ("${dinhDangEN(FACTS.soDanhGiaGoogle)} reviews")`,
    mau: /(\d{1,3}(?:,\d{3})+|\d{4,})\+?\s*(?:Google\s+)?reviews?\b/gi,
    batBuocCoKhop: false,
    kiemTra: (m) => {
      const n = boPhanCach(m[1]);
      return n === FACTS.soDanhGiaGoogle
        ? null
        : `ghi ${m[1]}, nguon chuan la ${dinhDangEN(FACTS.soDanhGiaGoogle)}`;
    },
  },
  {
    // Luoi vet cuoi. Hai phep tren doi chu "danh gia"/"reviews" dung ngay sau so,
    // nen truot cac cach viet khac: "nearly 6,000 guests", va meta description bi
    // cat cut thanh "nearly 6,000...". Phep nay bat so theo NGU CANH:
    //   - co tu dinh luong dung truoc (nearly / hon / khoang...), HOAC
    //   - co danh tu chi nguoi/luot dung sau (reviews / guests / khach...)
    // roi chi xet so CUNG TAM voi so danh gia that (chia 3 -> nhan 3).
    //
    // Vi sao phai gioi han tam: gia tien "95.000d" cung la mot so 5 chu so.
    // Lay tam theo so danh gia that (6.816 -> xet 2.272..20.448) thi 95.000
    // nam ngoai, khong bao oan; ma neu mai mot so danh gia len 15.000 thi
    // nguong tu gian ra theo, khong phai sua tay.
    ten: 'So danh gia theo ngu canh (bat ca "6,000 guests" va ban bi cat cut)',
    mau: new RegExp(
      '(?:nearly|over|about|almost|gần|hơn|khoảng|xấp xỉ)\\s+([0-9][0-9.,]{2,7})(\\s*(?:đ|₫|VND|k\\b)?)' +
        '|([0-9][0-9.,]{2,7})\\+?(?:</(?:strong|b|em|span)>)?\\s+' +
        '(?:lượt\\s+)?(?:Google\\s+)?(?:đánh giá|reviews?|guests?|khách)\\b',
      'gi'
    ),
    batBuocCoKhop: true,
    // "khach"/"guests"/"luot" con duoc dung cho SO LUOT KHACH, khong phai so danh gia
    // (vd: "Da co hon 10.000+ khach san tau thanh cong"). Nen chi xet khi co tin hieu
    // danh-gia dung gan ngay truoc do: "danh gia" / "sao" / "rated" / "stars".
    chiKhi: (noiDung, viTri) =>
      /(đánh giá|rated|star|sao\b|review)/i.test(
        noiDung.slice(Math.max(0, viTri - 100), viTri)
      ),
    kiemTra: (m) => {
      const duoiTien = (m[2] || '').trim();
      if (duoiTien) return null; // co duoi d/VND/k -> la gia tien, khong phai so danh gia
      const n = boPhanCach(m[1] || m[3]);
      const that = FACTS.soDanhGiaGoogle;
      if (!Number.isFinite(n) || n < that / 3 || n > that * 3) return null; // khac tam
      return n === that
        ? null
        : `ghi ${m[1] || m[3]}, nguon chuan la ${dinhDangVN(that)}`;
    },
  },
  {
    ten: 'Diem danh gia tong (chi trong khoi "aggregateRating")',
    mau: /"ratingValue"\s*:\s*"?([\d.]+)"?/g,
    batBuocCoKhop: true,
    // Chi xet khi nam trong aggregateRating. Review le co ratingValue "5" -> bo qua.
    // Khoa "...Rating" GAN NHAT dung truoc phai la aggregateRating: JSON-LD trang dich in gian dong
    // (21/10/2026) nen review dau tien nam trong 300 ky tu sau aggregateRating -> bao nham "ghi 5".
    chiKhi: (noiDung, viTri) => {
      const truoc = noiDung.slice(Math.max(0, viTri - 300), viTri);
      const ds = truoc.match(/"(aggregateRating|reviewRating)"/g);
      return !!ds && ds[ds.length - 1] === '"aggregateRating"';
    },
    kiemTra: (m) => {
      return m[1] === FACTS.diemDanhGiaGoogle
        ? null
        : `ghi ${m[1]}, nguon chuan la ${FACTS.diemDanhGiaGoogle}`;
    },
  },
  {
    ten: 'Suc chua trong JSON-LD ("maximumAttendeeCapacity")',
    mau: /"maximumAttendeeCapacity"\s*:\s*"?([0-9]+)"?/g,
    batBuocCoKhop: true,
    kiemTra: (m) =>
      Number(m[1]) === FACTS.sucChuaChoNgoi
        ? null
        : `ghi ${m[1]}, nguon chuan la ${FACTS.sucChuaChoNgoi}`,
  },
  {
    // Chi bat so tu 100 tro len de khong dinh "xe limousine 16-29 cho" hay
    // "ban 4 cho". Doi hoi co tu han dinh (gan/khoang/hon) dung truoc: chu quan
    // noi "GAN 250 ban va KHOANG 1500 cho", ghi tran la sai sac thai.
    ten: 'So ban / so cho ngoi dang chu (phai kem "gan" / "khoang")',
    mau: /(?:gần|khoảng|hơn|trên)\s+([0-9][0-9.,]{2,6})\s*(bàn|chỗ)\b/gi,
    batBuocCoKhop: true,
    kiemTra: (m) => {
      const n = boPhanCach(m[1]);
      if (!Number.isFinite(n) || n < 100) return null; // ngoai tam: khong phai so suc chua
      const chuan = /bàn/i.test(m[2]) ? FACTS.soBan : FACTS.sucChuaChoNgoi;
      return n === chuan
        ? null
        : `ghi ${m[1]} ${m[2]}, nguon chuan la ${dinhDangVN(chuan)}`;
    },
  },
  {
    // Vi sao co phep nay: web ghi "nhan doan tu 20 den 100 khach" o 8 cho + 6 thu tieng tu thang 7, chua ai xac nhan
    // (facts.json _veSucChua). 28/11/2026 chot DUOI 60 khach. Bat moi cho con ghi can tren doan >= quyMoDoanDuoi:
    // "20–100 khách", "từ 20 đến 100 khách", "đoàn 100 khách", "Trên 100 khách", "20 to 100 guests".
    // Chi bat chu "khách/guests" — bai so sanh quan KHAC ghi "50-100 người" (suc chua cua ho) khong bi bat oan.
    ten: 'Quy mo doan quan nhan (phai duoi quyMoDoanDuoi)',
    mau: /(?:\d{1,3}\s*(?:[–-]|đến|to)\s*|đoàn\s+|[Tt]rên\s+|[Mm]ore than\s+)(\d{2,3})\+?\s*(?:khách|guests)/g,
    batBuocCoKhop: false,
    kiemTra: (m) =>
      Number(m[1]) >= FACTS.quyMoDoanDuoi
        ? `ghi "${m[0].trim()}", nguon chuan la doan duoi ${FACTS.quyMoDoanDuoi} khach`
        : null,
  },
  {
    // Vi sao co phep nay: con so combo bia "800.000d - 1.200.000d" song 5 tuan
    // (31/07 -> 07/09/2026) o 10 cho, giua hai lan don dep, chi vi facts.json
    // khong khai truong nao cho no nen luoi khong co gi de doi chieu.
    // Bat ca hai kieu viet: "800.000d - 1.200.000d" (vi) va "800,000₫ - 1,200,000₫" (en).
    ten: 'Chi phi nhom 4 nguoi (phai la giaMin x4 - giaMax x4, khong phai gia combo)',
    mau: /(?:nhóm 4 người|group of four)[^.]{0,40}?([0-9][0-9.,]{4,9})\s*(?:đ|₫)?\s*[–\-]\s*([0-9][0-9.,]{4,9})\s*(?:đ|₫)/gi,
    batBuocCoKhop: true,
    kiemTra: (m) => {
      const min = boPhanCach(m[1]);
      const max = boPhanCach(m[2]);
      const loi = [];
      if (min !== FACTS.chiPhiNhom4Min) loi.push(`can duoi ghi ${m[1]}, nguon chuan la ${dinhDangVN(FACTS.chiPhiNhom4Min)}`);
      if (max !== FACTS.chiPhiNhom4Max) loi.push(`can tren ghi ${m[2]}, nguon chuan la ${dinhDangVN(FACTS.chiPhiNhom4Max)}`);
      return loi.length ? loi.join(' · ') : null;
    },
  },
  {
    // Vi sao co phep nay: khoang "95.000d-300.000d/nguoi" nam o ~140 cho tren web ma KHONG phep nao doi chieu
    // (giaMin/giaMax trong facts.json khong ai doc). 24/10/2026 chu doi sang 150K-400K theo so do bill => phep nay
    // bat moi cho con ghi MUC CU (facts.json giaNguoiCu). Chi bat muc cu chu khong bat moi khoang "X-Y/nguoi":
    // bai so sanh co gia quan KHAC (180.000-250.000d/nguoi, food tour 500-700K) va ngan sach goi team building.
    // Kieu viet: "95.000đ–300.000đ/người", "95K–300K/người", "95–300K/người", "Từ 95.000đ đến 300.000đ một người",
    // "95,000–300,000 VND per person"; muc san don "từ 95K/người", "bắt đầu từ 95.000đ mỗi người".
    ten: 'Muc chi moi nguoi con ghi MUC CU (nguon chuan la giaMin - giaMax)',
    mau: /(?<![\d.,])(\d{2,3})(?:[.,]000)?\s*(?:đ|₫|K|k|VND)?\s*(?:[-–—]|đến|to)\s*(\d{2,3})(?:[.,]000)?\s*(?:đ|₫|K|k|VND)?(?=\s*(?:\/\s*người|mỗi người|một người|per person|\/khách))/gi,
    batBuocCoKhop: true,
    kiemTra: (m) => {
      const min = Number(m[1]) * 1000, max = Number(m[2]) * 1000;
      const cu = (FACTS.giaNguoiCu || []).find((g) => g.min === min && g.max === max);
      return cu
        ? `ghi ${m[0].trim()} = muc chi CU (truoc ${cu.den}), nguon chuan la ${dinhDangVN(FACTS.giaMin)} - ${dinhDangVN(FACTS.giaMax)}`
        : null;
    },
  },
  {
    ten: 'Muc chi san "tu N/nguoi" con ghi MUC CU (nguon chuan la tu giaMin)',
    // 24/10 23:05 quét rộng còn bắt thêm: "mức 95.000đ/người đã đủ…", "Con số 95K là điểm bắt đầu", "Chill, 95K/người là mức
    // khởi điểm", "Prices start from just 95,000 VND/person" => them cac tien to + duoi "la muc/la diem", "/person"
    mau: /(?:[Tt]ừ|[Ff]rom(?: just)?|chỉ từ|bắt đầu từ|[Mm]ức|[Cc]on số|start from(?: just)?|Chill,)\s*(\d{2,3})(?:[.,]000)?\s*(?:đ|₫|K|k|VND)?(?=\s*(?:\/\s*(?:người|person)|mỗi người|một người|per person|là (?:mức|điểm)))/g,
    batBuocCoKhop: false,
    kiemTra: (m) => {
      const cu = (FACTS.giaNguoiCu || []).find((g) => g.min === Number(m[1]) * 1000);
      return cu ? `ghi "${m[0].trim()}" = muc san CU (truoc ${cu.den}), nguon chuan la tu ${dinhDangVN(FACTS.giaMin)}` : null;
    },
  },
  {
    ten: 'Khoang gia trong JSON-LD ("priceRange")',
    mau: /"priceRange"\s*:\s*"([^"]+)"/g,
    batBuocCoKhop: true,
    kiemTra: (m) =>
      m[1] === FACTS.priceRangeSchema
        ? null
        : `ghi "${m[1]}", nguon chuan la "${FACTS.priceRangeSchema}"`,
  },
  {
    ten: 'Gio mo cua trong JSON-LD ("opens")',
    mau: /"opens"\s*:\s*"([^"]+)"/g,
    batBuocCoKhop: true,
    kiemTra: (m) =>
      m[1] === FACTS.gioMoCua ? null : `ghi ${m[1]}, nguon chuan la ${FACTS.gioMoCua}`,
  },
  {
    ten: 'Gio dong cua trong JSON-LD ("closes")',
    mau: /"closes"\s*:\s*"([^"]+)"/g,
    batBuocCoKhop: true,
    kiemTra: (m) =>
      m[1] === FACTS.gioDongCua ? null : `ghi ${m[1]}, nguon chuan la ${FACTS.gioDongCua}`,
  },
  {
    ten: 'So dien thoai trong JSON-LD ("telephone")',
    mau: /"telephone"\s*:\s*"([^"]+)"/g,
    batBuocCoKhop: true,
    kiemTra: (m) =>
      m[1] === FACTS.dienThoaiSchema
        ? null
        : `ghi ${m[1]}, nguon chuan la ${FACTS.dienThoaiSchema}`,
  },
  {
    ten: 'Cau "hon N mon" / "tren N mon" (phai con dung khi menu doi)',
    mau: /(?:hơn|trên)\s*(\d{2,3})\s*món/gi,
    batBuocCoKhop: false,
    kiemTra: (m) => {
      const n = parseInt(m[1], 10);
      // Chi sai khi noi qua len. Noi it hon so that van la cau dung.
      return n <= SO_MON
        ? null
        : `noi "hon ${n} mon" nhung menu chi co ${SO_MON} mon — CAU NAY SAI`;
    },
  },
  {
    // Bay 28/08/2026: llms.txt ghi tran "73 mon" (so cu truoc khi dong bo menu
    // in 04/08). Hai phep kiem duoi deu doi tien to "hon"/"khoang" nen dang
    // tran lot luoi — ma llms.txt la file viet RIENG cho AI doc.
    ten: 'So mon dang tran "N mon" (khong co "hon" / "khoang" dan truoc)',
    mau: /(?<!hơn\s)(?<!trên\s)(?<!khoảng\s)(?<!xấp xỉ\s)(?<!~)\b(\d{2,3})\s*món/gi,
    batBuocCoKhop: false,
    kiemTra: (m) => {
      const n = parseInt(m[1], 10);
      // Duoi 60 la dem mon trong mot bua ("goi 5 mon"), khong phai tong menu.
      if (n < 60) return null;
      return n === SO_MON
        ? null
        : `ghi tran "${n} mon" nhung menu that co ${SO_MON} mon`;
    },
  },
  {
    ten: 'Cau "khoang N mon" / "~N mon" (phai dung chinh xac)',
    mau: /(?:khoảng|xấp xỉ|~)\s*(\d{2,3})\s*món/gi,
    batBuocCoKhop: false,
    kiemTra: (m) => {
      const n = parseInt(m[1], 10);
      return n === SO_MON ? null : `ghi ${n} mon, menu that co ${SO_MON} mon`;
    },
  },
];

// ------------------------------------------------------------------- chay quet
const soLanKhop = new Map(PHEP_KIEM.map((p) => [p.ten, 0]));

for (const duongDan of FILES) {
  let noiDung;
  try {
    noiDung = fs.readFileSync(duongDan, 'utf8');
  } catch {
    continue;
  }
  const rel = path.relative(ROOT, duongDan).replace(/\\/g, '/');

  for (const phep of PHEP_KIEM) {
    phep.mau.lastIndex = 0;
    let m;
    while ((m = phep.mau.exec(noiDung)) !== null) {
      if (phep.chiKhi && !phep.chiKhi(noiDung, m.index)) continue;
      soLanKhop.set(phep.ten, soLanKhop.get(phep.ten) + 1);
      const lyDo = phep.kiemTra(m);
      if (lyDo) {
        errors.push({ file: rel, dong: soDong(noiDung, m.index), phep: phep.ten, lyDo });
      }
    }
  }
}

// Mau do ruong = im lang cho qua. Phai bao.
for (const phep of PHEP_KIEM) {
  if (phep.batBuocCoKhop && soLanKhop.get(phep.ten) === 0) {
    errors.push({
      file: '(toan repo)',
      dong: 0,
      phep: phep.ten,
      lyDo: 'quet ca repo khong khop lan nao — mau do co the da hong, KHONG duoc coi la sach',
    });
  }
}

// Nguon chuan de lau ngay -> so danh gia Google chac chan da khac
if (FACTS.capNhatLanCuoi) {
  const ngay = Math.floor(
    (Date.now() - new Date(FACTS.capNhatLanCuoi + 'T00:00:00Z').getTime()) / 86400000
  );
  if (ngay > 60) {
    warnings.push(
      `data/facts.json cap nhat lan cuoi ${FACTS.capNhatLanCuoi} (${ngay} ngay truoc). ` +
        'So danh gia Google chac chan da tang — vao Google Business Profile xem so that roi sua lai.'
    );
  }
}

// ------------------------------------------------------------------- bao cao
console.log('LUOI CANH SO LIEU — Tram Dung Chill');
console.log('='.repeat(60));
console.log(`Quet ${FILES.length} file.`);
console.log(`So mon dem tu menu-data.js: ${SO_MON}`);
console.log(`So danh gia Google (nguon chuan): ${dinhDangVN(FACTS.soDanhGiaGoogle)}`);
console.log('');
console.log('So lan khop tung phep kiem:');
for (const phep of PHEP_KIEM) {
  console.log(`  ${String(soLanKhop.get(phep.ten)).padStart(4)}  ${phep.ten}`);
}

if (warnings.length) {
  console.log('');
  console.log('CANH BAO:');
  for (const w of warnings) console.log('  ! ' + w);
}

if (errors.length) {
  console.log('');
  console.log(`SAI SO LIEU — ${errors.length} cho:`);
  console.log('-'.repeat(60));
  for (const e of errors) {
    console.log(`  ${e.file}:${e.dong}`);
    console.log(`      ${e.phep}`);
    console.log(`      -> ${e.lyDo}`);
  }
  console.log('');
  console.log('Sua cho sai, hoac neu so MOI la dung thi cap nhat data/facts.json.');
  process.exit(1);
}

console.log('');
console.log('SACH — moi con so tren web khop nguon chuan.');
process.exit(0);
