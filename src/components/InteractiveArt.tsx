import React from 'react';

export type VisualMood = 'happy' | 'sad' | 'thirsty' | 'cold' | 'hot';

export const PlantVisualSVG: React.FC<{
  plantId: string;
  mood?: VisualMood;
  className?: string;
}> = ({ plantId, mood = 'happy', className = 'w-40 h-40' }) => {
  const isSad = mood !== 'happy';

  if (plantId === 'cactus') {
    return (
      <svg viewBox="0 0 180 180" className={className} aria-label="Cây xương rồng">
        <defs>
          <radialGradient id="cactusSun" cx="50%" cy="30%" r="50%">
            <stop offset="0%" stopColor="#FFF7D6" />
            <stop offset="100%" stopColor="#FFFDF4" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="90" cy="70" r="70" fill="url(#cactusSun)" />
        {/* Pot */}
        <path d="M54 126 L126 126 L116 164 L64 164 Z" fill="#D97745" stroke="#9A4A23" strokeWidth="3" />
        <rect x="48" y="116" width="84" height="14" rx="6" fill="#E58B5B" stroke="#9A4A23" strokeWidth="3" />
        {/* Sand / Waterlogging indicator */}
        <ellipse cx="90" cy="118" rx="34" ry="5" fill={mood === 'sad' ? '#45B7E8' : '#E7C582'} />
        {/* Cactus arms & body */}
        <path
          d="M72 118 L72 60 Q72 40 90 40 Q108 40 108 60 L108 118 Z"
          fill={isSad ? '#9CB86B' : '#55B85A'}
          stroke="#2E7D32"
          strokeWidth="3"
        />
        <path
          d="M72 90 Q50 90 50 72 Q50 62 58 62 Q66 62 66 74 L66 78 L72 78"
          fill={isSad ? '#9CB86B' : '#55B85A'}
          stroke="#2E7D32"
          strokeWidth="3"
        />
        <path
          d="M108 82 Q130 82 130 66 Q130 56 122 56 Q114 56 114 66 L114 70 L108 70"
          fill={isSad ? '#9CB86B' : '#55B85A'}
          stroke="#2E7D32"
          strokeWidth="3"
        />
        {/* Little flower when happy */}
        {!isSad && (
          <g>
            <circle cx="90" cy="36" r="8" fill="#FF7EA5" />
            <circle cx="90" cy="36" r="3.5" fill="#FFD34E" />
          </g>
        )}
        {/* Face */}
        <circle cx="82" cy="70" r="3.5" fill="#1E293B" />
        <circle cx="98" cy="70" r="3.5" fill="#1E293B" />
        {isSad ? (
          <path d="M83 84 Q90 78 97 84" stroke="#1E293B" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        ) : (
          <path d="M83 79 Q90 86 97 79" stroke="#1E293B" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        )}
      </svg>
    );
  }

  if (plantId === 'waterlily') {
    return (
      <svg viewBox="0 0 180 180" className={className} aria-label="Cây hoa súng">
        {/* Pond water */}
        <ellipse cx="90" cy="128" rx="74" ry="30" fill="#7DD3FC" stroke="#0284C7" strokeWidth="3" />
        <ellipse cx="90" cy="128" rx="56" ry="20" fill="#BAE6FD" opacity="0.7" />
        {/* Lily pads */}
        <path d="M40 124 A28 13 0 1 1 82 132 L62 124 Z" fill="#55B85A" stroke="#2E7D32" strokeWidth="2.5" />
        <path d="M100 130 A26 12 0 1 1 144 124 L122 126 Z" fill="#4CAF50" stroke="#2E7D32" strokeWidth="2.5" />
        {/* Stem */}
        <path d="M90 124 Q88 104 90 86" stroke="#2E7D32" strokeWidth="4" fill="none" />
        {/* Petals */}
        <ellipse cx="76" cy="74" rx="11" ry="20" transform="rotate(-24 76 74)" fill="#F9A8D4" stroke="#DB2777" strokeWidth="2" />
        <ellipse cx="104" cy="74" rx="11" ry="20" transform="rotate(24 104 74)" fill="#F9A8D4" stroke="#DB2777" strokeWidth="2" />
        <ellipse cx="90" cy="68" rx="12" ry="23" fill="#F472B6" stroke="#DB2777" strokeWidth="2" />
        <circle cx="90" cy="72" r="9" fill="#FFD34E" />
        <circle cx="87" cy="71" r="1.8" fill="#1E293B" />
        <circle cx="93" cy="71" r="1.8" fill="#1E293B" />
        <path d="M87 75 Q90 78 93 75" stroke="#1E293B" strokeWidth="1.6" fill="none" />
      </svg>
    );
  }

  if (plantId === 'bougainvillea') {
    return (
      <svg viewBox="0 0 180 180" className={className} aria-label="Cây hoa giấy">
        <path d="M60 126 L120 126 L112 162 L68 162 Z" fill="#C26D43" stroke="#7C3F21" strokeWidth="3" />
        <rect x="54" y="118" width="72" height="12" rx="5" fill="#D98254" stroke="#7C3F21" strokeWidth="3" />
        <path d="M90 118 Q86 92 78 72 M90 100 Q105 84 114 68" stroke="#6D4C41" strokeWidth="5" fill="none" strokeLinecap="round" />
        {/* Leaves */}
        <ellipse cx="72" cy="86" rx="13" ry="8" transform={isSad ? 'rotate(28 72 86)' : 'rotate(-15 72 86)'} fill={isSad ? '#A3B86C' : '#55B85A'} stroke="#2E7D32" strokeWidth="2" />
        <ellipse cx="110" cy="84" rx="13" ry="8" transform={isSad ? 'rotate(-28 110 84)' : 'rotate(15 110 84)'} fill={isSad ? '#A3B86C' : '#55B85A'} stroke="#2E7D32" strokeWidth="2" />
        {/* Pink paper bracts */}
        <circle cx="72" cy="58" r="15" fill={isSad ? '#F9A8D4' : '#EC4899'} opacity="0.9" />
        <circle cx="95" cy="48" r="16" fill={isSad ? '#F9A8D4' : '#F43F5E'} opacity="0.9" />
        <circle cx="116" cy="60" r="14" fill={isSad ? '#F9A8D4' : '#EC4899'} opacity="0.9" />
        <circle cx="90" cy="64" r="13" fill="#FB7185" />
        {/* Face on center flower */}
        <circle cx="86" cy="62" r="2.2" fill="#1E293B" />
        <circle cx="94" cy="62" r="2.2" fill="#1E293B" />
        {isSad ? (
          <path d="M86 69 Q90 65 94 69" stroke="#1E293B" strokeWidth="2" fill="none" />
        ) : (
          <path d="M86 67 Q90 71 94 67" stroke="#1E293B" strokeWidth="2" fill="none" />
        )}
      </svg>
    );
  }

  if (plantId === 'orchid') {
    return (
      <svg viewBox="0 0 180 180" className={className} aria-label="Cây hoa lan">
        {/* Wood bark mount */}
        <rect x="44" y="106" width="92" height="24" rx="10" fill="#8D6E63" stroke="#5D4037" strokeWidth="3" />
        {/* Aerial roots */}
        <path d="M74 114 Q62 132 52 142 M90 116 Q92 136 86 150 M106 114 Q118 134 128 144" stroke="#E2E8F0" strokeWidth="4" fill="none" strokeLinecap="round" />
        {/* Leaves */}
        <ellipse cx="68" cy="96" rx="22" ry="10" transform="rotate(-20 68 96)" fill={isSad ? '#D4B859' : '#55B85A'} stroke="#2E7D32" strokeWidth="2.5" />
        <ellipse cx="112" cy="96" rx="22" ry="10" transform="rotate(20 112 96)" fill={isSad ? '#D4B859' : '#55B85A'} stroke="#2E7D32" strokeWidth="2.5" />
        {/* Stem & purple orchid blooms */}
        <path d="M90 106 Q90 68 106 46" stroke="#3C8E40" strokeWidth="4" fill="none" />
        <g transform="translate(86, 52)">
          <circle cx="-12" cy="0" r="10" fill="#C4B5FD" stroke="#7C3AED" strokeWidth="2" />
          <circle cx="12" cy="0" r="10" fill="#C4B5FD" stroke="#7C3AED" strokeWidth="2" />
          <circle cx="0" cy="-12" r="10" fill="#A78BFA" stroke="#7C3AED" strokeWidth="2" />
          <circle cx="0" cy="8" r="8" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />
        </g>
        {isSad && (
          <circle cx="142" cy="34" r="16" fill="#FF9848" opacity="0.85" />
        )}
      </svg>
    );
  }

  // Default Cây Mầm (Sprout)
  return (
    <svg viewBox="0 0 180 180" className={className} aria-label="Cây Mầm">
      <path d="M58 124 L122 124 L114 162 L66 162 Z" fill="#D97745" stroke="#9A4A23" strokeWidth="3" />
      <rect x="52" y="116" width="76" height="12" rx="5" fill="#E58B5B" stroke="#9A4A23" strokeWidth="3" />
      <ellipse cx="90" cy="118" rx="30" ry="5" fill={isSad ? '#5D4037' : '#795548'} />
      <path d="M90 118 L90 76" stroke="#3C8E40" strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="72" cy="68" rx="18" ry="10" transform="rotate(-24 72 68)" fill="#55B85A" stroke="#2E7D32" strokeWidth="2.5" />
      <ellipse cx="108" cy="68" rx="18" ry="10" transform="rotate(24 108 68)" fill="#55B85A" stroke="#2E7D32" strokeWidth="2.5" />
      <circle cx="90" cy="88" r="18" fill="#86EFAC" stroke="#2E7D32" strokeWidth="2.5" />
      <circle cx="84" cy="85" r="2.6" fill="#1E293B" />
      <circle cx="96" cy="85" r="2.6" fill="#1E293B" />
      {isSad ? (
        <path d="M84 95 Q90 90 96 95" stroke="#1E293B" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      ) : (
        <path d="M84 91 Q90 97 96 91" stroke="#1E293B" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      )}
    </svg>
  );
};

