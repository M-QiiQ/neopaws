import { r as reactExports, j as jsxRuntimeExports, L as LoadingSpinner, b as ue } from "./index-vZoxZKiR.js";
import { b as useInventory, i as useUseItem, I as ItemRarity, L as Layout } from "./Layout-B5m4z1RK.js";
import { I as ItemBadge } from "./ItemBadge-CqjozOXX.js";
import { c as createLucideIcon, B as Button } from "./paw-print-C6TxORVc.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",
      key: "1a0edw"
    }
  ],
  ["path", { d: "M12 22V12", key: "d0xqtd" }],
  ["polyline", { points: "3.29 7 12 12 20.71 7", key: "ousv84" }],
  ["path", { d: "m7.5 4.27 9 5.15", key: "1c824w" }]
];
const Package = createLucideIcon("package", __iconNode);
function itemTypeEmoji(type) {
  const map = {
    Food: "🍖",
    Toy: "🧨",
    Potion: "⚗️",
    Wearable: "👗",
    Trophy: "🏆"
  };
  return map[type] ?? "📦";
}
const RARITY_ORDER = [
  ItemRarity.UltraRare,
  ItemRarity.Rare,
  ItemRarity.Uncommon,
  ItemRarity.Common
];
function InventoryPage() {
  const { data: inventory, isLoading } = useInventory();
  const useItemMutation = useUseItem();
  const [filter, setFilter] = reactExports.useState("All");
  const types = ["All", "Food", "Toy", "Potion", "Wearable", "Trophy"];
  const filtered = inventory ? (filter === "All" ? inventory : inventory.filter((i) => i.itemType === filter)).slice().sort(
    (a, b) => RARITY_ORDER.indexOf(a.rarity) - RARITY_ORDER.indexOf(b.rarity)
  ) : [];
  async function handleUseItem(item) {
    const ok = await useItemMutation.mutateAsync(item.id);
    if (ok) ue.success(`Used ${item.name}! ✨`);
    else ue.error("Could not use this item.");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "inventory.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-black text-3xl flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "🎒" }),
        " Inventory"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1 bg-muted/40 rounded-2xl p-1 border-2 border-border flex-wrap", children: types.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => setFilter(t),
          className: `px-3 py-1.5 rounded-xl font-display font-bold text-sm transition-smooth ${filter === t ? "bg-primary text-primary-foreground shadow" : "hover:bg-muted"}`,
          "data-ocid": `inventory.filter_${t.toLowerCase()}`,
          children: [
            t === "All" ? "📦" : itemTypeEmoji(t),
            " ",
            t
          ]
        },
        t
      )) })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "lg", text: "Loading your treasures..." }) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bubble-card border-2 flex flex-col items-center gap-4 py-16 text-center",
        "data-ocid": "inventory.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-16 h-16 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-xl", children: "No items found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-sm", children: filter === "All" ? "Play games and complete challenges to earn items for your collection!" : `No ${filter} items yet. Keep playing to find some!` })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inventory-grid", children: filtered.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bubble-card border-2 hover:border-primary/40 transition-smooth hover:-translate-y-1 flex flex-col gap-3 !p-4",
        "data-ocid": `inventory.item.${i + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl", children: itemTypeEmoji(item.itemType) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ItemBadge, { rarity: item.rarity })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-black text-sm leading-tight", children: item.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: item.itemType })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-sm text-muted-foreground", children: [
              "x",
              Number(item.quantity)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                className: "rounded-full border-2 font-bold h-7 px-3 text-xs transition-smooth hover:scale-105",
                style: {
                  background: "oklch(var(--accent))",
                  color: "white",
                  borderColor: "oklch(0.55 0.25 131)"
                },
                onClick: () => handleUseItem(item),
                disabled: Number(item.quantity) === 0 || useItemMutation.isPending,
                "data-ocid": `inventory.use_button.${i + 1}`,
                children: "Use"
              }
            )
          ] })
        ]
      },
      `${item.id}`
    )) })
  ] }) });
}
export {
  InventoryPage as default
};
