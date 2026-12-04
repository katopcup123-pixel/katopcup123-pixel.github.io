/**
 * Central verified data store for Banpaphai School (โรงเรียนบ้านป่าไผ่).
 *
 * Source of truth:
 * - Verified against the Banpaphai School site study (4 Dec 2569 BE / 2026)
 *   and live public pages on sites.google.com/banpaphai.ac.th/itaonline2025.
 * - Spelling standardized per review:
 *   - English name: "Banpaphai School"
 *   - Teacher/Webmaster surname: "นายศุภกร สุเมธาลังการ"
 * - Security rule: NO passwords, passcodes, or client-side auth secrets are stored here.
 *
 * How to update:
 * Edit the values in this single file (`schoolStats`, `announcements`, `personnel`, etc.)
 * and run `npm.cmd run build` to publish updated static pages.
 */

export interface SchoolExecutive {
  name: string
  position: string
  academicStanding?: string
  phone: string
}

export interface SchoolProfile {
  nameTh: string
  nameEn: string
  affiliation: string
  schoolGroup: string
  address: string
  phone: string
  email: string
  facebookUrl: string
  websiteUrl: string
  logoUrl: string
  heroCampusImageUrl: string
  vision: string
  foundedYearTh: string
  landArea: string
  motto: string
  director: SchoolExecutive
  webmaster: {
    name: string
    role: string
    phone: string
  }
  legacyBannerUrl: string
  mapQuery: string
}

export interface SchoolHistoryMilestone {
  year: string
  title: string
  detail: string
}

export interface CampusPhoto {
  id: string
  title: string
  caption: string
  imageUrl: string
}

export interface SchoolStatSnapshot {
  students: number
  teachersAndStaff: number
  executives: number
  sourceNote: string
}

export interface SchoolStats {
  /**
   * Central live-display statistics.
   * NOTE: Update these numbers here whenever new student/staff counts are exported
   * from the school's Google Apps Script database.
   * The legacy site showed two differing defaults across pages:
   * - Homepage default: 73 students, 11 teachers/staff, 1 executive
   * - Info page default: 63 students, 7 teachers/staff, 1 executive
   */
  active: SchoolStatSnapshot
  homepageDefault: SchoolStatSnapshot
  infoPageDefault: SchoolStatSnapshot
  learningAreasCount: number
  adminGroupsCount: number
  bppServicesCount: number
  itaTotalPagesCount: number
  lastVerifiedNote: string
}

export interface AdminGroup {
  id: 'budget' | 'personnel' | 'academic' | 'general'
  name: string
  englishLabel: string
  head: string
  dutyCount: number
  duties: string[]
}

export interface LearningAreaGroup {
  id: string
  order: number
  name: string
  head: string
  deputy: string | null
}

export interface BppServiceSystem {
  id: string
  name: string
  shortDescription: string
  status: 'active' | 'coming_soon'
  url: string | null
  appsScriptId?: string
  platformType: 'google_sites_redirect' | 'apps_script' | 'pending'
}

export interface SupervisionSubMetric {
  label: string
  topicCount?: number
}

export interface SupervisionPart {
  partNumber: number
  id: string
  title: string
  summary: string
  highlights: SupervisionSubMetric[]
}

export interface ItaSubpage {
  id: string
  title: string
  url: string
}

export interface ItaCategory {
  order: number
  id: string
  title: string
  subpageCount: number
  subpages: ItaSubpage[]
}

export interface ItaOnlineData {
  fiscalYearTh: string
  mainPageTitle: string
  mainPageUrl: string
  totalPages: number
  categories: ItaCategory[]
}

export interface AnnouncementItem {
  id: string
  title: string
  category: 'ประชาสัมพันธ์' | 'วิชาการ' | 'กิจกรรม' | 'ความโปร่งใส'
  dateDisplay: string
  summary: string
  /** Flagged true when entry is an editable sample awaiting live school media/posts */
  isPlaceholder: boolean
  /** Optional link target when a real destination exists */
  linkUrl?: string
}

export interface FaqEntry {
  id: string
  question: string
  keywords: string[]
  answer: string
  category: 'ทั่วไป' | 'ติดต่อ' | 'ระบบงาน' | 'บริหารและวิชาการ'
}

export interface SiteNavigationItem {
  id: string
  label: string
  href: string
  isExternal?: boolean
}

export interface YoutubeVideoItem {
  id: string
  title: string
  watchUrl: string
  embedUrl: string
}

export interface EducationNewsLink {
  id: string
  title: string
  source: string
  url: string
  dateLabel: string
}

export const originalBannerUrl =
  'https://uppic.retc.ac.th/uploadss/1780735813_1600_x_420_px.png'

export const bannerFallbackUrl = './images/campus-main-building.jpg'

export const publicRelationsUrl =
  'https://script.google.com/macros/s/AKfycbyGxbWzzjeaIx0lmHV7Qmwgg6wHR5YoexqlnAV9Qiqj4MKj9A1hM5POQkyjtcEpqtmr/exec'

export const schoolProfile: SchoolProfile = {
  nameTh: 'โรงเรียนบ้านป่าไผ่',
  nameEn: 'Banpaphai School',
  affiliation: 'สำนักงานเขตพื้นที่การศึกษาประถมศึกษานครราชสีมา เขต 4',
  schoolGroup: 'กลุ่มโรงเรียนปากช่อง',
  address: 'เลขที่ 399 หมู่ 1 ตำบลจันทึก อำเภอปากช่อง จังหวัดนครราชสีมา 30130',
  phone: '044-300-323',
  email: '1030200753@pracharath.ac.th',
  facebookUrl: 'https://www.facebook.com/bannpapai.school',
  websiteUrl: 'https://www.banpaphai.ac.th/',
  logoUrl: './images/school-logo.png',
  heroCampusImageUrl: './images/campus-main-building.jpg',
  vision:
    'โรงเรียนบ้านป่าไผ่มุ่งพัฒนาผู้เรียนให้มีคุณภาพ มีวินัย ใฝ่เรียนรู้ มีคุณธรรม และดำรงชีวิตอย่างมีความสุขในสังคม',
  foundedYearTh: 'พ.ศ. 2512',
  landArea: '12 ไร่ 2 งาน',
  motto: 'เรียนดี กีฬาเด่น เน้นคุณธรรม น้อมนำหลักปรัชญาของเศรษฐกิจพอเพียง',
  director: {
    name: 'นางสาวนภาพร คงแสนคำ',
    position: 'ผู้อำนวยการสถานศึกษา',
    academicStanding: 'ชำนาญการพิเศษ',
    phone: '0958819992',
  },
  webmaster: {
    name: 'นายศุภกร สุเมธาลังการ',
    role: 'ครูผู้รับผิดชอบเว็บไซต์',
    phone: '0962187634',
  },
  legacyBannerUrl: originalBannerUrl,
  mapQuery:
    'โรงเรียนบ้านป่าไผ่ เลขที่ 399 หมู่ 1 ตำบลจันทึก อำเภอปากช่อง จังหวัดนครราชสีมา 30130',
}

