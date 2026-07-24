import { DiagnosticQuestion, DiagnosticResult, ContactInfo } from '../types';

export const DIAGNOSTIC_QUESTIONS: Record<string, DiagnosticQuestion> = {
  q1: {
    id: 'q1',
    title: 'Apa yang terjadi saat Anda mencoba membuka aplikasi PermataMobile X?',
    description: 'Pilih gejala utama yang muncul di layar ponsel Anda.',
    options: [
      { label: 'Aplikasi langsung tertutup sendiri (Force Close / Crashes)', nextQuestionId: 'q_developer_options' },
      { label: 'Muncul pesan error "Opsi Pengembang Active" atau "Developer Options Enabled"', resultId: 'res_developer_options' },
      { label: 'Layar putih / blank hitam / terhenti di logo Permata', nextQuestionId: 'q_cache_network' },
      { label: 'Muncul pesan "Koneksi Terputus" atau "Server Sedang Maintenance"', resultId: 'res_maintenance' },
      { label: 'Aplikasi meminta pembaruan / "Update Required"', resultId: 'res_update' },
      { label: 'Lupa PIN / Akun Terkunci / Tidak bisa Login', resultId: 'res_account_lock' }
    ]
  },
  q_developer_options: {
    id: 'q_developer_options',
    title: 'Apakah Anda menggunakan ponsel Android dan pernah mengaktifkan Mode Pengembang (Developer Options)?',
    description: 'Demi keamanan transaksi finansial, aplikasi perbankan memblokir ponsel yang mengaktifkan Opsi Pengembang atau USB Debugging.',
    options: [
      { label: 'Ya, Opsi Pengembang / USB Debugging aktif di ponsel saya', resultId: 'res_developer_options' },
      { label: 'Tidak / Saya menggunakan iPhone (iOS)', nextQuestionId: 'q_jailbreak' },
      { label: 'Saya tidak yakin', resultId: 'res_developer_options' }
    ]
  },
  q_jailbreak: {
    id: 'q_jailbreak',
    title: 'Apakah ponsel iPhone Anda pernah di-Jailbreak atau di-Root?',
    description: 'Aplikasi PermataMobile X mendeteksi modifikasi keamanan sistem (Root/Jailbreak) demi mencegah pencurian data.',
    options: [
      { label: 'Ponsel di-Root / Jailbreak', resultId: 'res_root_jailbreak' },
      { label: 'Ponsel standar / Original OS', resultId: 'res_clear_cache' }
    ]
  },
  q_cache_network: {
    id: 'q_cache_network',
    title: 'Bagaimana kondisi koneksi internet dan penyimpanan ponsel Anda?',
    description: 'Gaggal muat bisa disebabkan cache corrupt atau jaringan terisolasi VPN/Proxy.',
    options: [
      { label: 'Saya menggunakan VPN / WiFi Publik', resultId: 'res_vpn' },
      { label: 'Koneksi normal, namun aplikasi belum pernah dibersihkan cache-nya', resultId: 'res_clear_cache' },
      { label: 'Aplikasi sudah lama tidak diperbarui di Google PlayStore / AppStore', resultId: 'res_update' }
    ]
  }
};

