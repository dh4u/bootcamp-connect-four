import { createServer } from 'node:http'
import { fileURLToPath } from 'node:url'
import sirv from 'sirv'

const directory = fileURLToPath(new URL('./dist/', import.meta.url))
const port = Number(process.env.PORT || 3000)
const server = createServer(sirv(directory, { single: true }))

server.listen(port, '0.0.0.0', () => {
  console.log(`Connect Four listening on port ${port}`)
})