export const schoolStats: SchoolStats = {
  // Update `active` in this single file whenever live school counts change.
  active: {
    students: 64,
    teachersAndStaff: 6,
    executives: 1,
    sourceNote:
      'ข้อมูลล่าสุดจากโรงเรียนบ้านป่าไผ่ (นักเรียน 64 คน ครูและบุคลากร 6 คน ผู้บริหาร 1 คน)',
  },
  homepageDefault: {
    students: 73,
    teachersAndStaff: 11,
    executives: 1,
    sourceNote: 'ค่าเริ่มต้นจากหน้าแรกเดิม',
  },
  infoPageDefault: {
    students: 63,
    teachersAndStaff: 7,
    executives: 1,
    sourceNote: 'ค่าเริ่มต้นจากหน้าข้อมูลสถานศึกษาเดิม',
  },
  learningAreasCount: 10,
  adminGroupsCount: 4,
  bppServicesCount: 6,
  itaTotalPagesCount: 19,
  lastVerifiedNote:
    'อัปเดตข้อมูลวิสัยทัศน์ ประวัติสถานศึกษา สถิติ และภาพอาคารสถานที่จริงจากโรงเรียนบ้านป่าไผ่',
}

export const adminGroups: AdminGroup[] = [
  {
    id: 'budget',
    name: 'กลุ่มบริหารงานงบประมาณ',
    englishLabel: 'Budget Administration',
    head: 'นางสาวน้ำเพชร ชมประเสริฐ',
    dutyCount: 13,
    duties: [
      'งานสำนักงานกลุ่มบริหารงบประมาณ',
      'งานวิเคราะห์งบประมาณแผนพัฒนาการจัดการศึกษาและแผนปฏิบัติการประจำปี',
      'งานจัดทำและเสนอของบประมาณ',
      'งานสารสนเทศโรงเรียน',
      'งานตรวจสอบ ติดตาม ประเมินผลและรายงานผลการใช้เงินและผลการดำเนินงาน',
      'งานควบคุมและตรวจสอบภายใน',
      'งานบริหารการเงิน',
      'งานบริหารพัสดุ',
      'งานข้อมูลและสินทรัพย์ และงานจัดหาผลประโยชน์จากทรัพย์สิน',
      'งานระดมทรัพยากรและการลงทุนเพื่อการศึกษา',
      'งานบริหารบัญชี',
      'งานเงินเดือน ค่าจ้าง และสวัสดิการ',
      'งานทุนการศึกษา',
    ],
  },
  {
    id: 'personnel',
    name: 'กลุ่มบริหารงานบุคคล',
    englishLabel: 'Personnel Administration',
    head: 'นางโนราห์ ดีสันเทียะ',
    dutyCount: 10,
    duties: [
      'งานสำนักงานกลุ่มบริหารงานบุคคล',
      'งานธุรการ และสารบรรณกลาง',
      'งานวางแผนอัตรากำลัง',
      'งานส่งเสริมยกย่องเชิดชูเกียรติ',
      'งานทะเบียนและสถิติ ข้าราชการครูและบุคลากรทางการศึกษา',
      'งานดำเนินการทางวินัย',
      'งานเครื่องราชอิสริยาภรณ์และทะเบียนประวัติ',
      'งานประเมินประสิทธิภาพประสิทธิผล ข้าราชการครูและบุคลากรทางการศึกษา',
      'งานพัฒนาบุคลากร งานส่งเสริมมาตรฐานวิชาชีพและจรรยาบรรณ',
      'งานส่งเสริมการขอมีหรือเลื่อนวิทยฐานะ',
    ],
  },
  {
    id: 'academic',
    name: 'กลุ่มบริหารงานวิชาการและประกันคุณภาพ',
    englishLabel: 'Academic & Quality Assurance',
    head: 'นายพรชัย ทับชม',
    dutyCount: 14,
    duties: [
      'งานสำนักงานกลุ่มบริหารงานวิชาการ',
      'คณะกรรมการบริหารกลุ่มสาระการเรียนรู้',
      'งานหลักสูตรสถานศึกษา',
      'งานนิเทศการศึกษา',
      'งานจัดการเรียนการสอน และพัฒนาสื่อการเรียนรู้และนวัตกรรม',
      'งานรับนักเรียน',
      'งานแนะแนว',
      'งานวัดและประเมินผล และทะเบียนนักเรียน',
      'งานประกันคุณภาพการศึกษา',
      'งานวิจัยเพื่อพัฒนาคุณภาพการศึกษา',
      'งานห้องสมุดและแหล่งเรียนรู้',
      'งานการจัดการเรียนร่วม',
      'งานกิจกรรมพัฒนาผู้เรียน',
      'งานการจัดกิจกรรมส่งเสริมนิสัยรักการอ่าน',
    ],
  },
  {
    id: 'general',
    name: 'กลุ่มบริหารทั่วไป',
    englishLabel: 'General Administration',
    head: 'นายศุภกร สุเมธาลังการ',
    dutyCount: 22,
    duties: [
      'งานสำนักงานกลุ่มบริหารทั่วไป',
      'งานระบบดูแลช่วยเหลือนักเรียน',
      'งานปฏิคมโรงเรียน',
      'งานคณะกรรมการสถานศึกษา และชุมชนสัมพันธ์',
      'งานประชาสัมพันธ์โรงเรียน',
      'งานกิจการนักเรียน และคุณธรรมจริยธรรมนักเรียน',
      'งานส่งเสริมประสิทธิภาพการจัดการศึกษา',
      'ห้องปฏิบัติการและห้องพิเศษอื่นๆ',
      'งานอาหารกลางวัน',
      'งานป้องกันและแก้ไขปัญหายาเสพติดในสถานศึกษา',
      'งานอาคารสถานที่และสภาพแวดล้อม',
      'งานโภชนาการและน้ำดื่ม',
      'งานบ้านพักข้าราชการครู และบุคลากรทางการศึกษา',
      'งานโสตทัศนูปกรณ์',
      'การจัดทำสำมะโนนักเรียน',
      'งานส่งเสริมและแก้ไขพฤติกรรมนักเรียน',
      'งานอนามัยโรงเรียน',
      'งานประกันชีวิตนักเรียน',
      'งานส่งเสริมกิจกรรมนักเรียน และสภานักเรียน',
      'โรงเรียนวิถีพุทธ',
      'โรงเรียนคุณธรรม สพฐ.',
      'งานการระดมทรัพยากร',
    ],
  },
]

