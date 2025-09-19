// @ts-nocheck
// Register MSW only on client in dev
export default defineNuxtPlugin(async () => {
  if (process.server) return
  if (process.env.NODE_ENV !== 'development') return

  const { worker } = await import('../../mocks/browser')
  if (!worker) return
  await worker.start({ serviceWorker: { url: '/mockServiceWorker.js' } })
}) 