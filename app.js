// app.js
if (typeof tailwind !== 'undefined') {
    tailwind.config = {
        theme: {
            extend: {
                fontFamily: { sans: ['Plus Jakarta Sans', 'sans-serif'] },
                colors: {
                    brand: {
                        navy: '#111622',
                        royal: '#2563EB',
                        royalHover: '#1D4ED8',
                        amber: '#B45309',
                        green: '#047857',
                        neon: '#6EE7B7',
                        red: '#DC2626'
                    }
                }
            }
        }
    };
}

const SUPABASE_URL = 'https://nkkaqrbolzsvuecxwxql.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_CkSko1s38RVWDD5-ZTtiwQ_Wt5XIQL3';
const WA_BOT_BASE_URL = 'https://bot.pantaudos.app';
const TARGET_WA_GROUP_ID = '120363412150102602@g.us';
const QUORUM_THRESHOLD = 18; // 50% + 1 dari 34 Mahasiswa

const DEFAULT_HOLIDAYS = {
    // 2026
    '2026-01-01': 'Tahun Baru 2026 Masehi',
    '2026-01-16': 'Isra Mikraj Nabi Muhammad SAW',
    '2026-02-17': 'Tahun Baru Imlek 2577 Kongzili',
    '2026-03-19': 'Hari Suci Nyepi Tahun Baru Saka 1948',
    '2026-03-20': 'Hari Raya Idul Fitri 1447 H',
    '2026-03-21': 'Hari Raya Idul Fitri 1447 H',
    '2026-04-03': 'Wafat Yesus Kristus',
    '2026-04-05': 'Kebangkitan Yesus Kristus (Paskah)',
    '2026-05-01': 'Hari Buruh Internasional',
    '2026-05-14': 'Kenaikan Yesus Kristus',
    '2026-05-27': 'Hari Raya Idul Adha 1447 H',
    '2026-05-31': 'Hari Raya Waisak 2570 BE',
    '2026-06-01': 'Hari Lahir Pancasila',
    '2026-06-16': 'Tahun Baru Islam 1448 H',
    '2026-08-17': 'Hari Kemerdekaan Republik Indonesia',
    '2026-08-25': 'Maulid Nabi Muhammad SAW',
    '2026-12-25': 'Hari Raya Natal',
    // 2027 (estimasi kalender nasional)
    '2027-01-01': 'Tahun Baru 2027 Masehi',
    '2027-01-05': 'Isra Mikraj Nabi Muhammad SAW',
    '2027-02-06': 'Tahun Baru Imlek 2578 Kongzili',
    '2027-03-09': 'Hari Suci Nyepi Tahun Baru Saka 1949',
    '2027-03-10': 'Hari Raya Idul Fitri 1448 H',
    '2027-03-11': 'Hari Raya Idul Fitri 1448 H',
    '2027-03-26': 'Wafat Yesus Kristus',
    '2027-03-28': 'Kebangkitan Yesus Kristus (Paskah)',
    '2027-05-01': 'Hari Buruh Internasional',
    '2027-05-06': 'Kenaikan Yesus Kristus',
    '2027-05-17': 'Hari Raya Idul Adha 1448 H',
    '2027-05-20': 'Hari Raya Waisak 2571 BE',
    '2027-06-01': 'Hari Lahir Pancasila',
    '2027-06-06': 'Tahun Baru Islam 1449 H',
    '2027-08-15': 'Maulid Nabi Muhammad SAW',
    '2027-08-17': 'Hari Kemerdekaan Republik Indonesia',
    '2027-12-25': 'Hari Raya Natal'
};
const DEFAULT_HOLIDAYS_2026 = DEFAULT_HOLIDAYS;

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

