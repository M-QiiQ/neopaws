import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export interface GamePublic {
    gameId: GameId;
    timesPlayed: bigint;
}
export type UserId = Principal;
export interface ItemPublic {
    id: ItemId;
    name: string;
    effect: ItemEffect;
    itemType: ItemType;
    quantity: bigint;
    rarity: ItemRarity;
}
export type ItemEffect = {
    __kind__: "FeedPet";
    FeedPet: bigint;
} | {
    __kind__: "None";
    None: null;
} | {
    __kind__: "HealPet";
    HealPet: bigint;
} | {
    __kind__: "HappyPet";
    HappyPet: bigint;
} | {
    __kind__: "LevelUpPet";
    LevelUpPet: null;
};
export type GameId = string;
export type ItemId = bigint;
export interface CustomizeRequest {
    accessory?: PetAccessory;
    name?: string;
    color?: PetColor;
}
export interface PetPublic {
    accessory: PetAccessory;
    owner: UserId;
    name: string;
    createdAt: Timestamp;
    color: PetColor;
    stats: PetStatsPublic;
    species: PetSpecies;
}
export interface GameResult {
    gameId: GameId;
    score: bigint;
    neopointsEarned: bigint;
}
export interface ProfilePublic {
    id: UserId;
    displayName: string;
    neopoints: bigint;
    createdAt: Timestamp;
}
export interface PetStatsPublic {
    happiness: bigint;
    hunger: bigint;
    level: bigint;
    health: bigint;
}
export enum ItemRarity {
    Rare = "Rare",
    Uncommon = "Uncommon",
    UltraRare = "UltraRare",
    Common = "Common"
}
export enum ItemType {
    Toy = "Toy",
    Food = "Food",
    Potion = "Potion",
    Trophy = "Trophy",
    Wearable = "Wearable"
}
export enum PetAccessory {
    Bow = "Bow",
    Hat = "Hat",
    Cape = "Cape",
    None = "None",
    Glasses = "Glasses",
    Collar = "Collar"
}
export enum PetColor {
    Red = "Red",
    Yellow = "Yellow",
    Blue = "Blue",
    Green = "Green",
    Pink = "Pink",
    Purple = "Purple"
}
export enum PetSpecies {
    Uni = "Uni",
    Poogle = "Poogle",
    Lupe = "Lupe",
    Kacheek = "Kacheek",
    Shoyru = "Shoyru"
}
export interface backendInterface {
    adoptPet(name: string, species: PetSpecies, color: PetColor): Promise<boolean>;
    completeGame(gameId: GameId, score: bigint): Promise<GameResult>;
    customizePet(req: CustomizeRequest): Promise<boolean>;
    getActivePet(): Promise<PetPublic | null>;
    getInventory(): Promise<Array<ItemPublic>>;
    getOrCreateProfile(displayName: string): Promise<ProfilePublic>;
    getProfile(): Promise<ProfilePublic | null>;
    getProfileById(userId: UserId): Promise<ProfilePublic | null>;
    listGameStats(): Promise<Array<GamePublic>>;
    useItem(itemId: ItemId): Promise<boolean>;
}
