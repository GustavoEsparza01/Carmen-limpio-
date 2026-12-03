// Configura la compilación de Vite para el panel React y la lectura de variables de entorno
// desde la raíz del proyecto.

import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // Un solo .env en la raíz del monorepo para la app y el panel.
  envDir: '../..',
  plugins: [react()],
  server: { port: 5173 },
});
