interface WeightInLogoProps {
  size?: number | string
  className?: string
  variant?: "primary" | "mono" | "inverse"
}

/**
 * WeightIn Logo - Swiss International Style
 * 
 * Two thick vertical bars with round ends, a horizontal bar between them
 * creating negative space that implies a crossing/balance point.
 * Perfectly symmetrical, high-end architectural aesthetic.
 * 
 * Colors: #6DBF67 (fresh green) + #141414 (charcoal) from app palette
 */
export function WeightInLogo({ 
  size = 48, 
  className = "",
  variant = "primary"
}: WeightInLogoProps) {
  const colors = {
    primary: "#6DBF67",
    mono: "#141414",
    inverse: "#FFFFFF"
  }

  const fill = colors[variant]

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
      {/* Left vertical bar - round-ended */}
      <rect
        x="12"
        y="8"
        width="12"
        height="48"
        rx="6"
        fill={fill}
      />
      
      {/* Right vertical bar - round-ended */}
      <rect
        x="40"
        y="8"
        width="12"
        height="48"
        rx="6"
        fill={fill}
      />
      
      {/* Horizontal bar - floats between, does not touch */}
      <rect
        x="26"
        y="26"
        width="12"
        height="12"
        rx="6"
        fill={fill}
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
  const textColors = {
    primary: "#141414",
    mono: "#141414",
    inverse: "#FFFFFF"
  }
  
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <WeightInLogo size={size} variant={variant} />
      <span 
        className="font-semibold tracking-tight"
        style={{ 
          fontSize: typeof size === 'number' ? size * 0.75 : '1rem',
          color: textColors[variant],
          letterSpacing: '-0.02em'
        }}
      >
        WeightIn
      </span>
    </div>
  )
}

// Favicon-optimized version (simplified for 16-32px)
export function WeightInFavicon({ 
  size = 32,
  className = "",
  variant = "primary"
}: WeightInLogoProps) {
  const colors = {
    primary: "#6DBF67",
    mono: "#141414",
    inverse: "#FFFFFF"
  }

  const fill = colors[variant || "primary"]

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
      {/* Left bar */}
      <rect
        x="6"
        y="4"
        width="6"
        height="24"
        rx="3"
        fill={fill}
      />
      
      {/* Right bar */}
      <rect
        x="20"
        y="4"
        width="6"
        height="24"
        rx="3"
        fill={fill}
      />
      
      {/* Center connector */}
      <rect
        x="13"
        y="13"
        width="6"
        height="6"
        rx="3"
        fill={fill}
      />
    </svg>
  )
}

export default WeightInLogo
