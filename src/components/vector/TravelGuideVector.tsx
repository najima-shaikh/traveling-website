"use client";

interface TravelGuideVectorProps {
  city: string;
  className?: string;
}

/**
 * Illustrated Vector Travel Guide whose traditional attire, headgear & prop
 * dynamically adapt to the city you are exploring:
 * - Agra: Ivory Kurta, Saffron-Gold Nehru Vest, Maroon Mughal Safa/Cap & Brass Lantern
 * - Kashmir: Embroidered Emerald-Green Pheran, Crimson Scarf, Karakul Cap & Kahwa Cup
 */
export function TravelGuideVector({
  city,
  className = "",
}: TravelGuideVectorProps) {
  const isKashmir = city.toLowerCase() === "kashmir";

  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      role="img"
      aria-label={
        isKashmir
          ? "Kashmiri Travel Guide in traditional Pheran"
          : "Agra Heritage Travel Guide in traditional Kurta and Vest"
      }
    >
      {/* Circular Warm Badge Backdrop */}
      <circle
        cx="60"
        cy="60"
        r="56"
        fill={isKashmir ? "#E0F2FE" : "#FFF5EA"}
        stroke={isKashmir ? "#38BDF8" : "#FF6B00"}
        strokeWidth="3"
      />

      {isKashmir ? (
        /* KASHMIR GUIDE: Emerald Pheran + Crimson Scarf + Karakul Cap + Kahwa */
        <g>
          {/* Embroidered Emerald Pheran Cloak */}
          <path
            d="M24 110 C26 78 40 70 60 70 C80 70 94 78 96 110 Z"
            fill="#15803D"
            stroke="#0B1F3A"
            strokeWidth="2.4"
          />
          {/* Golden Kashmiri Tilla Embroidery */}
          <path
            d="M52 72 L52 108 M68 72 L68 108 M46 84 L74 84"
            stroke="#FACC15"
            strokeWidth="2"
          />
          {/* Warm Crimson Winter Scarf */}
          <path
            d="M42 70 Q60 84 78 70 L74 86 Q60 94 46 86 Z"
            fill="#DC2626"
            stroke="#0B1F3A"
            strokeWidth="2"
          />
          {/* Face & Warm Smile */}
          <circle cx="60" cy="48" r="18" fill="#FDBA74" stroke="#0B1F3A" strokeWidth="2.4" />
          <circle cx="54" cy="46" r="2" fill="#0B1F3A" />
          <circle cx="66" cy="46" r="2" fill="#0B1F3A" />
          <path d="M54 54 Q60 59 66 54" fill="none" stroke="#0B1F3A" strokeWidth="2" strokeLinecap="round" />
          {/* Friendly Mustache */}
          <path d="M53 51 Q57 49 60 51 Q63 49 67 51" fill="none" stroke="#0B1F3A" strokeWidth="2" />

          {/* Traditional Karakul / Kashmiri Embroidered Cap */}
          <path
            d="M41 40 C42 22 78 22 79 40 Z"
            fill="#1E293B"
            stroke="#0B1F3A"
            strokeWidth="2.4"
          />
          <rect x="42" y="34" width="36" height="6" rx="2" fill="#F59E0B" />

          {/* Steaming Kahwa Cup */}
          <path
            d="M84 88 L98 88 L95 102 L87 102 Z"
            fill="#FFFBEB"
            stroke="#0B1F3A"
            strokeWidth="2"
          />
          <path d="M89 83 Q91 77 89 72 M94 83 Q96 77 94 72" fill="none" stroke="#FF6B00" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      ) : (
        /* AGRA GUIDE: Ivory Kurta + Saffron-Gold Nehru Vest + Maroon Safa + Lantern */
        <g>
          {/* Ivory Kurta Shoulders */}
          <path
            d="M24 110 C26 78 40 70 60 70 C80 70 94 78 96 110 Z"
            fill="#FFFBEB"
            stroke="#0B1F3A"
            strokeWidth="2.4"
          />
          {/* Saffron-Gold Embroidered Nehru Jacket */}
          <path
            d="M34 110 L38 74 Q60 80 82 74 L86 110 Z"
            fill="#FF6B00"
            stroke="#0B1F3A"
            strokeWidth="2.2"
          />
          <line x1="60" y1="78" x2="60" y2="110" stroke="#0B1F3A" strokeWidth="2" />
          <circle cx="63" cy="86" r="1.8" fill="#FACC15" />
          <circle cx="63" cy="96" r="1.8" fill="#FACC15" />

          {/* Face & Warm Welcome Smile */}
          <circle cx="60" cy="48" r="18" fill="#FDBA74" stroke="#0B1F3A" strokeWidth="2.4" />
          <circle cx="54" cy="46" r="2" fill="#0B1F3A" />
          <circle cx="66" cy="46" r="2" fill="#0B1F3A" />
          <path d="M54 54 Q60 59 66 54" fill="none" stroke="#0B1F3A" strokeWidth="2" strokeLinecap="round" />
          <path d="M53 51 Q57 49 60 51 Q63 49 67 51" fill="none" stroke="#0B1F3A" strokeWidth="2" />

          {/* Royal Maroon & Gold Safa / Heritage Cap */}
          <path
            d="M40 39 C40 20 80 20 80 39 Z"
            fill="#9F1239"
            stroke="#0B1F3A"
            strokeWidth="2.4"
          />
          <path d="M42 36 Q60 42 78 36" fill="none" stroke="#FACC15" strokeWidth="3" />
          <circle cx="60" cy="24" r="4" fill="#FACC15" stroke="#0B1F3A" strokeWidth="1.5" />

          {/* Glowing Brass Heritage Lantern */}
          <rect
            x="84"
            y="84"
            width="14"
            height="18"
            rx="3"
            fill="#FACC15"
            stroke="#0B1F3A"
            strokeWidth="2"
          />
          <circle cx="91" cy="93" r="4" fill="#FEF08A" />
        </g>
      )}
    </svg>
  );
}

