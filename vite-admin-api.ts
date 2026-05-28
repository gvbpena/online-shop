import fs from 'node:fs'
import path from 'node:path'
import type { Plugin } from 'vite'

const PRODUCTS_PATH = path.resolve('src/data/products.json')

export function adminApiPlugin(): Plugin {
  return {
    name: 'admin-api',
    configureServer(server) {
      server.middlewares.use('/api/products', (req, res, next) => {
        if (req.method === 'GET') {
          try {
            const data = fs.readFileSync(PRODUCTS_PATH, 'utf-8')
            res.setHeader('Content-Type', 'application/json')
            res.statusCode = 200
            res.end(data)
          } catch {
            res.statusCode = 500
            res.end(JSON.stringify({ error: 'Failed to read products.json' }))
          }
          return
        }

        if (req.method === 'PUT') {
          const chunks: Buffer[] = []
          req.on('data', (chunk: Buffer) => chunks.push(chunk))
          req.on('end', () => {
            try {
              const body = Buffer.concat(chunks).toString('utf-8')
              const parsed = JSON.parse(body)
              if (!Array.isArray(parsed)) {
                res.statusCode = 400
                res.end(JSON.stringify({ error: 'Expected a JSON array' }))
                return
              }
              fs.writeFileSync(
                PRODUCTS_PATH,
                `${JSON.stringify(parsed, null, 2)}\n`,
                'utf-8',
              )
              res.setHeader('Content-Type', 'application/json')
              res.statusCode = 200
              res.end(JSON.stringify({ ok: true, count: parsed.length }))
            } catch {
              res.statusCode = 400
              res.end(JSON.stringify({ error: 'Invalid JSON body' }))
            }
          })
          return
        }

        next()
      })
    },
  }
}
