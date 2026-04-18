import type { Family } from '../lib/supabase';

interface AnimalIconsProps {
  families: Family[];
  selectedFamilies: Set<string>;
  onToggle: (id: string) => void;
}

function AnimalSvg({ animal, color, size = 28 }: { animal: string; color: string; size?: number }) {
  switch (animal) {
    case 'sea_turtle':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <ellipse cx="16" cy="16" rx="8" ry="6" fill={color} opacity="0.9" />
          <ellipse cx="16" cy="16" rx="5.5" ry="4" fill={color} opacity="0.5" />
          <ellipse cx="8" cy="13" rx="4" ry="2.5" fill={color} opacity="0.8" transform="rotate(-30 8 13)" />
          <ellipse cx="24" cy="13" rx="4" ry="2.5" fill={color} opacity="0.8" transform="rotate(30 24 13)" />
          <ellipse cx="9" cy="20" rx="3.5" ry="2" fill={color} opacity="0.8" transform="rotate(30 9 20)" />
          <ellipse cx="23" cy="20" rx="3.5" ry="2" fill={color} opacity="0.8" transform="rotate(-30 23 20)" />
          <ellipse cx="16" cy="10" rx="2.5" ry="3" fill={color} opacity="0.9" />
          <ellipse cx="16" cy="23" rx="1.5" ry="2.5" fill={color} opacity="0.9" />
          <ellipse cx="16" cy="16" rx="4" ry="3" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="0.8" />
        </svg>
      );
    case 'elephant':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <ellipse cx="17" cy="19" rx="9" ry="7" fill={color} opacity="0.9" />
          <circle cx="12" cy="13" r="6" fill={color} opacity="0.9" />
          <path d="M9 19 Q5 22 6 26 Q7 28 9 27 Q10 24 11 22" fill={color} opacity="0.9" />
          <path d="M11 22 Q8 24 8 27" stroke={color} strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.9" />
          <ellipse cx="9" cy="13" rx="3" ry="2" fill={color} opacity="0.7" />
          <circle cx="10.5" cy="12" r="1" fill="rgba(0,0,0,0.5)" />
          <path d="M12 9 Q10 5 8 7" stroke={color} strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M14 8 Q14 4 12 5" stroke={color} strokeWidth="2" strokeLinecap="round" fill="none" />
          <ellipse cx="21" cy="24" rx="2" ry="3" fill={color} opacity="0.8" />
          <ellipse cx="15" cy="24" rx="2" ry="3" fill={color} opacity="0.8" />
        </svg>
      );
    case 'raccoon':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="10" fill={color} opacity="0.9" />
          <ellipse cx="16" cy="16" rx="10" ry="8" fill={color} opacity="0.9" />
          <path d="M10 8 Q8 4 11 5 Q13 6 13 9" fill={color} opacity="0.9" />
          <path d="M22 8 Q24 4 21 5 Q19 6 19 9" fill={color} opacity="0.9" />
          <ellipse cx="12" cy="15" rx="3" ry="2.5" fill="rgba(0,0,0,0.35)" />
          <ellipse cx="20" cy="15" rx="3" ry="2.5" fill="rgba(0,0,0,0.35)" />
          <circle cx="12" cy="15" r="1.2" fill="rgba(0,0,0,0.7)" />
          <circle cx="20" cy="15" r="1.2" fill="rgba(0,0,0,0.7)" />
          <path d="M13 19 Q16 21 19 19" stroke="rgba(0,0,0,0.5)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <ellipse cx="16" cy="19" rx="2" ry="1.2" fill="rgba(0,0,0,0.2)" />
          <path d="M6 14 Q4 13 5 15 Q6 17 7 16" fill="rgba(255,255,255,0.4)" />
          <path d="M26 14 Q28 13 27 15 Q26 17 25 16" fill="rgba(255,255,255,0.4)" />
        </svg>
      );
    case 'dog':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <ellipse cx="16" cy="18" rx="9" ry="7" fill={color} opacity="0.9" />
          <circle cx="16" cy="12" r="7" fill={color} opacity="0.9" />
          <path d="M9 9 Q7 4 10 6 Q12 7 11 11" fill={color} opacity="0.9" />
          <path d="M23 9 Q25 4 22 6 Q20 7 21 11" fill={color} opacity="0.9" />
          <circle cx="13" cy="12" r="1.5" fill="rgba(0,0,0,0.6)" />
          <circle cx="19" cy="12" r="1.5" fill="rgba(0,0,0,0.6)" />
          <ellipse cx="16" cy="15" rx="3" ry="2" fill="rgba(255,200,180,0.6)" />
          <path d="M14 17 Q16 19 18 17" stroke="rgba(0,0,0,0.4)" strokeWidth="1" fill="none" strokeLinecap="round" />
          <ellipse cx="10" cy="22" rx="2" ry="3" fill={color} opacity="0.8" />
          <ellipse cx="22" cy="22" rx="2" ry="3" fill={color} opacity="0.8" />
          <path d="M22 22 Q26 23 25 19" stroke={color} strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.9" />
        </svg>
      );
    default:
      return <div style={{ width: size, height: size, background: color, borderRadius: '50%' }} />;
  }
}

const ANIMAL_NAMES: Record<string, string> = {
  sea_turtle: 'Jūros vėžlys',
  elephant: 'Dramblys',
  raccoon: 'Meškėnas',
  dog: 'Šuo',
};

export default function AnimalIcons({ families, selectedFamilies, onToggle }: AnimalIconsProps) {
  return (
    <div className="flex flex-col gap-2">
      {families.map((family) => {
        const isSelected = selectedFamilies.has(family.id);
        return (
          <button
            key={family.id}
            onClick={() => onToggle(family.id)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group pointer-events-auto"
            style={{
              background: isSelected ? `${family.color}22` : 'rgba(255,255,255,0.04)',
              border: `1px solid ${isSelected ? family.color + '55' : 'rgba(255,255,255,0.08)'}`,
            }}
            title={family.members.join(', ')}
          >
            <div
              className="flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
              style={{ filter: isSelected ? 'none' : 'grayscale(0.6) opacity(0.5)' }}
            >
              <AnimalSvg animal={family.animal} color={family.color} size={28} />
            </div>
            <div className="flex flex-col items-start min-w-0">
              <span
                className="text-xs font-medium leading-tight"
                style={{ color: isSelected ? family.color : 'rgba(255,255,255,0.4)' }}
              >
                {ANIMAL_NAMES[family.animal] ?? family.name}
              </span>
              <span className="text-white/25 text-[10px] leading-tight truncate max-w-[110px]">
                {family.members.join(', ')}
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}

export { AnimalSvg, ANIMAL_NAMES };
