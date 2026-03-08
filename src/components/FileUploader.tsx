import React, { useState, useRef, ChangeEvent } from 'react';
import { UploadCloud, Image as ImageIcon, FileText } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface FileUploaderProps {
    onFileSelect: (file: File) => void;
    disabled?: boolean;
}

export default function FileUploader({ onFileSelect, disabled = false }: FileUploaderProps) {
    const [isDragOver, setIsDragOver] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        if (!disabled) setIsDragOver(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(false);
        if (disabled) return;

        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            const file = e.dataTransfer.files[0];
            handleFile(file);
        }
    };

    const handleFileInput = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            handleFile(e.target.files[0]);
        }
    };

    const handleFile = (file: File) => {
        // Validar tipo (imágenes y pdf)
        const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
        if (validTypes.includes(file.type)) {
            onFileSelect(file);
        } else {
            alert('Por favor selecciona una imagen (JPG, PNG, WebP) o un archivo PDF.');
        }
    };

    return (
        <div
            className={twMerge(
                clsx(
                    'w-full max-w-2xl mx-auto mt-8 border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-200',
                    isDragOver
                        ? 'border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-900/20 dark:border-brand-400'
                        : 'border-gray-300 bg-gray-50/50 text-gray-500 hover:bg-gray-100 hover:border-gray-400 dark:border-zinc-700 dark:bg-zinc-900/50 dark:text-gray-400 dark:hover:bg-zinc-800',
                    disabled && 'opacity-50 cursor-not-allowed pointer-events-none'
                )
            )}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
        >
            <input
                type="file"
                className="hidden"
                accept="image/jpeg, image/png, image/webp, application/pdf"
                ref={fileInputRef}
                onChange={handleFileInput}
                disabled={disabled}
            />
            <div className="flex flex-col items-center justify-center space-y-4">
                <div className="p-4 bg-white dark:bg-zinc-800 rounded-full shadow-sm">
                    <UploadCloud className="w-8 h-8 text-brand-500" />
                </div>
                <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        Sube tu imagen o documento
                    </h3>
                    <p className="text-sm mt-1">
                        Arrastra y suelta aquí o <span className="text-brand-600 dark:text-brand-400 font-medium">explora tus archivos</span>
                    </p>
                </div>
                <div className="flex items-center gap-4 text-xs text-gray-400 mt-4">
                    <span className="flex items-center gap-1"><ImageIcon className="w-3 h-3" /> JPG, PNG, WEBP</span>
                    <span className="flex items-center gap-1"><FileText className="w-3 h-3" /> PDF</span>
                </div>
            </div>
        </div>
    );
}
