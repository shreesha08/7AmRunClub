import { Footer, Nav } from '../components/SiteChrome'
import { PageHeaderBand } from '../components/ui'

/** Temporary page for screens not built yet; keeps nav, header band and footer in place. */
export default function Placeholder({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <>
      <Nav />
      <main>
        <PageHeaderBand eyebrow={eyebrow} title={title} description={description} />
        <section className="container-site py-28">
          <p className="text-[17px] text-muted">This screen is next in the build order.</p>
        </section>
      </main>
      <Footer />
    </>
  )
}
