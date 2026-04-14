interface WeightInLogoProps {
  size?: number | string
  className?: string
  variant?: "primary" | "mono" | "inverse"
}

export function WeightInLogo({ 
  size = 48, 
  className = "",
  variant = "primary"
}: WeightInLogoProps) {
  // Color variants based on app palette
  const colors = {
    primary: {
      body: "#6DBF67",      // Fresh green accent
      eyes: "#F5F7F5",      // Background color for negative space
      outline: "none"
    },
    mono: {
      body: "#141414",      // Primary text color
      eyes: "#F5F7F5",
      outline: "none"
    },
    inverse: {
      body: "#FFFFFF",
      eyes: "#6DBF67",
      outline: "none"
    }
  }

  const { body, eyes } = colors[variant]

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="WeightIn logo"
    >
      {/* 
        The Balanced Ghost: A kettlebell shape with ghost-like qualities
        - Round top handle suggests ghost "ears" or rounded head
        - Main body is the kettlebell weight / ghost body
        - Two eye cutouts create the ghost face in negative space
        - Subtle wavy bottom edge hints at ghost "tail"
      */}
      
      {/* Kettlebell handle - ghost "head/ears" shape */}
      <path
        d={`
          M 22 18
          C 22 10, 32 4, 32 4
          C 32 4, 42 10, 42 18
          C 42 22, 40 24, 38 26
          L 26 26
          C 24 24, 22 22, 22 18
          Z
        `}
        fill={body}
      />
      
      {/* Main kettlebell body - ghost body with wavy bottom */}
      <path
        d={`
          M 14 36
          C 14 28, 20 24, 26 24
          L 38 24
          C 44 24, 50 28, 50 36
          L 50 48
          C 50 52, 46 56, 42 56
          C 40 54, 38 56, 36 54
          C 34 56, 30 56, 28 54
          C 26 56, 24 54, 22 56
          C 18 56, 14 52, 14 48
          Z
        `}
        fill={body}
      />
      
      {/* Left eye - negative space */}
      <ellipse
        cx="24"
        cy="40"
        rx="4"
        ry="5"
        fill={eyes}
      />
      
      {/* Right eye - negative space */}
      <ellipse
        cx="40"
        cy="40"
        rx="4"
        ry="5"
        fill={eyes}
      />
    </svg>
  )
}

// Wordmark version with logo + text
export function WeightInWordmark({ 
  size = 32,
  className = "",
  variant = "primary"
}: WeightInLogoProps) {
  const textColor = variant === "inverse" ? "#FFFFFF" : "#141414"
  
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <WeightInLogo size={size} variant={variant} />
      <span 
        className="font-semibold tracking-tight"
        style={{ 
          fontSize: typeof size === 'number' ? size * 0.6 : '1rem',
          color: textColor
        }}
      >
        WeightIn
      </span>
    </div>
  )
}

// Favicon-optimized version (simplified for small sizes)
export function WeightInFavicon({ 
  size = 32,
  className = "" 
}: Omit<WeightInLogoProps, 'variant'>) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="WeightIn favicon"
    >
      {/* Simplified kettlebell-ghost for small sizes */}
      {/* Handle */}
      <path
        d="M 11 9 C 11 5, 16 2, 16 2 C 16 2, 21 5, 21 9 C 21 11, 20 12, 19 13 L 13 13 C 12 12, 11 11, 11 9 Z"
        fill="#6DBF67"
      />
      
      {/* Body */}
      <path
        d="M 7 18 C 7 14, 10 12, 13 12 L 19 12 C 22 12, 25 14, 25 18 L 25 24 C 25 26, 23 28, 21 28 C 20 27, 19 28, 18 27 C 17 28, 15 28, 14 27 C 13 28, 12 27, 11 28 C 9 28, 7 26, 7 24 Z"
        fill="#6DBF67"
      />
      
      {/* Eyes */}
      <ellipse cx="12" cy="20" rx="2" ry="2.5" fill="#F5F7F5" />
      <ellipse cx="20" cy="20" rx="2" ry="2.5" fill="#F5F7F5" />
    </svg>
  )
}

export default WeightInLogo
