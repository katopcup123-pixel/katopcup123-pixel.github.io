import { cn } from '@/lib/utils'

export interface SchoolMascotsProps {
  showDecorations: boolean
  className?: string
}

function BambooStalkSvg({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 120 260"
      className={cn('h-52 w-24 drop-shadow-sm', flip && '-scale-x-100')}
      fill="none"
    >
      {/* Main bamboo culms */}
      <rect x="34" y="42" width="14" height="218" rx="7" fill="#43A047" opacity="0.85" />
      <rect x="60" y="18" width="16" height="242" rx="8" fill="#2E7D32" opacity="0.9" />
      {/* Bamboo nodes */}
      <rect x="32" y="96" width="18" height="4" rx="2" fill="#A5D6A7" />
      <rect x="32" y="156" width="18" height="4" rx="2" fill="#A5D6A7" />
      <rect x="32" y="214" width="18" height="4" rx="2" fill="#A5D6A7" />
      <rect x="58" y="72" width="20" height="4" rx="2" fill="#C8E6C9" />
      <rect x="58" y="136" width="20" height="4" rx="2" fill="#C8E6C9" />
      <rect x="58" y="198" width="20" height="4" rx="2" fill="#C8E6C9" />
      {/* Leaves */}
      <path d="M62 68C44 52 24 54 14 66C28 76 46 76 62 68Z" fill="#66BB6A" />
      <path d="M76 52C94 36 110 42 116 54C102 64 88 62 76 52Z" fill="#4CAF50" />
      <path d="M34 128C16 116 6 122 2 134C14 142 26 140 34 128Z" fill="#81C784" />
      <path d="M76 118C96 106 112 114 118 126C104 134 88 130 76 118Z" fill="#66BB6A" />
      <path d="M60 176C42 164 26 170 18 182C32 190 48 186 60 176Z" fill="#4CAF50" />
    </svg>
  )
}

function StudentMascotSvg({ variant }: { variant: 'left' | 'right' }) {
  const scarfColor = variant === 'left' ? '#1E88E5' : '#FFB300'
  const badgeColor = variant === 'left' ? '#FFB300' : '#1E88E5'

  return (
    <svg viewBox="0 0 110 120" className="h-24 w-22 drop-shadow-md" fill="none">
      {/* Ears */}
      <circle cx="30" cy="28" r="11" fill="#0E2D52" />
      <circle cx="80" cy="28" r="11" fill="#0E2D52" />
      {/* Head */}
      <ellipse cx="55" cy="48" rx="30" ry="26" fill="#FFFFFF" stroke="#90CAF9" strokeWidth="2.5" />
      {/* Cute panda/school eye patches */}
      <ellipse cx="42" cy="46" rx="7" ry="8" transform="rotate(-12 42 46)" fill="#0E2D52" />
      <ellipse cx="68" cy="46" rx="7" ry="8" transform="rotate(12 68 46)" fill="#0E2D52" />
      <circle cx="43" cy="44" r="2.3" fill="#FFFFFF" />
      <circle cx="67" cy="44" r="2.3" fill="#FFFFFF" />
      {/* Rosy cheeks */}
      <ellipse cx="33" cy="54" rx="4.5" ry="2.8" fill="#FF8A80" opacity="0.7" />
      <ellipse cx="77" cy="54" rx="4.5" ry="2.8" fill="#FF8A80" opacity="0.7" />
      {/* Smile */}
      <path d="M50 56Q55 61 60 56" stroke="#0E2D52" strokeWidth="2.2" strokeLinecap="round" />
      {/* School uniform body */}
      <path d="M31 74C31 68 79 68 79 74L84 106C84 111 26 111 26 106Z" fill="#FFFFFF" stroke="#90CAF9" strokeWidth="2" />
      <path d="M27 92H83L84 106C84 111 26 111 26 106Z" fill="#0D47A1" />
      {/* Collar & star badge */}
      <path d="M44 72L55 83L66 72" fill={scarfColor} />
      <circle cx="66" cy="83" r="4.5" fill={badgeColor} />
      {/* Book or bamboo shoot */}
      {variant === 'left' ? (
        <rect x="70" y="79" width="18" height="22" rx="3" fill="#36A852" stroke="#FFFFFF" strokeWidth="1.5" />
      ) : (
        <path d="M22 66L28 96" stroke="#43A047" strokeWidth="5" strokeLinecap="round" />
      )}
    </svg>
  )
}

