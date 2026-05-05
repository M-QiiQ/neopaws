import type { backendInterface, PetPublic, ProfilePublic, ItemPublic, GamePublic, GameResult } from "../backend";
import { PetSpecies, PetColor, PetAccessory, ItemRarity, ItemType } from "../backend";

const mockPet: PetPublic = {
  name: "Fluffy",
  species: PetSpecies.Shoyru,
  color: PetColor.Blue,
  accessory: PetAccessory.Hat,
  owner: { toText: () => "mock-user-id" } as any,
  createdAt: BigInt(Date.now()) * BigInt(1000000),
  stats: {
    health: BigInt(100),
    hunger: BigInt(60),
    happiness: BigInt(80),
    level: BigInt(5),
  },
};

const mockProfile: ProfilePublic = {
  id: { toText: () => "mock-user-id" } as any,
  displayName: "NeoPalPlayer",
  neopoints: BigInt(12500),
  createdAt: BigInt(Date.now()) * BigInt(1000000),
};

const mockInventory: ItemPublic[] = [
  {
    id: BigInt(1),
    name: "Rainbow Negg",
    itemType: ItemType.Food,
    effect: { __kind__: "FeedPet", FeedPet: BigInt(30) },
    quantity: BigInt(3),
    rarity: ItemRarity.Rare,
  },
  {
    id: BigInt(2),
    name: "Healing Potion",
    itemType: ItemType.Potion,
    effect: { __kind__: "HealPet", HealPet: BigInt(50) },
    quantity: BigInt(1),
    rarity: ItemRarity.Uncommon,
  },
  {
    id: BigInt(3),
    name: "Plushie",
    itemType: ItemType.Toy,
    effect: { __kind__: "HappyPet", HappyPet: BigInt(20) },
    quantity: BigInt(5),
    rarity: ItemRarity.Common,
  },
  {
    id: BigInt(4),
    name: "Golden Trophy",
    itemType: ItemType.Trophy,
    effect: { __kind__: "None", None: null },
    quantity: BigInt(1),
    rarity: ItemRarity.UltraRare,
  },
  {
    id: BigInt(5),
    name: "Starry Cape",
    itemType: ItemType.Wearable,
    effect: { __kind__: "None", None: null },
    quantity: BigInt(2),
    rarity: ItemRarity.Rare,
  },
];

const mockGameStats: GamePublic[] = [
  { gameId: "kacheek-seek", timesPlayed: BigInt(14) },
  { gameId: "turmac-roll", timesPlayed: BigInt(7) },
  { gameId: "ice-cream-machine", timesPlayed: BigInt(22) },
];

export const mockBackend: backendInterface = {
  adoptPet: async (_name, _species, _color) => true,
  completeGame: async (gameId, score): Promise<GameResult> => ({
    gameId,
    score,
    neopointsEarned: score / BigInt(10),
  }),
  customizePet: async (_req) => true,
  getActivePet: async () => mockPet,
  getInventory: async () => mockInventory,
  getOrCreateProfile: async (_displayName) => mockProfile,
  getProfile: async () => mockProfile,
  getProfileById: async (_userId) => mockProfile,
  listGameStats: async () => mockGameStats,
  useItem: async (_itemId) => true,
};
