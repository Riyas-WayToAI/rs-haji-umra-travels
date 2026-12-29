// Bespoke architectural vector artwork for RS Haji and Umra Service and Travels
window.RS_ART = {
  logo: `<svg class="brand-mark" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect width="48" height="48" rx="12" fill="#0E3B2E"/>
    <path d="M12 36V22C12 14 24 8 24 8C24 8 36 14 36 22V36" stroke="#B58C45" stroke-width="1.6"/>
    <path d="M15 36V23C15 16.5 24 11.5 24 11.5C24 11.5 33 16.5 33 23V36" stroke="#E8CFA0" stroke-width="1" stroke-opacity="0.55"/>
    <text x="24" y="30.5" text-anchor="middle" fill="#FAF8F4" font-family="Georgia, serif" font-size="14" font-weight="700" letter-spacing="0.5">RS</text>
    <circle cx="24" cy="17.5" r="1.5" fill="#E8CFA0"/>
  </svg>`,

  makkah: `<svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Masjid al-Haram and Kaaba at golden dusk">
    <defs>
      <linearGradient id="mkSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#123029"/>
        <stop offset="48%" stop-color="#274E42"/>
        <stop offset="80%" stop-color="#A87E45"/>
        <stop offset="100%" stop-color="#E6C994"/>
      </linearGradient>
      <linearGradient id="mkGlow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#F6E6C4" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="#0E3B2E" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <rect width="800" height="500" fill="url(#mkSky)"/>
    <!-- Subtle geometric stars -->
    <circle cx="140" cy="82" r="1.5" fill="#F8E9C9" opacity="0.7"/>
    <circle cx="670" cy="68" r="1.8" fill="#F8E9C9" opacity="0.65"/>
    <circle cx="580" cy="112" r="1.2" fill="#F8E9C9" opacity="0.55"/>
    <circle cx="230" cy="126" r="1.1" fill="#F8E9C9" opacity="0.45"/>
    <!-- Crescent Moon -->
    <path d="M620 74 A26 26 0 1 0 648 112 A21 21 0 1 1 620 74Z" fill="#F3DEB3" opacity="0.9"/>
    <!-- Distant Minarets -->
    <g fill="#193A31" opacity="0.88">
      <rect x="135" y="138" width="16" height="175"/>
      <polygon points="135,138 143,92 151,138"/>
      <rect x="130" y="168" width="26" height="5"/>
      <rect x="130" y="212" width="26" height="5"/>
      <rect x="649" y="138" width="16" height="175"/>
      <polygon points="649,138 657,92 665,138"/>
      <rect x="644" y="168" width="26" height="5"/>
      <rect x="644" y="212" width="26" height="5"/>
      <rect x="260" y="182" width="12" height="130"/>
      <polygon points="260,182 266,148 272,182"/>
      <rect x="528" y="182" width="12" height="130"/>
      <polygon points="528,182 534,148 540,182"/>
    </g>
    <!-- Mosque Arcade Wall -->
    <rect x="0" y="286" width="800" height="72" fill="#D9CEB8"/>
    <rect x="0" y="286" width="800" height="10" fill="#B58C45"/>
    <g fill="#0E3B2E" opacity="0.8">
      <path d="M24 358V326A18 18 0 0 1 60 326V358Z"/>
      <path d="M84 358V326A18 18 0 0 1 120 326V358Z"/>
      <path d="M144 358V326A18 18 0 0 1 180 326V358Z"/>
      <path d="M204 358V326A18 18 0 0 1 240 326V358Z"/>
      <path d="M560 358V326A18 18 0 0 1 596 326V358Z"/>
      <path d="M620 358V326A18 18 0 0 1 656 326V358Z"/>
      <path d="M680 358V326A18 18 0 0 1 716 326V358Z"/>
      <path d="M740 358V326A18 18 0 0 1 776 326V358Z"/>
    </g>
    <!-- Marble Mataf Plaza -->
    <polygon points="0,358 800,358 800,500 0,500" fill="#F2ECE0"/>
    <ellipse cx="400" cy="404" rx="285" ry="62" fill="none" stroke="#DDD2BD" stroke-width="1.5"/>
    <ellipse cx="400" cy="404" rx="215" ry="44" fill="none" stroke="#DDD2BD" stroke-width="1.5"/>
    <ellipse cx="400" cy="404" rx="145" ry="29" fill="none" stroke="#CBBFA5" stroke-width="1.5"/>
    <ellipse cx="400" cy="398" rx="95" ry="18" fill="#1A211E" opacity="0.14"/>
    <!-- Sacred Kaaba -->
    <polygon points="344,242 400,224 456,242 456,374 400,394 344,374" fill="#121514"/>
    <polygon points="400,224 456,242 456,374 400,394" fill="#1D2220"/>
    <!-- Gold Kiswah Band -->
    <polygon points="344,274 400,257 456,274 456,288 400,271 344,288" fill="#C9A255"/>
    <polygon points="344,294 400,277 456,294 456,298 400,281 344,298" fill="#E6C987" opacity="0.7"/>
    <!-- Golden Door -->
    <polygon points="418,308 438,314 438,360 418,353" fill="#B88E40"/>
    <ellipse cx="400" cy="240" rx="300" ry="130" fill="url(#mkGlow)"/>
  </svg>`,

  madinah: `<svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Al-Masjid an-Nabawi Green Dome at dawn">
    <defs>
      <linearGradient id="mdSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#DCE7E2"/>
        <stop offset="55%" stop-color="#F2ECE0"/>
        <stop offset="100%" stop-color="#E7CE9F"/>
      </linearGradient>
    </defs>
    <rect width="800" height="500" fill="url(#mdSky)"/>
    <circle cx="400" cy="215" r="145" fill="#FFF7E6" opacity="0.55"/>
    <!-- Tall Slender Minarets -->
    <g fill="#ECE6DA" stroke="#C8BFA9" stroke-width="1">
      <rect x="180" y="95" width="18" height="235"/>
      <polygon points="180,95 189,45 198,95" fill="#B58C45"/>
      <rect x="602" y="95" width="18" height="235"/>
      <polygon points="602,95 611,45 620,95" fill="#B58C45"/>
    </g>
    <!-- Green Dome -->
    <path d="M312 272 C312 178, 400 132, 400 132 C400 132, 488 178, 488 272 Z" fill="#176145"/>
    <path d="M400 132 C400 132, 488 178, 488 272 L400 272 Z" fill="#0E4732" opacity="0.6"/>
    <rect x="398" y="104" width="4" height="30" fill="#B58C45"/>
    <circle cx="400" cy="100" r="6" fill="none" stroke="#B58C45" stroke-width="2.5"/>
    <!-- White Domes Flanking -->
    <path d="M236 286 C236 250, 272 232, 272 232 C272 232, 308 250, 308 286 Z" fill="#FAF7F0"/>
    <path d="M492 286 C492 250, 528 232, 528 232 C528 232, 564 250, 564 286 Z" fill="#FAF7F0"/>
    <!-- Mosque Facade -->
    <rect x="60" y="272" width="680" height="90" fill="#F6F2EA"/>
    <rect x="60" y="272" width="680" height="10" fill="#0E3B2E"/>
    <rect x="60" y="282" width="680" height="4" fill="#B58C45"/>
    <g fill="#0E3B2E" opacity="0.72">
      <path d="M100 362V318A22 22 0 0 1 144 318V362Z"/>
      <path d="M174 362V318A22 22 0 0 1 218 318V362Z"/>
      <path d="M248 362V318A22 22 0 0 1 292 318V362Z"/>
      <path d="M372 362V308A28 28 0 0 1 428 308V362Z"/>
      <path d="M508 362V318A22 22 0 0 1 552 318V362Z"/>
      <path d="M582 362V318A22 22 0 0 1 626 318V362Z"/>
      <path d="M656 362V318A22 22 0 0 1 700 318V362Z"/>
    </g>
    <!-- Courtyard Umbrellas & Plaza -->
    <rect x="0" y="362" width="800" height="138" fill="#EFE8DA"/>
    <line x1="0" y1="398" x2="800" y2="398" stroke="#DDD3BE" stroke-width="1"/>
    <line x1="0" y1="438" x2="800" y2="438" stroke="#DDD3BE" stroke-width="1"/>
    <g>
      <polygon points="80,382 145,356 210,382" fill="#FFFFFF"/>
      <rect x="143" y="382" width="4" height="58" fill="#B58C45"/>
      <polygon points="590,382 655,356 720,382" fill="#FFFFFF"/>
      <rect x="653" y="382" width="4" height="58" fill="#B58C45"/>
    </g>
  </svg>`,

  hotel: `<svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Serene hotel accommodation near Haram">
    <defs>
      <linearGradient id="htWall" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#F5F0E6"/>
        <stop offset="100%" stop-color="#E3D9C5"/>
      </linearGradient>
      <linearGradient id="htNight" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#102C24"/>
        <stop offset="100%" stop-color="#8A6938"/>
      </linearGradient>
    </defs>
    <rect width="800" height="500" fill="url(#htWall)"/>
    <!-- Arched Window Looking Toward Makkah -->
    <path d="M250 385V195C250 110 400 68 400 68C400 68 550 110 550 195V385Z" fill="url(#htNight)"/>
    <path d="M250 385V195C250 110 400 68 400 68C400 68 550 110 550 195V385Z" fill="none" stroke="#B58C45" stroke-width="6"/>
    <!-- Window Horizon & Minaret Silhouette -->
    <rect x="385" y="185" width="12" height="145" fill="#1C3D32"/>
    <polygon points="385,185 391,150 397,185" fill="#1C3D32"/>
    <circle cx="445" cy="145" r="18" fill="#F3DEB3" opacity="0.85"/>
    <rect x="250" y="318" width="300" height="67" fill="#1D4035" opacity="0.65"/>
    <!-- Curtains -->
    <path d="M235 60H295V410H235Z" fill="#DED4C0" opacity="0.9"/>
    <path d="M505 60H565V410H505Z" fill="#DED4C0" opacity="0.9"/>
    <!-- Luxury Bed Foreground -->
    <rect x="130" y="376" width="540" height="124" rx="10" fill="#FFFFFF" stroke="#D8CEBC"/>
    <rect x="155" y="346" width="220" height="44" rx="12" fill="#EAE3D5"/>
    <rect x="425" y="346" width="220" height="44" rx="12" fill="#EAE3D5"/>
    <rect x="130" y="424" width="540" height="76" fill="#0E3B2E"/>
    <rect x="130" y="424" width="540" height="8" fill="#B58C45"/>
    <!-- Hanging Lanterns -->
    <line x1="170" y1="0" x2="170" y2="120" stroke="#B58C45" stroke-width="2"/>
    <polygon points="154,120 186,120 179,156 161,156" fill="#E8CFA0" stroke="#9C7534" stroke-width="1.5"/>
    <line x1="630" y1="0" x2="630" y2="120" stroke="#B58C45" stroke-width="2"/>
    <polygon points="614,120 646,120 639,156 621,156" fill="#E8CFA0" stroke="#9C7534" stroke-width="1.5"/>
  </svg>`,

  ziyarat: `<svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Historic Islamic stone courtyard archway for Ziyarat tours">
    <defs>
      <linearGradient id="zySky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#2D5C4E"/>
        <stop offset="100%" stop-color="#E7C992"/>
      </linearGradient>
    </defs>
    <rect width="800" height="500" fill="url(#zySky)"/>
    <!-- Three Sandstone Arches -->
    <rect x="0" y="0" width="800" height="420" fill="#ECE4D4"/>
    <path d="M55 420V220C55 155 135 125 135 125C135 125 215 155 215 220V420Z" fill="url(#zySky)"/>
    <path d="M295 420V180C295 95 400 58 400 58C400 58 505 95 505 180V420Z" fill="url(#zySky)"/>
    <path d="M585 420V220C585 155 665 125 665 125C665 125 745 155 745 220V420Z" fill="url(#zySky)"/>
    <!-- Inner Geometric Trim -->
    <path d="M295 420V180C295 95 400 58 400 58C400 58 505 95 505 180V420" fill="none" stroke="#B58C45" stroke-width="5"/>
    <!-- Courtyard Sun & Floor -->
    <circle cx="400" cy="245" r="46" fill="#FBEAC7" opacity="0.82"/>
    <rect x="0" y="400" width="800" height="100" fill="#DFD5C0"/>
    <polygon points="295,400 505,400 620,500 180,500" fill="#F5EBD6" opacity="0.72"/>
    <!-- Subtle Palm Silhouettes -->
    <g fill="#194435">
      <rect x="355" y="290" width="8" height="110"/>
      <ellipse cx="340" cy="285" rx="28" ry="8" transform="rotate(-18 340 285)"/>
      <ellipse cx="378" cy="285" rx="28" ry="8" transform="rotate(18 378 285)"/>
    </g>
    <!-- Border band -->
    <rect x="0" y="26" width="800" height="10" fill="#0E3B2E"/>
    <rect x="0" y="36" width="800" height="4" fill="#B58C45"/>
  </svg>`
};
