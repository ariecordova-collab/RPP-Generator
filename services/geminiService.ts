import { GoogleGenAI, Type } from "@google/genai";
import { UserInput, LessonPlan } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const lessonPlanSchema = {
    type: Type.OBJECT,
    properties: {
        informasiUmum: {
            type: Type.OBJECT,
            properties: {
                identitasSekolah: { type: Type.STRING },
                identitasPenulis: { type: Type.STRING },
                fase: { type: Type.STRING },
                kelasSemester: { type: Type.STRING },
                materiPokok: { type: Type.STRING },
                topik: { type: Type.STRING },
                alokasiWaktu: { type: Type.STRING, description: "Total alokasi waktu, misal: '120 menit (3 Jam Pelajaran)'" },
            },
            required: ["identitasSekolah", "identitasPenulis", "fase", "kelasSemester", "materiPokok", "topik", "alokasiWaktu"]
        },
        identifikasi: {
            type: Type.OBJECT,
            properties: {
                dimensiProfilLulusan: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            dimensi: { type: Type.STRING, description: "Contoh: 'Bernalar Kritis' atau 'Kreatif'" },
                            deskripsi: { type: Type.STRING, description: "Deskripsi kemampuan siswa terkait dimensi tersebut." }
                        },
                        required: ["dimensi", "deskripsi"]
                    }
                }
            },
            required: ["dimensiProfilLulusan"]
        },
        desainPembelajaran: {
            type: Type.OBJECT,
            properties: {
                tujuanPembelajaran: { type: Type.ARRAY, items: { type: Type.STRING } },
                praktikPedagogis: { type: Type.STRING, description: "Model, Metode, dan Pendekatan Pembelajaran. Pisahkan dengan baris baru." },
                kemitraanPembelajaran: { type: Type.STRING, description: "Jika ada, jika tidak ada isi dengan '-'." },
            },
            required: ["tujuanPembelajaran", "praktikPedagogis", "kemitraanPembelajaran"]
        },
        lingkunganPembelajaran: {
            type: Type.OBJECT,
            properties: {
                ruangFisik: { type: Type.STRING },
                ruangVirtual: { type: Type.STRING },
                budayaBelajar: { type: Type.STRING },
            },
            required: ["ruangFisik", "ruangVirtual", "budayaBelajar"]
        },
        pemanfaatanDigital: { type: Type.STRING },
        pengalamanBelajar: {
            type: Type.OBJECT,
            properties: {
                memahami: {
                    type: Type.OBJECT,
                    properties: {
                        prinsip: { type: Type.STRING },
                        kegiatan: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    nama: { type: Type.STRING },
                                    waktu: { type: Type.STRING },
                                    deskripsi: { type: Type.STRING }
                                },
                                required: ["nama", "waktu", "deskripsi"]
                            }
                        }
                    },
                    required: ["prinsip", "kegiatan"]
                },
                mengaplikasi: {
                    type: Type.OBJECT,
                    properties: {
                        prinsip: { type: Type.STRING },
                        kegiatan: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    nama: { type: Type.STRING },
                                    waktu: { type: Type.STRING },
                                    deskripsi: { type: Type.STRING }
                                },
                                required: ["nama", "waktu", "deskripsi"]
                            }
                        }
                    },
                    required: ["prinsip", "kegiatan"]
                },
                merefleksi: {
                    type: Type.OBJECT,
                    properties: {
                        prinsip: { type: Type.STRING },
                        kegiatan: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    nama: { type: Type.STRING },
                                    waktu: { type: Type.STRING },
                                    deskripsi: { type: Type.STRING }
                                },
                                required: ["nama", "waktu", "deskripsi"]
                            }
                        }
                    },
                    required: ["prinsip", "kegiatan"]
                },
            },
            required: ["memahami", "mengaplikasi", "merefleksi"]
        },
        asesmen: {
            type: Type.OBJECT,
            properties: {
                sebagaiPembelajaran: { type: Type.STRING, description: "Assessment as learning" },
                untukPembelajaran: { type: Type.STRING, description: "Assessment for learning" },
                hasilPembelajaran: { type: Type.STRING, description: "Assessment of learning" },
            },
            required: ["sebagaiPembelajaran", "untukPembelajaran", "hasilPembelajaran"]
        },
        lampiran: {
            type: Type.OBJECT,
            properties: {
                materiAjar: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            pertemuanKe: { type: Type.INTEGER },
                            judul: { type: Type.STRING },
                            konten: { type: Type.STRING, description: "Konten materi ajar yang rinci, format markdown." }
                        },
                        required: ["pertemuanKe", "judul", "konten"]
                    }
                },
                mediaPembelajaran: { type: Type.ARRAY, items: { type: Type.STRING } },
                lkpd: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            pertemuanKe: { type: Type.INTEGER },
                            topik: { type: Type.STRING },
                            tujuan: { type: Type.STRING },
                            skenario: { type: Type.STRING },
                            langkahKerja: { type: Type.STRING, description: "Langkah kerja dalam format list bernomor." },
                            tantanganKreatif: { type: Type.STRING }
                        },
                        required: ["pertemuanKe", "topik", "tujuan", "skenario", "langkahKerja", "tantanganKreatif"]
                    }
                },
                instrumenPenilaian: {
                    type: Type.OBJECT,
                    properties: {
                        deskripsi: { type: Type.STRING, description: "Deskripsi singkat instrumen penilaian, contoh: 'Rubrik Penilaian Proyek Scratch'" },
                        rubrik: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    aspek: { type: Type.STRING },
                                    sangatBaik: { type: Type.STRING },
                                    baik: { type: Type.STRING },
                                    cukup: { type: Type.STRING },
                                    perluBimbingan: { type: Type.STRING },
                                },
                                required: ["aspek", "sangatBaik", "baik", "cukup", "perluBimbingan"]
                            }
                        }
                    },
                    required: ["deskripsi", "rubrik"]
                }
            },
            required: ["materiAjar", "mediaPembelajaran", "lkpd", "instrumenPenilaian"]
        },
    },
    required: ["informasiUmum", "identifikasi", "desainPembelajaran", "lingkunganPembelajaran", "pemanfaatanDigital", "pengalamanBelajar", "asesmen", "lampiran"]
};

