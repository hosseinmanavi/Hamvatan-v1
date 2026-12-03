import { ArrowLeft, ArrowRight, Compass, Link } from "lucide-react";
import { Content } from "next/font/google";

export default function Projects() {


    return (
        <main id="main-content">
            <section className="border-b border-border bg-card"><div className="container-site flex flex-col gap-6 py-14 md:py-20"><Link href="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"> صفحه اصلی  <ArrowRight size={16} /> </Link><span className="section-eyebrow">از نیاز تا اقدام</span><h1 className="text-balance text-3xl font-black leading-relaxed md:text-5xl">پروژه‌های مردمی<span className="text-primary">.</span></h1></div></section>

        </main>
    )
}