export const learningAreas: LearningAreaGroup[] = [
  {
    id: 'early-childhood',
    order: 1,
    name: 'ปฐมวัย',
    head: 'นางสาวนวกชกมล บัวสิม',
    deputy: null,
  },
  {
    id: 'thai',
    order: 2,
    name: 'ภาษาไทย',
    head: 'นางสาวน้ำเพชร ชมประเสริฐ',
    deputy: 'นางโนราห์ ดีสันเทียะ',
  },
  {
    id: 'mathematics',
    order: 3,
    name: 'คณิตศาสตร์',
    head: 'นายพรชัย ทับชม',
    deputy: 'ว่าที่ร.ต.นันทน์พัทธ์ พรมสร้อย',
  },
  {
    id: 'science-tech',
    order: 4,
    name: 'วิทยาศาสตร์และเทคโนโลยี',
    head: 'นายศุภกร สุเมธาลังการ',
    deputy: 'ว่าที่ร.ต.นันทน์พัทธ์ พรมสร้อย',
  },
  {
    id: 'social-studies',
    order: 5,
    name: 'สังคมศึกษา ศาสนาและวัฒนธรรม',
    head: 'นางโนราห์ ดีสันเทียะ',
    deputy: 'นายศุภกร สุเมธาลังการ',
  },
  {
    id: 'foreign-languages',
    order: 6,
    name: 'ภาษาต่างประเทศ',
    head: 'นายพรชัย ทับชม',
    deputy: 'นางสาวน้ำเพชร ชมประเสริฐ',
  },
  {
    id: 'career-tech',
    order: 7,
    name: 'การงานอาชีพ',
    head: 'นางโนราห์ ดีสันเทียะ',
    deputy: 'นางสาวน้ำเพชร ชมประเสริฐ',
  },
  {
    id: 'health-pe',
    order: 8,
    name: 'สุขศึกษาและพลศึกษา',
    head: 'นายศุภกร สุเมธาลังการ',
    deputy: 'ว่าที่ร.ต.นันทน์พัทธ์ พรมสร้อย',
  },
  {
    id: 'arts',
    order: 9,
    name: 'ศิลปะ',
    head: 'นางสาวน้ำเพชร ชมประเสริฐ',
    deputy: 'นายพรชัย ทับชม',
  },
  {
    id: 'student-development',
    order: 10,
    name: 'กิจกรรมพัฒนาผู้เรียน',
    head: 'นางสาวนวกชกมล บัวสิม',
    deputy: 'ว่าที่ร.ต.นันทน์พัทธ์ พรมสร้อย',
  },
]

export const bppServices: BppServiceSystem[] = [
  {
    id: 'bdms',
    name: 'เอกสารธุรการ',
    shortDescription: 'ระบบจัดการเอกสารโรงเรียนบ้านป่าไผ่ (BDMS)',
    status: 'active',
    url: 'https://www.banpaphai.ac.th/bppsystem/bdms',
    platformType: 'google_sites_redirect',
  },
  {
    id: 'home-visit',
    name: 'เยี่ยมบ้านนักเรียน',
    shortDescription: 'ระบบบันทึกข้อมูลและติดตามการเยี่ยมบ้านนักเรียน',
    status: 'active',
    url: 'https://www.banpaphai.ac.th/bppsystem/ww',
    platformType: 'google_sites_redirect',
  },
  {
    id: 'lunch',
    name: 'อาหารกลางวัน',
    shortDescription:
      'ระบบจัดเก็บเอกสารอาหารกลางวัน แบ่งงวดงบประมาณ 10 วัน ปฏิทินโรงเรียน และสถิติรายวัน',
    status: 'active',
    url: 'https://script.google.com/macros/s/AKfycbzien_zQXulkWhOmpULBzZ-a4bQcTaGcYTnkcpDbPP-gqsdIVpVvxc9y3577WfWDY-rMg/exec',
    appsScriptId:
      'AKfycbzien_zQXulkWhOmpULBzZ-a4bQcTaGcYTnkcpDbPP-gqsdIVpVvxc9y3577WfWDY-rMg',
    platformType: 'apps_script',
  },
  {
    id: 'certificate',
    name: 'เกียรติบัตร',
    shortDescription: 'ระบบจัดเก็บและสืบค้นเกียรติบัตรสำหรับครูและบุคลากร',
    status: 'active',
    url: 'https://www.banpaphai.ac.th/bppsystem/cath',
    platformType: 'google_sites_redirect',
  },
  {
    id: 'class-admin',
    name: 'ธุรการชั้นเรียน',
    shortDescription: 'ระบบบริหารจัดการงานธุรการประจำชั้นเรียน (กำลังเตรียมเปิดให้บริการ)',
    status: 'coming_soon',
    url: null,
    platformType: 'pending',
  },
  {
    id: 'student-care',
    name: 'ดูแลช่วยเหลือ',
    shortDescription: 'ระบบดูแลช่วยเหลือนักเรียน (SDSS) โรงเรียนบ้านป่าไผ่',
    status: 'active',
    url: 'https://sites.google.com/banpaphai.ac.th/banpaphai/bppsystem/care',
    platformType: 'google_sites_redirect',
  },
]

