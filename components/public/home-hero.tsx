
import Image from 'next/image'
import { BadgeCheck, FolderKanban, Handshake, MapPin, Search, UsersRound } from 'lucide-react'

const stats = [
  { icon: BadgeCheck, label: 'نیاز مردمی ثبت‌شده' },
  { icon: Handshake, label: 'گروه فعال' },
  { icon: FolderKanban, label: 'پروژه موفق' },
  { icon: UsersRound, label: 'همیار و داوطلب' },
]

export function HomeHero() {
  return (
    <section className="home-hero relative overflow-hidden bg-secondary text-secondary-foreground">
      <Image
        src="/tehran-skyline.png"
        alt="نمای مفهومی از تهران، کوه‌های البرز و پرچم ایران"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      <div className="hero-overlay absolute inset-0" aria-hidden="true" />

      <div className="container-site relative flex min-h-[470px] flex-col items-center justify-center gap-7 py-12 text-center md:gap-8 md:py-14">
        <div className="flex flex-col items-center gap-2">
          <h1 className="text-balance text-3xl font-black leading-relaxed drop-shadow-md sm:text-4xl lg:text-5xl">
            <span className="text-red-600">کنار هم</span>
            <span>،</span> برای آبادانی <span className="text-accent">ایران</span>
          </h1>

          <p className="max-w-3xl text-pretty text-sm font-bold leading-7 drop-shadow-md sm:text-lg">
            هم‌وطن؛ سامانه هوشمند نیازسنجی، مدیریت پروژه‌های مردمی و فراخوان تخصصی نیرو
          </p>
        </div>

        <form
          action="/search"
          method="GET"
          className="flex w-full max-w-4xl flex-wrap items-center gap-2 rounded-[2rem] border-4 border-card/50 bg-card p-2 text-card-foreground shadow-lg sm:flex-nowrap sm:rounded-full"
        >
          <span className="flex items-center gap-2 px-3 text-sm font-bold text-secondary sm:border-l sm:border-border sm:pl-6">
            <MapPin size={19} className="text-primary" />
            همه شهرها
          </span>

          <label htmlFor="hero-search" className="sr-only">
            جست‌وجو در نیازها، پروژه‌ها و فرصت‌ها
          </label>

          <input
            id="hero-search"
            name="q"
            type="search"
            placeholder="دنبال چه چیزی می‌گردید؟"
            autoComplete="off"
            required
            className="min-w-40 flex-1 bg-transparent px-3 py-2 text-sm text-card-foreground outline-none placeholder:text-muted-foreground"
          />

          <button
            type="submit"
            className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-accent px-7 text-sm font-bold text-accent-foreground transition-opacity hover:opacity-90"
          >
            <Search size={18} />
            جستجو
          </button>
        </form>

        <div
          className="grid w-full max-w-6xl grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5"
          aria-label="آمار هم‌وطن"
        >
          {stats.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex min-h-20 items-center justify-center gap-4 rounded-2xl border border-card/30 bg-secondary/75 px-3 py-3 text-right backdrop-blur-sm"
            >
              <Icon size={32} className="shrink-0 text-accent" />
              <div className="flex flex-col gap-1">
                <span className="text-xl font-black leading-none">—</span>
                <span className="text-xs font-bold sm:text-sm">{label}</span>
              </div>
            </div>
          ))}
        </div>

        <span className="absolute bottom-2 left-5 text-xs text-secondary-foreground/80">
          تصویر مفهومی
        </span>
      </div>
    </section>
  )
}
