import { defineConfig } from 'vite'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import careersHandler from './api/careers.js'
import contactHandler from './api/contact.js'
import { applyRouteMetadata } from './route-metadata.js'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), {
    name: 'careers-api-dev',
    transformIndexHtml(html, context) {
      return applyRouteMetadata(html, context.path)
    },
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.method === 'GET' && req.url) {
          const requestUrl = new URL(req.url, 'http://localhost')
          const entryPages = {
            '/about': '/about.html',
            '/about-us': '/about.html',
            '/services': '/services.html',
            '/our-projects': '/projects.html',
            '/portfolio': '/projects.html',
            '/case-studies': '/case-studies.html',
            '/careers': '/careers.html',
            '/blog': '/blog.html',
            '/contact': '/contact.html',
            '/contact-us': '/contact.html',
          }
          const entryPage = entryPages[requestUrl.pathname]
          if (entryPage) req.url = `${entryPage}${requestUrl.search}`
        }
        next()
      })
      server.middlewares.use('/api/contact', (req, res, next) => {
        if (req.method !== 'POST') return next()
        contactHandler(req, res)
      })
      server.middlewares.use('/api/careers', (req, res, next) => {
        if (req.method !== 'POST') return next()
        careersHandler(req, res)
      })
    },
  }],
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'index.html'),
        about: path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'about.html'),
        services: path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'services.html'),
        projects: path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'projects.html'),
        caseStudies: path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'case-studies.html'),
        careers: path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'careers.html'),
        blog: path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'blog.html'),
        contact: path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'contact.html'),
      },
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) {
            return 'three';
          }
          if (id.includes('node_modules/gsap')) {
            return 'gsap';
          }
        },
      },
    },
  },
})
