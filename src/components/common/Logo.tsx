'use client';

export function ShopNepalLogo({ className = 'w-12 h-12' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Outer circle background */}
      <circle cx="100" cy="100" r="95" fill="#FF6B6B" opacity="0.1" stroke="#FF6B6B" strokeWidth="2" />

      {/* Shopping cart icon */}
      <g>
        {/* Cart body */}
        <path
          d="M 50 80 L 60 140 Q 60 150 70 150 L 130 150 Q 140 150 140 140 L 150 80"
          stroke="#FF6B6B"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Cart handle */}
        <path
          d="M 60 80 Q 100 40 140 80"
          stroke="#FF6B6B"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />

        {/* Wheels */}
        <circle cx="75" cy="155" r="5" fill="#FF6B6B" />
        <circle cx="125" cy="155" r="5" fill="#FF6B6B" />

        {/* Product items in cart */}
        <rect x="70" y="95" width="12" height="20" fill="#4ECDC4" rx="2" />
        <rect x="90" y="100" width="12" height="20" fill="#4ECDC4" rx="2" />
        <rect x="110" y="95" width="12" height="20" fill="#4ECDC4" rx="2" />
      </g>

      {/* Nepal flag inspired accent - curved stripe */}
      <path
        d="M 140 60 Q 160 70 150 90"
        stroke="#4ECDC4"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        opacity="0.8"
      />

      {/* Text */}
      <text
        x="100"
        y="175"
        textAnchor="middle"
        fontSize="14"
        fontWeight="bold"
        fill="#FF6B6B"
        fontFamily="Arial, sans-serif"
      >
        ShopNepal
      </text>
    </svg>
  );
}
