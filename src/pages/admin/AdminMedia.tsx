import { useRef, useState, type DragEvent } from 'react'
import { AdminNav, Footer } from '../../components/SiteChrome'
import { Button, PageHeaderBand, cx } from '../../components/ui'
import { batchLabel, mediaLibrary, nextEvent, previousEvents } from '../../data/site'

type Item = (typeof mediaLibrary)[number]
type Place = 'home' | 'galleryCarousel' | 'gallery'
type Filter = Place | 'all'

const places: { key: Place; label: string }[] = [
  { key: 'home', label: 'Home carousel' },
  { key: 'galleryCarousel', label: 'Gallery carousel' },
  { key: 'gallery', label: 'Gallery' },
]

/** Resize in the browser to max 2000px on the long edge, saved as WebP (~80%). */
async function compress(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, 2000 / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, 'image/webp', 0.8))
  return URL.createObjectURL(blob ?? file)
}

export default function AdminMedia() {
  const [items, setItems] = useState<Item[]>(mediaLibrary)
  const [filter, setFilter] = useState<Filter>('home')
  const [pending, setPending] = useState<File[]>([])
  const [batch, setBatch] = useState<Record<Place, boolean>>({ home: false, galleryCarousel: false, gallery: true })
  const [uploading, setUploading] = useState(false)
  const [drag, setDrag] = useState(false)
  const [confirm, setConfirm] = useState<Item | null>(null)
  const dragId = useRef<number | null>(null)
  const input = useRef<HTMLInputElement>(null)

  const add = (files: FileList | null) => {
    if (!files) return
    setPending((p) => [...p, ...Array.from(files).filter((f) => f.type.startsWith('image/'))].slice(0, 30))
  }
  async function upload() {
    if (!pending.length || !Object.values(batch).some(Boolean)) return
    setUploading(true)
    const urls = await Promise.all(pending.map(compress))
    // supabase: upload each WebP to the public-media bucket, then insert rows into photos
    const next = urls.map((src, i) => ({ id: Date.now() + i, src, caption: pending[i].name.replace(/\.[^.]+$/, ''), ...batch }))
    setItems((it) => [...next, ...it])
    setPending([])
    setUploading(false)
  }
  const toggle = (id: number, key: Place) => setItems((it) => it.map((x) => (x.id === id ? { ...x, [key]: !x[key] } : x)))

  const shown = filter === 'all' ? items : items.filter((x) => x[filter])
  const canReorder = filter === 'home' || filter === 'galleryCarousel'

  function onDrop(target: Item) {
    const from = dragId.current
    dragId.current = null
    if (from === null || from === target.id) return
    setItems((it) => {
      const list = [...it]
      const a = list.findIndex((x) => x.id === from)
      const [moved] = list.splice(a, 1)
      list.splice(list.findIndex((x) => x.id === target.id), 0, moved)
      return list
    })
  }

  return (
    <>
      <AdminNav />
      <main>
        <PageHeaderBand
          eyebrow={`${nextEvent.title} — Batch ${batchLabel(nextEvent.batch)}`}
          title="Photo Upload"
          description="Choose what appears on the Home carousel, the Gallery carousel and the Gallery."
          aside={<span className="font-display text-[120px] font-semibold leading-none text-numeral">{batchLabel(nextEvent.batch)}</span>}
        />
        <section className="bg-band pb-28">
          <div className="container-site space-y-6">
            {/* Upload panel */}
            <div className="rounded-2xl bg-page p-10">
              <button
                type="button"
                onClick={() => input.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault()
                  setDrag(true)
                }}
                onDragLeave={() => setDrag(false)}
                onDrop={(e: DragEvent) => {
                  e.preventDefault()
                  setDrag(false)
                  add(e.dataTransfer.files)
                }}
                className={cx(
                  'flex h-44 w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed transition-colors',
                  drag ? 'border-ink bg-band' : 'border-faint hover:border-ink',
                )}
              >
                <span className="text-[15px]">↑ Drag photos here or browse</span>
                <span className="text-xs text-faint">Up to 30 at once · JPG, PNG, WebP, HEIC · resized to 2000px WebP in your browser</span>
              </button>
              <input ref={input} type="file" multiple accept="image/*" className="sr-only" onChange={(e) => add(e.target.files)} />

              {pending.length > 0 && (
                <div className="mt-6 grid grid-cols-8 gap-3">
                  {pending.map((f, i) => (
                    <div key={f.name + i} className="aspect-square overflow-hidden rounded-lg bg-band">
                      <img src={URL.createObjectURL(f)} alt={f.name} className="h-full w-full object-cover" />
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-6">
                <label className="flex items-center gap-3 text-sm">
                  Event
                  <select className="h-12 rounded-lg bg-band px-4 font-normal outline-none">
                    {[nextEvent, ...previousEvents].map((e) => (
                      <option key={e.batch}>{e.title} · Batch {batchLabel(e.batch)}</option>
                    ))}
                  </select>
                </label>
                {places.map((p) => (
                  <label key={p.key} className="flex cursor-pointer items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={batch[p.key]}
                      onChange={(e) => setBatch({ ...batch, [p.key]: e.target.checked })}
                      className="h-4 w-4 accent-[#2b2b2b]"
                    />
                    {p.label}
                  </label>
                ))}
                <Button
                  onClick={upload}
                  disabled={!pending.length || uploading || !Object.values(batch).some(Boolean)}
                  arrow={!uploading}
                  className="ml-auto"
                >
                  {uploading ? 'Uploading…' : pending.length ? `Upload ${pending.length} photo${pending.length > 1 ? 's' : ''}` : 'Upload photos'}
                </Button>
              </div>
            </div>

            {/* Library */}
            <div className="rounded-2xl bg-page p-10">
              <div className="flex items-center gap-2">
                {[...places, { key: 'all' as const, label: 'All' }].map((p) => (
                  <button
                    key={p.key}
                    type="button"
                    onClick={() => setFilter(p.key)}
                    className={cx(
                      'rounded-full border px-4 py-1.5 text-xs font-normal transition-colors',
                      filter === p.key ? 'border-ink bg-ink text-page' : 'border-line text-ink/80 hover:bg-pill',
                    )}
                  >
                    {p.label} ({p.key === 'all' ? items.length : items.filter((x) => x[p.key]).length})
                  </button>
                ))}
                {canReorder && <span className="ml-auto text-xs text-faint">Drag ⠿ to reorder this carousel</span>}
              </div>
              <div className="mt-6 grid grid-cols-6 gap-4">
                {shown.map((x) => (
                  <div
                    key={x.id}
                    draggable={canReorder}
                    onDragStart={() => (dragId.current = x.id)}
                    onDragOver={(e) => canReorder && e.preventDefault()}
                    onDrop={() => onDrop(x)}
                    className="group animate-rise"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-band">
                      <img src={x.src} alt={x.caption} className="h-full w-full object-cover" />
                      {canReorder && <span className="absolute left-2 top-2 cursor-grab rounded bg-page/90 px-1.5 text-xs">⠿</span>}
                      <button
                        type="button"
                        onClick={() => setConfirm(x)}
                        aria-label={`Delete ${x.caption}`}
                        className="absolute right-2 top-2 h-7 w-7 rounded-full bg-page/90 text-sm opacity-0 transition-opacity group-hover:opacity-100"
                      >
                        ✕
                      </button>
                    </div>
                    <p className="mt-2 truncate text-xs">{x.caption}</p>
                    <div className="mt-1 flex flex-wrap gap-x-3 text-[11px] text-muted">
                      {places.map((p) => (
                        <label key={p.key} className="flex cursor-pointer items-center gap-1">
                          <input type="checkbox" checked={x[p.key]} onChange={() => toggle(x.id, p.key)} className="h-3 w-3 accent-[#2b2b2b]" />
                          {p.key === 'home' ? 'Home' : p.key === 'galleryCarousel' ? 'G-carousel' : 'Gallery'}
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              {shown.length === 0 && <p className="py-10 text-center text-sm text-muted">No photos here yet.</p>}
            </div>
          </div>
        </section>
      </main>
      <Footer />

      {confirm && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/70" onClick={() => setConfirm(null)}>
          <div className="w-[420px] rounded-2xl bg-page p-8" onClick={(e) => e.stopPropagation()}>
            <img src={confirm.src} alt="" className="aspect-[4/3] w-full rounded-lg object-cover" />
            <h3 className="mt-5 text-2xl font-light">Delete this photo?</h3>
            <p className="mt-2 text-sm text-muted">It will be removed from the site and from storage. This can't be undone.</p>
            <div className="mt-6 flex gap-3">
              <Button
                onClick={() => {
                  setItems((it) => it.filter((x) => x.id !== confirm.id))
                  setConfirm(null)
                }}
              >
                Delete
              </Button>
              <Button variant="outline" onClick={() => setConfirm(null)}>
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
