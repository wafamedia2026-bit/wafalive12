// config.js - ملف الإعدادات القابل للتعديل
const CONFIG = {
    ADMIN_PASSWORD: "1234",
    DEFAULT_TEAM_A: "فريق الوفاء",
    DEFAULT_TEAM_B: "فريق التحدي",
    DEFAULT_NEWS: "أهلاً بكم في البث المباشر لدوري الوفاء.. بانتظار بدء المباراة",
    VIDEO_CONSTRAINTS: {
        video: { 
            facingMode: "environment", // الكاميرا الخلفية افتراضياً (للجوال)
            width: { ideal: 1280 },
            height: { ideal: 720 }
        },
        audio: true
    }
};