export const supervisionSemester = 'ภาคเรียนที่ 1/2569'

export const supervisionParts: SupervisionPart[] = [
  {
    partNumber: 1,
    id: 'general-info',
    title: 'ตอนที่ 1 ข้อมูลทั่วไป',
    summary:
      'ข้อมูลพื้นฐานโรงเรียนบ้านป่าไผ่ กลุ่มโรงเรียนปากช่อง สังกัดสำนักงานเขตพื้นที่การศึกษาประถมศึกษานครราชสีมา เขต 4',
    highlights: [
      { label: 'สังกัด สพป.นครราชสีมา เขต 4' },
      { label: 'กลุ่มโรงเรียนปากช่อง' },
    ],
  },
  {
    partNumber: 2,
    id: 'three-good-policy',
    title: 'ตอนที่ 2 นโยบาย 3 ดี',
    summary:
      'กรอบการนิเทศเชิงคุณภาพตามนโยบาย 3 ดี ครอบคลุมบริบทดี บริหารดี และบริการดี',
    highlights: [
      { label: 'ด้านบริบทดี', topicCount: 5 },
      { label: 'ด้านบริหารดี', topicCount: 7 },
      { label: 'ด้านบริการดี', topicCount: 5 },
    ],
  },
  {
    partNumber: 3,
    id: 'four-create-policy',
    title: 'ตอนที่ 3 นโยบาย 4 สร้าง',
    summary:
      'แนวทางยกระดับคุณภาพสถานศึกษา 4 มิติ ได้แก่ ความปลอดภัย โอกาส คุณภาพ และประสิทธิภาพ',
    highlights: [
      { label: 'สร้างความปลอดภัย' },
      { label: 'สร้างโอกาส' },
      { label: 'สร้างคุณภาพ' },
      { label: 'สร้างประสิทธิภาพ' },
    ],
  },
  {
    partNumber: 4,
    id: 'obec-issues',
    title: 'ตอนที่ 4 ประเด็น สพฐ.',
    summary:
      'การติดตามและรายงานผลการดำเนินงานตามจุดเน้นและประเด็นนโยบายเร่งด่วนของ สพฐ.',
    highlights: [{ label: 'จุดเน้นและนโยบาย สพฐ.' }],
  },
]

