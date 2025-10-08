import React from 'react';
import type { UserInput } from '../types';
import { GenerateIcon, SparklesIcon } from './icons';
import LoadingSpinner from './LoadingSpinner';

interface LessonPlanFormProps {
    userInput: UserInput;
    setUserInput: React.Dispatch<React.SetStateAction<UserInput>>;
    onGenerate: () => void;
    isLoading: boolean;
    onGenerateObjectives: () => void;
    isGeneratingObjectives: boolean;
    objectiveSuggestions: string[];
    objectiveError: string | null;
}

const InputField: React.FC<{label: string; id: keyof UserInput; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;}> = ({ label, id, value, onChange }) => (
    <div>
        <label htmlFor={id} className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">{label}</label>
        <input
            type="text"
            id={id}
            name={id}
            value={value}
            onChange={onChange}
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-indigo-500 dark:focus:border-indigo-500"
            required
        />
    </div>
);

const TextAreaField: React.FC<{label: string; id: keyof UserInput; value: string; onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; rows: number; children?: React.ReactNode;}> = ({ label, id, value, onChange, rows, children }) => (
    <div>
        <div className="flex justify-between items-center mb-2">
            <label htmlFor={id} className="block text-sm font-medium text-gray-900 dark:text-white">{label}</label>
            {children}
        </div>
        <textarea
            id={id}
            name={id}
            value={value}
            onChange={onChange}
            rows={rows}
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-indigo-500 dark:focus:border-indigo-500"
            required
        />
    </div>
);

const LessonPlanForm: React.FC<LessonPlanFormProps> = ({ userInput, setUserInput, onGenerate, isLoading, onGenerateObjectives, isGeneratingObjectives, objectiveSuggestions, objectiveError }) => {
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setUserInput(prev => ({ ...prev, [name]: value }));
    };

    const handleAddObjective = (objective: string) => {
        const numberedObjective = `${userInput.tujuanPembelajaran.split('\n').filter(line => line.trim() !== '').length + 1}. ${objective}`;
        setUserInput(prev => ({
            ...prev,
            tujuanPembelajaran: prev.tujuanPembelajaran ? `${prev.tujuanPembelajaran}\n${numberedObjective}` : numberedObjective
        }));
    };

    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Lesson Plan Details</h2>
            <form onSubmit={(e) => { e.preventDefault(); onGenerate(); }} className="space-y-4">
                <InputField label="Nama Sekolah" id="namaSekolah" value={userInput.namaSekolah} onChange={handleChange} />
                <InputField label="Nama Guru" id="namaGuru" value={userInput.namaGuru} onChange={handleChange} />
                <InputField label="Mata Pelajaran" id="namaMapel" value={userInput.namaMapel} onChange={handleChange} />
                
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="fase" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Fase</label>
                        <select id="fase" name="fase" value={userInput.fase} onChange={handleChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-indigo-500 dark:focus:border-indigo-500">
                            <option>A</option>
                            <option>B</option>
                            <option>C</option>
                            <option>D</option>
                            <option>E</option>
                            <option>F</option>
                        </select>
                    </div>
                     <div>
                        <label htmlFor="jumlahPertemuan" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Jumlah Pertemuan</label>
                        <input
                            type="number"
                            id="jumlahPertemuan"
                            name="jumlahPertemuan"
                            value={userInput.jumlahPertemuan}
                            onChange={handleChange}
                            min="1"
                            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-indigo-500 dark:focus:border-indigo-500"
                            required
                        />
                    </div>
                </div>

                <TextAreaField label="Capaian Pembelajaran" id="capaianPembelajaran" value={userInput.capaianPembelajaran} onChange={handleChange} rows={4} />
                
                <div>
                    <TextAreaField label="Tujuan Pembelajaran (satu per baris)" id="tujuanPembelajaran" value={userInput.tujuanPembelajaran} onChange={handleChange} rows={5}>
                        <button type="button" onClick={onGenerateObjectives} disabled={isGeneratingObjectives} className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-300 dark:focus:ring-offset-gray-800">
                           {isGeneratingObjectives ? <LoadingSpinner /> : <SparklesIcon className="w-4 h-4 mr-1" />}
                           Generate Suggestions
                        </button>
                    </TextAreaField>
                     {objectiveError && <p className="mt-1 text-xs text-red-600 dark:text-red-400">{objectiveError}</p>}
                     {objectiveSuggestions.length > 0 && (
                        <div className="mt-2 space-y-2">
                             <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Suggestions:</p>
                             <div className="flex flex-wrap gap-2">
                                {objectiveSuggestions.map((suggestion, index) => (
                                    <button
                                        key={index}
                                        type="button"
                                        onClick={() => handleAddObjective(suggestion)}
                                        className="px-3 py-1.5 text-xs font-medium text-indigo-700 bg-indigo-100 rounded-full hover:bg-indigo-200 dark:bg-indigo-900/50 dark:text-indigo-200 dark:hover:bg-indigo-900"
                                    >
                                        + {suggestion}
                                    </button>
                                ))}
                             </div>
                        </div>
                     )}
                </div>

                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full inline-flex justify-center items-center px-4 py-2.5 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-300 disabled:cursor-not-allowed dark:focus:ring-offset-gray-800"
                >
                    <GenerateIcon className="w-5 h-5 mr-2 -ml-1" />
                    {isLoading ? 'Generating...' : 'Generate RPP'}
                </button>
            </form>
        </div>
    );
};

export default LessonPlanForm;