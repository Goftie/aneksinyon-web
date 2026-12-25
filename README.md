# Aneksinyon - Home (wireframe v1)

Next.js 16 + Tailwind v4

    npm install
    npm run dev      # http://localhost:3000

- เนื้อหาหลัก: `src/data/home.ts` (มี TODO ที่จุดรอยืนยัน)
- คำแปลอังกฤษ (หน้า `/en`): `src/data/en.ts` แก้ข้อความไทยแล้วต้องแก้คีย์ในไฟล์นี้ด้วย · ใส่ `""` = ซ่อนในหน้าอังกฤษ
- สี: `src/app/globals.css` แก้ชั้นบนสุด (`--red-600`, `--amber-400`, `--ink-900`) เปลี่ยนทั้งเว็บ
- ภาพสินค้า โลโก้ และไอคอนดึงจากเว็บ UAT ต้องต่อเน็ต ภาพส่งมอบอยู่ใน `public/img`
- ก่อนขึ้นจริงต้องย้ายภาพจาก UAT มาเก็บเอง และลบ `robots: { index: false }` ใน `src/app/layout.tsx`
