import { defineConfig, Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'node:fs'
import path from 'node:path'

function localZipDownloadPlugin(): Plugin {
  return {
    name: 'local-zip-download',
    configureServer(server) {
      server.middlewares.use('/download/meridian-atlas-github.zip', (_req, res, next) => {
        const zipPath = path.resolve(__dirname, '../meridian-atlas-github.zip')
        if (!fs.existsSync(zipPath)) {
          next()
          return
        }
        const stat = fs.statSync(zipPath)
        res.setHeader('Content-Type', 'application/zip')
        res.setHeader(
          'Content-Disposition',
          'attachment; filename="meridian-atlas-github.zip"'
        )
        res.setHeader('Content-Length', String(stat.size))
        fs.createReadStream(zipPath).pipe(res)
      })
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), localZipDownloadPlugin()],
  server: {
    port: 5173,
    host: true,
  },
})
