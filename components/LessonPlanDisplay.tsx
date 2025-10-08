import React from 'react';
import { LessonPlan, TahapPengalamanBelajar } from '../types';
import { PrintIcon } from './icons';

interface LessonPlanDisplayProps {
    plan: LessonPlan;
}

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200 mt-6 mb-3 uppercase">{children}</h2>
);

const ComponentTable: React.FC<{ rows: { component: string; description: string | string[] }[] }> = ({ rows }) => (
    <div className="border border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden">
        <table className="w-full text-sm text-left text-gray-700 dark:text-gray-300">
            <thead className="text-xs text-gray-800 uppercase bg-gray-100 dark:bg-gray-700 dark:text-gray-200">
                <tr>
                    <th scope="col" className="px-4 py-2 w-1/3 font-semibold">Komponen</th>
                    <th scope="col" className="px-4 py-2 font-semibold">Keterangan</th>
                </tr>
            </thead>
            <tbody>
                {rows.map((row, index) => (
                    <tr key={index} className="bg-white border-t dark:bg-gray-800 dark:border-gray-700">
                        <td className="px-4 py-2 font-semibold align-top">{row.component}</td>
                        <td className="px-4 py-2 whitespace-pre-wrap">
                            {Array.isArray(row.description) 
                                ? <ul className="list-decimal list-outside pl-5">{row.description.map((item, i) => <li key={i}>{item}</li>)}</ul>
                                : row.description
                            }
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

const PengalamanBelajarSection: React.FC<{ title: string; data: TahapPengalamanBelajar }> = ({ title, data }) => (
    <div className="mt-4">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">(Prinsip: {data.prinsip})</p>
        <ul className="list-disc list-outside pl-5 space-y-2">
            {data.kegiatan.map((k, i) => (
                <li key={i}>
                    <strong>{k.nama} ({k.waktu}):</strong> {k.deskripsi}
                </li>
            ))}
        </ul>
    </div>
);


const LessonPlanDisplay: React.FC<LessonPlanDisplayProps> = ({ plan }) => {
    const handlePrint = () => {
        window.print();
    };

    const cleanMarkdown = (text: string | undefined): string => {
        if (!text) return '';
        return text
            .replace(/^#+\s*/gm, '') // Remove starting hashes for headers
            .replace(/\*/g, '');      // Remove asterisks (for lists, bold, etc.)
    };

    const { informasiUmum, identifikasi, desainPembelajaran, lingkunganPembelajaran, pemanfaatanDigital, pengalamanBelajar, asesmen, lampiran } = plan;

    return (
        <div className="bg-white dark:bg-gray-800 p-6 md:p-8 rounded-lg shadow-lg relative font-serif">
            <button
                onClick={handlePrint}
                className="absolute top-4 right-4 p-2 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 no-print dark:focus:ring-offset-gray-800"
                aria-label="Print Lesson Plan"
            >
                <PrintIcon className="w-6 h-6" />
            </button>

            <header className="text-center mb-6 print-section">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white uppercase">Perencanaan Pembelajaran</h1>
            </header>

            <div className="print-section">
                <SectionTitle>Informasi Umum</SectionTitle>
                <ComponentTable rows={[
                    { component: 'Identitas Sekolah', description: informasiUmum.identitasSekolah },
                    { component: 'Identitas Penulis', description: informasiUmum.identitasPenulis },
                    { component: 'Fase', description: informasiUmum.fase },
                    { component: 'Kelas/Semester', description: informasiUmum.kelasSemester },
                    { component: 'Materi Pokok', description: informasiUmum.materiPokok },
                    { component: 'Topik', description: informasiUmum.topik },
                    { component: 'Alokasi Waktu', description: informasiUmum.alokasiWaktu },
                ]}/>
            </div>

            <div className="print-section">
                <SectionTitle>Identifikasi</SectionTitle>
                <h3 className="font-semibold text-gray-800 dark:text-gray-200">Dimensi Profil Lulusan:</h3>
                <ul className="list-disc list-outside pl-5 mt-2 space-y-1">
                    {identifikasi.dimensiProfilLulusan.map((dim, i) => (
                         <li key={i}><strong>{dim.dimensi}:</strong> {dim.deskripsi}</li>
                    ))}
                </ul>
            </div>

            <div className="print-section">
                 <SectionTitle>Desain Pembelajaran</SectionTitle>
                 <ComponentTable rows={[
                    { component: 'Tujuan Pembelajaran', description: desainPembelajaran.tujuanPembelajaran },
                    { component: 'Praktik Pedagogis', description: desainPembelajaran.praktikPedagogis },
                    { component: 'Kemitraan Pembelajaran', description: desainPembelajaran.kemitraanPembelajaran },
                    { component: 'Lingkungan Pembelajaran', description: `Ruang Fisik: ${lingkunganPembelajaran.ruangFisik}\nRuang Virtual: ${lingkunganPembelajaran.ruangVirtual}\nBudaya Belajar: ${lingkunganPembelajaran.budayaBelajar}`},
                    { component: 'Pemanfaatan Digital', description: pemanfaatanDigital },
                 ]}/>
            </div>

            <div className="print-section">
                <SectionTitle>Pengalaman Belajar</SectionTitle>
                <div className="prose prose-sm md:prose-base max-w-none dark:prose-invert">
                    <p>Pada tahap ini, peserta didik aktif terlibat dalam pengalaman belajar memahami, mengaplikasi, dan merefleksi dalam suasana yang saling memuliakan. Guru menerapkan prinsip pembelajaran berkesadaran, bermakna, dan menyenangkan untuk mencapai tujuan pembelajaran.</p>
                    <PengalamanBelajarSection title="Memahami" data={pengalamanBelajar.memahami} />
                    <PengalamanBelajarSection title="Mengaplikasi" data={pengalamanBelajar.mengaplikasi} />
                    <PengalamanBelajarSection title="Merefleksi" data={pengalamanBelajar.merefleksi} />
                </div>
            </div>

            <div className="print-section">
                <SectionTitle>Asesmen</SectionTitle>
                <div className="prose prose-sm md:prose-base max-w-none dark:prose-invert">
                    <p>Asesmen dilaksanakan melalui tiga jenis pendekatan untuk mengukur pencapaian pembelajaran secara komprehensif.</p>
                    <ol className="list-decimal list-outside pl-5 space-y-1">
                        <li><strong>Asesmen sebagai pembelajaran (assessment as learning):</strong> {asesmen.sebagaiPembelajaran}</li>
                        <li><strong>Asesmen untuk pembelajaran (assessment for learning):</strong> {asesmen.untukPembelajaran}</li>
                        <li><strong>Asesmen hasil pembelajaran (assessment of learning):</strong> {asesmen.hasilPembelajaran}</li>
                    </ol>
                </div>
            </div>

            <div className="print-start-new-page">
                <SectionTitle>Lampiran</SectionTitle>
                <div className="space-y-6">
                    <div className="print-section">
                        <h3 className="text-lg font-semibold mb-2">1. Materi Ajar Esensial</h3>
                        {lampiran.materiAjar.map((materi, i) => (
                             <div key={i} className="mt-2 prose prose-sm md:prose-base max-w-none dark:prose-invert">
                                <h4 className="font-bold">Pertemuan {materi.pertemuanKe}: {materi.judul}</h4>
                                <div className="whitespace-pre-wrap">{cleanMarkdown(materi.konten)}</div>
                            </div>
                        ))}
                    </div>
                    <div className="print-section">
                        <h3 className="text-lg font-semibold mb-2">2. Media Pembelajaran</h3>
                        <ul className="list-disc list-outside pl-5 prose prose-sm md:prose-base max-w-none dark:prose-invert">
                            {lampiran.mediaPembelajaran.map((media, i) => <li key={i}>{media}</li>)}
                        </ul>
                    </div>
                    <div className="print-section">
                        <h3 className="text-lg font-semibold mb-2">3. Lembar Kerja Peserta Didik (LKPD)</h3>
                         {lampiran.lkpd.map((lkpd, i) => (
                            <div key={i} className="border-t dark:border-gray-600 pt-4 mt-4 prose prose-sm md:prose-base max-w-none dark:prose-invert">
                                <h4 className="font-bold">LKPD Pertemuan {lkpd.pertemuanKe}: {lkpd.topik}</h4>
                                <p><strong>A. Tujuan:</strong> {lkpd.tujuan}</p>
                                <p><strong>B. Skenario Game:</strong> {lkpd.skenario}</p>
                                <div className="mt-2">
                                    <p className="font-semibold">C. Langkah Kerja:</p>
                                    <div className="whitespace-pre-wrap">{lkpd.langkahKerja}</div>
                                </div>
                                <div className="mt-2">
                                    <p className="font-semibold">D. Tantangan Kreatif:</p>
                                    <p>{lkpd.tantanganKreatif}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                     <div className="print-section">
                        <h3 className="text-lg font-semibold mb-2">4. Instrumen Penilaian</h3>
                        <p className="mb-3 prose prose-sm md:prose-base max-w-none dark:prose-invert">{lampiran.instrumenPenilaian.deskripsi}</p>
                         <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left text-gray-700 dark:text-gray-300 border dark:border-gray-600">
                                <thead className="text-xs text-gray-800 uppercase bg-gray-100 dark:bg-gray-700 dark:text-gray-200">
                                    <tr>
                                        <th className="px-4 py-2 border-r dark:border-gray-600">Aspek</th>
                                        <th className="px-4 py-2 border-r dark:border-gray-600">Sangat Baik (4)</th>
                                        <th className="px-4 py-2 border-r dark:border-gray-600">Baik (3)</th>
                                        <th className="px-4 py-2 border-r dark:border-gray-600">Cukup (2)</th>
                                        <th className="px-4 py-2">Perlu Bimbingan (1)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {lampiran.instrumenPenilaian.rubrik.map((item, i) => (
                                        <tr key={i} className="bg-white border-t dark:bg-gray-800 dark:border-gray-700">
                                            <td className="px-4 py-2 font-semibold border-r dark:border-gray-600 align-top">{item.aspek}</td>
                                            <td className="px-4 py-2 border-r dark:border-gray-600 align-top">{item.sangatBaik}</td>
                                            <td className="px-4 py-2 border-r dark:border-gray-600 align-top">{item.baik}</td>
                                            <td className="px-4 py-2 border-r dark:border-gray-600 align-top">{item.cukup}</td>
                                            <td className="px-4 py-2 align-top">{item.perluBimbingan}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                         </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LessonPlanDisplay;