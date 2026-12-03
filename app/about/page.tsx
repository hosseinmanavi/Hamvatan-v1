import { ArrowLeft, ArrowRight, Compass, Link } from "lucide-react";

export default function about() {
    return (
        <main id="main-content">
            <section className="border-b border-border bg-card"><div className="container-site flex flex-col gap-6 py-14 md:py-20"><Link href="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"><ArrowRight size={16} /> صفحه اصلی</Link><span className="section-eyebrow">کنار هم، برای آبادانی ایران</span><h1 className="text-balance text-3xl font-black leading-relaxed md:text-5xl">درباره هم‌وطن<span className="text-primary">.</span></h1><p className="max-w-2xl text-base leading-8 text-muted-foreground md:text-lg md:leading-9">هم‌وطن از یک باور ساده آغاز می‌شود: برای هر نیاز واقعی، می‌توان با هم راهی پیدا کرد</p></div></section>
            <section className="container-site py-14 md:py-20"><div className="flex min-h-80 flex-col items-start justify-center gap-5 rounded-[2rem] border border-border bg-card p-8 md:p-14"><span className="flex size-16 items-center justify-center rounded-2xl bg-muted text-primary"><Compass size={28} /></span><h2 className="text-xl font-black leading-relaxed md:text-2xl">از دیدن یک نیاز تا ساختن یک راه‌حل</h2><p className="max-w-2xl leading-8 text-muted-foreground">هم‌وطن در حال ساخت بستری است که نیازهای مردم را به پروژه‌های اجرایی و فراخوان‌های تخصصی پیوند دهد. گروه‌ها، داوطلبان و متخصصان می‌توانند در آینده در یک مسیر شفاف برای حل مسائل محلی همراه شوند</p><Link href="/about" className="flex items-center gap-2 pt-2 text-sm font-bold text-primary">درباره مسیر هم‌وطن <ArrowLeft size={16} /></Link></div></section>
        </main>
    )
}