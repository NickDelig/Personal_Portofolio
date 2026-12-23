import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'

const repository = process.env.GITHUB_REPOSITORY ?? ''
const [owner = '', name = ''] = repository.split('/')
const isUserSite = name.toLowerCase() === `${owner.toLowerCase()}.github.io`
const hasCustomDomain = existsSync(resolve(process.cwd(), 'public/CNAME'))
const base = hasCustomDomain || !repository || isUserSite ? '/' : `/${name}/`

export default defineConfig({
  plugins: [react()],
  base,
  build: { outDir: 'dist', sourcemap: false },
})
