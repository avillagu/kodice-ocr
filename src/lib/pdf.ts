export async function convertPdfToImage(file: File): Promise<string> {
    // Dynamic import to avoid SSR errors ('DOMMatrix is not defined', etc.)
    const pdfjsLib = await import('pdfjs-dist');

    // Configurar el worker para pdfjs-dist. 
    // Usamos el CDN para evitar problemas de configuración de webpack en Next.js
    if (!pdfjsLib.GlobalWorkerOptions.workerSrc) {
        pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;
    }

    const arrayBuffer = await file.arrayBuffer();

    // Cargar el documento PDF
    const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
    const pdf = await loadingTask.promise;

    // Obtener la primera página
    const page = await pdf.getPage(1);

    // Configurar la escala (2.0 para mejor calidad y mejor reconocimiento OCR)
    const viewport = page.getViewport({ scale: 2.0 });

    // Preparar el canvas
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');

    if (!context) {
        throw new Error('No se pudo crear el contexto 2d del canvas');
    }

    canvas.height = viewport.height;
    canvas.width = viewport.width;

    // Renderizar la página PDF en el canvas
    const renderContext: any = {
        canvasContext: context,
        viewport: viewport,
    };

    await page.render(renderContext).promise;

    // Retornar la imagen como Data URL en formato JPEG
    return canvas.toDataURL('image/jpeg', 0.9);
}