export const AnimalVisualSVG: React.FC<{
  animalId: string;
  mood?: VisualMood;
  className?: string;
}> = ({ animalId, mood = 'happy', className = 'w-40 h-40' }) => {
  const isSad = mood !== 'happy';

  if (animalId === 'poultry' || animalId === 'duck' || animalId === 'chick') {
    return (
      <svg viewBox="0 0 180 180" className={className} aria-label="Gà con và vịt">
        {mood === 'cold' && (
          <path d="M26 42 L44 42 M32 34 L38 50 M136 46 L154 46 M142 38 L148 54" stroke="#45B7E8" strokeWidth="3" strokeLinecap="round" />
        )}
        <ellipse cx="90" cy="148" rx="54" ry="12" fill={mood === 'cold' ? '#BAE6FD' : '#DCFCE7'} />
        {/* Chick / Duckling body */}
        <ellipse cx="90" cy="112" rx="34" ry="30" fill="#FFD34E" stroke="#D97706" strokeWidth="3" />
        <circle cx="90" cy="70" r="26" fill="#FFE07D" stroke="#D97706" strokeWidth="3" />
        {/* Crest */}
        <path d="M84 44 Q90 32 96 44" stroke="#EF4444" strokeWidth="4" fill="none" strokeLinecap="round" />
        {/* Wings */}
        <ellipse cx="58" cy="110" rx="10" ry="18" transform="rotate(18 58 110)" fill="#FBBF24" stroke="#D97706" strokeWidth="2.5" />
        <ellipse cx="122" cy="110" rx="10" ry="18" transform="rotate(-18 122 110)" fill="#FBBF24" stroke="#D97706" strokeWidth="2.5" />
        {/* Eyes & Beak */}
        <circle cx="80" cy="66" r="3.4" fill="#1E293B" />
        <circle cx="100" cy="66" r="3.4" fill="#1E293B" />
        <polygon points="84,74 96,74 90,84" fill="#FF9848" stroke="#C2410C" strokeWidth="2" />
        {isSad && (
          <path d="M76 58 L84 61 M104 58 L96 61" stroke="#1E293B" strokeWidth="2.4" strokeLinecap="round" />
        )}
      </svg>
    );
  }

  if (animalId === 'pig') {
    return (
      <svg viewBox="0 0 180 180" className={className} aria-label="Bạn Lợn">
        <ellipse cx="90" cy="148" rx="58" ry="12" fill={isSad ? '#D6D3D1' : '#DCFCE7'} />
        <ellipse cx="90" cy="112" rx="42" ry="32" fill="#FBCFE8" stroke="#DB2777" strokeWidth="3" />
        <circle cx="90" cy="74" r="30" fill="#FBCFE8" stroke="#DB2777" strokeWidth="3" />
        <polygon points="62,56 72,38 80,52" fill="#F9A8D4" stroke="#DB2777" strokeWidth="2.5" />
        <polygon points="118,56 108,38 100,52" fill="#F9A8D4" stroke="#DB2777" strokeWidth="2.5" />
        {/* Snout */}
        <ellipse cx="90" cy="80" rx="13" ry="9" fill="#F472B6" stroke="#BE185D" strokeWidth="2" />
        <circle cx="85" cy="80" r="2.2" fill="#831843" />
        <circle cx="95" cy="80" r="2.2" fill="#831843" />
        <circle cx="77" cy="67" r="3" fill="#1E293B" />
        <circle cx="103" cy="67" r="3" fill="#1E293B" />
      </svg>
    );
  }

  if (animalId === 'buffalo') {
    return (
      <svg viewBox="0 0 180 180" className={className} aria-label="Trâu và bò">
        {mood === 'hot' && <circle cx="144" cy="36" r="16" fill="#FF9848" />}
        <ellipse cx="90" cy="148" rx="60" ry="12" fill="#DCFCE7" />
        <ellipse cx="90" cy="114" rx="46" ry="30" fill="#78716C" stroke="#44403C" strokeWidth="3" />
        {/* Horns */}
        <path d="M58 64 Q36 50 48 34 Q54 48 68 56" fill="#E7E5E4" stroke="#57534E" strokeWidth="2.5" />
        <path d="M122 64 Q144 50 132 34 Q126 48 112 56" fill="#E7E5E4" stroke="#57534E" strokeWidth="2.5" />
        <circle cx="90" cy="74" r="28" fill="#87807B" stroke="#44403C" strokeWidth="3" />
        <ellipse cx="90" cy="84" rx="16" ry="10" fill="#D6D3D1" stroke="#57534E" strokeWidth="2" />
        <circle cx="78" cy="68" r="3" fill="#1E293B" />
        <circle cx="102" cy="68" r="3" fill="#1E293B" />
      </svg>
    );
  }

  // Pet / Bunny / Dog & Cat
  return (
    <svg viewBox="0 0 180 180" className={className} aria-label="Thú cưng">
      <ellipse cx="90" cy="148" rx="54" ry="12" fill="#E0F2FE" />
      {/* Bunny / Puppy ears */}
      <ellipse cx="70" cy="40" rx="10" ry="24" transform="rotate(-10 70 40)" fill="#FFFDF4" stroke="#94A3B8" strokeWidth="3" />
      <ellipse cx="110" cy="40" rx="10" ry="24" transform="rotate(10 110 40)" fill="#FFFDF4" stroke="#94A3B8" strokeWidth="3" />
      <ellipse cx="70" cy="42" rx="5" ry="14" transform="rotate(-10 70 42)" fill="#FBCFE8" />
      <ellipse cx="110" cy="42" rx="5" ry="14" transform="rotate(10 110 42)" fill="#FBCFE8" />
      <ellipse cx="90" cy="116" rx="32" ry="28" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="3" />
      <circle cx="90" cy="76" r="27" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="3" />
      <circle cx="80" cy="72" r="3.2" fill="#1E293B" />
      <circle cx="100" cy="72" r="3.2" fill="#1E293B" />
      <ellipse cx="90" cy="80" rx="4.5" ry="3.2" fill="#F472B6" />
      <path d="M84 86 Q90 91 96 86" stroke="#1E293B" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
};
