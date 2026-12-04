import sifImg from '../assets/SIF.jpg'
import taImg from '../assets/TA.jpg'
import ctImg from '../assets/CT.jpg'

export const daftarEvent = [
  {
    id: 1,
    judul: 'Smart IT Festival ke-21',
    prodi: 'D3 Teknik Informatika & D4 STARTIKA',
    ormawa: 'E-mailkomp',
    kategori: ['Mahasiswa', 'Umum'],
    tanggal: '2026-09-19',
    tanggalTampil: '19 - 20 September 2026',
    periodeDaftar: '1 Ags - 15 Sep 2026',
    lokasi: 'Balai Kota Surakarta',
    alamatLengkap: 'Kompleks Balaikota Surakarta, Jl. Jend. Sudirman No.2, Kedung Lumbu, Kec. Pasar Kliwon, Kota Surakarta.',
    sertifikat: 'E-Sertifikat Bernomor SK',
    targetPartisipan: 'Mahasiswa & Profesional',
    kuotaTotal: 100,
    kuotaTersisa: 42,
    status: 'Dibuka', 
    gambar: sifImg,
    deskripsi: [
      '<strong class="text-dark">Smart IT Festival ke-21</strong> merupakan perhelatan akbar tahunan Sekolah Vokasi Universitas Sebelas Maret (UNS) yang mempertemukan talenta muda digital, inovator teknologi, praktisi industry terkemuka, dan ekosistem akademisi. Agenda ini memadukan ekshibisi karya terapan vokasi dengan diskusi mutakhir seputar transformasi kecerdasan buatan dan komputasi awan.',
      'Rangkaian acara mencakup seminar nasional bersama pakar dari industri Web3 dan Al global, workshop intensif Cloud Native Architecture berstandar industri, serta puncaknya yaitu Grand Final Hackathon 24 Jam dengan total hadiah puluhan juta rupiah.'
    ],
    narahubung: {
      nama: 'Sekretariat Ormawa TI SV',
      wa: '+62 821-3456-7890',
      email: 'smartitfest@vokasi.uns.ac.id'
    },
    tataTertib: 'Seluruh peserta diwajibkan mematuhi tata tertib berpakaian rapi dan mengenakan kartu pengenal selama acara berlangsung.',
    sesi: [
      {
        id: 101,
        nama: 'Sesi 1: Seminar Nasional AI & Karir Industri Digital',
        jenis: 'Seminar',
        waktu: '08:30 - 12:00 WIB',
        ruangan: 'Auditorium Balai Kota',
        kuotaTotal: 100,
        kuotaTersisa: 42,
        status: 'Pendaftaran Aktif',
        keteranganBiaya: 'Gratis (Inklusi Sertifikat)'
      },
      {
        id: 102,
        nama: 'Sesi 2: Workshop Hands-on Cloud Native Development',
        jenis: 'Hands-on Workshop',
        waktu: '13:00 - 16:30 WIB',
        ruangan: 'Lab Komputasi Terapan',
        kuotaTotal: 50,
        kuotaTersisa: 0,
        status: 'Penuh',
        keteranganBiaya: 'Kapasitas Maksimal'
      },
      {
        id: 103,
        nama: 'Sesi 3: Grand Final Hackathon SV 2026',
        jenis: 'Kompetisi',
        waktu: '19 - 20 September 2026',
        ruangan: 'Batas Pendaftaran Telah Lewat',
        kuotaTotal: 30,
        kuotaTersisa: 0,
        status: 'Kedaluwarsa',
        keteranganBiaya: 'Registrasi Selesai',
        catatan: 'Tahap seleksi berkas ide dan pembagian tim telah dirampungkan panitia.'
      }
    ]
  },
  {
    id: 2,
    judul: 'Smart IT Festival ke-21',
    prodi: 'D3 Teknik Informatika & D4 STARTIKA',
    ormawa: 'E-mailkomp',
    kategori: ['Mahasiswa', 'Umum'],
    tanggal: '2026-09-19',
    tanggalTampil: '19 - 20 September 2026',
    periodeDaftar: '1 Ags - 15 Sep 2026',
    lokasi: 'Balai Kota Surakarta',
    alamatLengkap: 'Kompleks Balaikota Surakarta, Jl. Jend. Sudirman No.2, Kedung Lumbu, Kec. Pasar Kliwon, Kota Surakarta.',
    sertifikat: 'E-Sertifikat Bernomor SK',
    targetPartisipan: 'Mahasiswa & Profesional',
    kuotaTotal: 100,
    kuotaTersisa: 42,
    status: 'Dibuka', 
    gambar: sifImg,
    deskripsi: [
      '<strong class="text-dark">Smart IT Festival ke-21</strong> merupakan perhelatan akbar tahunan Sekolah Vokasi Universitas Sebelas Maret (UNS) yang mempertemukan talenta muda digital, inovator teknologi, praktisi industri terkemuka, dan ekosistem akademisi.',
      'Rangkaian acara mencakup seminar nasional bersama pakar dari industri Web3 dan AI global, workshop intensif Cloud Native Architecture berstandar industri, serta puncaknya yaitu Grand Final Hackathon 24 Jam.'
    ],
    narahubung: {
      nama: 'Sekretariat Ormawa TI SV',
      wa: '+62 821-3456-7890',
      email: 'smartitfest@vokasi.uns.ac.id'
    },
    tataTertib: 'Seluruh peserta diwajibkan mematuhi tata tertib berpakaian rapi dan mengenakan kartu pengenal selama acara berlangsung.',
    sesi: [
      {
        id: 201,
        nama: 'Sesi 1: Seminar Nasional AI & Karir Industri Digital',
        jenis: 'Seminar',
        waktu: '08:30 - 12:00 WIB',
        ruangan: 'Auditorium Balai Kota',
        kuotaTotal: 100,
        kuotaTersisa: 42,
        status: 'Pendaftaran Aktif',
        keteranganBiaya: 'Gratis (Inklusi Sertifikat)'
      },
      {
        id: 202,
        nama: 'Sesi 2: Workshop Hands-on Cloud Native Development',
        jenis: 'Hands-on Workshop',
        waktu: '13:00 - 16:30 WIB',
        ruangan: 'Lab Komputasi Terapan',
        kuotaTotal: 50,
        kuotaTersisa: 0,
        status: 'Penuh',
        keteranganBiaya: 'Kapasitas Maksimal'
      },
      {
        id: 203,
        nama: 'Sesi 3: Grand Final Hackathon SV 2026',
        jenis: 'Kompetisi',
        waktu: '19 - 20 September 2026',
        ruangan: 'Batas Pendaftaran Telah Lewat',
        kuotaTotal: 30,
        kuotaTersisa: 0,
        status: 'Kedaluwarsa',
        keteranganBiaya: 'Registrasi Selesai',
        catatan: 'Tahap seleksi berkas ide dan pembagian tim telah dirampungkan panitia.'
      }
    ]
  },
  {
    id: 3,
    judul: 'Technopreneur Academy 2026',
    prodi: 'D3 Teknik Informatika & D4 STARTIKA',
    ormawa: 'E-mailkomp',
    kategori: ['Mahasiswa'],
    tanggal: '2026-10-09',
    tanggalTampil: '9 Oktober 2026',
    periodeDaftar: '1 Sep - 9 Okt 2026',
    lokasi: 'Aula Lt.5 Gedung C FMIPA UNS',
    alamatLengkap: 'Aula Lt. 5 Gedung C FMIPA UNS berada di Jl. Ir. Sutami No. 36A, Kentingan, Jebres, Kota Surakarta, Jawa Tengah',
    sertifikat: 'E-Sertifikat Bernomor SK',
    targetPartisipan: 'Mahasiswa',
    kuotaTotal: 150,
    kuotaTersisa: 130,
    status: 'Dibuka',
    gambar: taImg,
    deskripsi: [
      '<strong class="text-dark">Technopreneur Academy 2026</strong> adalah kompetisi dan pelatihan bisnis digital bagi mahasiswa dari Prodi D3 Teknik Informatika dan D4 STARTIKA Sekolah Vokasi UNS.',
      'Acara ini akan berlangsung pada 9 Oktober 2026 di Aula FMIPA UNS Surakarta, dengan fokus pada pengembangan startup berbasis kecerdasan buatan (AI) dan teknologi drone melalui sesi materi bersama praktisi industri serta seleksi proposal bisnis mahasiswa.'
    ],
    narahubung: {
      nama: 'Sekretariat Ormawa TI SV',
      wa: '+62 821-3456-7890',
      email: 'smartitfest@vokasi.uns.ac.id'
    },
    tataTertib: 'Seluruh peserta diwajibkan hadir 15 menit sebelum sesi dimulai, berpakaian rapi, dan membawa KTM atau kartu identitas.',
    sesi: [
      {
        id: 301,
        nama: 'Sesi 1: Talkshow Startup Berbasis AI & Teknologi Drone',
        jenis: 'Talkshow',
        waktu: '08:30 - 11:30 WIB',
        ruangan: 'Aula Lt. 5 Gedung C FMIPA UNS',
        kuotaTotal: 150,
        kuotaTersisa: 130,
        status: 'Pendaftaran Aktif',
        keteranganBiaya: 'Gratis (Inklusi Sertifikat)'
      },
      {
        id: 302,
        nama: 'Sesi 2: Workshop Validasi Ide & Pitch Deck Bisnis Digital',
        jenis: 'Workshop',
        waktu: '13:00 - 15:30 WIB',
        ruangan: 'Ruang Sidang Gedung C FMIPA UNS',
        kuotaTotal: 60,
        kuotaTersisa: 0,
        status: 'Penuh',
        keteranganBiaya: 'Kapasitas Maksimal'
      },
      {
        id: 303,
        nama: 'Sesi 3: Pitching & Seleksi Proposal Bisnis Mahasiswa',
        jenis: 'Kompetisi',
        waktu: '9 Oktober 2026',
        ruangan: 'Batas Pengumpulan Proposal Lewat',
        kuotaTotal: 30,
        kuotaTersisa: 0,
        status: 'Kedaluwarsa',
        keteranganBiaya: 'Seleksi Berkas Selesai',
        catatan: 'Tahap pengumpulan proposal bisnis telah ditutup dan masuk proses penjurian.'
      }
    ]
  },
  {
    id: 4,
    judul: 'Career Talk BIOMETRIC 2026',
    prodi: 'D4 Demografi dan Pencatatan Sipil',
    kategori: ['Mahasiswa', 'Umum'],
    tanggal: '2026-09-19',
    tanggalTampil: '19 September 2026',
    lokasi: 'UNS INN Ballroom Indraprastha Lt.2',
    kuotaTotal: 60,
    kuotaTersisa: 0,
    status: 'Ditutup',
    gambar: ctImg
  },
  {
    id: 5,
    judul: 'Career Talk BIOMETRIC 2026',
    prodi: 'D4 Demografi dan Pencatatan Sipil',
    kategori: ['Mahasiswa', 'Umum'],
    tanggal: '2026-09-19',
    tanggalTampil: '19 September 2026',
    lokasi: 'UNS INN Ballroom Indraprastha Lt.2',
    kuotaTotal: 60,
    kuotaTersisa: 0,
    status: 'Ditutup',
    gambar: ctImg
  },
  {
    id: 6,
    judul: 'Career Talk BIOMETRIC 2026',
    prodi: 'D4 Demografi dan Pencatatan Sipil',
    kategori: ['Mahasiswa', 'Umum'],
    tanggal: '2026-09-19',
    tanggalTampil: '19 September 2026',
    lokasi: 'UNS INN Ballroom Indraprastha Lt.2',
    kuotaTotal: 60,
    kuotaTersisa: 0,
    status: 'Ditutup',
    gambar: ctImg
  }
]