export const itaOnline2025: ItaOnlineData = {
  fiscalYearTh: '2568',
  mainPageTitle: 'หน้าหลัก ITA Online 2025',
  mainPageUrl: 'https://sites.google.com/banpaphai.ac.th/itaonline2025/ita-online',
  totalPages: 19,
  categories: [
    {
      order: 1,
      id: 'basic-info',
      title: 'ข้อมูลพื้นฐาน',
      subpageCount: 4,
      subpages: [
        {
          id: 'o1-structure',
          title: 'โครงสร้างและอำนาจหน้าที่',
          url: 'https://sites.google.com/banpaphai.ac.th/itaonline2025/ขอมลพนฐาน/โครงสรางและอำนาจหนาท',
        },
        {
          id: 'o2-executives',
          title: 'ข้อมูลผู้บริหาร',
          url: 'https://sites.google.com/banpaphai.ac.th/itaonline2025/ขอมลพนฐาน/ขอมลผบรหาร',
        },
        {
          id: 'o3-contact',
          title: 'ข้อมูลการติดต่อ',
          url: 'https://sites.google.com/banpaphai.ac.th/itaonline2025/ขอมลพนฐาน/ขอมลการตดตอ',
        },
        {
          id: 'o4-news',
          title: 'ข่าวประชาสัมพันธ์',
          url: 'https://sites.google.com/banpaphai.ac.th/itaonline2025/ขอมลพนฐาน/ขาวประชาสมพนธ',
        },
      ],
    },
    {
      order: 2,
      id: 'budget-management',
      title: 'การบริหารงานและการใช้จ่ายงบประมาณ',
      subpageCount: 4,
      subpages: [
        {
          id: 'o5-strategic-plan',
          title: 'แผนยุทธศาสตร์หรือแผนพัฒนาหน่วยงาน',
          url: 'https://sites.google.com/banpaphai.ac.th/itaonline2025/การบรหารงานและการใชจายงบประมาณ/แผนยทธศาสตรหรอแผนพฒนาหนวยงาน',
        },
        {
          id: 'o6-annual-budget-2568',
          title:
            'แผนและความก้าวหน้าในการดำเนินงานและการใช้จ่ายงบประมาณประจำปี พ.ศ. 2568',
          url: 'https://sites.google.com/banpaphai.ac.th/itaonline2025/การบรหารงานและการใชจายงบประมาณ/แผนและความกาวหนาในการดำเนนงาน-และการใชจายงบประมาณประจำป-พ-ศ-256',
        },
        {
          id: 'o7-staff-handbook',
          title: 'คู่มือหรือแนวทางการปฏิบัติงานของครูและบุคลากรทางการศึกษา',
          url: 'https://sites.google.com/banpaphai.ac.th/itaonline2025/การบรหารงานและการใชจายงบประมาณ/คมอหรอแนวทางการปฏบตงานของ-ครและบคลากรทางการศกษา',
        },
        {
          id: 'o8-e-service',
          title: 'E-Service',
          url: 'https://sites.google.com/banpaphai.ac.th/itaonline2025/การบรหารงานและการใชจายงบประมาณ/e-service',
        },
      ],
    },
    {
      order: 3,
      id: 'services-procurement',
      title: 'การให้บริการและการติดต่อประสานงาน',
      subpageCount: 2,
      subpages: [
        {
          id: 'o9-procurement-list',
          title: 'รายการการจัดซื้อจัดจ้างหรือการจัดหาพัสดุและความก้าวหน้า',
          url: 'https://sites.google.com/banpaphai.ac.th/itaonline2025/การใหบรการและการตดตอประสานงาน/รายการการจดซอจดจางหรอการจดหาพสด-และความกาวหนาการจดซอจดจ',
        },
        {
          id: 'o10-procurement-report-2567',
          title: 'รายงานผลการจัดซื้อจัดจ้างหรือการจัดหาพัสดุประจำปีงบประมาณ พ.ศ. 2567',
          url: 'https://sites.google.com/banpaphai.ac.th/itaonline2025/การใหบรการและการตดตอประสานงาน/รายงานผลการจดซอจดจางหรอการจดหาพสดประจำปงบประมาณ-พ-ศ-2567',
        },
      ],
    },
    {
      order: 4,
      id: 'hr-development',
      title: 'การบริหารและพัฒนาทรัพยากรบุคคล',
      subpageCount: 2,
      subpages: [
        {
          id: 'o11-hr-plan',
          title: 'แผนการบริหารและพัฒนาทรัพยากรบุคคล',
          url: 'https://sites.google.com/banpaphai.ac.th/itaonline2025/การบรหารและพฒนาทรพยากรบคคล/แผนการบรหารและพฒนาทรพยากรบคคล',
        },
        {
          id: 'o12-ethics',
          title: 'ประมวลจริยธรรมและการขับเคลื่อนจริยธรรม',
          url: 'https://sites.google.com/banpaphai.ac.th/itaonline2025/การบรหารและพฒนาทรพยากรบคคล/ประมวลจรยธรรม-และการขบเคลอนจรยธรรม',
        },
      ],
    },
    {
      order: 5,
      id: 'anti-corruption',
      title: 'การป้องกันทุจริต',
      subpageCount: 4,
      subpages: [
        {
          id: 'o13-complaint-guideline',
          title: 'แนวปฏิบัติการจัดการเรื่องร้องเรียนการทุจริตและประพฤติมิชอบ',
          url: 'https://sites.google.com/banpaphai.ac.th/itaonline2025/การปองกนทจรต/แนวปฏบตการจดการเรองรองเรยนการทจรตและประพฤตมชอบ',
        },
        {
          id: 'o14-complaint-channel',
          title: 'ช่องทางแจ้งเรื่องร้องเรียนการทุจริตและประพฤติมิชอบ',
          url: 'https://sites.google.com/banpaphai.ac.th/itaonline2025/การปองกนทจรต/ชองทางแจงเรองรองเรยนการทจรตและประพฤตมชอบ',
        },
        {
          id: 'o15-no-gift-policy',
          title: 'ประกาศเจตนารมณ์และการสร้างวัฒนธรรมตามนโยบาย No Gift Policy',
          url: 'https://sites.google.com/banpaphai.ac.th/itaonline2025/การปองกนทจรต/ประกาศเจตนารมณและการสรางวฒนธรรมตามนโยบาย-no-gift-policy-จากการปฏบ',
        },
        {
          id: 'o16-bribery-risk',
          title: 'การประเมินความเสี่ยงที่อาจเกิดการให้หรือรับสินบนจากการดำเนินการตามภารกิจ',
          url: 'https://sites.google.com/banpaphai.ac.th/itaonline2025/การปองกนทจรต/การประเมนความเสยงทอาจเกดการใหรบสนบนจากการดำเนนการตามภากจ',
        },
      ],
    },
    {
      order: 6,
      id: 'integrity-promotion',
      title: 'การส่งเสริมคุณธรรมและความโปร่งใส',
      subpageCount: 2,
      subpages: [
        {
          id: 'o17-anti-corruption-plan',
          title: 'แนวทางการป้องกันทุจริต',
          url: 'https://sites.google.com/banpaphai.ac.th/itaonline2025/การสงเสรมคณธรรมและความโปรงใส/แนวทางการปองกนทจรต',
        },
        {
          id: 'o18-integrity-measures',
          title: 'มาตรการส่งเสริมคุณธรรมและความโปร่งใสภายในหน่วยงาน',
          url: 'https://sites.google.com/banpaphai.ac.th/itaonline2025/การสงเสรมคณธรรมและความโปรงใส/มาตรการสงเสรมคณธรรมและความโปรงใสภายในหนวยงาน',
        },
      ],
    },
  ],
}

/**
 * Editable announcements feed.
 * NOTE: Entries with `isPlaceholder: true` are illustrative templates because the
 * legacy Apps Script news database loads dynamically via `google.script.run`.
 * Replace or append real announcements directly in this array.
 */
export const announcements: AnnouncementItem[] = [
  {
    id: 'sample-supervision-2569',
    title: 'รายงานผลการนิเทศการศึกษา ภาคเรียนที่ 1 ปีการศึกษา 2569',
    category: 'วิชาการ',
    dateDisplay: 'ภาคเรียนที่ 1/2569',
    summary:
      'สรุปผลการนิเทศ 4 ตอน ครอบคลุมข้อมูลทั่วไป นโยบาย 3 ดี นโยบาย 4 สร้าง และประเด็น สพฐ. (รายการตัวอย่างสำหรับแก้ไขใน schoolData.ts)',
    isPlaceholder: true,
    linkUrl: '#services',
  },
  {
    id: 'sample-ita-2568',
    title: 'เปิดเผยข้อมูลสาธารณะ ITA Online ประจำปีงบประมาณ พ.ศ. 2568',
    category: 'ความโปร่งใส',
    dateDisplay: 'ปีงบประมาณ 2568',
    summary:
      'เผยแพร่ข้อมูล OIT ครบทั้ง 6 หมวด 19 หน้าย่อย เพื่อส่งเสริมความโปร่งใสและธรรมาภิบาลในสถานศึกษา',
    isPlaceholder: false,
    linkUrl: 'https://sites.google.com/banpaphai.ac.th/itaonline2025/ita-online',
  },
  {
    id: 'sample-bpp-service',
    title: 'พอร์ทัลระบบงานภายใน BPP Service สำหรับครูและบุคลากร',
    category: 'ประชาสัมพันธ์',
    dateDisplay: 'อัปเดตล่าสุด 2569',
    summary:
      'รวมทางเข้าใช้งานระบบเอกสารธุรการ เยี่ยมบ้านนักเรียน อาหารกลางวัน เกียรติบัตร และดูแลช่วยเหลือนักเรียน SDSS (รายการตัวอย่าง)',
    isPlaceholder: true,
    linkUrl: '#services',
  },
  {
    id: 'sample-facebook-updates',
    title: 'ติดตามภาพกิจกรรมและข่าวสารล่าสุดผ่านเพจ Facebook โรงเรียนบ้านป่าไผ่',
    category: 'กิจกรรม',
    dateDisplay: 'อัปเดตต่อเนื่อง',
    summary:
      'รับชมภาพบรรยากาศการเรียนรู้ กิจกรรมพัฒนาผู้เรียน และประกาศเร่งด่วนจากทางโรงเรียนผ่านช่องทาง Facebook อย่างเป็นทางการ (รายการตัวอย่าง)',
    isPlaceholder: true,
    linkUrl: 'https://www.facebook.com/bannpapai.school',
  },
]

