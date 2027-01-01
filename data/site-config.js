/**
 * THONG TIN QUAN - Tram Dung Chill
 * ===================================
 * Cap nhat thong tin quan tai day.
 * Khong can sua file nao khac!
 *
 * Huong dan:
 * - Doi so dien thoai: sua truong "phone" va "phoneDisplay"
 * - Doi gio mo cua: sua truong "open" va "close"
 * - Doi link mang xa hoi: sua trong phan "social"
 */

const SITE_CONFIG = {
    name: 'Trạm Dừng Chill',
    nameVi: 'Tiệm Nướng Trạm Dừng Chill',
    tagline: 'Nơi bạn vừa ăn nướng ngắm xe lửa, hoàng hôn và nhà lồng lên đèn lung linh',

    contact: {
        phone: '0989765070',
        phoneDisplay: '0989.765.070',
        // Nút Zalo trên trang tiếng Việt mở Zalo OA "Tiệm nướng Trạm Dừng Chill" (sếp chốt 15/12/2026, CLAUDE.md #60).
        zaloOa: '4465991983952548662',
        // Zalo cá nhân cùng số hotline. Web không còn nút nào dùng; GIỮ dòng này vì máy khách còn lưu JS cũ vẫn đọc nó.
        zaloNumber: '0989765070',
        // WhatsApp cùng số hotline (sếp xác nhận 21/10/2026) — trang tiếng nước ngoài dùng thay Zalo.
        // Dạng quốc tế không dấu + (đúng chuẩn link wa.me/<số>).
        whatsapp: '84989765070',
    },

    address: {
        street: '111 Huỳnh Tấn Phát',
        ward: 'Phường Xuân Trường',
        city: 'Đà Lạt',
        province: 'Lâm Đồng',
        country: 'VN',
        full: '111 Huỳnh Tấn Phát, Phường Xuân Trường - Đà Lạt, Lâm Đồng',
        // Bản tiếng Anh cho khách bấm EN — phải khớp 'footer.address' của en
        // trong data/translations.js, nếu không JS sẽ ghi đè lại lúc chạy.
        fullEn: '111 Huynh Tan Phat, Xuan Truong - Da Lat Ward, Lam Dong',
    },

    hours: {
        open: '15:00',
        close: '23:00',
        display: '15:00 – 23:00 hàng ngày',
    },

    social: {
        facebook: 'https://www.facebook.com/tiemnuongtramdungchill',
        tiktok: 'https://www.tiktok.com/@tiemnuongtramdungchill',
        googleMaps: 'https://maps.app.goo.gl/LYKSGggSms2nwTWq7',
    },

    seo: {
        url: 'https://tramdungchill.vn',
        ogImage: 'https://tramdungchill.vn/assets/images/chia-se/hoang-hon-nha-long-da-lat-og.jpg',
    },

    // Webhook dat ban - Dan URL Google Apps Script vao day
    // Xem huong dan: docs/SETUP-WEBHOOK.md
    webhookUrl: 'https://script.google.com/macros/s/AKfycbzvcBVMUU55EilLq-WeKgwuoD_p_2A23X-BctyzIQw284HnOvKDvtoxHr79w0msJlztPw/exec',

    // Telegram: handled server-side by Google Apps Script webhook
    // Do NOT put bot tokens in client-side code

    googleMapsEmbed: 'https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=Tiệm+Nướng+Trạm+Dừng+Chill,+111+Huỳnh+Tấn+Phát,+Đà+Lạt&zoom=16&language=vi',
};
