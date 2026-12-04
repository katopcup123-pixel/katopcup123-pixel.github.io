import { useCallback, useEffect, useState } from 'react'

export type PageId =
  | 'home'
  | 'about'
  | 'staff'
  | 'structure'
  | 'news'
  | 'services'
  | 'supervision'
  | 'contact'

export interface PageMeta {
  id: PageId
  hash: string
  label: string
  shortLabel: string
  color: string
}

export const PAGE_ROUTES: PageMeta[] = [
  {
    id: 'home',
    hash: '#/',
    label: 'หน้าแรก',
    shortLabel: 'หน้าแรก',
    color: '#1E88E5',
  },
  {
    id: 'about',
    hash: '#/about',
    label: 'ข้อมูลสถานศึกษา',
    shortLabel: 'ข้อมูลโรงเรียน',
    color: '#2D9CDB',
  },
  {
    id: 'staff',
    hash: '#/staff',
    label: 'ครูและบุคลากร',
    shortLabel: 'บุคลากร',
    color: '#45B36B',
  },
  {
    id: 'structure',
    hash: '#/structure',
    label: 'โครงสร้างบริหาร',
    shortLabel: 'โครงสร้าง',
    color: '#6C5CE7',
  },
  {
    id: 'news',
    hash: '#/news',
    label: 'ประชาสัมพันธ์ & ITA',
    shortLabel: 'ข่าว & ITA',
    color: '#F2994A',
  },
  {
    id: 'services',
    hash: '#/services',
    label: 'BPP Service',
    shortLabel: 'BPP Service',
    color: '#D85DA1',
  },
  {
    id: 'supervision',
    hash: '#/supervision',
    label: 'นิเทศ 1/2569',
    shortLabel: 'นิเทศ 1/2569',
    color: '#FF9500',
  },
  {
    id: 'contact',
    hash: '#/contact',
    label: 'ติดต่อสอบถาม',
    shortLabel: 'ติดต่อ',
    color: '#2BB3B8',
  },
]

function parseHashToPage(rawHash: string): PageId {
  const normalized = rawHash.replace(/^#\/?/, '').trim().toLowerCase()
  if (!normalized || normalized === 'home') return 'home'
  const found = PAGE_ROUTES.find((route) => route.id === normalized)
  return found ? found.id : 'home'
}

export function usePageRoute() {
  const [activePage, setActivePage] = useState<PageId>(() => {
    if (typeof window === 'undefined') return 'home'
    return parseHashToPage(window.location.hash)
  })

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(parseHashToPage(window.location.hash))
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const navigate = useCallback((page: PageId) => {
    const targetRoute =
      PAGE_ROUTES.find((route) => route.id === page) ?? PAGE_ROUTES[0]
    if (window.location.hash !== targetRoute.hash) {
      window.location.hash = targetRoute.hash
    }
    setActivePage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  return { activePage, navigate }
}