export const schoolHistoryTimeline: SchoolHistoryMilestone[] = [
  {
    year: 'พ.ศ. 2512',
    title: 'ก่อตั้งโรงเรียนบ้านป่าไผ่',
    detail:
      'โรงเรียนบ้านป่าไผ่ ตั้งขึ้นเมื่อ พ.ศ. 2512 โดยอาศัยศาลาวัดป่าไผ่เป็นสถานที่เรียนชั่วคราว เปิดสอนชั้นประถมศึกษาปีที่ 1 ถึงชั้นประถมศึกษาปีที่ 2 และต่อมาได้รื้อถอนอาคารเรียนชั่วคราวของโรงเรียนจันทึกมาสร้างเป็นอาคารเรียน',
  },
  {
    year: 'พ.ศ. 2513',
    title: 'ก่อสร้างอาคารแบบ 005 บนเนื้อที่ 12 ไร่ 2 งาน',
    detail:
      'ในปี พ.ศ. 2513 นายจรินทร์ กาญจโนมัย นายอำเภอปากช่อง ได้ชักชวนพ่อค้า ประชาชนในตลาดป่าไผ่สมทบทุนสร้างอาคารแบบ 005 โดยอาศัยที่ดินของกองการสัตว์ทหารบก มีเนื้อที่ 12 ไร่ 2 งาน และขยายชั้นเรียนถึงชั้นประถมศึกษาปีที่ 3',
  },
  {
    year: 'พ.ศ. 2518',
    title: 'ปรับปรุงและสร้างอาคารเรียนใหม่',
    detail:
      'ในปี พ.ศ. 2518 นายจรวย ยิ่งสวัสดิ์ นายอำเภอปากช่องได้มาตรวจเยี่ยม เห็นว่าสถานที่ไม่เพียงพอกับจำนวนนักเรียน และอาคารเรียนหลังเดิมตั้งไม่ถูกทิศทาง ดูไม่สวยงาม จึงสั่งให้สร้างใหม่ โดยรื้อจากอาคารเดิมแล้วให้นักเรียนไปเรียนที่ศาลาวัดป่าไผ่',
  },
  {
    year: 'พ.ศ. 2522 – 2526',
    title: 'ขยายถึงชั้น ป.6 และสร้างอาคารเอนกประสงค์',
    detail:
      'ในวันที่ 1 พฤษภาคม พ.ศ. 2522 โรงเรียนได้ขยายชั้นเรียนถึงชั้นประถมศึกษาปีที่ 6 ตามโครงการของรัฐบาล ในปี พ.ศ. 2526 ได้รับงบประมาณจากสำนักงานคณะกรรมการการประถมศึกษาแห่งชาติสร้างอาคารเอนกประสงค์ 1 หลัง และขยายเป็น 7 ห้องเรียน',
  },
  {
    year: 'พ.ศ. 2528',
    title: 'ก่อสร้างสนามกีฬา สปช. และแต่งตั้งครูใหญ่',
    detail:
      'ในปี พ.ศ. 2528 ได้รับงบประมาณสร้างสนามกีฬาตามแบบ สปช. และแต่งตั้งให้นายธรรมนูญ เพ็ชรเสนา มาดำรงตำแหน่งครูใหญ่เมื่อวันที่ 1 พฤศจิกายน พ.ศ. 2528',
  },
  {
    year: 'พ.ศ. 2534 – 2535',
    title: 'อาคารเรียน สปช.105/29 และอาคารเอนกประสงค์ 202/26',
    detail:
      'ในปี พ.ศ. 2534 ได้รับงบประมาณจากสำนักงานคณะกรรมการการประถมศึกษาแห่งชาติสร้างอาคารเรียนตามแบบ สปช.105/29 หนึ่งหลัง และในปี พ.ศ. 2535 ได้รับงบประมาณสร้างอาคารเอนกประสงค์ตามแบบ 202/26 หนึ่งหลัง',
  },
  {
    year: 'พ.ศ. 2549 – 2552',
    title: 'ผ่านการรับรองมาตรฐาน สมศ. รอบที่ 2',
    detail:
      'วันที่ 1 พฤศจิกายน พ.ศ. 2549 แต่งตั้งให้นายสุชาติ งามสูงเนิน มาดำรงตำแหน่งผู้อำนวยการโรงเรียนจนถึงวันที่ 30 กันยายน พ.ศ. 2552 เนื่องจากเกษียณอายุราชการ และได้รับการประเมินจาก สมศ. รอบที่สอง ผ่านเกณฑ์ประเมินได้รับรองมาตรฐาน',
  },
  {
    year: 'พ.ศ. 2553 – 2555',
    title: 'ผ่านการรับรองมาตรฐาน สมศ. รอบที่ 3',
    detail:
      'วันที่ 14 มกราคม พ.ศ. 2553 นายคำรื่น ทองเหลื่อม ได้รับแต่งตั้งให้มาดำรงตำแหน่งผู้อำนวยการโรงเรียนบ้านป่าไผ่ พ.ศ. 2555 ได้รับการประเมินจาก สมศ. รอบที่สาม ผ่านเกณฑ์ประเมินได้รับรองมาตรฐาน',
  },
  {
    year: 'พ.ศ. 2559 – 2564',
    title: 'พัฒนาสถานศึกษาต่อเนื่อง',
    detail:
      'วันที่ 22 ธันวาคม พ.ศ. 2559 นายปุณณรัตน์ ธำรงพัฒนารักษ์ ได้รับแต่งตั้งให้มาดำรงตำแหน่งผู้อำนวยการโรงเรียนบ้านป่าไผ่ จนถึงวันที่ 30 ตุลาคม 2564',
  },
  {
    year: 'ปัจจุบัน',
    title: 'บริหารงานโดยนางสาวนภาพร คงแสนคำ',
    detail:
      'ปัจจุบัน นางสาวนภาพร คงแสนคำ ตำแหน่งผู้อำนวยการสถานศึกษา วิทยฐานะ ชำนาญการพิเศษ ดำรงตำแหน่งผู้อำนวยการโรงเรียนบ้านป่าไผ่ ปัจจุบันมีนักเรียน 64 คน ครูและบุคลากร 6 คน',
  },
]

