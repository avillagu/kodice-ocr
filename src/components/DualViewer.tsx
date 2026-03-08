import React, { ChangeEvent } from 'react';
import { Loader2 } from 'lucide-react';

interface DualViewerProps {
    imagePreviewUrl: string | null;
    extractedText: string;
    isProcessing: boolean;
    progress: number;
    onTextChange: (newText: string) => void;
}

export default function DualViewer({
    imagePreviewUrl,
    extractedText,
    isProcessing,
    progress,
    onTextChange,
}: DualViewerProps) {
    return (
        <div className="w-full flex flex-col md:flex-row gap-6 mt-6 h-full min-h-[500px]">
            {/* Panel Izquierdo: Imagen */}
            <div className="flex-1 glass-panel flex flex-col overflow-hidden">
                <div className="bg-gray-100/50 dark:bg-zinc-800/50 px-4 py-3 border-b border-gray-200 dark:border-zinc-800">
                    <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300">Documento Original</h2>
                </div>
                <div className="flex-1 bg-gray-50 dark:bg-zinc-950 p-4 flex items-center justify-center overflow-auto relative">
                    {imagePreviewUrl ? (
                        <img
                            src={imagePreviewUrl}
                            alt="Vista previa del documento"
                            className="max-w-full max-h-full object-contain rounded drop-shadow-sm"
                        />
                    ) : (
                        <span className="text-sm text-gray-400">No hay imagen cargada</span>
                    )}

                    {isProcessing && (
                        <div className="absolute inset-0 bg-white/60 dark:bg-zinc-900/60 backdrop-blur-sm flex flex-col items-center justify-center text-brand-600 dark:text-brand-400">
                            <Loader2 className="w-8 h-8 animate-spin mb-4" />
                            <p className="font-medium">Procesando imagen...</p>
                            <div className="w-48 bg-gray-200 dark:bg-zinc-700 rounded-full h-1.5 mt-4 overflow-hidden">
                                <div
                                    className="bg-brand-500 h-1.5 rounded-full transition-all duration-300"
                                    style={{ width: `${Math.round(progress * 100)}%` }}
                                ></div>
                            </div>
                            <p className="text-xs mt-2 text-gray-600 dark:text-gray-400">
                                {Math.round(progress * 100)}%
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {/* Panel Derecho: Texto Extraído */}
            <div className="flex-1 glass-panel flex flex-col overflow-hidden">
                <div className="bg-gray-100/50 dark:bg-zinc-800/50 px-4 py-3 border-b border-gray-200 dark:border-zinc-800">
                    <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300">Texto Extraído</h2>
                </div>
                <div className="flex-1 flex flex-col p-4 bg-white dark:bg-zinc-900">
                    <textarea
                        className="flex-1 w-full bg-transparent border-none focus:ring-0 resize-none outline-none text-gray-800 dark:text-gray-200"
                        value={extractedText}
                        onChange={(e: ChangeEvent<HTMLTextAreaElement>) => onTextChange(e.target.value)}
                        placeholder={isProcessing ? "Extrayendo texto, por favor espera..." : "El texto extraído aparecerá aquí. Puedes editarlo antes de copiarlo."}
                        disabled={isProcessing}
                        spellCheck="false"
                    />
                </div>
            </div>
        </div>
    );
}