export const DIAGNOSTIC_RESULTS: Record<string, DiagnosticResult> = {
  res_developer_options: {
    id: 'res_developer_options',
    title: 'Opsi Pengembang (Developer Options) atau USB Debugging Aktif',
    severity: 'high',
    cause: 'Fitur keamanan PermataMobile X secara otomatis memblokir akses jika Opsi Pengembang / USB Debugging aktif untuk melindungi rekening Anda dari malware overlay & screen recorder.',
    steps: [
      'Buka menu "Pengaturan" (Settings) di HP Android Anda.',
      'Cari menu "Sistem" atau "Pengaturan Tambahan" (Additional Settings).',
      'Pilih "Opsi Pengembang" (Developer Options).',
      'Geser sakelar utama ke posisi OFF / Mati.',
      'Jika ada opsi "USB Debugging", pastikan dalam kondisi OFF.',
      'Tutup aplikasi PermataMobile X dari recent apps, lalu buka kembali.'
    ],
    androidSteps: [
      'Pengaturan > Pengaturan Tambahan > Opsi Pengembang > Nonaktifkan (OFF).',
      'Atau ketik "Developer Options" pada kolom pencarian Pengaturan HP Anda.'
    ]
  },
  res_maintenance: {
    id: 'res_maintenance',
    title: 'Pemeliharaan Sistem (System Maintenance) / Gangguan Jaringan Bank',
    severity: 'medium',
    cause: 'Bank Permata sedang melakukan pemeliharaan berkala atau peningkatan sistem keamanan server perbankan.',
    steps: [
      'Tunggu beberapa saat (biasanya maintenance berlangsung 30-60 menit).',
      'Pastikan Anda tidak menggunakan VPN atau jaringan WiFi publik yang dibatasi.',
      'Gunakan jaringan data seluler yang stabil.',
      'Cek pengumuman resmi di situs www.permatabank.com atau media sosial terverifikasi @PermataBank.'
    ]
  },
  res_update: {
    id: 'res_update',
    title: 'Versi Aplikasi Kadaluarsa (Outdated App Version)',
    severity: 'medium',
    cause: 'Versi aplikasi yang Anda gunakan sudah tidak didukung karena ada pembaruan protokol keamanan terbaru dari PermataBank.',
    steps: [
      'Buka Google Play Store (Android) atau Apple App Store (iOS).',
      'Cari "PermataMobile X".',
      'Tekan tombol "Update" / "Perbarui".',
      'Setelah pembaruan selesai, restart HP Anda dan coba buka kembali.'
    ]
  },
  res_clear_cache: {
    id: 'res_clear_cache',
    title: 'Data Cache Aplikasi Rusak / Penumpukan Memori',
    severity: 'info',
    cause: 'File sementara (cache) aplikasi mengalami masalah corrupted data sehingga menyebabkan blank screen atau force close.',
    steps: [
      'Android: Pengaturan > Aplikasi > PermataMobile X > Penyimpanan (Storage) > Hapus Cache (Clear Cache).',
      'iOS: Hapus aplikasi PermataMobile X, restart iPhone, lalu install ulang dari App Store.',
      'Pastikan ruang penyimpanan internal HP Anda masih cukup tersedia.'
    ]
  },
  res_vpn: {
    id: 'res_vpn',
    title: 'Penggunaan VPN, Proxy, atau DNS Khusus',
    severity: 'medium',
    cause: 'Lalu lintas jaringan dari VPN mendeteksi IP yang mencurigakan sehingga server bank menolak koneksi.',
    steps: [
      'Matikan semua aplikasi VPN (seperti ExpressVPN, NordVPN, 1.1.1.1, dsb.).',
      'Matikan Private DNS jika dikonfigurasi kustom.',
      'Beralih ke jaringan data seluler (Telkomsel/Indosat/XL/Smartfren).',
      'Buka kembali PermataMobile X.'
    ]
  },
  res_root_jailbreak: {
    id: 'res_root_jailbreak',
    title: 'Perangkat di-Root atau di-Jailbreak',
    severity: 'high',
    cause: 'Perangkat yang telah di-root atau jailbreak kehilangan lapisan proteksi OS resmi, sehingga berisiko tinggi terkena skrip pencurian transaksi.',
    steps: [
      'Aplikasi perbankan tidak dapat dijalankan pada perangkat ter-root/jailbreak demi standar regulasi OJK & Bank Indonesia.',
      'Gunakan perangkat lain yang menggunakan OS resmi bawaan pabrik.',
      'Unroot atau kembalikan iOS/Android ke firmware original pabrikan.'
    ]
  },
  res_account_lock: {
    id: 'res_account_lock',
    title: 'Akun Terkunci / Lupa User ID & PIN PermataMobile X',
    severity: 'high',
    cause: 'Terlalu banyak salah memasukkan PIN/Password atau ada tindakan pengamanan otomatis dari sistem.',
    steps: [
      'Gunakan fitur "Lupa User ID / Password / PIN" langsung pada halaman login PermataMobile X.',
      'Siapkan Nomor Kartu Debit / Kredit Permata dan Nomor HP terdaftar untuk menerima OTP sms resmi.',
      'Jika butuh bantuan, hubungi HANYA Call Center Resmi PermataTel di 1500111.',
      'PERINGATAN: Jangan pernah mempercayai nomor WhatsApp seluler biasa yang mengaku bisa membukakan akun terkunci!'
    ]
  }
};

export const OFFICIAL_DIRECTORY_DATA: ContactInfo[] = [
  {
    type: 'call_center',
    name: 'PermataTel Call Center',
    value: '1500111',
    status: 'official',
    notes: 'Layanan 24 Jam Resmi PermataBank (Tanpa Kode Area jika dari Telepon Rumah, atau +6221 1500111 dari luar negeri)'
  },
  {
    type: 'whatsapp',
    name: 'WhatsApp Resmi PermataBank',
    value: '+6281299990111',
    status: 'official',
    notes: 'Satu-satunya WhatsApp Resmi dengan Lencana Centang Hijau/Biru (Verified Business). Tidak meminta PIN/OTP.'
  },
  {
    type: 'website',
    name: 'Situs Web Resmi',
    value: 'https://www.permatabank.com',
    status: 'official',
    notes: 'Pastikan alamat di browser diawali https:// dan nama domain permatabank.com'
  },
  {
    type: 'email',
    name: 'Email Layanan Pelanggan',
    value: 'care@permatabank.co.id',
    status: 'official',
    notes: 'Email resmi dengan domain @permatabank.co.id'
  },
  {
    type: 'instagram',
    name: 'Instagram Resmi',
    value: '@permatabank',
    status: 'official',
    notes: 'Akun terverifikasi dengan centang biru'
  },
  {
    type: 'twitter',
    name: 'X (Twitter) Resmi',
    value: '@permatabank',
    status: 'official',
    notes: 'Akun terverifikasi dengan centang biru'
  }
];

export const FAKE_SCAM_NUMBERS = [
  {
    number: '+6283150537117',
    label: 'Call Center WhatsApp Palsu (Paling Sering Digunakan Penipu)',
    modus: 'Mengaku sebagai CS PermataTel di komentar forum/sosmed saat ada keluhan mobile banking tidak bisa dibuka. Meminta korban menghubungi WA tersebut lalu meminta OTP & data kartu.'
  },
  {
    number: 'Nomor HP Awalan +628... / 08...',
    label: 'Nomor HP Perorangan / WhatsApp Biasa',
    modus: 'PermataBank TIDAK PERNAH melayani aduan gangguan mobile banking menggunakan nomor seluler pribadi atau akun WhatsApp tanpa centang terverifikasi.'
  }
];
