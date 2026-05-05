import { u as useInternetIdentity, j as jsxRuntimeExports, L as LoadingSpinner, a as Link } from "./index-vZoxZKiR.js";
import { I as ItemBadge } from "./ItemBadge-CqjozOXX.js";
import { u as useGetOrCreateProfile, a as useActivePet, b as useInventory, c as useGameStats, L as Layout, C as Coins, P as PetSprite } from "./Layout-B5m4z1RK.js";
import { B as Badge } from "./badge-Brk3MK5s.js";
import { B as Button } from "./paw-print-C6TxORVc.js";
import { T as Trophy } from "./trophy-0lNRwMCI.js";
function StatBar({
  value,
  max = 100,
  color
}) {
  const pct = Math.min(100, Math.round(value / max * 100));
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full bg-muted rounded-full h-3 overflow-hidden border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "h-full rounded-full transition-all duration-500",
      style: { width: `${pct}%`, background: color }
    }
  ) });
}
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
const GAMES_PREVIEW = [
  {
    id: "memory",
    name: "Memory Match",
    emoji: "🧠",
    href: "/games",
    colorClass: "bg-primary",
    borderClass: "border-primary/80",
    textClass: "text-primary-foreground"
  },
  {
    id: "clicker",
    name: "Pet Clicker",
    emoji: "🐾",
    href: "/games",
    colorClass: "bg-secondary",
    borderClass: "border-secondary/80",
    textClass: "text-secondary-foreground"
  },
  {
    id: "guess",
    name: "Number Guess",
    emoji: "🎲",
    href: "/games",
    colorClass: "bg-accent",
    borderClass: "border-accent/80",
    textClass: "text-accent-foreground"
  }
];
function DashboardPage() {
  const { identity } = useInternetIdentity();
  const principalStr = (identity == null ? void 0 : identity.getPrincipal().toText()) ?? "";
  const shortName = `Trainer${principalStr.slice(0, 5)}`;
  const { data: profile, isLoading: profileLoading } = useGetOrCreateProfile(shortName);
  const { data: pet, isLoading: petLoading } = useActivePet();
  const { data: inventory } = useInventory();
  const { data: gameStats } = useGameStats();
  const totalGamesPlayed = (gameStats == null ? void 0 : gameStats.reduce((sum, g) => sum + Number(g.timesPlayed), 0)) ?? 0;
  const inventoryCount = (inventory == null ? void 0 : inventory.length) ?? 0;
  const neopoints = profile ? Number(profile.neopoints) : 0;
  if (profileLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center h-64", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "lg", text: "Loading your world..." }) }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "neopaws-dash", "data-ocid": "dashboard.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bubble-card border-4 border-primary/30 bg-primary/5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-black text-3xl", children: [
          "Welcome back,",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: (profile == null ? void 0 : profile.displayName) ?? shortName }),
          "! 🌟"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1", children: "Your virtual world awaits. Check on your pet, play games, and collect items!" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-2 bg-accent/20 border-4 border-accent/40 rounded-3xl px-5 py-3",
          "data-ocid": "dashboard.neopoints",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Coins, { className: "w-6 h-6 text-accent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display font-bold text-muted-foreground", children: "NeoPoints" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-black text-2xl", children: neopoints.toLocaleString() })
            ] })
          ]
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bubble-card border-4 border-secondary/30",
          "data-ocid": "dashboard.pet_card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-black text-xl mb-4 flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "🐾" }),
              " My Pet"
            ] }),
            petLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, {}) }) : pet ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                PetSprite,
                {
                  species: pet.species,
                  color: pet.color,
                  accessory: pet.accessory,
                  size: "xl",
                  animated: true
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-black text-2xl", children: pet.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 mt-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: "font-bold rounded-full border-2",
                      children: pet.species
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: "font-bold rounded-full border-2",
                      children: pet.color
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full space-y-2", children: [
                {
                  label: "❤️ Health",
                  value: Number(pet.stats.health),
                  color: "oklch(0.6 0.26 28)"
                },
                {
                  label: "★ Happiness",
                  value: Number(pet.stats.happiness),
                  color: "oklch(0.75 0.22 70)"
                },
                {
                  label: "🍞 Hunger",
                  value: 100 - Number(pet.stats.hunger),
                  color: "oklch(0.65 0.24 131)"
                }
              ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs font-display font-bold mb-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: stat.label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                    stat.value,
                    "%"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(StatBar, { value: stat.value, color: stat.color })
              ] }, stat.label)) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/pets",
                  className: "w-full",
                  "data-ocid": "dashboard.view_pet_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "bubble-button w-full bg-secondary text-secondary-foreground", children: "Customize Pet 🎨" })
                }
              )
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex flex-col items-center gap-4 py-6",
                "data-ocid": "dashboard.no_pet_empty_state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-6xl", children: "🥚" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-center", children: "No pet yet! Adopt your first companion." }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/pets", "data-ocid": "dashboard.adopt_button", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "bubble-button bg-primary text-primary-foreground", children: "Adopt a Pet 🐾" }) })
                ]
              }
            )
          ]
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 flex flex-col gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3", children: [
          {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-5 h-5" }),
            label: "Games Played",
            value: totalGamesPlayed,
            color: "oklch(0.75 0.22 70)"
          },
          {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: "🎒" }),
            label: "Items Owned",
            value: inventoryCount,
            color: "oklch(0.5 0.27 240)"
          },
          {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Coins, { className: "w-5 h-5" }),
            label: "NeoPoints",
            value: neopoints,
            color: "oklch(0.65 0.24 131)"
          }
        ].map((stat, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bubble-card border-2 flex flex-col items-center gap-1 !p-4",
            "data-ocid": `dashboard.stat_card.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-primary", children: stat.icon }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-black text-2xl", children: stat.value.toLocaleString() }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-bold text-center", children: stat.label })
            ]
          },
          stat.label
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bubble-card border-2",
            "data-ocid": "dashboard.inventory_preview",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-black text-lg flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "🎒" }),
                  " Recent Items"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/inventory", "data-ocid": "dashboard.view_inventory_link", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    className: "rounded-full border-2 font-bold",
                    children: "View All"
                  }
                ) })
              ] }),
              inventory && inventory.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-3", children: inventory.slice(0, 6).map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "bg-muted/40 rounded-2xl p-3 border-2 border-border flex flex-col gap-1",
                  "data-ocid": `dashboard.inventory_item.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: itemTypeEmoji(item.itemType) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ItemBadge, { rarity: item.rarity })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-xs truncate", children: item.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                      "x",
                      Number(item.quantity)
                    ] })
                  ]
                },
                `${item.id}`
              )) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "text-center py-6 text-muted-foreground",
                  "data-ocid": "dashboard.inventory_empty_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl mb-2", children: "📦" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-sm", children: "Inventory is empty — play games to earn items!" })
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bubble-card border-2",
            "data-ocid": "dashboard.games_preview",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-black text-lg flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "🎮" }),
                  " Mini-Games"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/games", "data-ocid": "dashboard.view_games_link", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    className: "rounded-full border-2 font-bold",
                    children: "Play Now"
                  }
                ) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3", children: GAMES_PREVIEW.map((game, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: game.href,
                  className: "block",
                  "data-ocid": `dashboard.game_card.${i + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: `rounded-2xl p-3 text-center border-4 transition-smooth hover:scale-105 cursor-pointer ${game.colorClass} ${game.borderClass}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-3xl mb-1", children: game.emoji }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "p",
                          {
                            className: `font-display font-black text-xs leading-tight ${game.textClass}`,
                            children: game.name
                          }
                        )
                      ]
                    }
                  )
                },
                game.id
              )) })
            ]
          }
        )
      ] })
    ] })
  ] }) });
}
export {
  DashboardPage as default
};