function TeacherMascotSvg() {
  return (
    <svg viewBox="0 0 116 124" className="h-24 w-24 drop-shadow-md" fill="none">
      {/* Graduation/teacher cap */}
      <path d="M26 26L58 14L90 26L58 38Z" fill="#0D47A1" />
      <rect x="40" y="29" width="36" height="8" rx="3" fill="#1E88E5" />
      <path d="M84 27V42" stroke="#FFB300" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="84" cy="43" r="3" fill="#FFB300" />
      {/* Head */}
      <circle cx="58" cy="54" r="24" fill="#FFE0B2" stroke="#FFB74D" strokeWidth="2" />
      {/* Glasses */}
      <rect x="39" y="47" width="15" height="10" rx="4" stroke="#0D47A1" strokeWidth="2" fill="#FFFFFF" fillOpacity="0.45" />
      <rect x="62" y="47" width="15" height="10" rx="4" stroke="#0D47A1" strokeWidth="2" fill="#FFFFFF" fillOpacity="0.45" />
      <line x1="54" y1="52" x2="62" y2="52" stroke="#0D47A1" strokeWidth="2" />
      <circle cx="46.5" cy="52" r="2" fill="#0E2D52" />
      <circle cx="69.5" cy="52" r="2" fill="#0E2D52" />
      {/* Friendly smile */}
      <path d="M51 64Q58 70 65 64" stroke="#C62828" strokeWidth="2.2" strokeLinecap="round" />
      {/* Coat */}
      <path d="M34 80C34 74 82 74 82 80L88 112H28Z" fill="#1E88E5" />
      <path d="M50 77L58 92L66 77Z" fill="#FFFFFF" />
      <rect x="56" y="84" width="4" height="14" rx="2" fill="#FFB300" />
      {/* Pointer / greeting hand */}
      <circle cx="24" cy="86" r="6" fill="#FFE0B2" />
      <line x1="22" y1="84" x2="10" y2="62" stroke="#FFB300" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

export function SchoolMascots({ showDecorations, className }: SchoolMascotsProps) {
  if (!showDecorations) return null

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none fixed inset-0 z-10 hidden overflow-hidden select-none xl:block',
        className
      )}
    >
      {/* Bamboo Left */}
      <div className="cloud-drift absolute bottom-0 left-1 opacity-80 dark:opacity-65">
        <BambooStalkSvg />
      </div>

      {/* Bamboo Right */}
      <div
        className="cloud-drift absolute right-1 bottom-0 opacity-80 dark:opacity-65"
        style={{ animationDelay: '2.5s', animationDuration: '16s' }}
      >
        <BambooStalkSvg flip />
      </div>

      {/* Mascot Teacher (Upper Left Side) */}
      <div
        className="cloud-drift absolute top-28 left-3 opacity-90 dark:opacity-80"
        style={{ animationDelay: '1s', animationDuration: '11s' }}
      >
        <TeacherMascotSvg />
      </div>

      {/* Mascot Left (Lower Left Side) */}
      <div
        className="cloud-drift absolute bottom-24 left-6 opacity-90 dark:opacity-80"
        style={{ animationDelay: '3s', animationDuration: '12s' }}
      >
        <StudentMascotSvg variant="left" />
      </div>

      {/* Mascot Right (Mid-Lower Right Side, clear of FloatingSupportChat FAB) */}
      <div
        className="cloud-drift absolute top-1/2 right-4 -translate-y-1/2 opacity-90 dark:opacity-80"
        style={{ animationDelay: '1.8s', animationDuration: '13s' }}
      >
        <StudentMascotSvg variant="right" />
      </div>
    </div>
  )
}

export default SchoolMascots
