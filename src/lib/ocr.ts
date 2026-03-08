import { createWorker } from 'tesseract.js';

export async function extractTextFromImage(
    imageSource: string | File | Blob,
    language: 'eng' | 'spa',
    onProgress?: (progress: number) => void
): Promise<string> {
    const worker = await createWorker(language, 1, {
        logger: m => {
            if (m.status === 'recognizing text' && onProgress) {
                onProgress(m.progress);
            }
        }
    });

    try {
        const { data: { text } } = await worker.recognize(imageSource);
        return text;
    } finally {
        await worker.terminate();
    }
}
