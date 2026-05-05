import { PetAccessory, PetColor, PetSpecies } from "@/backend";

interface PetSpriteProps {
  species: PetSpecies;
  color: PetColor;
  accessory?: PetAccessory;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  animated?: boolean;
}

const speciesSvgBody: Record<
  PetSpecies,
  { ears: string; body: string; face: string }
> = {
  [PetSpecies.Lupe]: {
    ears: "M25,18 L35,5 L45,18",
    body: "ellipse",
    face: "wolf",
  },
  [PetSpecies.Kacheek]: {
    ears: "M28,15 L35,3 L42,15",
    body: "round",
    face: "hamster",
  },
  [PetSpecies.Shoyru]: {
    ears: "M20,15 L30,2 L40,15",
    body: "dragon",
    face: "dragon",
  },
  [PetSpecies.Poogle]: {
    ears: "M22,18 L35,4 L48,18",
    body: "round",
    face: "dog",
  },
  [PetSpecies.Uni]: {
    ears: "M30,8 L35,0 L40,8",
    body: "horse",
    face: "unicorn",
  },
};

const colorMap: Record<PetColor, string> = {
  [PetColor.Red]: "oklch(0.6 0.26 28)",
  [PetColor.Blue]: "oklch(0.55 0.24 240)",
  [PetColor.Green]: "oklch(0.58 0.22 145)",
  [PetColor.Yellow]: "oklch(0.82 0.22 95)",
  [PetColor.Purple]: "oklch(0.52 0.28 290)",
  [PetColor.Pink]: "oklch(0.68 0.26 355)",
};

const accessoryEmoji: Record<PetAccessory, string> = {
  [PetAccessory.Hat]: "🎩",
  [PetAccessory.Glasses]: "🕶️",
  [PetAccessory.Collar]: "📿",
  [PetAccessory.Bow]: "🎀",
  [PetAccessory.Cape]: "🦸",
  [PetAccessory.None]: "",
};

const sizeMap = {
  sm: { container: "w-14 h-14", svg: 56, emoji: "text-3xl", badge: "text-lg" },
  md: { container: "w-24 h-24", svg: 96, emoji: "text-5xl", badge: "text-2xl" },
  lg: {
    container: "w-36 h-36",
    svg: 144,
    emoji: "text-7xl",
    badge: "text-3xl",
  },
  xl: {
    container: "w-48 h-48",
    svg: 192,
    emoji: "text-9xl",
    badge: "text-4xl",
  },
};

const speciesLabel: Record<PetSpecies, string> = {
  [PetSpecies.Lupe]: "Lupe",
  [PetSpecies.Kacheek]: "Kacheek",
  [PetSpecies.Shoyru]: "Shoyru",
  [PetSpecies.Poogle]: "Poogle",
  [PetSpecies.Uni]: "Uni",
};

export function PetSprite({
  species,
  color,
  accessory = PetAccessory.None,
  size = "md",
  className = "",
  animated = false,
}: PetSpriteProps) {
  const dims = sizeMap[size];
  const petColor = colorMap[color];
  const bodyData = speciesSvgBody[species];
  const acc = accessory !== PetAccessory.None ? accessoryEmoji[accessory] : "";

  return (
    <div
      className={`${dims.container} relative flex items-center justify-center select-none ${
        animated ? "animate-bounce" : ""
      } ${className}`}
      role="img"
      aria-label={`${color} ${speciesLabel[species]}${
        accessory !== PetAccessory.None ? ` with ${accessory}` : ""
      }`}
    >
      <svg
        width={dims.svg}
        height={dims.svg}
        viewBox="0 0 70 70"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <title>{`${color} ${speciesLabel[species]}`}</title>
        {/* Shadow */}
        <ellipse cx="35" cy="65" rx="18" ry="4" fill="rgba(0,0,0,0.12)" />
        {/* Ears */}
        <path
          d={bodyData.ears}
          fill={petColor}
          stroke="rgba(0,0,0,0.25)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Body */}
        <ellipse
          cx="35"
          cy="52"
          rx="18"
          ry="13"
          fill={petColor}
          stroke="rgba(0,0,0,0.25)"
          strokeWidth="1.5"
        />
        {/* Belly */}
        <ellipse cx="35" cy="54" rx="10" ry="8" fill="oklch(0.95 0.01 0)" />
        {/* Head */}
        <circle
          cx="35"
          cy="28"
          r="17"
          fill={petColor}
          stroke="rgba(0,0,0,0.25)"
          strokeWidth="1.5"
        />
        {/* Eyes */}
        <circle cx="28" cy="26" r="4.5" fill="white" />
        <circle cx="42" cy="26" r="4.5" fill="white" />
        <circle cx="29" cy="26" r="2.5" fill="#1e1b4b" />
        <circle cx="43" cy="26" r="2.5" fill="#1e1b4b" />
        <circle cx="30" cy="25" r="1" fill="white" />
        <circle cx="44" cy="25" r="1" fill="white" />
        {/* Nose */}
        <ellipse cx="35" cy="32" rx="2" ry="1.5" fill="rgba(0,0,0,0.4)" />
        {/* Smile */}
        <path
          d="M31,35 Q35,38 39,35"
          stroke="rgba(0,0,0,0.4)"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
        {/* Cheeks */}
        <circle
          cx="24"
          cy="31"
          r="4"
          fill="oklch(0.75 0.18 355)"
          opacity="0.4"
        />
        <circle
          cx="46"
          cy="31"
          r="4"
          fill="oklch(0.75 0.18 355)"
          opacity="0.4"
        />
        {/* Dragon wings (Shoyru) */}
        {species === PetSpecies.Shoyru && (
          <>
            <path
              d="M17,38 L5,25 L18,42"
              fill="oklch(0.62 0.22 290)"
              opacity="0.8"
              stroke="rgba(0,0,0,0.2)"
              strokeWidth="1"
            />
            <path
              d="M53,38 L65,25 L52,42"
              fill="oklch(0.62 0.22 290)"
              opacity="0.8"
              stroke="rgba(0,0,0,0.2)"
              strokeWidth="1"
            />
          </>
        )}
        {/* Unicorn horn (Uni) */}
        {species === PetSpecies.Uni && (
          <path
            d="M35,12 L31,22 L39,22 Z"
            fill="oklch(0.85 0.22 60)"
            stroke="rgba(0,0,0,0.2)"
            strokeWidth="1"
          />
        )}
      </svg>
      {acc && (
        <span
          className={`absolute -top-1 -right-1 ${dims.badge}`}
          aria-hidden="true"
        >
          {acc}
        </span>
      )}
    </div>
  );
}
