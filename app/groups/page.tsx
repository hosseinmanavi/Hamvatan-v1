import { ArrowLeft, ArrowRight, Compass, Link } from "lucide-react";

export default function groups() {
    return (
        <main id="main-content">
      <section className="border-b border-border bg-card"><div className="container-site flex flex-col gap-6 py-14 md:py-20"><Link href="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"><ArrowRight size={16} /> صفحه اصلی</Link><span className="section-eyebrow"> همراهی نزدیک‌تر، اثر عمیق‌تر </span><h1 className="text-balance text-3xl font-black leading-relaxed md:text-5xl">گروه‌های مردمی<span className="text-primary">.</span></h1><p className="max-w-2xl text-base leading-8 text-muted-foreground md:text-lg md:leading-9">گروه‌های محلی می‌توانند نیازها را به اقدام و همراهی را به نتیجه تبدیل کنند</p></div></section>
      
    </main>
    )
}