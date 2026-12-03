
import Link from 'next/link'
import {
  Handshake,
  HeartHandshake,
  Users,
  Lightbulb,
  ArrowRight,
} from 'lucide-react'
import CooperationForm from '@/components/public/cooperation-form'

export default function CooperationPage() {
  return (
    <main className="container-site py-10 md:py-16">

      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-primary"
      >
        <ArrowRight size={17} />
        بازگشت به صفحه اصلی
      </Link>

      <section className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">

        <div className="bg-gradient-to-l from-primary/15 via-primary/5 to-transparent p-6 md:p-12">
          <div className="mx-auto max-w-3xl text-center">

            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Handshake size={34} />
            </div>

            <h1 className="text-2xl font-black text-secondary md:text-4xl">
              درخواست همکاری با ایران به توان مردم
            </h1>

            <p className="mt-5 text-sm leading-8 text-muted-foreground md:text-base">
              اگر علاقه‌مند به مشارکت در فعالیت‌های مردمی، اجتماعی و
              توسعه‌ای هستید، خوشحال می‌شویم بیشتر با شما آشنا شویم.
              اطلاعات خود را در فرم زیر ثبت کنید تا درخواست شما بررسی شود.
            </p>

          </div>
        </div>

        <div className="grid gap-8 p-5 md:grid-cols-[0.8fr_1.2fr] md:p-10">

          <aside className="space-y-5">

            <div className="rounded-2xl bg-primary/5 p-5">
              <h2 className="font-black text-secondary">
                چرا با ما همکاری کنید؟
              </h2>

              <div className="mt-5 space-y-5">

                <div className="flex items-start gap-3">
                  <HeartHandshake className="shrink-0 text-primary" />
                  <div>
                    <p className="font-bold text-secondary">
                      مشارکت اجتماعی
                    </p>
                    <p className="mt-1 text-sm leading-7 text-muted-foreground">
                      همراهی در فعالیت‌هایی با هدف کمک به جامعه
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Users className="shrink-0 text-primary" />
                  <div>
                    <p className="font-bold text-secondary">
                      ارتباط و همکاری
                    </p>
                    <p className="mt-1 text-sm leading-7 text-muted-foreground">
                      همکاری با افراد و گروه‌های دغدغه‌مند
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Lightbulb className="shrink-0 text-primary" />
                  <div>
                    <p className="font-bold text-secondary">
                      ارائه ایده و تخصص
                    </p>
                    <p className="mt-1 text-sm leading-7 text-muted-foreground">
                      استفاده از توانایی‌ها و پیشنهادهای شما
                    </p>
                  </div>
                </div>

              </div>
            </div>

            <div className="rounded-2xl border border-border p-5">
              <p className="text-sm font-bold text-secondary">
                پس از ارسال درخواست چه اتفاقی می‌افتد؟
              </p>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                درخواست شما در سامانه ثبت می‌شود و پس از بررسی توسط
                تیم مربوطه، در صورت نیاز با شما تماس خواهیم گرفت.
              </p>
            </div>

          </aside>

          <div>
            <CooperationForm />
          </div>

        </div>
      </section>
    </main>
  )
}
