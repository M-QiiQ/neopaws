import { ItemBadge } from "@/components/ItemBadge";
import { Layout } from "@/components/Layout";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { PetSprite } from "@/components/PetSprite";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  useActivePet,
  useGameStats,
  useGetOrCreateProfile,
  useInventory,
} from "@/hooks/useBackend";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link } from "@tanstack/react-router";
import { Coins, Trophy } from "lucide-react";

function StatBar({
  value,
  max = 100,
  color,
}: { value: number; max?: number; color: string }) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div className="w-full bg-muted rounded-full h-3 overflow-hidden border border-border">
      <div
        className="h-full rounded-full transition-all duration-500"
        style={{ width: `${pct}%`, background: color }}
      />
    </div>
  );
}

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

const GAMES_PREVIEW = [
  {
    id: "memory",
    name: "Memory Match",
    emoji: "🧠",
    href: "/games",
    colorClass: "bg-primary",
    borderClass: "border-primary/80",
    textClass: "text-primary-foreground",
  },
  {
    id: "clicker",
    name: "Pet Clicker",
    emoji: "🐾",
    href: "/games",
    colorClass: "bg-secondary",
    borderClass: "border-secondary/80",
    textClass: "text-secondary-foreground",
  },
  {
    id: "guess",
    name: "Number Guess",
    emoji: "🎲",
    href: "/games",
    colorClass: "bg-accent",
    borderClass: "border-accent/80",
    textClass: "text-accent-foreground",
  },
];

