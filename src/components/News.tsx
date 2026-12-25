import { news } from "@/data/home";
import { MoreLink, Photo } from "./ui";

/** แถวข่าวล่าสุด อยู่ท้าย section ผลงาน (มีข่าวจริงแค่ 1 ข่าว จึงยังไม่แยกเป็น section) */
export function News() {
  return (
    <div id="news" className="mt-14 flex flex-wrap items-center justify-between gap-x-10 gap-y-4 bg-subtle max-md:justify-center p-4 pr-6 lg:mt-20 lg:p-5 lg:pr-8">
      <a href={news.href} className="group flex items-center gap-5">
        <Photo photo={news.photo} className="h-20 w-28 shrink-0 bg-subtle object-cover text-xs" />
        <span>
          <span className="block text-[15px] text-muted">ข่าวล่าสุด {news.date}</span>
          <span className="block text-lg font-semibold group-hover:text-brand">{news.title}</span>
        </span>
      </a>
      <MoreLink href={news.href}>ดูข่าวและกิจกรรมทั้งหมด</MoreLink>
    </div>
  );
}