export const campusGallery: CampusPhoto[] = [
  {
    id: 'main-building',
    title: 'อาคารเรียนหลัก 2 ชั้น และลานหน้าเสาธง',
    caption: 'อาคารเรียนหลัก ลานกิจกรรมหน้าเสาธง และศาลาพระพุทธรูปประจำโรงเรียน',
    imageUrl: './images/campus-main-building.jpg',
  },
  {
    id: 'school-sign',
    title: 'ป้ายหน้าโรงเรียนบ้านป่าไผ่',
    caption: 'ป้ายชื่อโรงเรียนบริเวณทางเข้าด้านหน้า ริมถนนเขตอำเภอปากช่อง',
    imageUrl: './images/campus-sign.jpg',
  },
  {
    id: 'blue-building',
    title: 'อาคารเรียนชั้นเดียวสีฟ้าเหลืองใต้ร่มไม้',
    caption: 'อาคารเรียนชั้นเดียวพร้อมบอร์ดประชาสัมพันธ์และการเรียนรู้กลางแจ้ง',
    imageUrl: './images/campus-blue-building.jpg',
  },
  {
    id: 'activity-building',
    title: 'อาคารปฐมวัยและพื้นที่กิจกรรม',
    caption: 'อาคารเรียนระดับปฐมวัยและมุมสนามเด็กเล่นสำหรับผู้เรียน',
    imageUrl: './images/campus-activity-building.jpg',
  },
  {
    id: 'canteen',
    title: 'โรงอาหารและอาคารอเนกประสงค์',
    caption: 'โรงอาหารและพื้นที่จัดกิจกรรมบริการอาหารกลางวันนักเรียน',
    imageUrl: './images/campus-canteen.jpg',
  },
  {
    id: 'restroom',
    title: 'ห้องสุขานักเรียน โครงการสุขาดี มีความสุข',
    caption: 'ห้องสุขานักเรียนที่สะอาด ปลอดภัย และปรับปรุงภูมิทัศน์ร่มรื่น',
    imageUrl: './images/campus-restroom.jpg',
  },
]

