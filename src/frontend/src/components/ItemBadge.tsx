import { ItemRarity } from "@/backend";

interface ItemBadgeProps {
  rarity: ItemRarity;
  className?: string;
}

const rarityConfig: Record<ItemRarity, { label: string; className: string }> = {
  [ItemRarity.Common]: {
    label: "Common",
    className: "bg-muted text-muted-foreground border-border",
  },
  [ItemRarity.Uncommon]: {
    label: "Uncommon",
    className: "bg-accent/20 text-accent-foreground border-accent/40",
  },
  [ItemRarity.Rare]: {
    label: "Rare",
    className: "bg-primary/20 text-primary border-primary/40",
  },
  [ItemRarity.UltraRare]: {
    label: "Ultra Rare",
    className: "bg-secondary/20 text-secondary border-secondary/40",
  },
};

export function ItemBadge({ rarity, className = "" }: ItemBadgeProps) {
  const config = rarityConfig[rarity];
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold border-2 font-display ${
        config.className
      } ${className}`}
    >
      {config.label}
    </span>
  );
}
