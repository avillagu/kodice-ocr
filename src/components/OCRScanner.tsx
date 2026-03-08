'use client';

import React, { useState } from 'react';
import FileUploader from './FileUploader';
import DualViewer from './DualViewer';
import Toolbar from './Toolbar';
import { extractTextFromImage } from '@/lib/ocr';
import { convertPdfToImage } from '@/lib/pdf';

export default function OCRScanner() {
    const [file, setFile] = useState<File | null>(null);
    const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
    const [extractedText, setExtractedText] = useState<string>('');
    const [language, setLanguage] = useState<'spa' | 'eng'>('spa');

    const [isProcessing, setIsProcessing] = useState<boolean>(false);
    const [progress, setProgress] = useState<number>(0);

    const handleFileSelect = async (selectedFile: File) => {
        setFile(selectedFile);
        setExtractedText('');
        setProgress(0);

        try {
            setIsProcessing(true);

            let imageUrlToProcess = '';

            if (selectedFile.type === 'application/pdf') {
                imageUrlToProcess = await convertPdfToImage(selectedFile);
                setImagePreviewUrl(imageUrlToProcess);
            } else {
                const objectUrl = URL.createObjectURL(selectedFile);
                imageUrlToProcess = objectUrl;
                setImagePreviewUrl(objectUrl);
            }

            // Iniciar el procesamiento OCR
            const text = await extractTextFromImage(imageUrlToProcess, language, (p) => {
                setProgress(p);
            });

            setExtractedText(text);

        } catch (error) {
            console.error('Error al procesar el archivo:', error);
            alert('Hubo un error al procesar el archivo. Revisa la consola para más detalles.');
            setExtractedText('Error en la extracción.');
        } finally {
            setIsProcessing(false);
        }
    };

    const handleLanguageChange = async (newLang: 'spa' | 'eng') => {
        setLanguage(newLang);
        // Si ya hay un archivo procesado, reprocesarlo con el nuevo idioma
        if (file && !isProcessing) {
            handleFileSelect(file);
        }
    };

    const handleReset = () => {
        if (imagePreviewUrl && file?.type !== 'application/pdf') {
            URL.revokeObjectURL(imagePreviewUrl);
        }
        setFile(null);
        setImagePreviewUrl(null);
        setExtractedText('');
        setProgress(0);
    };

    return (
        <div className="w-full h-full flex flex-col items-center">
            {!file && (
                <FileUploader onFileSelect={handleFileSelect} disabled={isProcessing} />
            )}

            <Toolbar
                language={language}
                onLanguageChange={handleLanguageChange}
                onReset={handleReset}
                extractedText={extractedText}
                hasFile={!!file}
                isProcessing={isProcessing}
            />

            <DualViewer
                imagePreviewUrl={imagePreviewUrl}
                extractedText={extractedText}
                isProcessing={isProcessing}
                progress={progress}
                onTextChange={setExtractedText}
            />
        </div>
    );
}
