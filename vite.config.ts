import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from "path"

// https://vite.dev/config/
import Sitemap from 'vite-plugin-sitemap'

export default defineConfig({
  plugins: [
    react(),
    Sitemap({
      hostname: 'https://shivam-kumar-portfolio-lyart.vercel.app',
      generateRobotsTxt: false, // public/robots.txt is used as is
      dynamicRoutes: [
        '/about',
        '/skills',
        '/experience',
        '/projects',
        '/contact',
        '/projects/1',
        '/projects/2',
        '/projects/3',
        '/projects/4',
        '/projects/5',
        '/projects/6',
        '/about/topic/tech-blog-1',
        '/about/topic/research-ai-1',
        '/about/topic/tech-js-ecosystem'
      ]
    })
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
