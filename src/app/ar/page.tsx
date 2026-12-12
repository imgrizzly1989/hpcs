import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export const metadata = buildMetadata({
  title: "قطع غيار السيارات الصينية في المغرب",
  path: "/ar",
  description: "اطلب قطع غيار السيارات والشاحنات الصينية من الدار البيضاء مع التوصيل داخل المغرب. أرسل رقم الهيكل وصورة القطعة للتأكد من التوافق والثمن.",
});

const requests = [
  ["قطع غيار BYD في المغرب","لطلب قطعة لسيارة سيل يو، حدّد هل النسخة كهربائية أم هجينة قابلة للشحن. لفلتر الزيت، أرسل رمز محرك البنزين."],
  ["قطع غيار Geely في المغرب","اذكر الطراز مثل كولراي أو GX3 برو، وسنة الصنع. عند طلب مصباح أو مرآة، حدّد الجهة وأرسل صورة للقطعة."],
  ["قطع غيار الشاحنات الصينية في المغرب","لشاحنات شاكمان وسينوتروك هاوو وسيتراك ودونغ فنغ وفوتون، أرسل رقم الهيكل ورمز المحرك والكمية المطلوبة لكل شاحنة."],
  ["قطع غيار السيارات في الدار البيضاء","أرسل اسم السيارة والطراز والسنة ورقم الهيكل وصورة المرجع. نؤكد التوافق والتوفر والثمن وتكلفة التوصيل إلى مدينتك قبل الطلب."],
];

export default function ArabicParts() {
  return <article lang="ar" dir="rtl" className="mx-auto max-w-5xl px-4 py-10 text-right">
    <h1 className="text-3xl font-bold leading-relaxed">قطع غيار السيارات الصينية في المغرب</h1>
    <p className="my-4 text-lg leading-loose">تبحث عن فلتر الزيت أو فلتر الهواء أو قطع الفرامل أو الهيكل؟ فريق شينابال في الدار البيضاء يستقبل طلبات الأفراد والورشات وشركات النقل عبر واتساب.</p>
    <div className="grid gap-5 md:grid-cols-2">{requests.map(([name,info])=><section key={name} className="rounded-xl border bg-white p-6">
      <h2 className="text-xl font-bold leading-relaxed">{name}</h2>
      <p className="my-4 leading-loose">{info}</p>
      <a className="inline-block rounded-lg bg-brand-red px-4 py-3 font-bold text-white" href={buildWhatsAppLink({message:`السلام عليكم، أريد عرض ثمن بخصوص ${name}.\nالطراز والسنة :\nرقم الهيكل :\nالقطعة والكمية :\nالمدينة :`})}>طلب عرض ثمن عبر واتساب</a>
    </section>)}</div>
    <p className="mt-8">للطلبات بالجملة، أرسل لائحة المراجع والكميات إلى <a className="underline" dir="ltr" href="mailto:contact@chinapieceauto.com">contact@chinapieceauto.com</a></p>
    <Link className="mt-6 inline-block font-bold underline" href="/marques-chinoises">تصفح الماركات بالفرنسية</Link>
  </article>;
}
