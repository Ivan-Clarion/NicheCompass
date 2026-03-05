import { useState } from 'react';
import { X, Download, FileText, CheckCircle } from 'lucide-react';

export const ExportModal = ({ isOpen, onClose, onExport }) => {
    const [format, setFormat] = useState('pdf'); // 'pdf' or 'txt'

    if (!isOpen) return null;

    const handleExport = () => {
        onExport({ 
            includeMarketGap: true, 
            includeSimilarities: true, 
            includeCompetitors: true, 
            format 
        });
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 font-sans">
            <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full m-4">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">Export Your Blueprint</h2>
                    <button onClick={onClose} className="p-1 rounded-full text-gray-400 hover:bg-gray-200 hover:text-gray-600">
                        <X size={24} />
                    </button>
                </div>

                <div className="mt-8">
                    <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">Format</h3>
                    <div className="bg-gray-100 p-1 rounded-full grid grid-cols-2 gap-1">
                        <button 
                            onClick={() => setFormat('pdf')}
                            className={`py-2 px-4 rounded-full text-sm font-bold transition-colors ${format === 'pdf' ? 'bg-white text-gray-800 shadow-sm' : 'bg-transparent text-gray-500 hover:bg-gray-200'}`}>
                            PDF
                        </button>
                        <button 
                            onClick={() => setFormat('txt')}
                            className={`py-2 px-4 rounded-full text-sm font-bold transition-colors ${format === 'txt' ? 'bg-white text-gray-800 shadow-sm' : 'bg-transparent text-gray-500 hover:bg-gray-200'}`}>
                            TXT
                        </button>
                    </div>
                </div>

                <div className="mt-8">
                     <button 
                        onClick={handleExport}
                        className="w-full bg-yellow-400 text-black font-bold py-4 rounded-xl hover:bg-yellow-500 transition-all flex items-center justify-center gap-2 text-lg">
                        <Download size={20} />
                        <span>Download Blueprint</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export const Toast = ({ message, show, onDismiss }) => {
    if(!show) return null;

    return (
        <div className="fixed top-8 left-1/2 -translate-x-1/2 bg-green-100 border border-green-300 text-green-800 px-6 py-3 rounded-full shadow-lg flex items-center gap-4 animate-fade-in-down">
            <CheckCircle size={20} />
            <span className="font-semibold">{message}</span>
            <button onClick={onDismiss} className="text-green-600 hover:text-green-800">
                <X size={18} />
            </button>
        </div>
    )
}
