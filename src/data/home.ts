// เนื้อหาหลักของหน้า Home อยู่ไฟล์นี้ · เครื่องหมาย | ในข้อความ = จุดที่ยอมให้ขึ้นบรรทัดใหม่
// ที่มา: เว็บ UAT + Profile บริษัท (ภาพส่งมอบ) · จุดที่มี TODO คือรอลูกค้ายืนยัน
import type { MapRegion } from "./thailand-map";

export const SITE = "https://aneksinyon.macode-solution.com";
const uat = (path: string) => encodeURI(`${SITE}/wp-content/uploads/${path}`);

// ตอนนี้มีแค่หน้า Home ทุกลิงก์จึงเลื่อนไปส่วนที่ตรงกันในหน้านี้
// พอมีหน้าจริงแล้ว เปลี่ยนบรรทัด page ข้างล่างเป็น: const page = (path: string) => path;
const SECTION: Record<string, string> = {
  "/about/": "#about",
  "/about/#partners": "#brands",
  "/about/#after-sales": "#service",
  "/products/": "#products",
  "/products/?brand=alpha": "#products",
  "/works/": "#works",
  "/blog/": "#news",
  "/contact/": "#quote",
  "/contact/#offices": "#quote",
};
const page = (path: string) => SECTION[path] ?? "#main";

/** src = ภาพบน UAT, fallback = ภาพในเครื่อง (ใช้เมื่อโหลดจาก UAT ไม่ได้) */
export type Photo = { src: string; fallback?: string; alt: string; clip?: string };

export const company = {
  nameTh: "บริษัท เอนกสินธ์ยนต์ เฮฟวี่ แมชชินเนอร์รี กรุ๊ป (ประเทศไทย) จำกัด",
  nameEn: "ANEKSINYON HEAVY MACHINERY GROUP (THAILAND) CO., LTD.",
  logo: uat("2026/10/cropped-cropped-logo_ALPHA_352x104@2x_1-1-300x89.png"),
  phone: "063-135-8794",
  phone2: "094-428-2351",
  email: "info@aneksinyon.com",
  facebook: "https://www.facebook.com/Aneksinyonchiangrai",
};
export const tel = (n: string) => `tel:${n.replace(/-/g, "")}`;

export const nav: { label: string; href: string; children?: { label: string; href: string }[] }[] = [
  { label: "หน้าหลัก", href: "#main" },
  {
    label: "เกี่ยวกับเรา",
    href: page("/about/"),
    children: [
      { label: "ประวัติบริษัท", href: page("/about/") },
      { label: "Authorized Service Partner", href: page("/about/#partners") },
      { label: "ศูนย์บริการหลังการขาย", href: page("/about/#after-sales") },
    ],
  },
  { label: "สินค้ารวม", href: "#products" },
  { label: "ผลงานและกิจกรรม", href: page("/works/") },
  { label: "ข่าวสาร/บทความ", href: page("/blog/") },
  { label: "ติดต่อเรา", href: page("/contact/") },
];

