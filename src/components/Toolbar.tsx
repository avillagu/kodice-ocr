import React from 'react';
import { Copy, Download, Languages, RefreshCcw, Check } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface ToolbarProps {
    language: 'spa' | 'eng';
    onLanguageChange: (lang: 'spa' | 'eng') => void;
    onReset: () => void;
    extractedText: string;
    hasFile: boolean;
    isProcessing: boolean;
}

export default function Toolbar({
    language,
    onLanguageChange,
    onReset,
    extractedText,
    hasFile,
    isProcessing,
}: ToolbarProps) {
    const [copied, setCopied] = React.useState(false);

    const handleCopy = async () => {
        if (!extractedText.trim()) return;
        try {
            await navigator.clipboard.writeText(extractedText);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Error al copiar al portapapeles:', err);
            alert('No se pudo copiar el texto');
        }
    };

    const handleDownloadTxt = () => {
        if (!extractedText.trim()) return;
        const blob = new Blob([extractedText], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `kodice-ocr-ext_${Date.now()}.txt`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    return (
        <div className={twMerge(
            clsx(
                "w-full flex flex-wrap items-center justify-between gap-4 p-4 glass-panel mt-6 transition-opacity",
                hasFile ? "opacity-100" : "opacity-50 pointer-events-none"
            )
        )}>
            <div className="flex items-center gap-4">
                <button
                    onClick={onReset}
                    disabled={isProcessing}
                    className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-600 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 dark:text-gray-300 dark:hover:text-white dark:bg-zinc-800 dark:hover:bg-zinc-700 rounded-md transition-colors disabled:opacity-50"
                    title="Cargar nuevo archivo"
                >
                    <RefreshCcw className="w-4 h-4" />
                    <span className="hidden sm:inline">Nuevo</span>
                </button>

                <div className="h-6 w-px bg-gray-300 dark:bg-zinc-700"></div>

                <div className="flex items-center gap-2">
                    <Languages className="w-4 h-4 text-gray-500" />
                    <select
                        value={language}
                        onChange={(e) => onLanguageChange(e.target.value as 'spa' | 'eng')}
                        disabled={isProcessing}
                        className="bg-transparent border-none text-sm font-medium focus:ring-0 cursor-pointer outline-none dark:text-gray-200"
                    >
                        <option value="spa">Español</option>
                        <option value="eng">Inglés</option>
                    </select>
                </div>
            </div>

            <div className="flex items-center gap-3">
                <button
                    onClick={handleCopy}
                    disabled={!extractedText.trim() || isProcessing}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-brand-600 hover:bg-brand-700 rounded-lg transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span className="hidden sm:inline">{copied ? 'Copiado!' : 'Copiar'}</span>
                </button>

                <button
                    onClick={handleDownloadTxt}
                    disabled={!extractedText.trim() || isProcessing}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 dark:bg-zinc-800 dark:border-zinc-700 dark:text-gray-200 dark:hover:bg-zinc-700 rounded-lg transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <Download className="w-4 h-4" />
                    <span className="hidden sm:inline">Descargar .txt</span>
                </button>
            </div>
        </div>
    );
}
