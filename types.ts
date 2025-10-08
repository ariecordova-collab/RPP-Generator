export interface UserInput {
    namaSekolah: string;
    namaGuru: string;
    namaMapel: string;
    fase: string;
    capaianPembelajaran: string;
    tujuanPembelajaran: string;
    jumlahPertemuan: string;
}

// Sub-types for the new LessonPlan structure
export interface InformasiUmum {
    identitasSekolah: string;
    identitasPenulis: string;
    fase: string;
    kelasSemester: string;
    materiPokok: string;
    topik: string;
    alokasiWaktu: string;
}

export interface DimensiProfilLulusan {
    dimensi: string;
    deskripsi: string;
}

export interface DesainPembelajaran {
    tujuanPembelajaran: string[];
    praktikPedagogis: string;
    kemitraanPembelajaran: string;
}

export interface LingkunganPembelajaran {
    ruangFisik: string;
    ruangVirtual: string;
    budayaBelajar: string;
}

export interface KegiatanPengalamanBelajar {
    nama: string;
    waktu: string;
    deskripsi: string;
}

export interface TahapPengalamanBelajar {
    prinsip: string;
    kegiatan: KegiatanPengalamanBelajar[];
}

export interface PengalamanBelajar {
    memahami: TahapPengalamanBelajar;
    mengaplikasi: TahapPengalamanBelajar;
    merefleksi: TahapPengalamanBelajar;
}

export interface Asesmen {
    sebagaiPembelajaran: string;
    untukPembelajaran: string;
    hasilPembelajaran: string;
}

export interface MateriAjar {
    pertemuanKe: number;
    judul: string;
    konten: string; // Markdown supported
}

export interface LKPD {
    pertemuanKe: number;
    topik: string;
    tujuan: string;
    skenario: string;
    langkahKerja: string; // Numbered list
    tantanganKreatif: string;
}

export interface RubrikItem {
    aspek: string;
    sangatBaik: string;
    baik: string;
    cukup: string;
    perluBimbingan: string;
}

export interface InstrumenPenilaian {
    deskripsi: string;
    rubrik: RubrikItem[];
}

export interface Lampiran {
    materiAjar: MateriAjar[];
    mediaPembelajaran: string[];
    lkpd: LKPD[];
    instrumenPenilaian: InstrumenPenilaian;
}

// Main LessonPlan Interface
export interface LessonPlan {
    informasiUmum: InformasiUmum;
    identifikasi: {
        dimensiProfilLulusan: DimensiProfilLulusan[];
    };
    desainPembelajaran: DesainPembelajaran;
    lingkunganPembelajaran: LingkunganPembelajaran;
    pemanfaatanDigital: string;
    pengalamanBelajar: PengalamanBelajar;
    asesmen: Asesmen;
    lampiran: Lampiran;
}