export type Slide = {
  name: string;
  title: string;
  text: string;
  photo: Photo;
  focus?: string;
  cta: { label: string; href: string };
};
export const slides: Slide[] = [
  {
    name: "แบรนด์ ALPHA",
    title: "เครื่องจักรกลหนัก ALPHA |นำเข้าและจำหน่าย|แต่เพียงผู้เดียวในประเทศไทย",
    text: "ยกระดับอุตสาหกรรมและเกษตรกรรมไทยด้วยเทคโนโลยีอันทันสมัย พร้อมบริการหลังการขายและคลังอะไหล่",
    photo: { src: uat("2026/12/heor-2.jpg"), fallback: "/img/hero-backhoe.jpg", alt: "รถตักหน้า-ขุดหลัง ALPHA" },
    cta: { label: "ดูสินค้าทั้งหมด", href: "#products" },
  },
  {
    name: "รถขุดตีนตะขาบ",
    title: "รถขุดตีนตะขาบ |ตั้งแต่ 3.6 ถึง 21 ตัน",
    text: "เลือกได้ 4 ขนาด 3.6 / 6 / 8 / 21 ตัน",
    photo: { src: uat("2026/12/heor-3.jpg"), fallback: "/img/hero-excavator.jpg", alt: "รถขุดตีนตะขาบ LISHIDE กำลังตักหินใส่รถบรรทุก" },
    cta: { label: "ดูรถขุด", href: "#products" },
  },
  {
    name: "ฟาร์มแทรกเตอร์",
    title: "ฟาร์มแทรกเตอร์สำหรับงานเกษตร",
    text: "มีให้เลือกขนาด 90 และ 120 แรงม้า",
    photo: { src: uat("2026/12/heor-4.jpg"), fallback: "/img/hero-tractor.jpg", alt: "ฟาร์มแทรกเตอร์ ALPHA ในไร่ข้าวสาลี" },
    cta: { label: "ดูฟาร์มแทรกเตอร์", href: "#products" },
  },
  {
    name: "เรือเก็บผักตบชวา",
    title: "เรือเก็บผักตบชวา ดูแลแหล่งน้ำ",
    text: "สำหรับงานดูแลคลอง หนอง และแหล่งน้ำสาธารณะ",
    photo: { src: uat("2026/12/heor-5.jpg"), alt: "เรือเก็บผักตบชวากำลังทำงานในแหล่งน้ำ" },
    cta: { label: "ดูเรือเก็บผักตบชวา", href: "#products" },
  },
  {
    name: "รถกวาดถนน",
    title: "รถกวาดถนนสำหรับงานเทศบาล",
    text: "ดูแลถนน ทางเท้า และพื้นที่สาธารณะ",
    photo: { src: "/img/hero-sweeper.jpg", alt: "รถกวาดถนน EGHOLM ในสวนสาธารณะกลางเมือง" },
    focus: "60% 70%",
    cta: { label: "ดูรถกวาดถนน", href: "#products" },
  },
];

export const facts = [
  { value: "43", unit: "ปี", label: "ประสบการณ์ในธุรกิจ|เครื่องจักรกลหนัก" }, // TODO ยืนยัน 43 ปี
  { value: "15", unit: "จังหวัด", label: "ศูนย์บริการ|และคลังอะไหล่" },
  { value: "10", unit: "ประเภท", label: "เครื่องจักร|พร้อมจำหน่าย" },
  { value: "4", unit: "แบรนด์", label: "ที่เราเป็นผู้แทน|จำหน่ายในไทย" },
];

