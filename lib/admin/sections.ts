
import {
  Activity,
  Bell,
  BookOpen,
  CircleUserRound,
  ClipboardList,
  FileText,
  FolderKanban,
  Globe,
  HandHeart,
  Image,
  LayoutDashboard,
  ListChecks,
  Map,
  MapPin,
  Megaphone,
  Settings,
  ShieldCheck,
  Tags,
  Users,
  UsersRound,
  type LucideIcon,
} from 'lucide-react'

export type AdminSection = {
  slug: string
  title: string
  description: string
  icon: LucideIcon
  group: 'overview' | 'operations' | 'content' | 'system'
}

export const adminSections: AdminSection[] = [
  {
    slug: 'dashboard',
    title: 'داشبورد',
    description: 'نمای کلی فعالیت‌های سامانه',
    icon: LayoutDashboard,
    group: 'overview',
  },
  {
    slug: 'needs',
    title: 'نیازهای مردمی',
    description: 'بررسی و پیگیری نیازهای ثبت‌شده',
    icon: HandHeart,
    group: 'operations',
  },
  {
    slug: 'projects',
    title: 'پروژه‌ها',
    description: 'مدیریت چرخه اجرای پروژه‌ها',
    icon: FolderKanban,
    group: 'operations',
  },
  {
    slug: 'opportunities',
    title: 'فراخوان‌ها',
    description: 'مدیریت فراخوان‌ها و ظرفیت مشارکت',
    icon: Megaphone,
    group: 'operations',
  },
  {
    slug: 'applications',
    title: 'درخواست‌های فراخوان',
    description: 'بررسی درخواست‌های ثبت‌شده برای فراخوان‌ها',
    icon: ClipboardList,
    group: 'operations',
  },
  {
    slug: 'cooperation-requests',
    title: 'درخواست‌های همکاری',
    description: 'بررسی درخواست‌های ثبت‌شده از طریق فرم عمومی سایت',
    icon: ClipboardList,
    group: 'operations',
  },
  {
    slug: 'volunteers',
    title: 'داوطلبان',
    description: 'مدیریت اطلاعات داوطلبان',
    icon: UsersRound,
    group: 'operations',
  },
  {
    slug: 'groups',
    title: 'گروه‌های مردمی',
    description: 'بررسی و مدیریت گروه‌ها',
    icon: Users,
    group: 'operations',
  },
  {
    slug: 'map',
    title: 'نقشه',
    description: 'مدیریت موقعیت‌های جغرافیایی',
    icon: Map,
    group: 'operations',
  },
  {
    slug: 'homepage',
    title: 'صفحه اصلی',
    description: 'مدیریت محتوای صفحه اصلی',
    icon: Globe,
    group: 'content',
  },
  {
    slug: 'stories',
    title: 'روایت‌ها',
    description: 'مدیریت روایت‌ها و داستان‌ها',
    icon: BookOpen,
    group: 'content',
  },
  {
    slug: 'pages',
    title: 'صفحات عمومی',
    description: 'مدیریت محتوای صفحات عمومی',
    icon: FileText,
    group: 'content',
  },
  {
    slug: 'media',
    title: 'رسانه‌ها',
    description: 'مدیریت فایل‌ها و تصاویر',
    icon: Image,
    group: 'content',
  },
  {
    slug: 'categories',
    title: 'دسته‌بندی‌ها',
    description: 'مدیریت دسته‌بندی‌های سامانه',
    icon: Tags,
    group: 'content',
  },
  {
    slug: 'locations',
    title: 'موقعیت‌ها',
    description: 'مدیریت استان‌ها و شهرها',
    icon: MapPin,
    group: 'content',
  },
  {
    slug: 'reports',
    title: 'گزارش‌ها',
    description: 'مشاهده گزارش‌های مدیریتی',
    icon: ListChecks,
    group: 'system',
  },
  {
    slug: 'users',
    title: 'کاربران',
    description: 'مدیریت حساب‌های کاربری',
    icon: Users,
    group: 'system',
  },
  {
    slug: 'roles',
    title: 'نقش‌ها و مجوزها',
    description: 'مدیریت سطح دسترسی کاربران',
    icon: ShieldCheck,
    group: 'system',
  },
  {
    slug: 'notifications',
    title: 'اعلان‌ها',
    description: 'مدیریت اعلان‌های سامانه',
    icon: Bell,
    group: 'system',
  },
  {
    slug: 'audit-logs',
    title: 'گزارش فعالیت‌ها',
    description: 'پیگیری عملیات مدیریتی',
    icon: Activity,
    group: 'system',
  },
  {
    slug: 'settings',
    title: 'تنظیمات',
    description: 'تنظیمات عمومی سامانه',
    icon: Settings,
    group: 'system',
  },
  {
    slug: 'profile',
    title: 'پروفایل',
    description: 'اطلاعات حساب مدیریتی',
    icon: CircleUserRound,
    group: 'system',
  },
]

export function getAdminSection(slug: string) {
  return adminSections.find((section) => section.slug === slug)
}
