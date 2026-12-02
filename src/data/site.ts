// Seed content taken from the approved SketchXFlow design.
// Stands in for the Supabase tables until the backend is wired up.

const img = (file: string) => `/images/${file}`

export type Distance = 3 | 5

export interface EventSummary {
  batch: number
  title: string
  date: string // ISO date
  startTime: string // "07:00"
  meetingPoint: string
  distances: Distance[]
  feeInr: number
  cover: string
  registered: number
  maxRunners: number | null
  runners?: number
}

export interface Photo {
  src: string
  caption: string
  alt: string
}

export const tagline = 'Early miles. Good people. Every run starts at 7.'

export const heroPhotos: Photo[] = [
  { src: img('07544960aa11cf645f00bd89.png'), caption: '', alt: '' },
  { src: img('07f72997d58018938e531b8d.jpg'), caption: '', alt: '' },
]

export const homeCarousel: Photo[] = [
  {
    src: img('efca49540dd0a2502c001718.jpg'),
    caption: 'Harbour Promenade',
    alt: 'Runners moving along the harbour promenade at sunrise',
  },
  {
    src: img('2d37d0507222990d4f3c1c9c.jpg'),
    caption: 'Dawn gathering · City Stadium',
    alt: 'Runners gathering at dawn near the harbour',
  },
  {
    src: img('99f3957ecbcd08f1c4a8c44c.png'),
    caption: 'Pace group · Harbour road',
    alt: 'Runners pacing together along the harbour road',
  },
]

export const nextEvent: EventSummary = {
  batch: 4,
  title: 'Harbour Sunrise Run',
  date: '2026-12-14',
  startTime: '07:00',
  meetingPoint: 'Gate 2, City Stadium',
  distances: [5, 3],
  feeInr: 299,
  cover: img('66a784c187cf92d0e09e018a.jpg'),
  registered: 42,
  maxRunners: 60,
}

export const eventFacts = [
  { title: 'Sharp 7:00 AM', detail: 'Warm-up starts 6:45 AM' },
  { title: 'Harbour Loop', detail: 'Flat, paced, hydration' },
  { title: 'Verified Entry', detail: 'UPI proof & instant check' },
]

export const previousEvents: EventSummary[] = [
  {
    batch: 3,
    title: 'Sunrise Lake Loop',
    date: '2026-11-16',
    startTime: '07:00',
    meetingPoint: 'Lake Gate',
    distances: [5, 3],
    feeInr: 299,
    cover: img('bfc89e17a3bc00e182ea01c03aa0761e96322162.png'),
    registered: 64,
    maxRunners: null,
    runners: 64,
  },
  {
    batch: 2,
    title: 'Beach Road 5K',
    date: '2026-10-19',
    startTime: '07:00',
    meetingPoint: 'Beach Road',
    distances: [5],
    feeInr: 249,
    cover: img('5026c63e9e9c76282f7e441d.jpg'),
    registered: 48,
    maxRunners: null,
    runners: 48,
  },
  {
    batch: 1,
    title: 'First Light Run',
    date: '2026-09-21',
    startTime: '07:00',
    meetingPoint: 'Promenade',
    distances: [3],
    feeInr: 199,
    cover: img('acc59d70033b7466531fa9cf.jpg'),
    registered: 31,
    maxRunners: null,
    runners: 31,
  },
]

export const loginPhotos: Photo[] = [
  { src: img('02d2df71311916713602721a.png'), caption: '', alt: '' },
  { src: img('de17cd72b874f1261cc0f927.jpg'), caption: '', alt: '' },
]

export const signupPhotos: Photo[] = [
  { src: img('fcfab85619b00471afed42ff.jpg'), caption: '', alt: '' },
  { src: img('de17cd72b874f1261cc0f927.jpg'), caption: '', alt: '' },
]

export const clubStats = { runners: 320, runs: 24, km: 4180 }

export const batchLabel = (n: number) => String(n).padStart(2, '0')

export const formatDay = (iso: string) =>
  new Date(`${iso}T00:00:00`)
    .toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short' })
    .replace(',', '')
    .toUpperCase()

export const formatLongDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
