import { ArrowLeft, Flag, Megaphone, Settings, UserRoundPlus, UsersRound } from 'lucide-react'

const steps = [
  { icon: Megaphone, title: 'ثبت نیاز', body: 'مشکل یا نیاز محله خود را به ما اطلاع دهید' },
  { icon: Settings, title: 'تبدیل به پروژه', body: 'نیاز تأییدشده به پروژه اجرایی تبدیل می‌شود' },
  { icon: UsersRound, title: 'انتشار فراخوان', body: 'برای هر پروژه، فراخوان تخصصی منتشر می‌شود' },
  { icon: UserRoundPlus, title: 'جذب نیرو', body: 'افراد متخصص و داوطلب برای مشارکت اعلام آمادگی می‌کنند' },
  { icon: Flag, title: 'اجرای پروژه', body: 'با هم، برای ساختن آینده‌ای بهتر' },
]

export function HowItWorks() {
  return (
    <section className="container-site relative z-10 -mt-5">
      <div className="rounded-2xl border border-border bg-card p-4 shadow-lg shadow-secondary/10 sm:p-5">
        <div className="rounded-2xl border border-border px-5 py-5 md:px-8">
          <div className="flex flex-col gap-1 text-right"><h2 className="text-xl font-black text-secondary md:text-2xl">چرخه مشارکت در هم‌وطن</h2><p className="text-sm font-bold text-foreground">از یک نیاز واقعی تا یک تغییر مثبت در جامعه</p></div>
          <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 lg:grid-cols-5">
            {steps.map(({ icon: Icon, title, body }, index) => <article key={title} className="relative flex flex-col items-center gap-2 text-center"><span className="flex size-16 items-center justify-center rounded-full bg-muted text-primary"><Icon size={28} strokeWidth={2.2} /></span>{index < steps.length - 1 && <ArrowLeft size={26} className="absolute left-0 top-5 hidden text-primary lg:block" aria-hidden="true" />}<h3 className="text-lg font-black text-secondary">{title}</h3><p className="max-w-48 text-sm leading-7 text-muted-foreground">{body}</p></article>)}
          </div>
        </div>
      </div>
    </section>
  )
}
