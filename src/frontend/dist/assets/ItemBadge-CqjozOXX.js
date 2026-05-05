import { j as jsxRuntimeExports } from "./index-vZoxZKiR.js";
import { I as ItemRarity } from "./Layout-B5m4z1RK.js";
const rarityConfig = {
  [ItemRarity.Common]: {
    label: "Common",
    className: "bg-muted text-muted-foreground border-border"
  },
  [ItemRarity.Uncommon]: {
    label: "Uncommon",
    className: "bg-accent/20 text-accent-foreground border-accent/40"
  },
  [ItemRarity.Rare]: {
    label: "Rare",
    className: "bg-primary/20 text-primary border-primary/40"
  },
  [ItemRarity.UltraRare]: {
    label: "Ultra Rare",
    className: "bg-secondary/20 text-secondary border-secondary/40"
  }
};
function ItemBadge({ rarity, className = "" }) {
  const config = rarityConfig[rarity];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold border-2 font-display ${config.className} ${className}`,
      children: config.label
    }
  );
}
export {
  ItemBadge as I
};