window.pantaudos = function () {
    return {
        role: null,
        currentUserEmail: null,
        currentUserTargetDosen: null,
        currentUserTargetMatkul: null,
        userAvatarUrl: null,
        loginData: { email: '', password: '' },
        isLoggingIn: false,
        authError: '',

        activeMenu: 'dashboard',
        scheduleView: 'master',
        selectedDayFilter: 'all',
        scheduleStatusFilter: 'all',
        searchQuery: '',
        isSidebarOpen: false,
        isQuickActionsOpen: false,
        isBotOnline: false,
        isAnnouncementsExpanded: true,
        isStudyAnimPaused: false,
        currentTimeTick: Date.now(),
        deferredInstallPrompt: null,
        isPwaStandalone: false,
        isIosDevice: false,
        isInstallBannerDismissed: false,

        masterSchedules: [
            { id: 1, day: 'Senin', time: '07:00 - 09:30', course: 'Pemrograman Basis Data', sks: 3, dosen: 'Cendra Devayana Putra', room: 'A10.01.13', is_hadir: false, attendance_count: 0 },
            { id: 2, day: 'Senin', time: '13:00 - 15:30', course: 'Perencanaan Sumber Daya Perusahaan', sks: 3, dosen: 'Ghea Sekar Palupi', room: 'A10.01.13', is_hadir: false, attendance_count: 0 },
            { id: 3, day: 'Selasa', time: '07:00 - 09:30', course: 'Manajemen Proses Bisnis', sks: 3, dosen: 'Berlian Maulidya Izzati', room: 'A10.01.14', is_hadir: false, attendance_count: 0 },
            { id: 4, day: 'Selasa', time: '09:30 - 12:00', course: 'Transformasi Digital', sks: 3, dosen: 'Anggraeni Widya Purwita', room: 'A10.01.13', is_hadir: false, attendance_count: 0 },
            { id: 5, day: 'Selasa', time: '13:00 - 15:30', course: 'Analisis dan Perancangan Sistem Informasi', sks: 3, dosen: 'Ardhini Warih Utami', room: 'A10.01.13', is_hadir: false, attendance_count: 0 },
            { id: 6, day: 'Rabu', time: '07:00 - 09:30', course: 'Pemrograman Web', sks: 3, dosen: 'Monica Cinthya', room: 'A10.03.01 LAB JARINGAN', is_hadir: false, attendance_count: 0 },
            { id: 7, day: 'Rabu', time: '15:30 - 18:00', course: 'Keamanan Jaringan dan Sistem Informasi', sks: 3, dosen: 'Khoirul Islam', room: 'A10.03.01 LAB', is_hadir: false, attendance_count: 0 }
        ],
        agendas: [],
        requests: [],
        waLogs: [],
        waLogSearch: '',
        waLogCategory: 'all',
        completedTasks: [],
        hasUserVoted: {},
        attendedClasses: {},
        announcements: [],
        newAnnouncementText: '',
        holidaysMap: { ...DEFAULT_HOLIDAYS_2026 },

        newAgenda: { title: '', time: '' },
        pjInputGmeet: {},
        waToasts: [],

        isModalAjukanOpen: false,
        isModalRejectOpen: false,
        isModalHistoryOpen: false,
        isLogoutModalOpen: false,
        isProfileOpen: false,
        browserNotifEnabled: false,
        notifPermission: (typeof Notification !== 'undefined' ? Notification.permission : 'unsupported'),
        notifiedClassKeys: {},
        isUploadingAvatar: false,
        newPassword: '',
        isChangingPassword: false,
        passwordFeedback: { type: '', message: '' },
        isInitialLoading: true,
        isLoadingData: false,
        loadError: '',
        lastSyncedAt: '',
        pendingReload: false,
        realtimeChannel: null,
        inFlightVotes: {},
        inFlightAttend: {},

        selectedClass: null,
        selectedReqId: null,
        rejectReason: '',
        formReq: {
            type: 'reschedule',
            opt1: { date: '', day: '', time: '', isOnline: 'false' },
            opt2: { date: '', day: '', time: '', isOnline: 'false' },
            askPjForGmeet: false,
            gmeetLink: '',
            taskNote: '',
            taskDeadline: '',
            taskLink: ''
        },

        async init() {
            this.initPwaInstallSupport();
            this.initLiquidTapEffects();
            await this.checkCurrentSession();
            this.loadLocalStorageStates();
            await Promise.all([
                this.loadAllData(),
                this.checkBotStatus()
            ]);
            this.isInitialLoading = false;
            this.$nextTick(() => {
                if (!this.focusPollFromQuery()) {
                    document.getElementById('main-content')?.scrollTo({ top: 0 });
                }
            });
            this.listenToRealtimeChanges();
            document.addEventListener('visibilitychange', () => {
                if (!document.hidden && this.role) {
                    this.loadAllData();
                    this.checkBotStatus();
                }
            });
            setInterval(() => {
                this.checkBotStatus();
                this.currentTimeTick = Date.now();
                this.checkUpcomingClassNotification();
            }, 15000);
        },

        initLiquidTapEffects() {
            try {
                if (window.__pantaudosLiquidTapBound) return;
                window.__pantaudosLiquidTapBound = true;
                const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
                if (reduced) return;

                document.addEventListener('pointerdown', (e) => {
                    const btn = e.target?.closest?.('button, a.btn-press, [role="button"]');
                    if (!btn || btn.disabled || btn.getAttribute('aria-disabled') === 'true') return;
                    if (btn.classList.contains('liquid-dock-btn') || btn.classList.contains('liquid-dock-fab') || btn.classList.contains('liquid-quick-tile')) return;

                    const rect = btn.getBoundingClientRect();
                    if (!rect.width || !rect.height) return;

                    const x = e.clientX ? (e.clientX - rect.left) : rect.width / 2;
                    const y = e.clientY ? (e.clientY - rect.top) : rect.height / 2;
                    const size = Math.max(rect.width, rect.height, 44);

                    requestAnimationFrame(() => {
                        const computed = window.getComputedStyle(btn);
                        if (computed.position === 'static') {
                            btn.classList.add('liquid-tap-host');
                        }
                        const wave = document.createElement('span');
                        wave.className = 'liquid-tap-wave';
                        wave.setAttribute('aria-hidden', 'true');
                        wave.style.setProperty('--tap-x', `${x}px`);
                        wave.style.setProperty('--tap-y', `${y}px`);
                        wave.style.setProperty('--tap-size', `${size}px`);

                        btn.appendChild(wave);
                        setTimeout(() => wave.remove(), 550);
                    });
                }, { passive: true });
            } catch (err) {
                console.warn('Inisialisasi liquid tap gagal:', err);
            }
        },

        initPwaInstallSupport() {
            try {
                this.isPwaStandalone = Boolean(window.matchMedia?.('(display-mode: standalone)')?.matches) || window.navigator?.standalone === true;
                this.isIosDevice = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
                this.isInstallBannerDismissed = localStorage.getItem('pd_pwa_banner_dismissed') === 'true';
                window.addEventListener('beforeinstallprompt', (e) => {
                    e.preventDefault();
                    this.deferredInstallPrompt = e;
                });
                window.addEventListener('appinstalled', () => {
                    this.deferredInstallPrompt = null;
                    this.isPwaStandalone = true;
                    this.showFeedback('Aplikasi Terpasang', 'PantauDos berhasil dipasang di layar utama perangkat Anda.', 'success');
                });
            } catch (e) {
                console.warn('Inisialisasi PWA install gagal:', e);
            }
        },

        get showPwaInstallBanner() {
            return !this.isPwaStandalone && !this.isInstallBannerDismissed && (Boolean(this.deferredInstallPrompt) || this.isIosDevice);
        },

        async triggerPwaInstall() {
            if (this.deferredInstallPrompt) {
                try {
                    this.deferredInstallPrompt.prompt();
                    const choice = await this.deferredInstallPrompt.userChoice;
                    if (choice?.outcome === 'accepted') {
                        this.deferredInstallPrompt = null;
                    }
                } catch (e) {
                    console.warn('Prompt install PWA gagal:', e);
                }
                return;
            }
            if (this.isIosDevice) {
                this.showFeedback(
                    'Cara Pasang di iPhone / iPad',
                    'Ketuk ikon Share (kotak dengan panah ke atas) di Safari, lalu pilih "Add to Home Screen" (Tambahkan ke Layar Utama).',
                    'info'
                );
            }
        },

        dismissInstallBanner() {
            this.isInstallBannerDismissed = true;
            try {
                localStorage.setItem('pd_pwa_banner_dismissed', 'true');
            } catch (e) {}
        },

        focusPollFromQuery() {
            try {
                const params = new URLSearchParams(window.location.search);
                const pollParam = params.get('poll');
                if (!pollParam || !this.role) return false;
                this.activeMenu = 'dashboard';
                const targetId = this.role === 'pj' ? 'heading-pj' : (this.role === 'mhs' ? 'mhs-voting-section' : 'heading-tabel-jadwal');
                setTimeout(() => {
                    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 150);
                return true;
            } catch (e) {
                return false;
            }
        },

        async getBotAuthHeaders() {
            const headers = { 'Content-Type': 'application/json' };
            try {
                const { data: { session } } = await supabaseClient.auth.getSession();
                if (session?.access_token) {
                    headers.Authorization = `Bearer ${session.access_token}`;
                }
            } catch (e) {
                console.warn('Gagal mengambil token sesi untuk bot WA:', e);
            }
            return headers;
        },

        getStorageKey(baseKey) {
            const emailKey = (this.currentUserEmail || 'guest').toLowerCase().trim();
            return `${baseKey}_${emailKey}`;
        },

        get mobileDockTabIndex() {
            if (this.isProfileOpen) return 3;
            if (this.activeMenu === 'async_board') return 1;
            if (this.activeMenu === 'wa_logs') return 2;
            return 0;
        },

        handleGlobalKeydown(event) {
            if (event.key !== 'Escape') return;
            if (this.isModalAjukanOpen) {
                this.isModalAjukanOpen = false;
            } else if (this.isModalRejectOpen) {
                this.isModalRejectOpen = false;
            } else if (this.isModalHistoryOpen) {
                this.isModalHistoryOpen = false;
            } else if (this.isLogoutModalOpen) {
                this.isLogoutModalOpen = false;
            } else if (this.isProfileOpen) {
                this.isProfileOpen = false;
            } else if (this.isQuickActionsOpen) {
                this.isQuickActionsOpen = false;
            } else if (this.isSidebarOpen) {
                this.isSidebarOpen = false;
            } else if (this.searchQuery !== '') {
                this.searchQuery = '';
            }
        },

        showFeedback(targetName, message, tone = 'info') {
            const now = new Date();
            const timeStr = now.toTimeString().slice(0, 5) + ' WIB';
            const logItem = {
                id: Date.now() + Math.random(),
                target: targetName,
                time: timeStr,
                message: message,
                tone: tone
            };
            this.waToasts.push(logItem);
            setTimeout(() => this.dismissToast(logItem.id), 5500);
        },

        get todayDayName() {
            const hariMap = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
            return hariMap[new Date().getDay()];
        },

        get filteredDayNames() {
            const weekdays = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];
            if (this.selectedDayFilter === 'all') return weekdays;
            if (this.selectedDayFilter === 'today') {
                return weekdays.includes(this.todayDayName) ? [this.todayDayName] : [];
            }
            return weekdays.includes(this.selectedDayFilter) ? [this.selectedDayFilter] : weekdays;
        },

        get pendingRequestsCount() {
            return this.getPendingRequests().length;
        },

        get gmeetNeededCount() {
            return this.getApprovedRequestsNeedingGmeet().length;
        },

        get unvotedPendingCount() {
            return this.getPendingRequests().filter(r => !this.hasUserVoted[r.id]).length;
        },

        get myDosenCoursesCount() {
            return this.mergedSchedules.filter(s => this.isMyCourse(s.dosen)).length;
        },

        loadLocalStorageStates() {
            try {
                this.completedTasks = JSON.parse(localStorage.getItem(this.getStorageKey('pd_done_tasks'))) || [];
                this.hasUserVoted = JSON.parse(localStorage.getItem(this.getStorageKey('pd_has_voted'))) || {};
                this.attendedClasses = JSON.parse(localStorage.getItem(this.getStorageKey('pd_attended_classes'))) || {};
                this.browserNotifEnabled = localStorage.getItem(this.getStorageKey('pd_browser_notif')) === 'true';
            } catch (e) {
                this.completedTasks = [];
                this.hasUserVoted = {};
                this.attendedClasses = {};
                this.browserNotifEnabled = false;
            }
        },

        async checkBotStatus() {
            try {
                const res = await fetch(`${WA_BOT_BASE_URL}/status`, { cache: 'no-store' });
                const data = await res.json();
                this.isBotOnline = Boolean(res.ok && data.ready);
            } catch (e) {
                this.isBotOnline = false;
            }
        },

        async checkCurrentSession() {
            try {
                const { data: { session } } = await supabaseClient.auth.getSession();
                if (session?.user?.email) {
                    const { data: roleData } = await supabaseClient
                        .from('user_roles')
                        .select('role, target_dosen, target_matkul, avatar_url')
                        .eq('email', session.user.email)
                        .single();

                    if (roleData) {
                        this.role = roleData.role;
                        this.currentUserEmail = session.user.email;
                        this.currentUserTargetDosen = roleData.target_dosen || '';
                        this.currentUserTargetMatkul = roleData.target_matkul || '';
                        this.userAvatarUrl = roleData.avatar_url || null;
                    }
                }
            } catch (err) {
                console.error('Gagal verifikasi sesi login:', err);
            }
        },

        async retryLoadData() {
            this.loadError = '';
            await this.loadAllData();
        },

        async loadAllData() {
            if (this.isLoadingData) {
                this.pendingReload = true;
                return;
            }
            this.isLoadingData = true;
            this.loadError = '';
            const prevHadirMap = {};
            this.masterSchedules.forEach(s => { prevHadirMap[s.id] = Boolean(s.isHadir ?? s.is_hadir); });
            const prevTopAnnId = this.announcements[0]?.id || null;
            const wasInitial = this.isInitialLoading;

            try {
                const [schedulesRes, reqsRes, agndsRes, logsRes, annsRes] = await Promise.all([
                    supabaseClient.from('master_schedules').select('*').order('id'),
                    supabaseClient.from('requests').select('*').order('id', { ascending: false }),
                    supabaseClient.from('agendas').select('*').order('id'),
                    supabaseClient.from('wa_logs').select('*').order('id', { ascending: false }),
                    supabaseClient.from('announcements').select('*').order('id', { ascending: false })
                ]);

                const firstErr = schedulesRes.error || reqsRes.error || agndsRes.error || logsRes.error || annsRes.error;
                if (firstErr) {
                    throw firstErr;
                }

                if (schedulesRes.data?.length > 0) {
                    this.masterSchedules = schedulesRes.data.map(s => ({
                        ...s,
                        isHadir: Boolean(s.is_hadir),
                        attendanceCount: s.attendance_count || 0
                    }));

                    let updatedAttended = false;
                    this.masterSchedules.forEach(s => {
                        if ((!s.isHadir || s.attendanceCount === 0) && this.attendedClasses[s.id]) {
                            delete this.attendedClasses[s.id];
                            updatedAttended = true;
                        }
                    });
                    if (updatedAttended) {
                        localStorage.setItem(this.getStorageKey('pd_attended_classes'), JSON.stringify(this.attendedClasses));
                    }
                }

                if (reqsRes.data) {
                    this.requests = reqsRes.data.map(r => ({
                        ...r,
                        scheduleId: r.schedule_id,
                        datePosted: r.date_posted,
                        hasOpt2: Boolean(r.has_opt2),
                        autoFallback: Boolean(r.auto_fallback),
                        taskNote: r.task_note,
                        selectedOption: r.selected_option,
                        askPjForGmeet: Boolean(r.ask_pj_for_gmeet),
                        gmeetLink: r.gmeet_link,
                        rejectReason: r.reject_reason
                    }));

                    if (this.currentUserEmail) {
                        const emailKey = this.currentUserEmail.toLowerCase().trim();
                        let updatedVotes = false;
                        this.requests.forEach(r => {
                            if (r.votes?.voters?.[emailKey] && !this.hasUserVoted[r.id]) {
                                this.hasUserVoted[r.id] = true;
                                updatedVotes = true;
                            }
                        });
                        if (updatedVotes) {
                            localStorage.setItem(this.getStorageKey('pd_has_voted'), JSON.stringify(this.hasUserVoted));
                        }
                    }
                }

                if (agndsRes.data) this.agendas = agndsRes.data;
                if (logsRes.data) this.waLogs = logsRes.data;
                if (annsRes.data) this.announcements = annsRes.data;
                this.lastSyncedAt = new Date().toTimeString().slice(0, 5) + ' WIB';

                if (!wasInitial && this.role) {
                    this.masterSchedules.forEach(s => {
                        if (!prevHadirMap[s.id] && s.isHadir) {
                            this.notifyBrowser('Dosen Sudah Hadir', `${s.dosen} mengonfirmasi kehadiran kelas ${s.course}.`);
                        }
                    });
                    const newestAnn = this.announcements[0];
                    if (newestAnn && prevTopAnnId && newestAnn.id !== prevTopAnnId) {
                        this.notifyBrowser(`Pengumuman Baru (${newestAnn.sender})`, newestAnn.message);
                    }
                }
            } catch (err) {
                console.error('Gagal memuat data dari Supabase:', err);
                this.loadError = 'Gagal menyinkronkan data dari database. Periksa koneksi internet Anda lalu coba muat ulang.';
            } finally {
                this.isLoadingData = false;
                if (this.pendingReload) {
                    this.pendingReload = false;
                    this.loadAllData();
                }
            }
        },

        listenToRealtimeChanges() {
            if (this.realtimeChannel) {
                supabaseClient.removeChannel(this.realtimeChannel);
            }

            this.realtimeChannel = supabaseClient
                .channel('custom-all-channel')
                .on('postgres_changes', { event: '*', schema: 'public', table: 'requests' }, () => this.loadAllData())
                .on('postgres_changes', { event: '*', schema: 'public', table: 'master_schedules' }, () => this.loadAllData())
                .on('postgres_changes', { event: '*', schema: 'public', table: 'agendas' }, () => this.loadAllData())
                .on('postgres_changes', { event: '*', schema: 'public', table: 'wa_logs' }, () => this.loadAllData())
                .on('postgres_changes', { event: '*', schema: 'public', table: 'announcements' }, () => this.loadAllData())
                .subscribe();
        },

        async loginWithEmail() {
            this.isLoggingIn = true;
            this.authError = '';
            const cleanEmail = this.loginData.email.trim();

            try {
                const { error: authErr } = await supabaseClient.auth.signInWithPassword({
                    email: cleanEmail,
                    password: this.loginData.password
                });
                if (authErr) throw authErr;

                const { data: roleData, error: roleErr } = await supabaseClient
                    .from('user_roles')
                    .select('role, target_dosen, target_matkul, avatar_url')
                    .eq('email', cleanEmail)
                    .single();

                if (roleErr || !roleData) {
                    await supabaseClient.auth.signOut();
                    throw new Error('Akses ditolak. Email tidak terdaftar dalam database kelas 2025C.');
                }

                this.role = roleData.role;
                this.currentUserEmail = cleanEmail;
                this.currentUserTargetDosen = roleData.target_dosen || '';
                this.currentUserTargetMatkul = roleData.target_matkul || '';
                this.userAvatarUrl = roleData.avatar_url || null;
                this.loadLocalStorageStates();
                this.activeMenu = 'dashboard';
                this.loginData.email = '';
                this.loginData.password = '';
                this.$nextTick(() => {
                    if (!this.focusPollFromQuery()) {
                        document.getElementById('main-content')?.scrollTo({ top: 0 });
                    }
                });
            } catch (err) {
                this.authError = err.message || 'Email atau password salah!';
            } finally {
                this.isLoggingIn = false;
            }
        },

        triggerLogout() {
            this.isLogoutModalOpen = true;
            this.isProfileOpen = false;
            this.isSidebarOpen = false;
        },

        async confirmLogout() {
            try {
                await supabaseClient.auth.signOut();
            } catch (e) {
                console.error('Logout error:', e);
            }
            this.isLogoutModalOpen = false;
            this.isModalHistoryOpen = false;
            this.role = null;
            this.currentUserEmail = null;
            this.currentUserTargetDosen = null;
            this.currentUserTargetMatkul = null;
            this.userAvatarUrl = null;
            this.completedTasks = [];
            this.hasUserVoted = {};
            this.attendedClasses = {};
            this.browserNotifEnabled = false;
            this.notifiedClassKeys = {};
        },

        getAvatar() {
            if (this.userAvatarUrl) return this.userAvatarUrl;
            const name = encodeURIComponent(this.getUserName());
            return `https://ui-avatars.com/api/?name=${name}&background=1e293b&color=fff&bold=true`;
        },

        async uploadAvatar(event) {
            const inputEl = event.target;
            const file = inputEl?.files?.[0];
            if (!file) return;
            const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg'];
            if (!allowedTypes.includes(file.type)) {
                this.showFeedback('Format Tidak Didukung', 'Gunakan gambar berformat PNG atau JPG/JPEG.', 'warning');
                inputEl.value = '';
                return;
            }
            if (file.size > 2 * 1024 * 1024) {
                this.showFeedback('Unggah Foto Gagal', 'Ukuran gambar maksimal 2MB.', 'warning');
                inputEl.value = '';
                return;
            }

            this.isUploadingAvatar = true;
            try {
                const fileExt = file.type === 'image/png' ? 'png' : 'jpg';
                const fileName = `${this.currentUserEmail.split('@')[0]}-${Date.now()}.${fileExt}`;

                const { error: uploadErr } = await supabaseClient.storage
                    .from('avatars')
                    .upload(fileName, file, { cacheControl: '3600', upsert: true });
                if (uploadErr) throw uploadErr;

                const { data: { publicUrl } } = supabaseClient.storage
                    .from('avatars')
                    .getPublicUrl(fileName);

                const { error: updateErr } = await supabaseClient
                    .from('user_roles')
                    .update({ avatar_url: publicUrl })
                    .eq('email', this.currentUserEmail);
                if (updateErr) throw updateErr;

                this.userAvatarUrl = publicUrl;
                this.showFeedback('Sistem Internal', 'Foto profil berhasil diperbarui secara permanen.', 'success');
            } catch (err) {
                this.showFeedback('Unggah Foto Gagal', 'Gagal mengunggah foto: ' + err.message, 'error');
            } finally {
                this.isUploadingAvatar = false;
                if (inputEl) inputEl.value = '';
            }
        },

        async updatePassword() {
            this.passwordFeedback = { type: '', message: '' };
            if (this.newPassword.length < 6) {
                this.passwordFeedback = { type: 'error', message: 'Kata sandi minimal 6 karakter.' };
                return;
            }

            this.isChangingPassword = true;
            try {
                const { error } = await supabaseClient.auth.updateUser({ password: this.newPassword });
                if (error) throw error;
                this.passwordFeedback = { type: 'success', message: 'Kata sandi berhasil diubah. Gunakan sandi baru ini pada login berikutnya.' };
                this.newPassword = '';
            } catch (err) {
                this.passwordFeedback = { type: 'error', message: 'Gagal mengubah kata sandi: ' + err.message };
            } finally {
                this.isChangingPassword = false;
            }
        },

        get remainingTasksCount() {
            return this.getAsyncCourses().filter(t => !this.isTaskDone(t.taskKey)).length;
        },

        get completedTasksCount() {
            return this.getAsyncCourses().filter(t => this.isTaskDone(t.taskKey)).length;
        },

        getUserName() {
            if (this.role === 'dosen') return this.currentUserTargetDosen || 'Dosen Pengampu';
            if (this.role === 'pj') return `PJ: ${this.currentUserTargetMatkul || 'Kelas'}`;
            if (this.role === 'mhs') {
                const email = (this.currentUserEmail || '').toLowerCase().trim();
                if (email === '25151214250@mhs.unesa.ac.id') return 'Luvy Femly Fesly';
                return email ? `Mahasiswa (${email.split('@')[0]})` : 'Anggota Kelas';
            }
            return 'Pengguna PantauDos';
        },

        isMyCourse(dosenName) {
            if (!dosenName) return false;
            if (this.role === 'dosen') {
                if (!this.currentUserTargetDosen) return false;
                const d1 = dosenName.toLowerCase().trim();
                const d2 = this.currentUserTargetDosen.toLowerCase().trim();
                return d1 === d2 || d1.includes(d2) || d2.includes(d1);
            }
            return true;
        },

        getCourse(id) {
            return this.masterSchedules.find(s => s.id == id) || {
                id: id,
                course: 'Mata Kuliah',
                dosen: 'Dosen',
                sks: 3,
                room: '-'
            };
        },

        matchesSearch(item) {
            if (!this.searchQuery || !this.searchQuery.trim()) return true;
            const q = this.searchQuery.toLowerCase().trim();
            return (
                item.course?.toLowerCase().includes(q) ||
                item.dosen?.toLowerCase().includes(q) ||
                item.room?.toLowerCase().includes(q) ||
                item.day?.toLowerCase().includes(q)
            );
        },

        get liveSearchResults() {
            if (!this.searchQuery || this.searchQuery.trim().length < 2) return [];
            return this.mergedSchedules.filter(item => this.matchesSearch(item));
        },

        async triggerWaNotification(targetName, message, tone = 'success') {
            const now = new Date();
            const timeStr = now.toTimeString().slice(0, 5) + ' WIB';
            const isLocal = targetName === 'Sistem Internal' || targetName === 'Clipboard Sistem';

            if (!isLocal) {
                const { error: logErr } = await supabaseClient.from('wa_logs').insert([{
                    id: Date.now(),
                    target: targetName,
                    time: timeStr,
                    message: message
                }]);
                if (logErr) {
                    console.error('Gagal menyimpan wa_logs:', logErr.message);
                } else {
                    this.loadAllData();
                }
            }

            this.showFeedback(targetName, message, tone);

            if (TARGET_WA_GROUP_ID && !isLocal) {
                try {
                    const headers = await this.getBotAuthHeaders();
                    const res = await fetch(`${WA_BOT_BASE_URL}/send-message`, {
                        method: 'POST',
                        headers,
                        body: JSON.stringify({ target_id: TARGET_WA_GROUP_ID, message: message })
                    });
                    if (!res.ok) {
                        console.warn('Bot WA merespons non-OK saat kirim pesan:', res.status);
                    }
                } catch (e) {
                    console.error('Gagal integrasi WA:', e);
                }
            }
        },

        dismissToast(id) {
            this.waToasts = this.waToasts.filter(t => t.id !== id);
        },

        async copyText(text, alertMsg) {
            try {
                if (navigator.clipboard && window.isSecureContext) {
                    await navigator.clipboard.writeText(text);
                } else {
                    const ta = document.createElement('textarea');
                    ta.value = text;
                    ta.setAttribute('readonly', '');
                    ta.style.position = 'fixed';
                    ta.style.opacity = '0';
                    document.body.appendChild(ta);
                    ta.select();
                    const ok = document.execCommand('copy');
                    document.body.removeChild(ta);
                    if (!ok) throw new Error('execCommand copy gagal');
                }
                this.showFeedback('Clipboard Sistem', alertMsg || 'Teks berhasil disalin.', 'success');
            } catch (err) {
                console.error('Gagal menyalin teks:', err);
                this.showFeedback('Salin Gagal', 'Browser menolak akses clipboard. Silakan salin teks secara manual.', 'warning');
            }
        },

        async postAnnouncement() {
            const cleanMsg = this.newAnnouncementText.trim();
            if (!cleanMsg) {
                this.showFeedback('Pengumuman Kosong', 'Isi teks pengumuman terlebih dahulu sebelum mengirim.', 'warning');
                return;
            }

            let sender = 'Sistem';
            if (this.role === 'pj') {
                sender = `PJ ${this.currentUserTargetMatkul || 'Kelas'}`;
            } else if (this.role === 'dosen') {
                const foundCourse = this.masterSchedules.find(s => this.isMyCourse(s.dosen));
                sender = `Dosen ${foundCourse ? foundCourse.course : 'Pengampu'}`;
            }

            const { error } = await supabaseClient.from('announcements').insert([{
                id: Date.now(),
                message: cleanMsg,
                sender: sender,
                timestamp: new Date().toLocaleDateString('id-ID')
            }]);
            if (error) {
                this.showFeedback('Gagal Menyimpan', 'Pengumuman gagal disimpan ke database: ' + error.message, 'error');
                return;
            }

            this.triggerWaNotification(
                'Grup WA Kelas S1 SI 2025 C',
                `[PENGUMUMAN PENTING]\nDari: ${sender}\n\n${cleanMsg}`
            );

            this.newAnnouncementText = '';
            await this.loadAllData();
        },

        async deleteAnnouncement(id) {
            const { error } = await supabaseClient.from('announcements').delete().eq('id', id);
            if (error) {
                this.showFeedback('Gagal Menghapus', 'Pengumuman gagal dihapus: ' + error.message, 'error');
                return;
            }
            await this.loadAllData();
        },

        openAjukanModal(item) {
            this.selectedClass = item;
            this.formReq = {
                type: 'reschedule',
                opt1: { date: '', day: '', time: '', isOnline: 'false' },
                opt2: { date: '', day: '', time: '', isOnline: 'false' },
                askPjForGmeet: false,
                gmeetLink: '',
                taskNote: '',
                taskDeadline: '',
                taskLink: ''
            };
            this.isModalAjukanOpen = true;
        },

        // ==========================================
        // FITUR BARU: SMART FREE-SLOT RECOMMENDER & SKS GUARD
        // ==========================================
        getDailySksLoad(targetDay, excludeClassId = null, mode = 'realtime') {
            if (!targetDay) return 0;
            let totalSks = 0;

            if (mode === 'master') {
                this.masterSchedules.forEach(item => {
                    if (excludeClassId && item.id === excludeClassId) return;
                    if (item.day === targetDay) {
                        totalSks += (item.sks || 3);
                    }
                });
                return totalSks;
            }

            this.mergedSchedules.forEach(item => {
                if (excludeClassId && item.id === excludeClassId) return;
                if (item.isAsyncTask) return;
                const activeDay = item.isRescheduled ? item.actualDay : item.day;
                if (activeDay === targetDay) {
                    totalSks += (item.sks || 3);
                }
            });
            return totalSks;
        },

        getSksOverloadWarning(targetDay) {
            if (!targetDay || !this.selectedClass) return null;
            const existingSks = this.getDailySksLoad(targetDay, this.selectedClass.id);
            const projectedSks = existingSks + (this.selectedClass.sks || 3);
            if (projectedSks >= 12) {
                return `Peringatan Beban SKS: Hari ${targetDay} sudah memiliki ${existingSks} SKS aktif. Menambah kelas ini membuat beban mahasiswa menjadi ${projectedSks} SKS dalam sehari.`;
            }
            return null;
        },

        get recommendedFreeSlots() {
            if (!this.selectedClass) return [];
            const days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];
            const candidateStarts = ['07:00', '09:30', '13:00', '15:30'];
            const sks = this.selectedClass.sks || 3;
            const recommendations = [];

            days.forEach(day => {
                const currentDaySks = this.getDailySksLoad(day, this.selectedClass.id);
                if (currentDaySks + sks > 9) return; // Prioritaskan hari yang tidak overload (< 12 SKS)

                candidateStarts.forEach(startTime => {
                    if (day === this.selectedClass.day && this.selectedClass.time.startsWith(startTime)) return;
                    const conflict = this.checkConflict(day, startTime, this.selectedClass.id);
                    if (!conflict) {
                        recommendations.push({
                            day,
                            startTime,
                            label: `${day}, ${this.formatTimeWithSks(startTime, sks)}`,
                            currentDaySks
                        });
                    }
                });
            });

            // Urutkan dari hari dengan beban SKS paling ringan
            return recommendations.sort((a, b) => a.currentDaySks - b.currentDaySks).slice(0, 6);
        },

        applyRecommendedSlot(slot) {
            if (!slot) return;
            if (!this.formReq.opt1.day || !this.formReq.opt1.time) {
                this.formReq.opt1.day = slot.day;
                this.formReq.opt1.time = slot.startTime;
            } else {
                this.formReq.opt2.day = slot.day;
                this.formReq.opt2.time = slot.startTime;
            }
        },

        // ==========================================
        // FITUR BARU: INDIKATOR LIVE & GOOGLE CALENDAR
        // ==========================================
        isClassOngoing(item, dayName) {
            if (!item || item.isMovedAway || item.isAsyncTask) return false;
            if (this.scheduleView === 'master') {
                const liveItem = this.mergedSchedules.find(s => s.id === item.id);
                if (liveItem && (liveItem.isAsyncTask || liveItem.isRescheduled)) return false;
            }
            const _tick = this.currentTimeTick; // Reactive dependency
            const now = new Date();
            const hariMap = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
            const todayName = hariMap[now.getDay()];
            if (todayName !== dayName) return false;

            const timeRange = this.parseTimeRangeToMinutes(item.displayTime || item.time, (item.sks || 3) * 50);
            if (!timeRange) return false;

            const nowMins = now.getHours() * 60 + now.getMinutes();
            return nowMins >= timeRange.start && nowMins <= timeRange.end;
        },

        getGoogleCalendarUrl(item) {
            if (!item) return '#';
            const dayMap = { 'Senin': 1, 'Selasa': 2, 'Rabu': 3, 'Kamis': 4, 'Jumat': 5, 'Sabtu': 6, 'Minggu': 0 };
            const targetDayName = item.isRescheduled ? item.actualDay : item.day;
            const targetTimeStr = item.isRescheduled ? item.actualTime : item.time;
            const targetDow = dayMap[targetDayName] ?? 1;

            const now = new Date();
            const resultDate = new Date(now);
            const diff = (targetDow + 7 - now.getDay()) % 7;
            resultDate.setDate(now.getDate() + diff);

            const range = this.parseTimeRangeToMinutes(targetTimeStr, (item.sks || 3) * 50) || { start: 420, end: 570 };
            const pad = (n) => String(n).padStart(2, '0');
            const yyyy = resultDate.getFullYear();
            const mm = pad(resultDate.getMonth() + 1);
            const dd = pad(resultDate.getDate());

            const startH = pad(Math.floor(range.start / 60));
            const startM = pad(range.start % 60);
            const endH = pad(Math.floor(range.end / 60));
            const endM = pad(range.end % 60);

            const dates = `${yyyy}${mm}${dd}T${startH}${startM}00/${yyyy}${mm}${dd}T${endH}${endM}00`;
            const title = encodeURIComponent(`[Kuliah 2025C] ${item.course}`);
            const location = encodeURIComponent(item.actualOnline ? (item.gmeetLink || 'Google Meet (Online)') : `Ruang ${item.room} UNESA`);
            const details = encodeURIComponent(`Dosen Pengampu: ${item.dosen}\nStatus: ${item.isRescheduled ? 'Jadwal Pengganti' : 'Jadwal Reguler'}`);

            return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
        },

        getClassCountdownLabel(item, dayName) {
            if (!item || item.isMovedAway || item.isAsyncTask) return '';
            if (this.scheduleView === 'master') {
                const liveItem = this.mergedSchedules.find(s => s.id === item.id);
                if (liveItem && (liveItem.isAsyncTask || liveItem.isRescheduled)) return '';
            }
            const _tick = this.currentTimeTick;
            if (this.todayDayName !== dayName) return '';
            const range = this.parseTimeRangeToMinutes(item.displayTime || item.time, (item.sks || 3) * 50);
            if (!range) return '';
            const now = new Date();
            const nowMins = now.getHours() * 60 + now.getMinutes();
            if (nowMins >= range.start && nowMins <= range.end) {
                const rem = Math.max(1, range.end - nowMins);
                return `Sisa ${rem} mnt`;
            }
            if (range.start > nowMins) {
                const diff = range.start - nowMins;
                if (diff < 60) return `Mulai ${diff} mnt lagi`;
                const h = Math.floor(diff / 60);
                const m = diff % 60;
                return m > 0 ? `Mulai ${h}j ${m}m lagi` : `Mulai ${h} jam lagi`;
            }
            return '';
        },

        setScheduleStatusFilter(status) {
            this.scheduleStatusFilter = status;
            if (status !== 'all' && status !== 'hadir' && this.scheduleView === 'master') {
                this.scheduleView = 'realtime';
            }
        },

        matchesScheduleStatusFilter(item) {
            if (this.scheduleStatusFilter === 'all') return true;
            if (this.scheduleStatusFilter === 'online') return Boolean(item.effectiveOnline || item.actualOnline) && !item.isMovedAway && !item.isAsyncTask;
            if (this.scheduleStatusFilter === 'rescheduled') return Boolean(item.isRescheduled || item.isMovedHere || item.isMovedAway);
            if (this.scheduleStatusFilter === 'task') return Boolean(item.isAsyncTask);
            if (this.scheduleStatusFilter === 'hadir') return Boolean(item.isHadir) && !item.isMovedAway;
            return true;
        },

        get filteredScheduleTotalCount() {
            return this.filteredDayNames.reduce((acc, d) => acc + this.getSchedulesByDay(d).length, 0);
        },

        copyTodayScheduleForWa() {
            const today = this.todayDayName;
            const weekdays = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];
            if (!weekdays.includes(today)) {
                this.showFeedback('Akhir Pekan', `Hari ini (${today}) tidak ada jadwal kuliah reguler.`, 'info');
                return;
            }
            const items = [];
            this.mergedSchedules.forEach(item => {
                const effDay = item.isRescheduled ? item.actualDay : item.day;
                if (effDay === today) {
                    items.push({
                        ...item,
                        displayTime: item.isRescheduled ? item.actualTime : item.time,
                        effectiveOnline: item.isRescheduled ? item.actualOnline : false
                    });
                }
            });
            items.sort((a, b) => (a.displayTime || '').localeCompare(b.displayTime || ''));
            if (items.length === 0) {
                this.showFeedback('Jadwal Kosong', `Tidak ada jadwal kuliah aktif untuk hari ${today}.`, 'info');
                return;
            }
            const dateStr = new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
            const lines = [
                `*JADWAL KULIAH S1 SI 2025 C*`,
                `${dateStr}`,
                ``
            ];
            items.forEach((item, idx) => {
                const statusParts = [];
                if (item.isAsyncTask) statusParts.push('Dialihkan Tugas Mandiri');
                else if (item.isRescheduled) statusParts.push('Jadwal Pengganti');
                else statusParts.push('Reguler');
                if (item.isHadir) statusParts.push(`Dosen Hadir (${item.attendanceCount || 0}/34)`);
                const loc = item.isAsyncTask
                    ? 'Tugas Mandiri (Cek PantauDos)'
                    : (item.effectiveOnline ? (item.gmeetLink ? `Online (${item.gmeetLink})` : 'Online (Menunggu Link GMeet)') : `Ruang ${item.room}`);
                lines.push(`${idx + 1}. *${item.course}* (${item.displayTime})`);
                lines.push(`   Dosen: ${item.dosen}`);
                lines.push(`   Lokasi: ${loc}`);
                lines.push(`   Status: ${statusParts.join(' | ')}`);
                lines.push(``);
            });
            lines.push(`Pantau jadwal & presensi: ${window.location.origin}`);
            this.copyText(lines.join('\n'), 'Ringkasan jadwal hari ini berhasil disalin, siap tempel ke WA!');
        },

        get nextClassTodaySummary() {
            const _tick = this.currentTimeTick;
            const today = this.todayDayName;
            const weekdays = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];
            if (!weekdays.includes(today)) return 'Akhir pekan, tidak ada kelas';

            const activeToday = [];
            if (this.scheduleView === 'master') {
                this.masterSchedules.filter(s => s.day === today).forEach(s => {
                    activeToday.push({ ...s, displayTime: s.time });
                });
            } else {
                this.mergedSchedules.forEach(item => {
                    if (item.isAsyncTask) return;
                    const effDay = item.isRescheduled ? item.actualDay : item.day;
                    if (effDay === today) {
                        activeToday.push({ ...item, displayTime: item.isRescheduled ? item.actualTime : item.time });
                    }
                });
            }

            if (activeToday.length === 0) return 'Tidak ada jadwal kuliah';

            const now = new Date();
            const nowMins = now.getHours() * 60 + now.getMinutes();
            let ongoing = null;
            let ongoingEnd = 0;
            let nextItem = null;
            let nextStart = Infinity;

            activeToday.forEach(item => {
                const range = this.parseTimeRangeToMinutes(item.displayTime || item.time, (item.sks || 3) * 50);
                if (!range) return;
                if (nowMins >= range.start && nowMins <= range.end) {
                    ongoing = item;
                    ongoingEnd = range.end;
                } else if (range.start > nowMins && range.start < nextStart) {
                    nextStart = range.start;
                    nextItem = item;
                }
            });

            if (ongoing) {
                const rem = Math.max(1, ongoingEnd - nowMins);
                return `Berlangsung: ${ongoing.course} (sisa ${rem} mnt)`;
            }
            if (nextItem) {
                const startStr = (nextItem.displayTime || nextItem.time || '').slice(0, 5);
                const diff = nextStart - nowMins;
                let eta = '';
                if (diff < 60) eta = ` (${diff} mnt lagi)`;
                else {
                    const h = Math.floor(diff / 60);
                    const m = diff % 60;
                    eta = m > 0 ? ` (${h}j ${m}m lagi)` : ` (${h} jam lagi)`;
                }
                return `Berikutnya: ${nextItem.course} • ${startStr}${eta}`;
            }
            return 'Semua kelas hari ini selesai';
        },

        exportScheduleIcs() {
            const dayMap = { 'Senin': 1, 'Selasa': 2, 'Rabu': 3, 'Kamis': 4, 'Jumat': 5 };
            const weekdays = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];
            const now = new Date();
            const pad = (n) => String(n).padStart(2, '0');
            const escapeIcs = (str) => String(str || '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
            const stamp = `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}T${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}Z`;

            const events = [];
            weekdays.forEach(dayName => {
                const items = this.getSchedulesByDay(dayName, true).filter(i => !i.isMovedAway && !i.isAsyncTask);
                items.forEach(item => {
                    const targetDow = dayMap[dayName];
                    const eventDate = new Date(now);
                    const diff = (targetDow + 7 - now.getDay()) % 7;
                    eventDate.setDate(now.getDate() + diff);

                    const timeStr = item.displayTime || item.time;
                    const range = this.parseTimeRangeToMinutes(timeStr, (item.sks || 3) * 50) || { start: 420, end: 570 };
                    const ymd = `${eventDate.getFullYear()}${pad(eventDate.getMonth() + 1)}${pad(eventDate.getDate())}`;
                    const dtStart = `${ymd}T${pad(Math.floor(range.start / 60))}${pad(range.start % 60)}00`;
                    const dtEnd = `${ymd}T${pad(Math.floor(range.end / 60) % 24)}${pad(range.end % 60)}00`;
                    const location = item.effectiveOnline
                        ? (item.gmeetLink || 'Google Meet (Online)')
                        : `Ruang ${item.room} UNESA`;

                    const lines = [
                        'BEGIN:VEVENT',
                        `UID:pantaudos-2025c-${item.id}-${dayName.toLowerCase()}@pantaudos.app`,
                        `DTSTAMP:${stamp}`,
                        `DTSTART;TZID=Asia/Jakarta:${dtStart}`,
                        `DTEND;TZID=Asia/Jakarta:${dtEnd}`,
                        ...(this.scheduleView === 'master' ? ['RRULE:FREQ=WEEKLY'] : []),
                        `SUMMARY:${escapeIcs('[2025C] ' + item.course)}`,
                        `LOCATION:${escapeIcs(location)}`,
                        `DESCRIPTION:${escapeIcs('Dosen: ' + item.dosen + ' (' + (item.sks || 3) + ' SKS)')}`,
                        'END:VEVENT'
                    ];
                    events.push(lines.join('\r\n'));
                });
            });

            if (events.length === 0) {
                this.showFeedback('Ekspor Kosong', 'Tidak ada jadwal aktif yang dapat diekspor ke file kalender.', 'warning');
                return;
            }

            const icsContent = [
                'BEGIN:VCALENDAR',
                'VERSION:2.0',
                'PRODID:-//PantauDos UNESA//S1 SI 2025C//ID',
                'CALSCALE:GREGORIAN',
                'X-WR-CALNAME:Jadwal Kuliah S1 SI 2025C',
                'X-WR-TIMEZONE:Asia/Jakarta',
                ...events,
                'END:VCALENDAR'
            ].join('\r\n');

            const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `jadwal-pantaudos-2025c-${this.scheduleView === 'master' ? 'reguler' : 'terkini'}.ics`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            this.showFeedback('Kalender Diekspor', `${events.length} mata kuliah berhasil diunduh sebagai file .ics.`, 'success');
        },

        get filteredWaLogs() {
            const q = (this.waLogSearch || '').toLowerCase().trim();
            return this.waLogs.filter(log => {
                const msg = (log.message || '').toUpperCase();
                if (this.waLogCategory === 'pengumuman' && !msg.includes('[PENGUMUMAN')) return false;
                if (this.waLogCategory === 'jadwal' && !msg.includes('JADWAL') && !msg.includes('VOTING') && !msg.includes('GMEET') && !msg.includes('KEHADIRAN')) return false;
                if (this.waLogCategory === 'kuorum' && !msg.includes('KUORUM')) return false;
                if (this.waLogCategory === 'tugas' && !msg.includes('TUGAS')) return false;
                if (!q) return true;
                return (
                    (log.message || '').toLowerCase().includes(q) ||
                    (log.target || '').toLowerCase().includes(q) ||
                    (log.time || '').toLowerCase().includes(q)
                );
            });
        },

        get scheduleHistoryLogs() {
            const keywords = ['JADWAL', 'PENGALIHAN TUGAS', 'KEHADIRAN', 'GMEET', 'KUORUM'];
            return this.waLogs.filter(log => {
                const msg = (log.message || '').toUpperCase();
                return keywords.some(k => msg.includes(k));
            }).slice(0, 30);
        },

        exportAttendanceCsv() {
            const esc = (val) => '"' + String(val ?? '').replace(/"/g, '""') + '"';
            const header = ['Mata Kuliah', 'Dosen', 'SKS', 'Hari', 'Waktu', 'Ruang', 'Status Jadwal', 'Dosen Hadir', 'Jumlah Presensi'];
            const rows = this.mergedSchedules.map(item => [
                item.course,
                item.dosen,
                item.sks || 3,
                item.isRescheduled ? item.actualDay : item.day,
                item.isRescheduled ? item.actualTime : item.time,
                item.actualOnline ? 'Online' : item.room,
                item.isAsyncTask ? 'Tugas Mandiri' : (item.isRescheduled ? 'Jadwal Pengganti' : 'Reguler'),
                item.isHadir ? 'Ya' : 'Belum',
                `${item.attendanceCount || 0}/34`
            ]);
            const csv = '\uFEFF' + [header, ...rows].map(r => r.map(esc).join(',')).join('\r\n');
            const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `rekap-pantaudos-2025c-${new Date().toISOString().slice(0, 10)}.csv`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            this.showFeedback('Rekap Diekspor', 'Rekap jadwal dan presensi kelas berhasil diunduh (.csv).', 'success');
        },

        async toggleBrowserNotifications() {
            if (typeof Notification === 'undefined') {
                const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
                    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
                if (isIOS) {
                    this.showFeedback(
                        'Khusus iPhone / iPad',
                        'Ketuk tombol Share di Safari lalu pilih "Add to Home Screen", kemudian buka PantauDos dari layar utama agar notifikasi dapat diaktifkan.',
                        'info'
                    );
                } else {
                    this.showFeedback('Tidak Didukung', 'Browser Anda belum mendukung fitur notifikasi web.', 'warning');
                }
                return;
            }
            if (this.browserNotifEnabled) {
                this.browserNotifEnabled = false;
                localStorage.setItem(this.getStorageKey('pd_browser_notif'), 'false');
                this.showFeedback('Notifikasi Dimatikan', 'Pengingat browser dinonaktifkan untuk akun ini.', 'info');
                return;
            }
            let perm = Notification.permission;
            if (perm === 'default') {
                perm = await Notification.requestPermission();
            }
            this.notifPermission = perm;
            if (perm !== 'granted') {
                this.showFeedback('Izin Ditolak', 'Izinkan notifikasi pada pengaturan situs browser agar pengingat kelas bisa muncul.', 'warning');
                return;
            }
            this.browserNotifEnabled = true;
            localStorage.setItem(this.getStorageKey('pd_browser_notif'), 'true');
            this.notifyBrowser('Notifikasi PantauDos Aktif', 'Anda akan menerima pengingat 15 menit sebelum kelas dimulai.');
            this.checkUpcomingClassNotification();
        },

        notifyBrowser(title, body) {
            if (!this.browserNotifEnabled || typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
            try {
                new Notification(title, { body, icon: 'logo%20unesa%20coy.png' });
            } catch (e) {
                console.warn('Gagal menampilkan notifikasi browser:', e);
            }
        },

        checkUpcomingClassNotification() {
            if (!this.browserNotifEnabled || !this.role) return;
            const today = this.todayDayName;
            const weekdays = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];
            if (!weekdays.includes(today)) return;

            const now = new Date();
            const nowMins = now.getHours() * 60 + now.getMinutes();
            const dateKey = now.toISOString().slice(0, 10);

            this.mergedSchedules.forEach(item => {
                if (item.isAsyncTask) return;
                const effDay = item.isRescheduled ? item.actualDay : item.day;
                if (effDay !== today) return;
                const timeStr = item.isRescheduled ? item.actualTime : item.time;
                const range = this.parseTimeRangeToMinutes(timeStr, (item.sks || 3) * 50);
                if (!range) return;
                const diff = range.start - nowMins;
                const key = `${dateKey}-${item.id}`;
                if (diff > 0 && diff <= 15 && !this.notifiedClassKeys[key]) {
                    this.notifiedClassKeys[key] = true;
                    const loc = item.actualOnline ? 'Daring (Online)' : `Ruang ${item.room}`;
                    this.notifyBrowser(`Kelas ${diff} Menit Lagi: ${item.course}`, `${item.dosen} • ${loc}`);
                }
            });
        },

        // ==========================================
        // DETEKTOR TANGGAL MERAH & KALKULATOR SKS
        // ==========================================
        onDatePick(optKey) {
            const dateStr = this.formReq[optKey]?.date;
            if (!dateStr) return;

            const [y, m, d] = dateStr.split('-').map(Number);
            const dateObj = new Date(y, m - 1, d);
            const dayNames = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
            const pickedDay = dayNames[dateObj.getDay()];

            if (pickedDay === 'Sabtu' || pickedDay === 'Minggu') {
                this.formReq[optKey].day = '';
            } else {
                this.formReq[optKey].day = pickedDay;
            }
        },

        getHolidayWarning(dateStr) {
            if (!dateStr) return null;
            const [y, m, d] = dateStr.split('-').map(Number);
            const dateObj = new Date(y, m - 1, d);
            const dayIndex = dateObj.getDay();

            if (dayIndex === 0 || dayIndex === 6) {
                return 'Tanggal yang dipilih jatuh pada Akhir Pekan (Sabtu/Minggu). Perkuliahan reguler diliburkan.';
            }
            if (this.holidaysMap[dateStr]) {
                return `Tanggal Merah / Libur Nasional: ${this.holidaysMap[dateStr]}.`;
            }
            return null;
        },

        formatTimeWithSks(startTimeStr, sks = 3) {
            if (!startTimeStr) return '';
            if (startTimeStr.includes('-')) return startTimeStr;
            const match = startTimeStr.match(/(\d{2}):(\d{2})/);
            if (!match) return startTimeStr;

            const startMins = parseInt(match[1], 10) * 60 + parseInt(match[2], 10);
            const endMins = startMins + (sks * 50);
            const endH = String(Math.floor(endMins / 60) % 24).padStart(2, '0');
            const endM = String(endMins % 60).padStart(2, '0');
            return `${match[1]}:${match[2]} - ${endH}:${endM} WIB`;
        },

        getFormattedEndTimePreview(timeStr) {
            if (!timeStr) return '';
            const sks = this.selectedClass?.sks || 3;
            return `Estimasi (${sks} SKS): ${this.formatTimeWithSks(timeStr, sks)}`;
        },

        parseTimeRangeToMinutes(timeStr, defaultDurationMins = 150) {
            if (!timeStr) return null;
            const rangeMatch = timeStr.match(/(\d{2}):(\d{2})\s*-\s*(\d{2}):(\d{2})/);
            if (rangeMatch) {
                const start = parseInt(rangeMatch[1], 10) * 60 + parseInt(rangeMatch[2], 10);
                let end = parseInt(rangeMatch[3], 10) * 60 + parseInt(rangeMatch[4], 10);
                if (end <= start) end += 1440;
                return { start, end };
            }
            const singleMatch = timeStr.match(/(\d{2}):(\d{2})/);
            if (singleMatch) {
                const start = parseInt(singleMatch[1], 10) * 60 + parseInt(singleMatch[2], 10);
                return { start, end: start + defaultDurationMins };
            }
            return null;
        },

        isReasonableCampusStartTime(timeStr) {
            if (!timeStr) return false;
            const match = timeStr.match(/^(\d{2}):(\d{2})/);
            if (!match) return false;
            const mins = parseInt(match[1], 10) * 60 + parseInt(match[2], 10);
            return mins >= 360 && mins <= 1200; // 06:00 - 20:00 WIB
        },

        checkConflict(reqDay, reqTime, currentClassId) {
            if (!reqDay || !reqTime) return null;

            const currentCourse = this.getCourse(currentClassId);
            const durationMins = (currentCourse?.sks || 3) * 50;
            const proposedRange = this.parseTimeRangeToMinutes(reqTime, durationMins);
            if (!proposedRange) return null;

            for (const item of this.mergedSchedules) {
                if (item.id === currentClassId) continue;
                if (item.isAsyncTask || item.isMovedAway) continue;

                const itemDay = item.isRescheduled ? item.actualDay : item.day;
                const itemTimeStr = item.isRescheduled ? item.actualTime : item.time;

                if (itemDay === reqDay) {
                    const existingDuration = (item.sks || 3) * 50;
                    const existingRange = this.parseTimeRangeToMinutes(itemTimeStr, existingDuration);
                    if (existingRange) {
                        if (proposedRange.start < existingRange.end && proposedRange.end > existingRange.start) {
                            return {
                                ...item,
                                conflictDay: itemDay,
                                conflictTime: itemTimeStr
                            };
                        }
                    }
                }
            }
            return null;
        },

        async submitRequest() {
            if (!this.selectedClass) return;

            const isTask = this.formReq.type === 'task';
            if (!isTask && (!this.formReq.opt1.day || !this.formReq.opt1.time)) {
                this.showFeedback('Form Belum Lengkap', 'Harap tentukan Hari dan Jam Mulai pada Opsi Jadwal Pertama.', 'warning');
                return;
            }
            if (isTask && !this.formReq.taskNote.trim()) {
                this.showFeedback('Form Belum Lengkap', 'Silakan cantumkan instruksi pengerjaan tugas mandiri.', 'warning');
                return;
            }

            const hasOpt2 = !isTask && Boolean(this.formReq.opt2.day && this.formReq.opt2.time);

            if (!isTask) {
                if (!this.isReasonableCampusStartTime(this.formReq.opt1.time)) {
                    this.showFeedback('Jam Tidak Wajar (Opsi 1)', 'Jam mulai perkuliahan harus berada di antara 06:00 hingga 20:00 WIB.', 'warning');
                    return;
                }
                if (hasOpt2 && !this.isReasonableCampusStartTime(this.formReq.opt2.time)) {
                    this.showFeedback('Jam Tidak Wajar (Opsi 2)', 'Jam mulai perkuliahan harus berada di antara 06:00 hingga 20:00 WIB.', 'warning');
                    return;
                }
                if (hasOpt2 && this.formReq.opt1.day === this.formReq.opt2.day && this.formReq.opt1.time === this.formReq.opt2.time) {
                    this.showFeedback('Opsi Jadwal Duplikat', 'Opsi 1 dan Opsi 2 tidak boleh memiliki hari dan jam yang sama persis.', 'warning');
                    return;
                }

                const warn1 = this.getHolidayWarning(this.formReq.opt1.date);
                if (warn1) {
                    const proceed1 = confirm(`PERINGATAN KALENDER AKADEMIK (OPSI 1):\n${warn1}\n\nApakah Anda yakin tetap ingin mengajukan jadwal ini?`);
                    if (!proceed1) return;
                }

                if (hasOpt2) {
                    const warn2 = this.getHolidayWarning(this.formReq.opt2.date);
                    if (warn2) {
                        const proceed2 = confirm(`PERINGATAN KALENDER AKADEMIK (OPSI 2):\n${warn2}\n\nApakah Anda yakin tetap ingin mengajukan jadwal ini?`);
                        if (!proceed2) return;
                    }
                }

                const conflict1 = this.checkConflict(this.formReq.opt1.day, this.formReq.opt1.time, this.selectedClass.id);
                if (conflict1) {
                    this.showFeedback(
                        'Bentrok Jadwal (Opsi 1)',
                        `Bertabrakan dengan ${conflict1.course} (${conflict1.dosen}) pada ${conflict1.conflictDay} pukul ${conflict1.conflictTime}.`,
                        'error'
                    );
                    return;
                }
                if (hasOpt2) {
                    const conflict2 = this.checkConflict(this.formReq.opt2.day, this.formReq.opt2.time, this.selectedClass.id);
                    if (conflict2) {
                        this.showFeedback(
                            'Bentrok Jadwal (Opsi 2)',
                            `Bertabrakan dengan ${conflict2.course} (${conflict2.dosen}) pada ${conflict2.conflictDay} pukul ${conflict2.conflictTime}.`,
                            'error'
                        );
                        return;
                    }
                }
            }

            const sks = this.selectedClass.sks || 3;
            const formattedTime1 = !isTask ? this.formatTimeWithSks(this.formReq.opt1.time, sks) : '';
            const formattedTime2 = (!isTask && hasOpt2) ? this.formatTimeWithSks(this.formReq.opt2.time, sks) : '';

            const fullTaskNote = isTask ? this.formatTaskNotePayload() : null;
            const newReqId = Date.now();
            const payload = {
                id: newReqId,
                schedule_id: this.selectedClass.id,
                status: isTask ? 'async_task' : 'pending',
                date_posted: 'Baru saja',
                has_opt2: hasOpt2,
                auto_fallback: false,
                selected_option: null,
                reject_reason: null,
                votes: { opt1: 0, opt2: 0, reject: 0, voters: {}, wa_voters: {} },
                task_note: fullTaskNote,
                opt1: !isTask ? {
                    day: this.formReq.opt1.day,
                    time: formattedTime1,
                    date: this.formReq.opt1.date || null,
                    isOnline: this.formReq.opt1.isOnline === 'true' || this.formReq.opt1.isOnline === true
                } : null,
                opt2: (!isTask && hasOpt2) ? {
                    day: this.formReq.opt2.day,
                    time: formattedTime2,
                    date: this.formReq.opt2.date || null,
                    isOnline: this.formReq.opt2.isOnline === 'true' || this.formReq.opt2.isOnline === true
                } : null,
                ask_pj_for_gmeet: !isTask ? Boolean(this.formReq.askPjForGmeet) : false,
                gmeet_link: !isTask ? (this.formReq.askPjForGmeet ? '' : this.formReq.gmeetLink.trim()) : null
            };

            const { error: delErr } = await supabaseClient.from('requests').delete().eq('schedule_id', this.selectedClass.id);
            if (delErr) {
                this.showFeedback('Pengajuan Gagal', 'Gagal membersihkan pengajuan lama: ' + delErr.message, 'error');
                return;
            }

            const { error: insertErr } = await supabaseClient.from('requests').insert([payload]);
            if (insertErr) {
                this.showFeedback('Pengajuan Gagal', 'Gagal menyimpan pengajuan: ' + insertErr.message, 'error');
                return;
            }

            const { error: schedErr } = await supabaseClient.from('master_schedules').update({ is_hadir: false, attendance_count: 0 }).eq('id', this.selectedClass.id);
            if (schedErr) {
                console.warn('Gagal reset status hadir saat pengajuan jadwal:', schedErr.message);
            }

            if (isTask) {
                this.triggerWaNotification(
                    'Grup WA Kelas S1 SI 2025 C',
                    `[PENGALIHAN TUGAS]\nMata Kuliah: ${this.selectedClass.course}\nInstruksi: ${fullTaskNote}`
                );
            } else {
                const titlePoll = `[POLLING JADWAL PENGGANTI] - ${this.selectedClass.course}`;
                const optionsPoll = [`${payload.opt1.day}, ${payload.opt1.time} (${payload.opt1.isOnline ? 'Online' : 'Offline'})`];
                if (hasOpt2) {
                    optionsPoll.push(`${payload.opt2.day}, ${payload.opt2.time} (${payload.opt2.isOnline ? 'Online' : 'Offline'})`);
                }
                optionsPoll.push('Kendala / Bentrok');

                try {
                    const headers = await this.getBotAuthHeaders();
                    const response = await fetch(`${WA_BOT_BASE_URL}/send-poll`, {
                        method: 'POST',
                        headers,
                        body: JSON.stringify({
                            target_id: TARGET_WA_GROUP_ID,
                            title: titlePoll,
                            options: optionsPoll,
                            id_matkul: this.selectedClass.id,
                            request_id: newReqId
                        })
                    });
                    const result = await response.json();
                    if (!response.ok || !result.success) throw new Error(result.error || 'Server error');

                    const optText = `${payload.opt1.day}, ${payload.opt1.time}` + (hasOpt2 ? ` / Opsi 2: ${payload.opt2.day}, ${payload.opt2.time}` : '');
                    this.triggerWaNotification(
                        'Grup WA Kelas S1 SI 2025 C',
                        `[PENGUMPULAN JADWAL BARU]\n${this.selectedClass.dosen} mengajukan perubahan jadwal ${this.selectedClass.course}.\nPilihan: ${optText}\n\nMohon lakukan pemilihan melalui antarmuka web atau panel polling.`
                    );
                } catch (e) {
                    console.warn('Bot WA sedang offline, pengajuan tetap tersimpan di web:', e);
                    this.triggerWaNotification(
                        'Sistem Internal',
                        'Pengajuan jadwal berhasil disimpan di web (Bot WA sedang offline).'
                    );
                }
            }

            this.isModalAjukanOpen = false;
            await this.loadAllData();
        },

        // ==========================================
        // FITUR BARU: KEMBALIKAN KE JADWAL REGULER PER MATKUL
        // ==========================================
        async revertToRegularSchedule(scheduleId) {
            const course = this.getCourse(scheduleId);
            if (!confirm(`Kembalikan mata kuliah "${course.course}" ke jadwal patokan reguler (${course.day}, ${course.time})?`)) {
                return;
            }

            const [delRes, updRes] = await Promise.all([
                supabaseClient.from('requests').delete().eq('schedule_id', scheduleId),
                supabaseClient.from('master_schedules').update({ is_hadir: false, attendance_count: 0 }).eq('id', scheduleId)
            ]);
            if (delRes.error || updRes.error) {
                this.showFeedback('Gagal Mengembalikan Jadwal', (delRes.error || updRes.error).message, 'error');
                return;
            }

            this.triggerWaNotification(
                'Grup WA Kelas S1 SI 2025 C',
                `[KEMBALI KE JADWAL REGULER]\nMata kuliah ${course.course} (${course.dosen}) telah dikembalikan ke jadwal patokan reguler: ${course.day}, ${course.time} di ruang ${course.room}.`
            );
            await this.loadAllData();
        },

        async markHadir(id) {
            try {
                const mergedItem = this.mergedSchedules.find(s => s.id == id);
                const cls = this.masterSchedules.find(s => s.id == id);
                if (!cls || !mergedItem) return;
                if (cls.isHadir) return;

                cls.is_hadir = true;
                cls.isHadir = true;

                const { data: upd, error } = await supabaseClient
                    .from('master_schedules')
                    .update({ is_hadir: true })
                    .eq('id', id)
                    .select();

                const dbOk = !error && Array.isArray(upd) && upd.length > 0;
                const effectiveDay = mergedItem.isRescheduled ? mergedItem.actualDay : mergedItem.day;
                const effectiveTime = mergedItem.isRescheduled ? mergedItem.actualTime : mergedItem.time;
                const effectiveLoc = (mergedItem.isRescheduled && mergedItem.actualOnline)
                    ? 'Daring (Online)'
                    : ('ruang ' + mergedItem.room);

                this.triggerWaNotification(
                    'Grup WA Kelas S1 SI 2025 C',
                    `[KONFIRMASI KEHADIRAN DOSEN]\n${cls.dosen} telah mengonfirmasi kehadiran untuk kelas ${cls.course} (${effectiveDay}, ${effectiveTime}) di ${effectiveLoc}. Mahasiswa dipersilakan mengisi presensi kehadiran.`
                );

                if (dbOk) {
                    await this.loadAllData();
                } else {
                    this.showFeedback(
                        'Peringatan Database',
                        error ? error.message : 'Status hadir aktif di layar, tapi update master_schedules tidak mengembalikan baris.',
                        'warning'
                    );
                }
            } catch (err) {
                console.error('Error markHadir:', err);
                this.showFeedback('Konfirmasi Gagal', err.message || 'Terjadi kesalahan saat konfirmasi kehadiran.', 'error');
            }
        },

        async resetHadir(id) {
            try {
                const mergedItem = this.mergedSchedules.find(s => s.id == id);
                const cls = this.masterSchedules.find(s => s.id == id);
                if (!cls || !mergedItem) return;

                cls.is_hadir = false;
                cls.isHadir = false;
                cls.attendance_count = 0;
                cls.attendanceCount = 0;

                const { data: upd, error } = await supabaseClient
                    .from('master_schedules')
                    .update({ is_hadir: false, attendance_count: 0 })
                    .eq('id', id)
                    .select();

                if (error) throw error;

                const effectiveDay = mergedItem.isRescheduled ? mergedItem.actualDay : mergedItem.day;
                const effectiveTime = mergedItem.isRescheduled ? mergedItem.actualTime : mergedItem.time;
                this.triggerWaNotification(
                    'Grup WA Kelas S1 SI 2025 C',
                    `[PEMBATALAN STATUS KEHADIRAN]\n${cls.dosen} membatalkan konfirmasi kehadiran untuk kelas ${cls.course} (${effectiveDay}, ${effectiveTime}).`
                );

                if (Array.isArray(upd) && upd.length > 0) {
                    await this.loadAllData();
                }
            } catch (err) {
                console.error('Error resetHadir:', err);
                this.showFeedback('Pembatalan Gagal', err.message || 'Gagal membatalkan status kehadiran.', 'error');
            }
        },

        hasStudentAttended(item) {
            if (!item || !item.isHadir || item.attendanceCount === 0) return false;
            return Boolean(this.attendedClasses[item.id]);
        },

        async markStudentPresent(item) {
            if (!item || !item.isHadir) return;
            if (this.inFlightAttend[item.id]) return;
            if (this.hasStudentAttended(item)) {
                this.showFeedback('Presensi Tercatat', 'Anda sudah tercatat hadir pada sesi perkuliahan ini.', 'info');
                return;
            }
            if ((item.attendanceCount || 0) >= 34) {
                this.showFeedback('Kapasitas Penuh', 'Kapasitas presensi kelas (34/34) sudah penuh.', 'warning');
                return;
            }

            this.inFlightAttend[item.id] = true;
            try {
                const { data: freshRow, error: fetchErr } = await supabaseClient
                    .from('master_schedules')
                    .select('is_hadir, attendance_count')
                    .eq('id', item.id)
                    .single();
                if (fetchErr || !freshRow) {
                    this.showFeedback('Presensi Gagal', 'Gagal memeriksa status presensi terbaru: ' + (fetchErr?.message || 'Data tidak ditemukan'), 'error');
                    return;
                }
                if (!freshRow.is_hadir) {
                    this.showFeedback('Presensi Ditutup', 'Dosen belum mengonfirmasi kehadiran untuk kelas ini.', 'warning');
                    await this.loadAllData();
                    return;
                }
                const currentCount = freshRow.attendance_count || 0;
                if (currentCount >= 34) {
                    this.showFeedback('Kapasitas Penuh', 'Kapasitas presensi kelas (34/34) sudah penuh.', 'warning');
                    await this.loadAllData();
                    return;
                }

                const newCount = Math.min(34, currentCount + 1);
                const { data: upd, error: updErr } = await supabaseClient
                    .from('master_schedules')
                    .update({ attendance_count: newCount })
                    .eq('id', item.id)
                    .select();
                if (updErr || !Array.isArray(upd) || upd.length === 0) {
                    this.showFeedback('Presensi Gagal', 'Gagal menyimpan presensi ke database: ' + (updErr?.message || 'Akses ditolak.'), 'error');
                    return;
                }

                this.attendedClasses[item.id] = true;
                localStorage.setItem(this.getStorageKey('pd_attended_classes'), JSON.stringify(this.attendedClasses));
                this.triggerWaNotification('Sistem Internal', `Presensi berhasil! Kehadiran kelas ${item.course} tercatat (${newCount}/34).`);
                await this.loadAllData();
            } finally {
                delete this.inFlightAttend[item.id];
            }
        },

        async cancelStudentPresent(item) {
            if (!item || !item.isHadir) return;
            if (this.inFlightAttend[item.id]) return;
            if (!this.hasStudentAttended(item)) return;

            this.inFlightAttend[item.id] = true;
            try {
                const { data: freshRow, error: fetchErr } = await supabaseClient
                    .from('master_schedules')
                    .select('is_hadir, attendance_count')
                    .eq('id', item.id)
                    .single();
                if (fetchErr || !freshRow) {
                    this.showFeedback('Pembatalan Gagal', 'Gagal memeriksa status presensi terbaru: ' + (fetchErr?.message || 'Data tidak ditemukan'), 'error');
                    return;
                }

                const currentCount = freshRow.attendance_count || 0;
                const newCount = Math.max(0, currentCount - 1);
                const { data: upd, error: updErr } = await supabaseClient
                    .from('master_schedules')
                    .update({ attendance_count: newCount })
                    .eq('id', item.id)
                    .select();
                if (updErr || !Array.isArray(upd) || upd.length === 0) {
                    this.showFeedback('Pembatalan Gagal', 'Gagal memperbarui presensi di database: ' + (updErr?.message || 'Akses ditolak.'), 'error');
                    return;
                }

                delete this.attendedClasses[item.id];
                localStorage.setItem(this.getStorageKey('pd_attended_classes'), JSON.stringify(this.attendedClasses));
                this.showFeedback('Presensi Dibatalkan', `Presensi kelas ${item.course} dibatalkan (${newCount}/34).`, 'info');
                await this.loadAllData();
            } finally {
                delete this.inFlightAttend[item.id];
            }
        },

        getPendingRequests() {
            let pendingList = this.requests.filter(r => r.status === 'pending');
            if (this.role === 'pj' && this.currentUserTargetMatkul) {
                const target = this.currentUserTargetMatkul.toLowerCase().trim();
                pendingList = pendingList.filter(r => {
                    const course = this.getCourse(r.schedule_id || r.scheduleId);
                    const cName = course?.course?.toLowerCase().trim() || '';
                    return cName === target || cName.includes(target);
                });
            }
            return pendingList;
        },

        getApprovedRequestsNeedingGmeet() {
            return this.requests.filter(r => {
                if (r.status !== 'approved') return false;
                if (this.role === 'pj' && this.currentUserTargetMatkul) {
                    const course = this.getCourse(r.schedule_id || r.scheduleId);
                    if (!course || !course.course.toLowerCase().includes(this.currentUserTargetMatkul.toLowerCase())) {
                        return false;
                    }
                }
                const chosenOpt = (r.selectedOption === 1 || r.selected_option === 1) ? r.opt1 : r.opt2;
                const isOnline = chosenOpt && (chosenOpt.isOnline === 'true' || chosenOpt.isOnline === true);
                const ask = r.askPjForGmeet || r.ask_pj_for_gmeet;
                const link = r.gmeetLink || r.gmeet_link;
                return isOnline && ask && !link;
            });
        },

        // ==========================================
        // FITUR BARU: DETEKSI KUORUM VOTING (50% + 1)
        // ==========================================
        hasReachedQuorum(req) {
            if (!req?.votes) return false;
            return (
                (req.votes.opt1 || 0) >= QUORUM_THRESHOLD ||
                ((req.hasOpt2 || req.has_opt2) && (req.votes.opt2 || 0) >= QUORUM_THRESHOLD) ||
                (req.votes.reject || 0) >= QUORUM_THRESHOLD
            );
        },

        getLeadingOptionLabel(req) {
            if (!req?.votes) return '';
            const v1 = req.votes.opt1 || 0;
            const v2 = (req.hasOpt2 || req.has_opt2) ? (req.votes.opt2 || 0) : -1;
            const vr = req.votes.reject || 0;
            if (v1 >= QUORUM_THRESHOLD && v1 >= v2 && v1 >= vr) return 'Opsi 1 Mencapai Kuorum Mayoritas';
            if (v2 >= QUORUM_THRESHOLD && v2 >= v1 && v2 >= vr) return 'Opsi 2 Mencapai Kuorum Mayoritas';
            if (vr >= QUORUM_THRESHOLD) return 'Mayoritas Mahasiswa Menyatakan Bentrok';
            return '';
        },

        async approveOption(reqId, optNumber) {
            const req = this.requests.find(r => r.id == reqId);
            if (!req) return;
            const { error } = await supabaseClient.from('requests').update({ status: 'approved', selected_option: optNumber }).eq('id', reqId);
            if (error) {
                this.showFeedback('Persetujuan Gagal', 'Gagal menyimpan keputusan jadwal: ' + error.message, 'error');
                return;
            }
            const chosen = optNumber === 1 ? req.opt1 : req.opt2;
            const course = this.getCourse(req.schedule_id || req.scheduleId);
            this.triggerWaNotification(
                'Grup WA Kelas S1 SI 2025 C',
                `[JADWAL SEPAKAT]\nPJ menetapkan Opsi ${optNumber} untuk ${course.course}.\nJadwal baru: ${chosen.day}, ${chosen.time} (${chosen.isOnline ? 'Online' : 'Tatap Muka'}).`
            );
            await this.loadAllData();
        },

        async submitGmeetByPj(reqId) {
            const link = this.pjInputGmeet[reqId];
            if (!link || !link.trim()) {
                this.showFeedback('Tautan Kosong', 'Input link Google Meet tidak boleh kosong.', 'warning');
                return;
            }
            const { error } = await supabaseClient.from('requests').update({ gmeet_link: link.trim() }).eq('id', reqId);
            if (error) {
                this.showFeedback('Simpan Link Gagal', 'Gagal menyimpan tautan Google Meet: ' + error.message, 'error');
                return;
            }
            const req = this.requests.find(r => r.id == reqId);
            const course = this.getCourse(req.schedule_id || req.scheduleId);
            this.triggerWaNotification(
                'Grup WA Kelas S1 SI 2025 C',
                `[LINK GOOGLE MEET TERSEDIA]\nLink GMeet untuk kelas ${course.course} telah diperbarui oleh PJ kelas:\n${link.trim()}`
            );
            delete this.pjInputGmeet[reqId];
            await this.loadAllData();
        },

        openRejectModal(reqId) {
            this.selectedReqId = reqId;
            this.rejectReason = '';
            this.isModalRejectOpen = true;
        },

        async confirmReject() {
            if (!this.rejectReason.trim()) {
                this.showFeedback('Alasan Wajib Diisi', 'Alasan penolakan wajib dicantumkan.', 'warning');
                return;
            }
            const req = this.requests.find(r => r.id == this.selectedReqId);
            if (!req) return;
            const { error } = await supabaseClient.from('requests').update({
                status: 'async_task',
                auto_fallback: true,
                reject_reason: this.rejectReason.trim(),
                task_note: 'Jadwal pengganti tidak dapat diakomodasi. Silakan selesaikan tugas mandiri pekan ini.'
            }).eq('id', req.id);
            if (error) {
                this.showFeedback('Penolakan Gagal', 'Gagal memproses penolakan jadwal: ' + error.message, 'error');
                return;
            }

            const course = this.getCourse(req.schedule_id || req.scheduleId);
            this.triggerWaNotification(
                'Grup WA Kelas S1 SI 2025 C',
                `[PENGALIHAN TUGAS]\nPerubahan jadwal untuk ${course.course} dibatalkan (${this.rejectReason.trim()}). Pembelajaran dialihkan menjadi tugas mandiri.`
            );
            this.isModalRejectOpen = false;
            await this.loadAllData();
        },

        generatePJChat(req) {
            const course = this.getCourse(req.scheduleId || req.schedule_id);
            const total = this.getTotalVotes(req);
            const opt1 = req.opt1 || { day: '-', time: '-' };
            const opt2 = req.opt2 || { day: '-', time: '-' };

            let text = `Selamat Pagi/Siang/Sore Bapak/Ibu ${course.dosen},\n\n`;
            text += `Mohon maaf mengganggu waktunya. Saya Penanggung Jawab (PJ) kelas S1 SI 2025 C untuk mata kuliah ${course.course}.\n\n`;
            text += `Izin melaporkan hasil jajak pendapat (voting) mahasiswa terkait usulan perubahan jadwal:\n`;
            text += `- Opsi 1 (${opt1.day}, ${opt1.time}): ${req.votes?.opt1 || 0} suara\n`;
            if (req.hasOpt2 || req.has_opt2) {
                text += `- Opsi 2 (${opt2.day}, ${opt2.time}): ${req.votes?.opt2 || 0} suara\n`;
            }
            text += `- Kendala/Bentrok: ${req.votes?.reject || 0} suara\n`;
            text += `Total partisipasi: ${total} mahasiswa.\n\n`;
            text += `Berdasarkan perolehan suara tersebut, apakah Bapak/Ibu ingin menetapkan jadwal pengganti pada Opsi yang terbanyak, atau ada arahan lain?\n\nTerima kasih banyak Bapak/Ibu.`;

            this.copyText(text, 'Draft WA Dosen berhasil disalin ke Clipboard.');
        },

        async addVote(reqId, key) {
            if (this.inFlightVotes[reqId]) return;
            if (this.hasUserVoted[reqId]) {
                this.showFeedback('Voting Tercatat', 'Anda sudah mengirimkan pilihan untuk agenda voting jadwal ini.', 'info');
                return;
            }
            const req = this.requests.find(r => r.id == reqId);
            if (!req) return;

            this.inFlightVotes[reqId] = true;
            try {
                const { data: freshReq, error: fetchErr } = await supabaseClient
                    .from('requests')
                    .select('votes, status')
                    .eq('id', reqId)
                    .single();
                if (fetchErr || !freshReq) {
                    this.showFeedback('Voting Gagal', 'Gagal memeriksa status voting terbaru: ' + (fetchErr?.message || 'Data tidak ditemukan'), 'error');
                    return;
                }
                if (freshReq.status !== 'pending') {
                    this.showFeedback('Voting Ditutup', 'Agenda voting ini sudah ditutup atau ditetapkan oleh PJ.', 'info');
                    await this.loadAllData();
                    return;
                }

                const emailKey = (this.currentUserEmail || 'guest').toLowerCase().trim();
                const existingVotes = freshReq.votes || { opt1: 0, opt2: 0, reject: 0 };
                const votersMap = { ...(existingVotes.voters || {}) };
                if (votersMap[emailKey]) {
                    this.hasUserVoted[reqId] = true;
                    localStorage.setItem(this.getStorageKey('pd_has_voted'), JSON.stringify(this.hasUserVoted));
                    this.showFeedback('Voting Tercatat', 'Akun Anda sudah tercatat memilih pada agenda voting ini.', 'info');
                    await this.loadAllData();
                    return;
                }

                const prevCount = existingVotes[key] || 0;
                votersMap[emailKey] = key;
                const newVotes = {
                    ...existingVotes,
                    [key]: prevCount + 1,
                    voters: votersMap
                };

                const { data: upd, error: updErr } = await supabaseClient
                    .from('requests')
                    .update({ votes: newVotes })
                    .eq('id', reqId)
                    .select();
                if (updErr || !Array.isArray(upd) || upd.length === 0) {
                    this.showFeedback('Voting Gagal', 'Gagal menyimpan suara ke database: ' + (updErr?.message || 'Akses ditolak.'), 'error');
                    return;
                }

                req.votes = newVotes;
                this.hasUserVoted[reqId] = true;
                localStorage.setItem(this.getStorageKey('pd_has_voted'), JSON.stringify(this.hasUserVoted));

                // Notifikasi Kuorum Otomatis saat tepat menyentuh angka 18 (50% + 1)
                if (prevCount < QUORUM_THRESHOLD && newVotes[key] === QUORUM_THRESHOLD) {
                    const course = this.getCourse(req.schedule_id || req.scheduleId);
                    const optLabel = key === 'opt1'
                        ? `Opsi 1 (${req.opt1?.day}, ${req.opt1?.time})`
                        : (key === 'opt2' ? `Opsi 2 (${req.opt2?.day}, ${req.opt2?.time})` : 'Kendala / Bentrok');

                    this.triggerWaNotification(
                        'Grup WA Kelas S1 SI 2025 C',
                        `[KUORUM VOTING TERCAPAI 50%+1]\nMata Kuliah: ${course.course}\nPilihan "${optLabel}" telah mencapai ${QUORUM_THRESHOLD}/34 suara mahasiswa. PJ Kelas sudah dapat menetapkan keputusan jadwal di Dashboard PJ.`
                    );
                } else {
                    this.triggerWaNotification('Sistem Internal', 'Suara baru berhasil masuk dalam sistem negosiasi jadwal.');
                }

                await this.loadAllData();
            } finally {
                delete this.inFlightVotes[reqId];
            }
        },

        getTotalVotes(req) {
            if (!req?.votes) return 0;
            return (req.votes.opt1 || 0) + ((req.hasOpt2 || req.has_opt2) ? (req.votes.opt2 || 0) : 0) + (req.votes.reject || 0);
        },

        getVotePercent(req, key) {
            const total = this.getTotalVotes(req);
            return total === 0 ? 0 : Math.round(((req.votes?.[key] || 0) / total) * 100);
        },

        copyPollingLink(req) {
            const c = this.getCourse(req.schedule_id || req.scheduleId);
            const url = `${window.location.origin}/?poll=2025c-${req.id}`;
            const txt = `[VOTING JADWAL KULIAH]\nMata Kuliah: ${c.course}\nMohon tentukan jadwal pengganti Anda pada: ${url}`;
            this.copyText(txt, 'Teks polling WA berhasil disalin ke Clipboard.');
        },

        get mergedSchedules() {
            return this.masterSchedules.map(s => {
                const activeReq = this.requests.find(r => (r.schedule_id ?? r.scheduleId) == s.id);
                const baseData = {
                    ...s,
                    reqStatus: null, isRescheduled: false, isAsyncTask: false, isHadir: Boolean(s.isHadir ?? s.is_hadir),
                    attendanceCount: s.attendanceCount ?? s.attendance_count ?? 0
                };

                if (activeReq) {
                    baseData.reqId = activeReq.id;
                    baseData.reqStatus = activeReq.status;
                    baseData.rejectReason = activeReq.reject_reason || activeReq.rejectReason;
                    baseData.hasOpt2 = activeReq.has_opt2 || activeReq.hasOpt2;

                    if (activeReq.status === 'approved') {
                        const chosenOpt = (activeReq.selected_option || activeReq.selectedOption) === 1 ? activeReq.opt1 : activeReq.opt2;
                        baseData.isRescheduled = true;
                        baseData.selectedOption = activeReq.selected_option || activeReq.selectedOption;
                        baseData.actualDay = chosenOpt?.day || '';
                        baseData.actualTime = chosenOpt?.time || '';
                        baseData.actualOnline = chosenOpt?.isOnline === true || chosenOpt?.isOnline === 'true';
                        baseData.askPjForGmeet = activeReq.ask_pj_for_gmeet || activeReq.askPjForGmeet;
                        baseData.gmeetLink = activeReq.gmeet_link || activeReq.gmeetLink;
                    } else if (activeReq.status === 'async_task') {
                        baseData.isAsyncTask = true;
                        baseData.autoFallback = activeReq.auto_fallback || activeReq.autoFallback;
                        baseData.taskNote = activeReq.task_note || activeReq.taskNote;
                    }
                }
                return baseData;
            });
        },

        getSchedulesByDay(targetDay, ignoreStatusFilter = false) {
            if (this.scheduleView === 'master') {
                return this.masterSchedules
                    .filter(s => s.day === targetDay && this.matchesSearch(s))
                    .map(s => ({ ...s, uniqueKey: 'master-' + s.id, displayTime: s.time }))
                    .filter(s => ignoreStatusFilter || this.matchesScheduleStatusFilter(s))
                    .sort((a, b) => (a.displayTime || '').localeCompare(b.displayTime || ''));
            }

            const results = [];
            this.mergedSchedules.forEach(item => {
                if (!this.matchesSearch(item)) return;
                if (item.day === targetDay) {
                    if (item.isRescheduled && item.actualDay !== targetDay) {
                        results.push({
                            ...item,
                            uniqueKey: 'rt-away-' + item.id,
                            displayTime: item.time,
                            isMovedHere: false,
                            isMovedAway: true,
                            movedToDay: item.actualDay,
                            movedToTime: item.actualTime,
                            effectiveOnline: item.actualOnline
                        });
                    } else {
                        results.push({
                            ...item,
                            uniqueKey: 'rt-stay-' + item.id,
                            displayTime: item.isRescheduled ? item.actualTime : item.time,
                            isMovedHere: false,
                            isMovedAway: false,
                            effectiveOnline: item.isRescheduled ? item.actualOnline : false
                        });
                    }
                } else if (item.isRescheduled && item.actualDay === targetDay) {
                    results.push({
                        ...item,
                        uniqueKey: 'rt-here-' + item.id,
                        displayTime: item.actualTime,
                        isMovedHere: true,
                        isMovedAway: false,
                        originalDay: item.day,
                        effectiveOnline: item.actualOnline
                    });
                }
            });

            const filtered = ignoreStatusFilter ? results : results.filter(item => this.matchesScheduleStatusFilter(item));
            filtered.sort((a, b) => (a.displayTime || '').localeCompare(b.displayTime || ''));
            return filtered;
        },

        formatTaskNotePayload() {
            const lines = [this.formReq.taskNote.trim()];
            if (this.formReq.taskDeadline) {
                lines.push(`Deadline: ${this.formReq.taskDeadline}`);
            }
            if (this.formReq.taskLink && this.formReq.taskLink.trim()) {
                lines.push(`Link: ${this.formReq.taskLink.trim()}`);
            }
            return lines.join('\n');
        },

        parseTaskNoteMetadata(rawNote) {
            const _tick = this.currentTimeTick;
            const text = String(rawNote || '').trim();
            if (!text) return { cleanTaskNote: '', taskDeadlineLabel: 'Minggu Ini', taskDeadlineMs: Infinity, isTaskOverdue: false, taskUrgency: 'none', taskUrgencyBadge: '', taskLink: '' };
            const kept = [];
            let taskDeadlineRaw = '';
            let taskLink = '';
            text.split('\n').forEach(line => {
                const trimmed = line.trim();
                if (trimmed.startsWith('Deadline:')) {
                    taskDeadlineRaw = trimmed.slice('Deadline:'.length).trim();
                } else if (trimmed.startsWith('Link:')) {
                    const candidate = trimmed.slice('Link:'.length).trim();
                    if (/^https?:\/\//i.test(candidate)) taskLink = candidate;
                } else {
                    kept.push(line);
                }
            });
            let taskDeadlineLabel = 'Minggu Ini';
            let taskDeadlineMs = Infinity;
            let isTaskOverdue = false;
            let taskUrgency = 'none';
            let taskUrgencyBadge = '';
            if (taskDeadlineRaw) {
                const dt = new Date(taskDeadlineRaw);
                if (!isNaN(dt.getTime())) {
                    taskDeadlineMs = dt.getTime();
                    taskDeadlineLabel = dt.toLocaleString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) + ' WIB';
                    const now = new Date();
                    const diffMs = taskDeadlineMs - now.getTime();
                    if (diffMs < 0) {
                        isTaskOverdue = true;
                        taskUrgency = 'overdue';
                        taskUrgencyBadge = 'Terlewat';
                    } else if (diffMs <= 24 * 60 * 60 * 1000) {
                        const sameDay = dt.toDateString() === now.toDateString();
                        taskUrgency = 'today';
                        taskUrgencyBadge = sameDay ? 'Deadline Hari Ini' : 'Kurang 24 Jam';
                    } else if (diffMs <= 48 * 60 * 60 * 1000) {
                        taskUrgency = 'tomorrow';
                        taskUrgencyBadge = 'Deadline Besok';
                    } else {
                        taskUrgency = 'normal';
                    }
                } else {
                    taskDeadlineLabel = taskDeadlineRaw;
                }
            }
            return {
                cleanTaskNote: kept.join('\n').trim(),
                taskDeadlineLabel,
                taskDeadlineMs,
                isTaskOverdue,
                taskUrgency,
                taskUrgencyBadge,
                taskLink
            };
        },

        get urgentTasksCount() {
            return this.getAsyncCourses().filter(t => !this.isTaskDone(t.taskKey) && (t.taskUrgency === 'overdue' || t.taskUrgency === 'today' || t.taskUrgency === 'tomorrow')).length;
        },

        getAsyncCourses() {
            return this.requests
                .filter(r => r.status === 'async_task')
                .map(r => {
                    const c = this.getCourse(r.schedule_id || r.scheduleId);
                    const rawNote = r.task_note || r.taskNote;
                    const meta = this.parseTaskNoteMetadata(rawNote);
                    return {
                        ...c,
                        taskKey: `req-${r.id}`,
                        taskNote: meta.cleanTaskNote || rawNote,
                        taskDeadlineLabel: meta.taskDeadlineLabel,
                        taskDeadlineMs: meta.taskDeadlineMs,
                        isTaskOverdue: meta.isTaskOverdue,
                        taskUrgency: meta.taskUrgency,
                        taskUrgencyBadge: meta.taskUrgencyBadge,
                        taskLink: meta.taskLink,
                        isAsyncTask: true,
                        rejectReason: r.reject_reason || r.rejectReason,
                        autoFallback: r.auto_fallback || r.autoFallback
                    };
                })
                .sort((a, b) => {
                    const doneA = this.isTaskDone(a.taskKey) ? 1 : 0;
                    const doneB = this.isTaskDone(b.taskKey) ? 1 : 0;
                    if (doneA !== doneB) return doneA - doneB;
                    return (a.taskDeadlineMs || Infinity) - (b.taskDeadlineMs || Infinity);
                });
        },

        isTaskDone(taskKey) {
            return this.completedTasks.includes(taskKey);
        },

        toggleTaskDone(taskKey) {
            if (this.completedTasks.includes(taskKey)) {
                this.completedTasks = this.completedTasks.filter(k => k !== taskKey);
            } else {
                this.completedTasks.push(taskKey);
            }
            localStorage.setItem(this.getStorageKey('pd_done_tasks'), JSON.stringify(this.completedTasks));
        },

        get filteredAgendas() {
            const prefix = `[${this.currentUserEmail}] `;
            return this.agendas
                .filter(a => {
                    if (!a.title) return false;
                    if (a.title.startsWith('[')) {
                        return a.title.startsWith(prefix);
                    }
                    return true;
                })
                .map(a => ({
                    ...a,
                    cleanTitle: a.title.startsWith(prefix) ? a.title.slice(prefix.length) : a.title
                }));
        },

        async addAgenda() {
            if (!this.newAgenda.title.trim() || !this.newAgenda.time.trim()) {
                this.showFeedback('Agenda Belum Lengkap', 'Isi nama agenda dan waktu terlebih dahulu.', 'warning');
                return;
            }
            const taggedTitle = this.currentUserEmail
                ? `[${this.currentUserEmail}] ${this.newAgenda.title.trim()}`
                : this.newAgenda.title.trim();

            const { error } = await supabaseClient.from('agendas').insert([{
                id: Date.now(),
                title: taggedTitle,
                time: this.newAgenda.time.trim()
            }]);
            if (error) {
                this.showFeedback('Agenda Gagal Disimpan', error.message, 'error');
                return;
            }
            this.newAgenda = { title: '', time: '' };
            await this.loadAllData();
        },

        async removeAgenda(id) {
            const { error } = await supabaseClient.from('agendas').delete().eq('id', id);
            if (error) {
                this.showFeedback('Gagal Menghapus Agenda', error.message, 'error');
                return;
            }
            await this.loadAllData();
        },

        async resetAllDemoData() {
            if (this.role !== 'dosen' && this.role !== 'pj') {
                this.showFeedback('Akses Dibatasi', 'Hanya Dosen dan PJ Kelas yang memiliki otoritas mereset data sistem.', 'error');
                return;
            }
            const confirmation = prompt(
                'PERINGATAN KRITIS:\nTindakan ini akan menghapus seluruh pengajuan jadwal, status kehadiran semua mata kuliah, log WA, dan pengumuman kelas S1 SI 2025 C.\n\nKetik RESET (huruf besar semua) untuk melanjutkan:'
            );
            if (confirmation !== 'RESET') {
                if (confirmation !== null) {
                    this.showFeedback('Reset Dibatalkan', 'Konfirmasi tidak cocok. Data kelas tetap aman.', 'info');
                }
                return;
            }

            const results = await Promise.all([
                supabaseClient.from('requests').delete().neq('id', 0),
                supabaseClient.from('wa_logs').delete().neq('id', 0),
                supabaseClient.from('announcements').delete().neq('id', 0),
                supabaseClient.from('master_schedules').update({ is_hadir: false, attendance_count: 0 }).neq('id', 0)
            ]);
            const firstErr = results.find(r => r.error)?.error;
            if (firstErr) {
                this.showFeedback('Reset Gagal Sebagian', 'Terjadi error saat mereset database: ' + firstErr.message, 'error');
                await this.loadAllData();
                return;
            }

            this.completedTasks = [];
            this.hasUserVoted = {};
            this.attendedClasses = {};
            Object.keys(localStorage).forEach(k => {
                if (k.startsWith('pd_done_tasks') || k.startsWith('pd_has_voted') || k.startsWith('pd_attended_classes')) {
                    localStorage.removeItem(k);
                }
            });

            this.showFeedback('Sistem Internal', 'Jadwal pengganti, kehadiran, dan pengumuman kelas berhasil diset ulang (agenda pribadi dosen tetap aman).', 'success');
            await this.loadAllData();
        }
    };
};

