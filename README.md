# โรงเรียนบ้านป่าไผ่ | Banpaphai School

เว็บไซต์ทางการของ **โรงเรียนบ้านป่าไผ่ (Banpaphai School)**  
สังกัดสำนักงานเขตพื้นที่การศึกษาประถมศึกษานครราชสีมา เขต 4 กลุ่มโรงเรียนปากช่อง  
ที่อยู่: เลขที่ 399 หมู่ 1 ตำบลจันทึก อำเภอปากช่อง จังหวัดนครราชสีมา 30130

## การพัฒนาบนเครื่อง (Local Development)

> **หมายเหตุสำหรับ Windows PowerShell:** หาก `npm` หรือ `npx` ถูกบล็อกโดย ExecutionPolicy ให้เรียกใช้งานผ่าน `npm.cmd` และ `npx.cmd`

```bash
# ติดตั้ง dependencies
npm.cmd install

# เปิดเซิร์ฟเวอร์พัฒนา (http://localhost:5173)
npm.cmd run dev

# ตรวจสอบ TypeScript และสร้างไฟล์สำหรับ Deploy ในโฟลเดอร์ dist/
npm.cmd run build
```

## การแก้ไขข้อมูลโรงเรียน (Central Data)

ข้อมูลทั้งหมดของโรงเรียนถูกจัดเก็บไว้ที่ไฟล์เดียวเพื่อความสะดวกในการปรับปรุง:

- [`src/data/schoolData.ts`](./src/data/schoolData.ts) — รวมข้อมูลพื้นฐาน, สถิติโรงเรียน (นักเรียน/ครู/ผู้บริหาร), โครงสร้าง 4 กลุ่มบริหาร, 10 กลุ่มสาระการเรียนรู้, ระบบ BPP Service ทั้ง 6 ระบบ, การนิเทศภาคเรียนที่ 1/2569, ข้อมูล ITA Online 2025, ข่าวประชาสัมพันธ์ และฐานความรู้ถาม-ตอบ (FAQ)

การแก้ไขสถิติ ข่าวประกาศ หรือรายชื่อบุคลากร สามารถแก้ไขใน `src/data/schoolData.ts` แล้วรัน `npm.cmd run build` ได้ทันที

## การนำขึ้น GitHub Pages (Deployment)

โปรเจกต์ตั้งค่า `base: './'` ใน `vite.config.ts` และมี GitHub Actions Workflow ที่ [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) พร้อมใช้งาน:

1. สร้าง Repository บน GitHub และ Push โค้ดไปยัง Branch `main`
2. ไปที่ **Settings -> Pages** แล้วเลือก **Source: GitHub Actions**
3. เมื่อ Push โค้ดขึ้น `main` ระบบจะ Build และ Deploy โฟลเดอร์ `./dist` ให้อัตโนมัติ

### การตั้งค่า Custom Domain (`www.banpaphai.ac.th`)

หากต้องการใช้งานโดเมน `www.banpaphai.ac.th` บน GitHub Pages:

1. สร้างไฟล์ `public/CNAME` ที่มีข้อความ `www.banpaphai.ac.th` เพียง 1 บรรทัด
2. ตั้งค่า DNS CNAME record ของ `www` ชี้ไปที่ `<username>.github.io`
3. เปิดใช้งาน **Enforce HTTPS** ใน GitHub Pages Settings