export type Product = { name: string; en: string; spec: string; photo: Photo };
export type Category = { id: string; name: string; en: string; icon: string; products: Product[] };
const icon = (n: string) => uat(`2026/11/image-${n}-1-150x150.png`);
const shot = (file: string, fallback: string | undefined, alt: string): Photo => ({
  src: uat(`2026/10/${file}`),
  fallback: fallback && `/img/${fallback}.jpg`,
  alt,
});
// ชื่อหมวดภาษาไทยเป็นร่างของทีม (UAT มีแต่ภาษาอังกฤษ) · TODO ยืนยัน
export const categories: Category[] = [
  {
    id: "loaders",
    name: "รถตัก",
    en: "Loaders",
    icon: icon("1795091713566"),
    products: [
      { name: "รถตักหน้า-ขุดหลัง", en: "Backhoe Loader", spec: "90 แรงม้า", photo: shot("backhoe-loader-รถตักหน้า-ขุดหลัง-1024x1024.jpg", "p-backhoe", "รถตักหน้า-ขุดหลัง") },
      { name: "รถตักล้อยาง", en: "Wheel Loader", spec: "", photo: shot("Wheel-loader-รถตักล้อยาง-1024x1024.jpg", "p-wheel-loader", "รถตักล้อยาง") },
    ],
  },
  {
    id: "excavators",
    name: "รถขุด",
    en: "Excavators",
    icon: icon("1795091704882"),
    products: [
      { name: "รถขุดตีนตะขาบ", en: "Tracked Excavator", spec: "3.6 / 6 / 8 / 21 ตัน", photo: shot("Tracked-exvacator-รถขุดตีนตะขาบ-1024x1024.jpg", "p-tracked", "รถขุดตีนตะขาบ") },
      { name: "รถขุดแบบล้อยาง", en: "Wheel Excavator", spec: "", photo: shot("Wheel-excavator-รถขุดแบบล้อยาง-1024x1024.jpg", "p-wheel-excavator", "รถขุดแบบล้อยาง") },
    ],
  },
  {
    id: "dozers",
    name: "รถดันดินและรถเกรด",
    en: "Bulldozers & Graders",
    icon: icon("1795091709202"),
    products: [
      { name: "รถแทรกเตอร์ดันดินตีนตะขาบ", en: "Crawler Bulldozer", spec: "", photo: shot("Crawler-bulldozer-รถแทรกเตอร์ดันดินตีนตะขาบ-1024x1024.jpg", "p-bulldozer", "รถแทรกเตอร์ดันดินตีนตะขาบ") },
      { name: "รถเกรดเดอร์", en: "Motor Grader", spec: "", photo: shot("Motor-grader-รถเกรดเดอร์-1024x1024.jpg", "p-grader", "รถเกรดเดอร์") },
    ],
  },
  {
    id: "agri",
    name: "เครื่องจักรกลการเกษตร",
    en: "Agricultural Machinery",
    icon: icon("1795091720186"),
    products: [
      // UAT จัดฟาร์มแทรกเตอร์ไว้ในหมวด Loaders ย้ายมาหมวดเกษตร
      { name: "ฟาร์มแทรกเตอร์", en: "Farm Tractor", spec: "90 / 120 แรงม้า", photo: shot("Farm-tractor-ฟาร์มแทรกเตอร์-1024x1024.jpg", "p-tractor", "ฟาร์มแทรกเตอร์") },
      { name: "เครื่องตัดหญ้าไหล่ทางแขนยาว", en: "Roadside Mower", spec: "", photo: shot("Roadside-mower-เครื่องตัดหญ้าไหล่ทางแขนยาว-1024x1024.jpg", "p-mower", "เครื่องตัดหญ้าไหล่ทางแขนยาว") },
    ],
  },
  {
    id: "road",
    name: "งานถนนและเทศบาล",
    en: "Road & Municipal Maintenance",
    icon: icon("1795091716707"),
    products: [
      // TODO แหล่งผลิตและระบบพลังงาน: UAT เขียนขัดกันเอง (เดนมาร์ก/ดีเซล กับ เยอรมัน/ไฟฟ้า) จึงยังไม่ใส่
      { name: "รถกวาดถนน (EV)", en: "Road Sweeper", spec: "", photo: { ...shot("Road-sweeper-Ev-รถกวาดถนน-แบบน้ำมันไฟฟ้า-1024x892.jpg", "p-sweeper", "รถกวาดถนน"), clip: "inset(4% 0 0 0)" } }, // ตัดรอยเทาที่ติดมาขอบบนของภาพ
    ],
  },
  {
    id: "water",
    name: "งานดูแลแหล่งน้ำ",
    en: "Waterway Maintenance",
    icon: icon("1795092566446"),
    products: [
      { name: "เรือเก็บผักตบชวา", en: "Aquatic Weed Harvester", spec: "", photo: shot("เรือเก็บผักตบชวา-1024x1024.jpg", undefined, "เรือเก็บผักตบชวา") },
    ],
  },
];

export const alphaPoints = [
  { title: "High Quality & Innovation", text: "ประสิทธิภาพและเทคโนโลยีการทำงานขั้นสูง" },
  { title: "Competitive Pricing", text: "ราคาสมเหตุสมผล คุ้มค่าต่อการลงทุน" },
  { title: "After-Sales Support", text: "ระบบรับประกันสินค้า อะไหล่แท้พร้อมส่งจากคลังสินค้า และทีมช่างดูแลหน้างานอย่างมืออาชีพ" },
];

// w, h = ขนาดแสดงผล (px) ปรับให้พื้นที่โลโก้ใกล้เคียงกัน จะได้ดูใหญ่เท่ากันแม้สัดส่วนต่างกัน
export const partnerBrands = [
  { name: "LISHIDE", text: "รถขุดตีนตะขาบ", logo: "/img/brands/lishide.webp", w: 128, h: 49 },
  { name: "SHANMON", text: "รถตักหน้า-ขุดหลัง", logo: "/img/brands/shanmon.webp", w: 84, h: 65 },
  { name: "CHANGLIN", text: "รถดันดิน |รถเกลี่ยดิน |รถบด |รถตักล้อยาง", logo: "/img/brands/changlin.webp", w: 184, h: 22 },
  { name: "HENGTE", text: "รถตักล้อยาง", logo: "/img/brands/hengte.webp", w: 160, h: 28 },
];

