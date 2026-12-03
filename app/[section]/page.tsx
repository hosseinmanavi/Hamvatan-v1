import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, Compass } from 'lucide-react'

type Section = { title: string; eyebrow: string; description: string; heading: string; detail: string }

const sections: Record<string, Section> = {
  projects: { title: 'پروژه‌های مردمی', eyebrow: 'از نیاز تا اقدام', description: 'هر پروژه می‌تواند پاسخی به یک نیاز واقعی در یک محله باشد.', heading: 'پروژه‌ها در حال آماده‌سازی هستند', detail: 'نمایش پروژه‌های تأییدشده پس از راه‌اندازی بخش داده فعال خواهد شد. در این مرحله اطلاعات نمونه نمایش داده نمی‌شود.' },
  opportunities: { title: 'فراخوان‌های تخصصی', eyebrow: 'مهارت شما، گره‌گشای یک نیاز', description: 'اینجا قرار است مهارت‌ها و زمان شما به نیازهای مشخص پروژه‌ها متصل شوند.', heading: 'فراخوان‌ها در حال آماده‌سازی هستند', detail: 'فراخوان‌ها و ظرفیت واقعی آن‌ها پس از راه‌اندازی سامانه منتشر می‌شوند. هنوز امکان ثبت درخواست مشارکت وجود ندارد.' },
  groups: { title: 'گروه‌های مردمی', eyebrow: 'همراهی نزدیک‌تر، اثر عمیق‌تر', description: 'گروه‌های محلی می‌توانند نیازها را به اقدام و همراهی را به نتیجه تبدیل کنند.', heading: 'معرفی گروه‌ها در حال آماده‌سازی است', detail: 'پس از راه‌اندازی و تأیید گروه‌ها، اطلاعات عمومی آن‌ها در این بخش نمایش داده می‌شود.' },
  stories: { title: 'روایت‌های هم‌وطن', eyebrow: 'داستان آدم‌ها و محله‌ها', description: 'روایت مسیر همدلی، تلاش و تغییر؛ از زبان کسانی که آن را زندگی می‌کنند.', heading: 'روایت‌ها در حال آماده‌سازی هستند', detail: 'روایت‌های بررسی و تأییدشده پس از راه‌اندازی بخش محتوا منتشر می‌شوند.' },
  map: { title: 'نقشه هم‌وطن', eyebrow: 'نگاهی به محله‌ها', description: 'در آینده می‌توانید پروژه‌ها و فراخوان‌های منتشرشده را روی نقشه ببینید.', heading: 'نقشه در حال آماده‌سازی است', detail: 'موقعیت‌ها فقط پس از اتصال داده واقعی و با رعایت حریم خصوصی نمایش داده خواهند شد؛ از مختصات ساختگی استفاده نمی‌شود.' },
  about: { title: 'درباره هم‌وطن', eyebrow: 'کنار هم، برای آبادانی ایران', description: 'هم‌وطن از یک باور ساده آغاز می‌شود: برای هر نیاز واقعی، می‌توان با هم راهی پیدا کرد.', heading: 'از دیدن یک نیاز تا ساختن یک راه‌حل', detail: 'هم‌وطن در حال ساخت بستری است که نیازهای مردم را به پروژه‌های اجرایی و فراخوان‌های تخصصی پیوند دهد. گروه‌ها، داوطلبان و متخصصان می‌توانند در آینده در یک مسیر شفاف برای حل مسائل محلی همراه شوند.' },
  contact: { title: 'ارتباط با ما', eyebrow: 'گفت‌وگو، آغاز همراهی', description: 'شنیدن پیشنهادها و پرسش‌های شما بخشی از مسیر ساخت هم‌وطن است.', heading: 'راه‌های ارتباطی در حال آماده‌سازی هستند', detail: 'اطلاعات تماس و امکان ارسال پیام پس از راه‌اندازی بخش پشتیبانی در این صفحه قرار می‌گیرند.' },
  privacy: { title: 'حریم خصوصی', eyebrow: 'اعتماد، پایه همراهی', description: 'حفظ اطلاعات شخصی و موقعیت افراد از اصول طراحی هم‌وطن است.', heading: 'سیاست حریم خصوصی در حال تدوین است', detail: 'پیش از راه‌اندازی ثبت‌نام و دریافت اطلاعات، سیاست نهایی حفظ داده‌ها و راه‌های پیگیری در این صفحه منتشر خواهد شد.' },
  terms: { title: 'شرایط استفاده', eyebrow: 'برای یک همراهی روشن', description: 'قواعد مشارکت باید شفاف و قابل فهم باشند.', heading: 'شرایط استفاده در حال تدوین است', detail: 'شرایط نهایی استفاده از سامانه پیش از راه‌اندازی خدمات در این صفحه منتشر خواهد شد.' },
}

export function generateStaticParams() { return Object.keys(sections).map((section) => ({ section })) }
export async function generateMetadata({ params }: { params: Promise<{ section: string }> }): Promise<Metadata> { const { section } = await params; return { title: Object.hasOwn(sections, section) ? sections[section].title : 'صفحه پیدا نشد' } }

export default async function PublicSection({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params
  if (!Object.hasOwn(sections, section)) notFound()
  const content = sections[section]
  return (
    <main id="main-content">
      <section className="border-b border-border bg-card"><div className="container-site flex flex-col gap-6 py-14 md:py-20"><Link href="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"><ArrowRight size={16} /> صفحه اصلی</Link><span className="section-eyebrow">{content.eyebrow}</span><h1 className="text-balance text-3xl font-black leading-relaxed md:text-5xl">{content.title}<span className="text-primary">.</span></h1><p className="max-w-2xl text-base leading-8 text-muted-foreground md:text-lg md:leading-9">{content.description}</p></div></section>
      <section className="container-site py-14 md:py-20"><div className="flex min-h-80 flex-col items-start justify-center gap-5 rounded-[2rem] border border-border bg-card p-8 md:p-14"><span className="flex size-16 items-center justify-center rounded-2xl bg-muted text-primary"><Compass size={28} /></span><h2 className="text-xl font-black leading-relaxed md:text-2xl">{content.heading}</h2><p className="max-w-2xl leading-8 text-muted-foreground">{content.detail}</p><Link href="/about" className="flex items-center gap-2 pt-2 text-sm font-bold text-primary">درباره مسیر هم‌وطن <ArrowLeft size={16} /></Link></div></section>
    </main>
  )
}
