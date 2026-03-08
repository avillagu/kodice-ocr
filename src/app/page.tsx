import OCRScanner from '@/components/OCRScanner';

export default function Home() {
  return (
    <main className="min-h-screen p-4 sm:p-8 md:p-12 flex flex-col items-center">
      <header className="w-full max-w-6xl mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
            Kodice<span className="text-brand-600 dark:text-brand-500">OCR</span>
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Extrae texto de imágenes y documentos de forma privada.
          </p>
        </div>
      </header>

      <div className="w-full max-w-6xl flex-1 flex flex-col">
        <OCRScanner />
      </div>

      <footer className="w-full max-w-6xl mt-12 py-6 border-t border-gray-200 dark:border-zinc-800 text-center text-sm text-gray-500 dark:text-gray-400">
        <p>Procesamiento 100% en tu navegador. Tus archivos nunca son enviados a servidores de terceros.</p>
      </footer>
    </main>
  );
}
