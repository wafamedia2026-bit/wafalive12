/**
 * script.js - نظام إدارة البث والتحكم (نظام حقل الوفاء)
 * يحتوي على منطق التنقل، البث المباشر، وإدارة النتائج
 */

class LiveStreamApp {
    constructor() {
        this.stream = null;
        this.isLive = false;
        this.state = {
            scoreA: 0,
            scoreB: 0,
            teamA: CONFIG.DEFAULT_TEAM_A,
            teamB: CONFIG.DEFAULT_TEAM_B,
            news: CONFIG.DEFAULT_NEWS
        };

        this.init();
    }

    init() {
        // تهيئة الأيقونات
        lucide.createIcons();
        
        // تحميل البيانات الافتراضية للواجهة
        this.updateUI();
        
        // تعيين قيم حقول الإدخال في لوحة الإدارة
        document.getElementById('input-team-a').value = this.state.teamA;
        document.getElementById('input-team-b').value = this.state.teamB;
        document.getElementById('news-input').value = this.state.news;
    }

    // --- نظام التنقل ---

    switchToViewer() {
        this.hideAllSections();
        document.getElementById('viewer-page').classList.remove('hidden');
    }

    switchToAdmin() {
        this.hideAllSections();
        document.getElementById('admin-page').classList.remove('hidden');
        this.startPreview(); // بدء المعاينة التلقائية للمسؤول
    }

    logout() {
        this.stopStream();
        this.hideAllSections();
        document.getElementById('landing-page').classList.remove('hidden');
    }

    hideAllSections() {
        ['landing-page', 'viewer-page', 'admin-page'].forEach(id => {
            document.getElementById(id).classList.add('hidden');
        });
    }

    // --- نظام الدخول ---

    handleLogin(event) {
        event.preventDefault();
        const password = document.getElementById('password-input').value;
        if (password === CONFIG.ADMIN_PASSWORD) {
            this.switchToAdmin();
        } else {
            alert("رمز الدخول غير صحيح!");
        }
    }

    // --- إدارة البث ---

    async startPreview() {
        try {
            this.stream = await navigator.mediaDevices.getUserMedia(CONFIG.VIDEO_CONSTRAINTS);
            const adminVideo = document.getElementById('admin-video');
            adminVideo.srcObject = this.stream;
        } catch (err) {
            console.error("خطأ في الوصول للكاميرا:", err);
            alert("تعذر الوصول للكاميرا. يرجى التأكد من الأذونات.");
        }
    }

    toggleStream() {
        this.isLive = !this.isLive;
        const btn = document.getElementById('stream-btn');
        const liveTag = document.getElementById('live-tag');
        const viewerVideo = document.getElementById('viewer-video');
        const placeholder = document.getElementById('viewer-placeholder');

        if (this.isLive) {
            btn.innerHTML = `<i data-lucide="square" class="w-6 h-6"></i> إيقاف البث`;
            btn.classList.replace('bg-emerald-600', 'bg-red-600');
            liveTag.classList.remove('hidden');
            liveTag.classList.add('flex');
            
            // في تطبيق حقيقي، هنا يتم إرسال البث للسيرفر
            // للمحاكاة: نعرض الكاميرا للمشاهد أيضاً
            viewerVideo.srcObject = this.stream;
            viewerVideo.classList.remove('hidden');
            placeholder.classList.add('hidden');
        } else {
            this.stopStream();
        }
        lucide.createIcons();
    }

    stopStream() {
        this.isLive = false;
        const btn = document.getElementById('stream-btn');
        const liveTag = document.getElementById('live-tag');
        const viewerVideo = document.getElementById('viewer-video');
        const placeholder = document.getElementById('viewer-placeholder');

        btn.innerHTML = `<i data-lucide="play" class="w-6 h-6"></i> بدء البث المباشر`;
        btn.classList.replace('bg-red-600', 'bg-emerald-600');
        liveTag.classList.replace('flex', 'hidden');
        
        viewerVideo.classList.add('hidden');
        placeholder.classList.remove('hidden');
        lucide.createIcons();
    }

    // --- إدارة النتائج والأخبار ---

    changeScore(team, amount) {
        if (team === 'A') {
            this.state.scoreA = Math.max(0, this.state.scoreA + amount);
        } else {
            this.state.scoreB = Math.max(0, this.state.scoreB + amount);
        }
        this.updateUI();
    }

    resetScores() {
        if (confirm("هل أنت متأكد من تصفير النتيجة؟")) {
            this.state.scoreA = 0;
            this.state.scoreB = 0;
            this.updateUI();
        }
    }

    updateTeamNames() {
        this.state.teamA = document.getElementById('input-team-a').value;
        this.state.teamB = document.getElementById('input-team-b').value;
        this.updateUI();
    }

    updateNews() {
        const newNews = document.getElementById('news-input').value;
        this.state.news = newNews;
        this.updateUI();
    }

    updateUI() {
        // تحديث النتائج في كل الشاشات
        document.querySelectorAll('.score-a-val').forEach(el => el.textContent = this.state.scoreA);
        document.querySelectorAll('.score-b-val').forEach(el => el.textContent = this.state.scoreB);
        
        // تحديث أسماء الفرق
        document.querySelectorAll('.team-a-name').forEach(el => el.textContent = this.state.teamA);
        document.querySelectorAll('.team-b-name').forEach(el => el.textContent = this.state.teamB);
        
        // تحديث شريط الأخبار
        document.querySelectorAll('.ticker-text').forEach(el => el.textContent = this.state.news);
    }
}

// تشغيل التطبيق عند تحميل الصفحة
window.onload = () => {
    window.app = new LiveStreamApp();
};