export const faqKnowledgeBase: FaqEntry[] = [
  {
    id: 'faq-location',
    question: 'โรงเรียนบ้านป่าไผ่ตั้งอยู่ที่ไหน และติดต่อเบอร์ใดได้บ้าง',
    keywords: ['ที่อยู่', 'ที่ตั้ง', 'เบอร์โทร', 'ติดต่อ', 'อีเมล', 'แผนที่', 'ปากช่อง'],
    answer:
      'โรงเรียนบ้านป่าไผ่ (Banpaphai School) ตั้งอยู่ที่ เลขที่ 399 หมู่ 1 ตำบลจันทึก อำเภอปากช่อง จังหวัดนครราชสีมา 30130 โทรศัพท์ 044-300-323 อีเมล 1030200753@pracharath.ac.th และติดตามข่าวสารได้ที่ Facebook: facebook.com/bannpapai.school',
    category: 'ติดต่อ',
  },
  {
    id: 'faq-vision',
    question: 'วิสัยทัศน์และคำขวัญของโรงเรียนบ้านป่าไผ่คืออะไร',
    keywords: ['วิสัยทัศน์', 'คำขวัญ', 'สังกัด', 'สพป', 'กลุ่มโรงเรียน', 'เป้าหมาย'],
    answer:
      'วิสัยทัศน์: "โรงเรียนบ้านป่าไผ่มุ่งพัฒนาผู้เรียนให้มีคุณภาพ มีวินัย ใฝ่เรียนรู้ มีคุณธรรม และดำรงชีวิตอย่างมีความสุขในสังคม" และคำขวัญคือ "เรียนดี กีฬาเด่น เน้นคุณธรรม น้อมนำหลักปรัชญาของเศรษฐกิจพอเพียง" สังกัด สพป.นครราชสีมา เขต 4 กลุ่มโรงเรียนปากช่อง',
    category: 'ทั่วไป',
  },
  {
    id: 'faq-history',
    question: 'ประวัติโรงเรียนและจำนวนนักเรียนครูปัจจุบันเป็นอย่างไร',
    keywords: ['ประวัติ', 'ก่อตั้ง', '2512', 'นักเรียน', 'ครู', 'จำนวน', 'บุคลากร', 'กี่คน', 'เนื้อที่'],
    answer:
      'โรงเรียนบ้านป่าไผ่ก่อตั้งเมื่อ พ.ศ. 2512 ปัจจุบันมีเนื้อที่ 12 ไร่ 2 งาน มีนักเรียน 64 คน ครูและบุคลากร 6 คน และผู้บริหาร 1 คน คือ นางสาวนภาพร คงแสนคำ ผู้อำนวยการสถานศึกษา',
    category: 'ทั่วไป',
  },
  {
    id: 'faq-director',
    question: 'ผู้อำนวยการโรงเรียนและผู้ดูแลเว็บไซต์คือใคร',
    keywords: ['ผู้อำนวยการ', 'ผอ', 'ผู้บริหาร', 'นภาพร', 'ศุภกร', 'เว็บมาสเตอร์', 'ผู้รับผิดชอบ'],
    answer:
      'ผู้อำนวยการสถานศึกษา คือ นางสาวนภาพร คงแสนคำ (วิทยฐานะ ชำนาญการพิเศษ, โทร. 0958819992) และครูผู้รับผิดชอบเว็บไซต์ คือ นายศุภกร สุเมธาลังการ (โทร. 0962187634)',
    category: 'ทั่วไป',
  },
  {
    id: 'faq-bpp-service',
    question: 'BPP Service มีระบบงานอะไรบ้าง',
    keywords: ['bpp', 'ระบบงาน', 'ธุรการ', 'เยี่ยมบ้าน', 'อาหารกลางวัน', 'เกียรติบัตร', 'ดูแลช่วยเหลือ'],
    answer:
      'BPP Service ประกอบด้วย 6 ระบบงาน ได้แก่ เอกสารธุรการ (BDMS), เยี่ยมบ้านนักเรียน, อาหารกลางวัน, เกียรติบัตร, ดูแลช่วยเหลือนักเรียน (SDSS) และระบบธุรการชั้นเรียน (กำลังเตรียมเปิดให้บริการ)',
    category: 'ระบบงาน',
  },
  {
    id: 'faq-ita',
    question: 'ITA Online 2025 เปิดเผยข้อมูลอะไรบ้าง',
    keywords: ['ita', 'oit', 'โปร่งใส', '2568', 'จัดซื้อจัดจ้าง', 'ร้องเรียน', 'no gift'],
    answer:
      'ITA Online 2025 ประจำปีงบประมาณ พ.ศ. 2568 แบ่งเป็น 6 หมวดใหญ่ 19 หน้าย่อย ครอบคลุมข้อมูลพื้นฐาน การใช้งบประมาณ การจัดซื้อจัดจ้าง การพัฒนาบุคคล การป้องกันทุจริต และการส่งเสริมคุณธรรมและความโปร่งใส',
    category: 'ระบบงาน',
  },
  {
    id: 'faq-structure',
    question: 'โครงสร้างการบริหารและกลุ่มสาระการเรียนรู้มีกี่กลุ่ม',
    keywords: ['โครงสร้าง', 'กลุ่มบริหาร', 'กลุ่มสาระ', 'วิชาการ', 'งบประมาณ', 'บุคคล', 'ทั่วไป'],
    answer:
      'แบ่งการบริหารออกเป็น 4 กลุ่มบริหารงาน (งบประมาณ 13 งาน, บุคคล 10 งาน, วิชาการและประกันคุณภาพ 14 งาน, ทั่วไป 22 งาน) และมีกลุ่มสาระการเรียนรู้ 10 กลุ่มสาระ ตั้งแต่ปฐมวัยจนถึงกิจกรรมพัฒนาผู้เรียน',
    category: 'บริหารและวิชาการ',
  },
  {
    id: 'faq-supervision',
    question: 'การนิเทศภาคเรียนที่ 1/2569 มีหัวข้ออะไรบ้าง',
    keywords: ['นิเทศ', '2569', '3 ดี', '4 สร้าง', 'สพฐ'],
    answer:
      'การนิเทศภาคเรียนที่ 1/2569 แบ่งเป็น 4 ตอน ได้แก่ ตอนที่ 1 ข้อมูลทั่วไป ตอนที่ 2 นโยบาย 3 ดี (บริบทดี 5 หัวข้อ, บริหารดี 7 หัวข้อ, บริการดี 5 หัวข้อ) ตอนที่ 3 นโยบาย 4 สร้าง และตอนที่ 4 ประเด็น สพฐ.',
    category: 'บริหารและวิชาการ',
  },
]

export const mainNavigation: SiteNavigationItem[] = [
  { id: 'home', label: 'หน้าแรก', href: '#hero' },
  { id: 'about', label: 'ข้อมูลสถานศึกษา', href: '#about' },
  { id: 'structure', label: 'โครงสร้างและบุคลากร', href: '#structure' },
  { id: 'news-ita', label: 'ข่าวสารและ ITA', href: '#news-ita' },
  { id: 'services', label: 'BPP Service & นิเทศ', href: '#services' },
  { id: 'contact', label: 'ติดต่อสอบถาม', href: '#contact' },
]

export const schoolYoutubeVideos: YoutubeVideoItem[] = [
  {
    id: 'x6T_35aZvoU',
    title: 'แนะนำโรงเรียน',
    watchUrl: 'https://youtu.be/x6T_35aZvoU',
    embedUrl: 'https://www.youtube.com/embed/x6T_35aZvoU',
  },
  {
    id: '8bxU4YkjbDs',
    title: 'การนิเทศการจัดการศึกษา Active Learning และ Obec Content Center',
    watchUrl: 'https://youtu.be/8bxU4YkjbDs',
    embedUrl: 'https://www.youtube.com/embed/8bxU4YkjbDs',
  },
  {
    id: 'e-k-Vq3TdMs',
    title: 'การจัดการเรียนรู้ประวัติศาสตร์และ Active Learning',
    watchUrl: 'https://youtu.be/e-k-Vq3TdMs',
    embedUrl: 'https://www.youtube.com/embed/e-k-Vq3TdMs',
  },
]

export const educationNewsLinks: EducationNewsLink[] = [
  {
    id: 'google-news',
    title: 'ติดตามข่าวการศึกษาไทยล่าสุด',
    source: 'Google News',
    url: 'https://news.google.com/search?q=%E0%B8%82%E0%B9%88%E0%B8%B2%E0%B8%A7%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%A8%E0%B8%B6%E0%B8%81%E0%B8%A9%E0%B8%B2%E0%B9%84%E0%B8%97%E0%B8%A2&hl=th&gl=TH&ceid=TH:th',
    dateLabel: 'อัปเดตต่อเนื่อง',
  },
  {
    id: 'moe',
    title: 'ข่าวนโยบายและกิจกรรมด้านการศึกษา',
    source: 'กระทรวงศึกษาธิการ (MOE)',
    url: 'https://www.moe.go.th/',
    dateLabel: 'เว็บไซต์ทางการ',
  },
  {
    id: 'obec',
    title: 'อัปเดตประกาศและข่าวสารสถานศึกษา',
    source: 'สพฐ. (OBEC)',
    url: 'https://www.obec.go.th/',
    dateLabel: 'หน่วยงานต้นสังกัด',
  },
]