// ภาพและประเภทเครื่องมาจาก Profile บริษัท หน้า 11–12 (ภาพบน UAT เป็นภาพเยี่ยมชมโรงงาน ไม่ใช่ภาพส่งมอบ)
export type Work = { machine: string; agency: string; province: string; photo: string; focus?: string };
export const works: Work[] = [
  { machine: "รถขุดตีนตะขาบ", agency: "อบต.ศาลเจ้าไก่ต่อ", province: "นครสวรรค์", photo: "/img/work-sala-chao-kai-to.jpg", focus: "15% 50%" },
  { machine: "รถตักหน้า-ขุดหลัง", agency: "อบต.เมืองคง", province: "สุรินทร์", photo: "/img/work-mueang-khong.jpg" },
  { machine: "รถขุดล้อยาง", agency: "เทศบาลตำบลแม่สาย", province: "เชียงราย", photo: "/img/work-mae-sai.jpg" },
  { machine: "รถตักหน้า-ขุดหลัง", agency: "เทศบาลตำบลท่าสว่าง", province: "นครราชสีมา", photo: "/img/work-tha-sawang.jpg" },
  { machine: "รถตักหน้า-ขุดหลัง", agency: "อบต.ทุ่งกระถิน", province: "นครราชสีมา", photo: "/img/work-thung-kathin.jpg" }, // TODO จังหวัดอ่านจากป้ายในภาพ
];

export const regions: { id: Exclude<MapRegion, "hq">; short: string; name: string }[] = [
  { id: "north", short: "เหนือ", name: "ภาคเหนือและภาคกลางตอนบน" },
  { id: "isan", short: "อีสาน", name: "ภาคตะวันออกเฉียงเหนือ" },
  { id: "central", short: "กลาง–ตะวันออก", name: "ภาคกลาง ตะวันออก และโลจิสติกส์" },
  // TODO: UAT ระบุสุราษฎร์ธานี แต่แผนที่ใน Catalog เป็นพัทลุง รอลูกค้ายืนยัน
  { id: "south", short: "ใต้", name: "ภาคใต้" },
];

export const news = {
  title: "ยานยนต์ไฟฟ้า",
  date: "13 พ.ย. 2569",
  href: page("/blog/"),
  photo: { src: uat("2026/11/5B5D2DF7-0465-453A-B664-9A083958063D-1024x768.jpg"), alt: "รถบรรทุกไฟฟ้าสีฟ้าจอดหน้าโรงงาน" } as Photo,
};

// พื้นหลังส่วนฟอร์มติดต่อ
export const quotePhoto: Photo = { src: uat("2026/12/heor-3.jpg"), fallback: "/img/hero-excavator.jpg", alt: "" };

// province = ชื่อจังหวัดในแผนที่ศูนย์บริการ
export const offices = [
  { province: "เชียงราย", name: "สำนักงานใหญ่ (เชียงราย)", address: "213 ม.2 ต.สันทราย อ.เมือง จ.เชียงราย 57000", phones: ["063-135-8794", "094-428-2351", "089-755-7791"] },
  { province: "กรุงเทพฯ", name: "สำนักงานกรุงเทพฯ (สาขา)", address: "120 ซ.พระยาสุเรนทร์ 25 แขวงบางชัน เขตคลองสามวา กรุงเทพฯ 10510", phones: ["02-919-1149"] },
  { province: "ราชบุรี", name: "โรงงาน / คลังสินค้า (ราชบุรี)", address: "171 ม.3 ต.เบิกไพร อ.บ้านโป่ง จ.ราชบุรี 70110", phones: [] },
];
export const footerLinks = [
  { label: "ศูนย์บริการหลังการขาย", href: page("/about/#after-sales") },
  { label: "ผลงานส่งมอบ", href: page("/works/") },
  { label: "เกี่ยวกับเรา", href: page("/about/") },
  { label: "ข่าวสาร/บทความ", href: page("/blog/") },
  { label: "ติดต่อเรา", href: page("/contact/") },
];
export const links = { about: page("/about/"), works: page("/works/"), products: page("/products/"), alpha: page("/products/?brand=alpha"), offices: page("/contact/#offices") };
