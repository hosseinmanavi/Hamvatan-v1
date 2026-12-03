import MyMap from "@/components/public/mapbox";
import { ArrowRight, Link } from "lucide-react";

export default function map() {

    return (
        <main id="main-content">
            <section className="border-b border-border bg-card"><div className="container-site flex flex-col gap-6 py-14 md:py-20"><Link href="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"><ArrowRight size={16} /> صفحه اصلی</Link><span className="section-eyebrow">نگاهی به محله‌ها</span><h1 className="text-balance text-3xl font-black leading-relaxed md:text-5xl">نقشه هم‌وطن<span className="text-primary">.</span></h1><p className="max-w-2xl text-base leading-8 text-muted-foreground md:text-lg md:leading-9"> می‌توانید پروژه‌ها و فراخوان‌های منتشرشده را روی نقشه ببینید </p></div>
              <article className="map-preview flex min-h-64 m-9 flex-col gap-6 overflow-hidden rounded-2xl shadow-2xl border border-border p-5 text-secondary">
            
                      <div className="flex items-center justify-between gap-4">
                        <h2 className="text-lg font-black md:text-xl">
                          نقشه پروژه‌ها و نیازها
                        </h2>
            
                        {/* <Link
                          href="/map"
                          className="shrink-0 rounded-xl bg-secondary px-4 py-2 text-sm font-bold text-secondary-foreground hover:bg-primary"
                        >
                          مشاهده نقشه
                        </Link> */}
                      </div>
            
                      <div className="flex-1 overflow-hidden rounded-xl m-9">
                        <MyMap />
                      </div>
            
                    </article>
            </section>

        </main>
    )
}