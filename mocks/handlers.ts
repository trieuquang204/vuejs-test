import { http, HttpResponse } from 'msw'

// In-memory store
let items: Array<{ id: number; name: string; description: string }> = []
let nextId = 1

function paginate<T>(data: T[], page: number, pageSize: number) {
  const total = data.length
  const start = (page - 1) * pageSize
  const end = start + pageSize
  return { data: data.slice(start, end), total }
}

export const handlers = [
  // GET /api/items?q=&page=&pageSize=
  http.get('/api/items', ({ request }) => {
    const url = new URL(request.url)
    const q = (url.searchParams.get('q') || '').toLowerCase()
    const page = Number(url.searchParams.get('page') || '1')
    const pageSize = Number(url.searchParams.get('pageSize') || '10')

    const filtered = q
      ? items.filter(
          (it) => it.name.toLowerCase().includes(q) || it.description.toLowerCase().includes(q)
        )
      : items

    const { data, total } = paginate(filtered, page, pageSize)
    return HttpResponse.json({ data, total })
  }),

  // GET /api/items/:id
  http.get('/api/items/:id', ({ params }) => {
    const id = Number(params.id)
    const found = items.find(i => i.id === id)
    return found ? HttpResponse.json(found) : HttpResponse.json({ message: 'Not found' }, { status: 404 })
  }),

  // POST /api/items
  http.post('/api/items', async ({ request }) => {
    const body = (await request.json()) as { name: string; description?: string }
    const newItem = { id: nextId++, name: body.name, description: body.description || '' }
    items.unshift(newItem)
    return HttpResponse.json(newItem, { status: 201 })
  }),

  // PUT /api/items/:id
  http.put('/api/items/:id', async ({ params, request }) => {
    const id = Number(params.id)
    const body = (await request.json()) as { name?: string; description?: string }
    const idx = items.findIndex((i) => i.id === id)
    if (idx === -1) return HttpResponse.json({ message: 'Not found' }, { status: 404 })
    const current = items[idx]!
    items[idx] = { id: current.id, name: body.name ?? current.name, description: body.description ?? current.description }
    return HttpResponse.json(items[idx])
  }),

  // DELETE /api/items/:id
  http.delete('/api/items/:id', ({ params }) => {
    const id = Number(params.id)
    const before = items.length
    items = items.filter((i) => i.id !== id)
    const deleted = items.length !== before
    return deleted
      ? HttpResponse.json({ success: true })
      : HttpResponse.json({ message: 'Not found' }, { status: 404 })
  }),
] 