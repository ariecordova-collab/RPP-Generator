import React, { useState, useCallback } from 'react';
import { LessonPlan, UserInput } from './types';
import { generateLessonPlan, generateLearningObjectives } from './services/geminiService';
import LessonPlanForm from './components/LessonPlanForm';
import LessonPlanDisplay from './components/LessonPlanDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import { RppIcon } from './components/icons';

const App: React.FC = () => {
    const [userInput, setUserInput] = useState<UserInput>({
        namaSekolah: 'SMP IT Cordova Samarinda',
        namaGuru: 'Arie Ramadhany, S.Kom',
        namaMapel: 'Informatika',
        fase: 'D',
        capaianPembelajaran: 'Pada akhir fase D, peserta didik mampu menerapkan praktik baik konsep pemrograman prosedural dalam salah satu bahasa pemrograman prosedural dan mampu mengembangkan program yang terstruktur dalam notasi algoritma atau notasi lain, berdasarkan konsep-konsep tersebut.',
        tujuanPembelajaran: '1. Peserta didik mampu menjelaskan fungsi variabel sebagai penyimpan data yang bisa berubah.\n2. Peserta didik mampu menjelaskan fungsi percabangan (IF-THEN-ELSE) sebagai struktur kontrol alur program.\n3. Peserta didik mampu membuat dan menggunakan variabel dalam program visual Scratch.\n4. Peserta didik mampu menerapkan blok percabangan untuk menciptakan interaksi atau aturan dalam game sederhana.',
        jumlahPertemuan: '1',
    });
    const [generatedPlan, setGeneratedPlan] = useState<LessonPlan | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const [objectiveSuggestions, setObjectiveSuggestions] = useState<string[]>([]);
    const [isGeneratingObjectives, setIsGeneratingObjectives] = useState<boolean>(false);
    const [objectiveError, setObjectiveError] = useState<string | null>(null);


    const handleGenerate = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        setGeneratedPlan(null);

        try {
            const plan = await generateLessonPlan(userInput);
            setGeneratedPlan(plan);
        } catch (err) {
            console.error(err);
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    }, [userInput]);

    const handleGenerateObjectives = useCallback(async () => {
        if (!userInput.capaianPembelajaran) {
            setObjectiveError("Please fill in the 'Capaian Pembelajaran' first.");
            return;
        }
        setIsGeneratingObjectives(true);
        setObjectiveError(null);
        setObjectiveSuggestions([]);
        try {
            const suggestions = await generateLearningObjectives(userInput.capaianPembelajaran, userInput.namaMapel);
            setObjectiveSuggestions(suggestions);
        } catch (err) {
            console.error(err);
            setObjectiveError(err instanceof Error ? err.message : 'Failed to generate suggestions.');
        } finally {
            setIsGeneratingObjectives(false);
        }
    }, [userInput.capaianPembelajaran, userInput.namaMapel]);

    return (
        <div className="min-h-screen text-gray-800 dark:text-gray-200">
            <header className="bg-white dark:bg-gray-800 shadow-md p-4 no-print">
                <div className="container mx-auto flex items-center gap-4">
                    <RppIcon className="w-10 h-10 text-indigo-500" />
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">RPP Generator Pro</h1>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Powered by Gemini API</p>
                    </div>
                </div>
            </header>
            
            <main className="container mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 no-print">
                    <LessonPlanForm 
                        userInput={userInput} 
                        setUserInput={setUserInput} 
                        onGenerate={handleGenerate} 
                        isLoading={isLoading}
                        onGenerateObjectives={handleGenerateObjectives}
                        isGeneratingObjectives={isGeneratingObjectives}
                        objectiveSuggestions={objectiveSuggestions}
                        objectiveError={objectiveError}
                    />
                </div>

                <div className="lg:col-span-2">
                    {isLoading && (
                        <div className="flex flex-col items-center justify-center h-full bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
                            <LoadingSpinner />
                            <p className="mt-4 text-lg font-semibold">Generating your lesson plan...</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">This may take a moment.</p>
                        </div>
                    )}

                    {error && (
                        <div className="flex flex-col items-center justify-center h-full bg-red-50 dark:bg-red-900/20 border border-red-300 dark:border-red-700 text-red-700 dark:text-red-300 rounded-lg shadow-lg p-8">
                            <h3 className="text-lg font-bold mb-2">Generation Failed</h3>
                            <p className="text-center">{error}</p>
                        </div>
                    )}

                    {!isLoading && !generatedPlan && !error && (
                        <div className="flex flex-col items-center justify-center h-full bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 text-center">
                            <RppIcon className="w-24 h-24 text-gray-300 dark:text-gray-600 mb-4" />
                            <h2 className="text-2xl font-bold text-gray-700 dark:text-gray-300">Welcome!</h2>
                            <p className="mt-2 text-gray-500 dark:text-gray-400">Fill in the details on the left and click "Generate" to create your lesson plan.</p>
                        </div>
                    )}
                    
                    {generatedPlan && (
                        <div className="print-area">
                            <LessonPlanDisplay plan={generatedPlan} />
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default App;