import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// https://vitejs.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  build: isSsrBuild
    ? undefined
    : {
        rolldownOptions: {
          output: {
            strictExecutionOrder: true,
            codeSplitting: {
              groups: [
                {
                  name: 'react-vendor',
                  test: /[\\/]node_modules[\\/](?:react|react-dom|react-router|react-router-dom|scheduler)[\\/]/,
                  priority: 40,
                },
                {
                  name: 'motion-vendor',
                  test: /[\\/]node_modules[\\/](?:framer-motion|motion-dom|motion-utils)[\\/]/,
                  priority: 30,
                },
                {
                  name: 'three-vendor',
                  test: /[\\/]node_modules[\\/](?:three|@react-three|postprocessing|three-stdlib|troika-[^\\/]+)[\\/]/,
                  includeDependenciesRecursively: false,
                  priority: 10,
                },
              ],
            },
          },
        },
      },
}));
