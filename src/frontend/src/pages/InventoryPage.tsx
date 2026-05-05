import type { ItemPublic } from "@/backend";
import { ItemRarity } from "@/backend";
import { ItemBadge } from "@/components/ItemBadge";
import { Layout } from "@/components/Layout";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { Button } from "@/components/ui/button";
import { useInventory, useUseItem } from "@/hooks/useBackend";
import { Package } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

function itemTypeEmoji(type: string) {
  const map: Record<string, string> = {
    Food: "🍖",
    Toy: "🧨",
    Potion: "⚗️",
    Wearable: "👗",
    Trophy: "🏆",
  };
  return map[type] ?? "📦";
}

const RARITY_ORDER = [
  ItemRarity.UltraRare,
  ItemRarity.Rare,
  ItemRarity.Uncommon,
  ItemRarity.Common,
];

export default function InventoryPage() {
  const { data: inventory, isLoading } = useInventory();
  const useItemMutation = useUseItem();
  const [filter, setFilter] = useState<string>("All");

  const types = ["All", "Food", "Toy", "Potion", "Wearable", "Trophy"];
  const filtered = inventory
    ? (filter === "All"
        ? inventory
        : inventory.filter((i) => i.itemType === filter)
      )
        .slice()
        .sort(
          (a, b) =>
            RARITY_ORDER.indexOf(a.rarity) - RARITY_ORDER.indexOf(b.rarity),
        )
    : [];

  async function handleUseItem(item: ItemPublic) {
    const ok = await useItemMutation.mutateAsync(item.id);
    if (ok) toast.success(`Used ${item.name}! ✨`);
    else toast.error("Could not use this item.");
  }

  return (
    <Layout>
      <div data-ocid="inventory.page">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <h1 className="font-display font-black text-3xl flex items-center gap-2">
            <span>🎒</span> Inventory
          </h1>
          <div className="flex items-center gap-1 bg-muted/40 rounded-2xl p-1 border-2 border-border flex-wrap">
            {types.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setFilter(t)}
                className={`px-3 py-1.5 rounded-xl font-display font-bold text-sm transition-smooth ${
                  filter === t
                    ? "bg-primary text-primary-foreground shadow"
                    : "hover:bg-muted"
                }`}
                data-ocid={`inventory.filter_${t.toLowerCase()}`}
              >
                {t === "All" ? "📦" : itemTypeEmoji(t)} {t}
              </button>
            ))}
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-16">
            <LoadingSpinner size="lg" text="Loading your treasures..." />
          </div>
        ) : filtered.length === 0 ? (
          <div
            className="bubble-card border-2 flex flex-col items-center gap-4 py-16 text-center"
            data-ocid="inventory.empty_state"
          >
            <Package className="w-16 h-16 text-muted-foreground" />
            <h2 className="font-display font-black text-xl">No items found</h2>
            <p className="text-muted-foreground max-w-sm">
              {filter === "All"
                ? "Play games and complete challenges to earn items for your collection!"
                : `No ${filter} items yet. Keep playing to find some!`}
            </p>
          </div>
        ) : (
          <div className="inventory-grid">
            {filtered.map((item, i) => (
              <div
                key={`${item.id}`}
                className="bubble-card border-2 hover:border-primary/40 transition-smooth hover:-translate-y-1 flex flex-col gap-3 !p-4"
                data-ocid={`inventory.item.${i + 1}`}
              >
                <div className="flex items-start justify-between">
                  <span className="text-4xl">
                    {itemTypeEmoji(item.itemType)}
                  </span>
                  <ItemBadge rarity={item.rarity} />
                </div>
                <div className="flex-1">
                  <h3 className="font-display font-black text-sm leading-tight">
                    {item.name}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {item.itemType}
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold text-sm text-muted-foreground">
                    x{Number(item.quantity)}
                  </span>
                  <Button
                    size="sm"
                    className="rounded-full border-2 font-bold h-7 px-3 text-xs transition-smooth hover:scale-105"
                    style={{
                      background: "oklch(var(--accent))",
                      color: "white",
                      borderColor: "oklch(0.55 0.25 131)",
                    }}
                    onClick={() => handleUseItem(item)}
                    disabled={
                      Number(item.quantity) === 0 || useItemMutation.isPending
                    }
                    data-ocid={`inventory.use_button.${i + 1}`}
                  >
                    Use
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
