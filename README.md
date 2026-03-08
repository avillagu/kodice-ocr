# Kodice OCR

Herramienta web minimalista para la extracción de texto (OCR) desde imágenes y archivos PDF, procesando todo el contenido de lado del cliente para máxima privacidad. Creado con **Next.js**, **Tailwind CSS**, y **Tesseract.js**.

## Características Principales
- **Procesamiento de Privacidad Total:** Todo el reconocimiento óptico de caracteres (OCR) sucede en tu propio navegador. Ninguna imagen o PDF subido es enviado a servidores externos.
- **Visor Dual:** Compara el documento original junto al texto extraído en tiempo real.
- **Arrastrar y Soltar:** Interfaz fluida y rápida para cargar archivos.
- **Soporte de Idiomas:** Extrae texto en Español o Inglés seleccionándolo desde la interfaz.
- **Herramientas de Exportación:** Copia al portapapeles con un clic o descarga el texto como un archivo `.txt`.
- **Modo Oscuro:** Diseño pensado para reducir la fatiga visual.

## Requisitos Previos

Asegúrate de tener instalados:
- [Node.js](https://nodejs.org/) (versión 18 o superior recomendada)
- Un administrador de paquetes como `npm`, `yarn` o `pnpm`.

## Instalación y Ejecución Local

Sigue estos pasos para arrancar el proyecto en tu entorno local:

1. **Clonar el repositorio** (o navegar a la carpeta del proyecto si ya lo tienes):
   ```bash
   cd kodice-ocr
   ```

2. **Instalar las dependencias:**
   Ejecuta el siguiente comando para instalar todos los paquetes necesarios. *Nota: La carpeta `node_modules` será generada localmente pero no estará versionada.*
   ```bash
   npm install
   ```

3. **Iniciar el Servidor de Desarrollo:**
   ```bash
   npm run dev
   ```
   Esto levantará un servidor local en modo desarrollo. Tu terminal indicará una ruta, usualmente `http://localhost:3000`.

4. **Probar la Aplicación:**
   Abre tu navegador, entra a `http://localhost:3000` y empieza a arrastrar archivos para probar el OCR.

## Despliegue en Producción

El proyecto está listo para ser desplegado de forma estática o a través de proveedores como [Vercel](https://vercel.com/) (creadores de Next.js), que es la opción recomendada porque requiere configuración cero.

Si quieres generar los archivos estáticos o probar la build productiva manualmente:

1. **Construir el proyecto:**
   ```bash
   npm run build
   ```
2. **Iniciar la aplicación compilada:**
   ```bash
   npm run start
   ```

## Tecnologías Utilizadas
- **[Next.js](https://nextjs.org/)**: Framework de React (App Router).
- **[Tailwind CSS](https://tailwindcss.com/)**: Estilización utilitaria para la interfaz.
- **[Tesseract.js](https://tesseract.projectnaptha.com/)**: Motor de reconocimiento óptico puro en JavaScript/WebAssembly.
- **[PDF.js (pdfjs-dist)](https://mozilla.github.io/pdf.js/)**: Lectura e interpretación de PDFs dentro del navegador.
- **[Lucide React](https://lucide.dev/)**: Iconografía limpia.

*Desarrollado según las especificaciones del MVP Kodice OCR.*
