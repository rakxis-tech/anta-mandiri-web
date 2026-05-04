import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { exec } from 'child_process'

function autoSyncImagesPlugin() {
  return {
    name: 'auto-sync-images',
    configureServer(server) {
      // Add the folder to the watcher
      server.watcher.add('public/images/products/**/*')
      
      // Listen for changes
      server.watcher.on('all', (event, filePath) => {
        // Only trigger on add, unlink, or change
        if (['add', 'unlink', 'change'].includes(event)) {
          // Normalize paths for cross-platform checking
          const normalizedPath = filePath.replace(/\\/g, '/');
          if (normalizedPath.includes('public/images/products/')) {
            console.log(`\n[Auto-Sync] Deteksi perubahan gambar: ${normalizedPath}`);
            exec('node sync-images.cjs', (err, stdout, stderr) => {
              if (err) {
                console.error('[Auto-Sync] Gagal update katalog:', stderr);
              } else {
                console.log('[Auto-Sync] Katalog produk berhasil di-update (products.json)!');
              }
            });
          }
        }
      });
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), autoSyncImagesPlugin()],
})
