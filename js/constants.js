// js/constants.js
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

const DEFAULT_MASTER_SCHEDULES = [
    { id: 1, day: 'Senin', time: '07:00 - 09:30', course: 'Pemrograman Basis Data', sks: 3, dosen: 'Cendra Devayana Putra', room: 'A10.01.13', is_hadir: false },
    { id: 2, day: 'Senin', time: '13:00 - 15:30', course: 'Perencanaan Sumber Daya Perusahaan', sks: 3, dosen: 'Ghea Sekar Palupi', room: 'A10.01.13', is_hadir: false },
    { id: 3, day: 'Selasa', time: '07:00 - 09:30', course: 'Manajemen Proses Bisnis', sks: 3, dosen: 'Berlian Maulidya Izzati', room: 'A10.01.14', is_hadir: false },
    { id: 4, day: 'Selasa', time: '09:30 - 12:00', course: 'Transformasi Digital', sks: 3, dosen: 'Anggraeni Widya Purwita', room: 'A10.01.13', is_hadir: false },
    { id: 5, day: 'Selasa', time: '13:00 - 15:30', course: 'Analisis dan Perancangan Sistem Informasi', sks: 3, dosen: 'Ardhini Warih Utami', room: 'A10.01.13', is_hadir: false },
    { id: 6, day: 'Rabu', time: '07:00 - 09:30', course: 'Pemrograman Web', sks: 3, dosen: 'Monica Cinthya', room: 'A10.03.01 LAB JARINGAN', is_hadir: false },
    { id: 7, day: 'Rabu', time: '15:30 - 18:00', course: 'Keamanan Jaringan dan Sistem Informasi', sks: 3, dosen: 'Khoirul Islam', room: 'A10.03.01 LAB', is_hadir: false }
];