window.liquidSegment = function (config = {}) {
    return {
        pillX: 4,
        pillW: 0,
        ready: false,
        isDragging: false,
        pointerDown: false,
        pointerId: null,
        startX: 0,
        startY: 0,
        grabOffset: 0,
        wasDragged: false,
        canScrollLeft: false,
        canScrollRight: false,
        _resizeHandler: null,

        getValue() {
            return typeof config.getValue === 'function' ? config.getValue() : '';
        },

        setValue(val) {
            if (typeof config.setValue === 'function') {
                config.setValue(val);
            }
        },

        init() {
            this._resizeHandler = () => {
                this.syncPill(false);
                this.updateScrollHints();
            };
            window.addEventListener('resize', this._resizeHandler, { passive: true });

            if (document.fonts && document.fonts.ready) {
                document.fonts.ready.then(() => {
                    this.syncPill(false);
                    this.updateScrollHints();
                }).catch(() => {});
            }

            this.$watch(() => this.getValue(), () => {
                if (!this.isDragging) {
                    this.$nextTick(() => this.syncPill(true));
                }
            });

            this.$watch('activeMenu', (menu) => {
                if (menu === 'dashboard') {
                    this.$nextTick(() => {
                        this.syncPill(false);
                        this.updateScrollHints();
                    });
                    setTimeout(() => {
                        this.syncPill(false);
                        this.updateScrollHints();
                    }, 70);
                }
            });

            this.$watch('role', (r) => {
                if (r !== null) {
                    this.$nextTick(() => {
                        this.syncPill(false);
                        this.updateScrollHints();
                    });
                    setTimeout(() => {
                        this.syncPill(false);
                        this.updateScrollHints();
                    }, 100);
                }
            });

            this.$nextTick(() => {
                this.syncPill(false);
                this.updateScrollHints();
            });
            setTimeout(() => {
                this.syncPill(false);
                this.updateScrollHints();
            }, 100);
        },

        destroy() {
            if (this._resizeHandler) {
                window.removeEventListener('resize', this._resizeHandler);
                this._resizeHandler = null;
            }
        },

        updateScrollHints() {
            const scroller = this.$refs?.scroller || this.$refs?.track?.parentElement;
            if (!scroller) return;
            const maxScroll = scroller.scrollWidth - scroller.clientWidth;
            this.canScrollLeft = scroller.scrollLeft > 4;
            this.canScrollRight = maxScroll > 6 && scroller.scrollLeft < (maxScroll - 4);
        },

        scrollByAmount(direction) {
            const scroller = this.$refs?.scroller || this.$refs?.track?.parentElement;
            if (!scroller) return;
            const step = Math.max(150, Math.round(scroller.clientWidth * 0.6));
            scroller.scrollBy({ left: direction * step, behavior: 'smooth' });
            setTimeout(() => this.updateScrollHints(), 280);
        },

        getButtons() {
            const track = this.$refs?.track;
            if (!track) return [];
            return Array.from(track.querySelectorAll('[data-seg-val]'));
        },

        syncPill(scrollIntoView = false) {
            const track = this.$refs?.track;
            if (!track) return;
            const currentVal = String(this.getValue());
            const buttons = this.getButtons();
            const activeBtn = buttons.find((b) => b.dataset.segVal === currentVal) || buttons[0];
            if (!activeBtn) return;

            const width = activeBtn.offsetWidth;
            const left = activeBtn.offsetLeft;
            if (width > 0) {
                this.pillX = left;
                this.pillW = width;
                this.ready = true;
                if (scrollIntoView && typeof activeBtn.scrollIntoView === 'function') {
                    try {
                        activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
                        setTimeout(() => this.updateScrollHints(), 260);
                    } catch (e) {}
                }
            }
        },

        select(val) {
            if (this.wasDragged) return;
            this.setValue(val);
            this.$nextTick(() => this.syncPill(true));
        },

        onPointerDown(e) {
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            const track = this.$refs?.track;
            if (!track) return;

            const rect = track.getBoundingClientRect();
            const localX = e.clientX - rect.left;
            const onPill = localX >= this.pillX && localX <= (this.pillX + this.pillW);

            // On touchscreens, only drag the pill when finger starts directly on the active pill;
            // otherwise let native horizontal scroll glide smoothly to hidden days/statuses.
            if (e.pointerType === 'touch' && !onPill) {
                return;
            }

            this.pointerDown = true;
            this.isDragging = false;
            this.wasDragged = false;
            this.pointerId = e.pointerId;
            this.startX = e.clientX;
            this.startY = e.clientY;
            this.grabOffset = onPill ? (localX - this.pillX) : (this.pillW / 2);
        },

        onPointerMove(e) {
            if (!this.pointerDown || e.pointerId !== this.pointerId) return;
            const dx = e.clientX - this.startX;
            const dy = e.clientY - this.startY;

            if (!this.isDragging) {
                if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
                    this.pointerDown = false;
                    this.pointerId = null;
                    return;
                }
                if (Math.abs(dx) > 6 && Math.abs(dx) >= Math.abs(dy)) {
                    this.isDragging = true;
                    this.wasDragged = true;
                    try {
                        this.$refs?.track?.setPointerCapture?.(e.pointerId);
                    } catch (err) {}
                } else {
                    return;
                }
            }

            const track = this.$refs?.track;
            if (!track) return;
            const rect = track.getBoundingClientRect();
            const localX = e.clientX - rect.left;
            const buttons = this.getButtons();
            if (!buttons.length) return;

            let targetBtn = buttons.find((b) => localX >= b.offsetLeft && localX <= (b.offsetLeft + b.offsetWidth));
            if (!targetBtn) {
                targetBtn = buttons.reduce((nearest, b) => {
                    const center = b.offsetLeft + b.offsetWidth / 2;
                    const nearestCenter = nearest.offsetLeft + nearest.offsetWidth / 2;
                    return Math.abs(localX - center) < Math.abs(localX - nearestCenter) ? b : nearest;
                }, buttons[0]);
            }

            if (targetBtn) {
                const targetW = targetBtn.offsetWidth;
                if (targetW > 0) this.pillW = targetW;
                const nextVal = targetBtn.dataset.segVal;
                if (nextVal !== undefined && nextVal !== String(this.getValue())) {
                    this.setValue(nextVal);
                }
            }

            const minX = 4;
            const maxX = Math.max(minX, track.clientWidth - this.pillW - 4);
            this.pillX = Math.min(maxX, Math.max(minX, localX - this.grabOffset));

            const scroller = this.$refs?.scroller || track.parentElement;
            if (scroller && scroller.scrollWidth > scroller.clientWidth) {
                const sRect = scroller.getBoundingClientRect();
                if (e.clientX > sRect.right - 36) {
                    scroller.scrollLeft += 12;
                    this.updateScrollHints();
                } else if (e.clientX < sRect.left + 36) {
                    scroller.scrollLeft -= 12;
                    this.updateScrollHints();
                }
            }
        },

        onPointerUp(e) {
            if (!this.pointerDown || (e && e.pointerId !== this.pointerId)) return;
            const didDrag = this.isDragging;
            try {
                if (this.pointerId !== null) {
                    this.$refs?.track?.releasePointerCapture?.(this.pointerId);
                }
            } catch (err) {}

            this.pointerDown = false;
            this.isDragging = false;
            this.pointerId = null;

            if (didDrag) {
                this.$nextTick(() => this.syncPill(true));
                setTimeout(() => {
                    this.wasDragged = false;
                }, 60);
            }
        }
    };
};
