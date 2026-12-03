import { Button } from "@base-ui/react";
import { ArrowRight, Compass,  Link } from "lucide-react";
import Form from 'next/form'
export default function stories() {
    return (
        <main id="main-content">
            <section className="border-b border-border bg-card"><div className="container-site flex flex-col gap-6 py-14 md:py-20"><Link href="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"><ArrowRight size={16} /> صفحه اصلی</Link><span className="section-eyebrow">داستان آدم‌ها و محله‌ها</span><h1 className="text-balance text-3xl font-black leading-relaxed md:text-5xl">روایت‌های هم‌وطن<span className="text-primary">.</span></h1><p className="max-w-2xl text-base leading-8 text-muted-foreground md:text-lg md:leading-9">روایت مسیر همدلی، تلاش و تغییر؛ از زبان کسانی که آن را زندگی می‌کنند</p></div>
            <div className=" container p-5 pr-32">
                <h1 className="text-muted-foreground">
                    داستان خودتون رو با ما به اشتراک بزارید
                </h1>
                <br />
                <Form action="">
                <input type="form" placeholder="داستان ......." className=" bg-gray-200 w-52 transition-all duration-1000 shadow-2xl p-3 shadow-black rounded-2xl h-auto focus:w-96 mb-2.5"/>
                <br />
                <Button className=" cursor-pointer bg-blue-700 text-white shadow-2xl rounded-2xl shadow-black p-2.5" >ثبت و ارسال</Button>
                </Form>
            </div>
            </section>
           
        </main>
    )
}