export default function DashboardPage() {
  const { identity } = useInternetIdentity();
  const principalStr = identity?.getPrincipal().toText() ?? "";
  const shortName = `Trainer${principalStr.slice(0, 5)}`;

  const { data: profile, isLoading: profileLoading } =
    useGetOrCreateProfile(shortName);
  const { data: pet, isLoading: petLoading } = useActivePet();
  const { data: inventory } = useInventory();
  const { data: gameStats } = useGameStats();

  const totalGamesPlayed =
    gameStats?.reduce((sum, g) => sum + Number(g.timesPlayed), 0) ?? 0;
  const inventoryCount = inventory?.length ?? 0;
  const neopoints = profile ? Number(profile.neopoints) : 0;

  if (profileLoading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <LoadingSpinner size="lg" text="Loading your world..." />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="neopaws-dash" data-ocid="dashboard.page">
        {/* Welcome header */}
        <div className="bubble-card border-4 border-primary/30 bg-primary/5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="font-display font-black text-3xl">
                Welcome back,{" "}
                <span className="text-primary">
                  {profile?.displayName ?? shortName}
                </span>
                ! 🌟
              </h1>
              <p className="text-muted-foreground mt-1">
                Your virtual world awaits. Check on your pet, play games, and
                collect items!
              </p>
            </div>
            <div
              className="flex items-center gap-2 bg-accent/20 border-4 border-accent/40 rounded-3xl px-5 py-3"
              data-ocid="dashboard.neopoints"
            >
              <Coins className="w-6 h-6 text-accent" />
              <div>
                <p className="text-xs font-display font-bold text-muted-foreground">
                  NeoPoints
                </p>
                <p className="font-display font-black text-2xl">
                  {neopoints.toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Pet showcase */}
          <div className="lg:col-span-1">
            <div
              className="bubble-card border-4 border-secondary/30"
              data-ocid="dashboard.pet_card"
            >
              <h2 className="font-display font-black text-xl mb-4 flex items-center gap-2">
                <span>🐾</span> My Pet
              </h2>
              {petLoading ? (
                <div className="flex justify-center py-8">
                  <LoadingSpinner />
                </div>
              ) : pet ? (
                <div className="flex flex-col items-center gap-4">
                  <PetSprite
                    species={pet.species}
                    color={pet.color}
                    accessory={pet.accessory}
                    size="xl"
                    animated
                  />
                  <div className="text-center">
                    <h3 className="font-display font-black text-2xl">
                      {pet.name}
                    </h3>
                    <div className="flex items-center justify-center gap-2 mt-1">
                      <Badge
                        variant="outline"
                        className="font-bold rounded-full border-2"
                      >
                        {pet.species}
                      </Badge>
                      <Badge
                        variant="outline"
                        className="font-bold rounded-full border-2"
                      >
                        {pet.color}
                      </Badge>
                    </div>
                  </div>
                  <div className="w-full space-y-2">
                    {[
                      {
                        label: "❤️ Health",
                        value: Number(pet.stats.health),
                        color: "oklch(0.6 0.26 28)",
                      },
                      {
                        label: "★ Happiness",
                        value: Number(pet.stats.happiness),
                        color: "oklch(0.75 0.22 70)",
                      },
                      {
                        label: "🍞 Hunger",
                        value: 100 - Number(pet.stats.hunger),
                        color: "oklch(0.65 0.24 131)",
                      },
                    ].map((stat) => (
                      <div key={stat.label}>
                        <div className="flex justify-between text-xs font-display font-bold mb-1">
                          <span>{stat.label}</span>
                          <span>{stat.value}%</span>
                        </div>
                        <StatBar value={stat.value} color={stat.color} />
                      </div>
                    ))}
                  </div>
                  <Link
                    to="/pets"
                    className="w-full"
                    data-ocid="dashboard.view_pet_button"
                  >
                    <Button className="bubble-button w-full bg-secondary text-secondary-foreground">
                      Customize Pet 🎨
                    </Button>
                  </Link>
                </div>
              ) : (
                <div
                  className="flex flex-col items-center gap-4 py-6"
                  data-ocid="dashboard.no_pet_empty_state"
                >
                  <span className="text-6xl">🥚</span>
                  <p className="font-display font-bold text-center">
                    No pet yet! Adopt your first companion.
                  </p>
                  <Link to="/pets" data-ocid="dashboard.adopt_button">
                    <Button className="bubble-button bg-primary text-primary-foreground">
                      Adopt a Pet 🐾
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Stats + Inventory + Games */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-3">
              {[
                {
                  icon: <Trophy className="w-5 h-5" />,
                  label: "Games Played",
                  value: totalGamesPlayed,
                  color: "oklch(0.75 0.22 70)",
                },
                {
                  icon: <span className="text-lg">🎒</span>,
                  label: "Items Owned",
                  value: inventoryCount,
                  color: "oklch(0.5 0.27 240)",
                },
                {
                  icon: <Coins className="w-5 h-5" />,
                  label: "NeoPoints",
                  value: neopoints,
                  color: "oklch(0.65 0.24 131)",
                },
              ].map((stat, i) => (
                <div
                  key={stat.label}
                  className="bubble-card border-2 flex flex-col items-center gap-1 !p-4"
                  data-ocid={`dashboard.stat_card.${i + 1}`}
                >
                  <div className="text-primary">{stat.icon}</div>
                  <p className="font-display font-black text-2xl">
                    {stat.value.toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground font-bold text-center">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Inventory preview */}
            <div
              className="bubble-card border-2"
              data-ocid="dashboard.inventory_preview"
            >
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-black text-lg flex items-center gap-2">
                  <span>🎒</span> Recent Items
                </h2>
                <Link to="/inventory" data-ocid="dashboard.view_inventory_link">
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-full border-2 font-bold"
                  >
                    View All
                  </Button>
                </Link>
              </div>
              {inventory && inventory.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {inventory.slice(0, 6).map((item, i) => (
                    <div
                      key={`${item.id}`}
                      className="bg-muted/40 rounded-2xl p-3 border-2 border-border flex flex-col gap-1"
                      data-ocid={`dashboard.inventory_item.${i + 1}`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-2xl">
                          {itemTypeEmoji(item.itemType)}
                        </span>
                        <ItemBadge rarity={item.rarity} />
                      </div>
                      <p className="font-display font-bold text-xs truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        x{Number(item.quantity)}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div
                  className="text-center py-6 text-muted-foreground"
                  data-ocid="dashboard.inventory_empty_state"
                >
                  <p className="text-3xl mb-2">📦</p>
                  <p className="font-display font-bold text-sm">
                    Inventory is empty — play games to earn items!
                  </p>
                </div>
              )}
            </div>

            {/* Games preview */}
            <div
              className="bubble-card border-2"
              data-ocid="dashboard.games_preview"
            >
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-black text-lg flex items-center gap-2">
                  <span>🎮</span> Mini-Games
                </h2>
                <Link to="/games" data-ocid="dashboard.view_games_link">
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-full border-2 font-bold"
                  >
                    Play Now
                  </Button>
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {GAMES_PREVIEW.map((game, i) => (
                  <Link
                    key={game.id}
                    to={game.href}
                    className="block"
                    data-ocid={`dashboard.game_card.${i + 1}`}
                  >
                    <div
                      className={`rounded-2xl p-3 text-center border-4 transition-smooth hover:scale-105 cursor-pointer ${game.colorClass} ${game.borderClass}`}
                    >
                      <div className="text-3xl mb-1">{game.emoji}</div>
                      <p
                        className={`font-display font-black text-xs leading-tight ${game.textClass}`}
                      >
                        {game.name}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