export const generateLessonPlan = async (userInput: UserInput): Promise<LessonPlan> => {
    
    const { namaSekolah, namaGuru, namaMapel, fase, capaianPembelajaran, tujuanPembelajaran, jumlahPertemuan } = userInput;
    
    const prompt = `
        Anda adalah seorang ahli dalam pembuatan Rencana Pelaksanaan Pembelajaran (RPP) atau Modul Ajar untuk Kurikulum Merdeka di Indonesia.
        Buatkan RPP lengkap dalam format JSON yang sangat spesifik berdasarkan template dan informasi berikut. Ikuti struktur template dengan SANGAT KETAT.

        **Informasi Input:**
        - Nama Sekolah: ${namaSekolah}
        - Nama Guru: ${namaGuru}
        - Mata Pelajaran: ${namaMapel}
        - Fase: ${fase}
        - Jumlah Pertemuan: ${jumlahPertemuan}
        - Capaian Pembelajaran: ${capaianPembelajaran}
        - Tujuan Pembelajaran:
        ${tujuanPembelajaran}

        **Struktur Output JSON yang HARUS Diikuti:**

        1.  **informasiUmum**: Isi semua detail seperti sekolah, penulis, fase, kelas/semester, materi pokok, topik, dan alokasi waktu total.
        2.  **identifikasi**: Tentukan 2-3 'dimensiProfilLulusan' yang paling relevan (seperti Bernalar Kritis, Kreatif) dan berikan deskripsi singkat untuk masing-masing.
        3.  **desainPembelajaran**: Masukkan tujuan pembelajaran, tentukan 'praktikPedagogis' (Model, Metode, Pendekatan), dan 'kemitraanPembelajaran' (isi '-' jika tidak ada).
        4.  **lingkunganPembelajaran**: Deskripsikan 'ruangFisik', 'ruangVirtual', dan 'budayaBelajar'.
        5.  **pemanfaatanDigital**: Jelaskan secara singkat pemanfaatan teknologi.
        6.  **pengalamanBelajar**: Rancang kegiatan belajar dalam tiga tahap: 'memahami', 'mengaplikasi', dan 'merefleksi'. Untuk setiap tahap, tentukan 'prinsip' dan detail 'kegiatan' (nama kegiatan, waktu, dan deskripsi langkah-langkahnya). Total waktu kegiatan harus sesuai dengan alokasi waktu total.
        7.  **asesmen**: Berikan contoh singkat untuk ketiga jenis asesmen: 'sebagaiPembelajaran', 'untukPembelajaran', dan 'hasilPembelajaran'.
        8.  **lampiran**: Ini SANGAT PENTING.
            -   **materiAjar**: Untuk SETIAP pertemuan (dari total ${jumlahPertemuan} pertemuan), buatkan materi ajar yang RINCI dan BERBEDA. Gunakan format markdown untuk sub-judul dan list.
            -   **mediaPembelajaran**: Sebutkan media yang digunakan.
            -   **lkpd**: Untuk SETIAP pertemuan (dari total ${jumlahPertemuan} pertemuan), buatkan satu LKPD lengkap dan BERBEDA yang mencakup topik, tujuan, skenario, langkah kerja (sebagai list bernomor), dan tantangan kreatif.
            -   **instrumenPenilaian**: Buat sebuah rubrik penilaian proyek yang relevan dengan 3-4 aspek penilaian.

        Pastikan output adalah satu objek JSON valid yang sesuai dengan skema yang diberikan.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: lessonPlanSchema,
            },
        });

        const jsonText = response.text.trim();
        const plan: LessonPlan = JSON.parse(jsonText);
        return plan;
    } catch (error) {
        console.error("Error generating lesson plan:", error);
        throw new Error("Failed to generate lesson plan. The AI model may have returned an invalid format.");
    }
};


export const generateLearningObjectives = async (capaianPembelajaran: string, namaMapel: string): Promise<string[]> => {
    const prompt = `
        Berdasarkan Capaian Pembelajaran (CP) untuk mata pelajaran ${namaMapel} berikut, berikan 3-5 saran Tujuan Pembelajaran (TP) yang relevan dan spesifik.
        CP: "${capaianPembelajaran}"
        
        Sajikan hasilnya dalam format JSON berupa array of strings.
        Contoh: ["Siswa mampu menjelaskan konsep X.", "Siswa mampu mengimplementasikan algoritma Y."]
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.STRING,
                    },
                },
            },
        });
        
        const jsonText = response.text.trim();
        const suggestions: string[] = JSON.parse(jsonText);
        return suggestions;

    } catch (error) {
        console.error("Error generating learning objectives:", error);
        throw new Error("Failed to generate learning objectives.");
    }
};
