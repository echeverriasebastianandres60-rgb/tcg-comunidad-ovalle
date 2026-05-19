export type PokemonCardRarity =
  | "Common"
  | "Uncommon"
  | "Rare"
  | "Holo Rare"
  | "Ultra Rare"
  | "Secret Rare"
  | "Full Art"
  | "Alt Art"
  | "Illustration Rare"
  | "Special Art Rare";

export type PokemonCardCondition =
  | "Mint"
  | "Near Mint"
  | "Lightly Played"
  | "Moderately Played"
  | "Heavily Played"
  | "Damaged";

export type PokemonCardMarketStatus = "none" | "trade" | "sale";

export interface PokemonCard {
  name: string;
  expansion: string;
  card_number?: string;
  value: number;
  quantity?: number;
  image_url?: string;
  rarity?: PokemonCardRarity;
  condition?: PokemonCardCondition;
  market_status?: PokemonCardMarketStatus;
  sale_price?: number;
  notes?: string;
}

export const POKEMON_CARD_DEFAULTS: Readonly<Omit<PokemonCard, "name" | "expansion" | "value">> = {
  quantity: 1,
  condition: "Near Mint",
  market_status: "none",
};

export function createPokemonCard(
  card: PokemonCard
): PokemonCard {
  return {
    ...POKEMON_CARD_DEFAULTS,
    ...card,
  };
}

function isString(value: unknown): value is string {
  return typeof value === "string";
}

function isNumber(value: unknown): value is number {
  return typeof value === "number" && !Number.isNaN(value);
}

function isOneOf<T extends string>(value: unknown, values: readonly T[]): value is T {
  return typeof value === "string" && values.includes(value as T);
}

const rarityValues = [
  "Common",
  "Uncommon",
  "Rare",
  "Holo Rare",
  "Ultra Rare",
  "Secret Rare",
  "Full Art",
  "Alt Art",
  "Illustration Rare",
  "Special Art Rare",
] as const;

const conditionValues = [
  "Mint",
  "Near Mint",
  "Lightly Played",
  "Moderately Played",
  "Heavily Played",
  "Damaged",
] as const;

const marketStatusValues = ["none", "trade", "sale"] as const;

export function isPokemonCard(value: unknown): value is PokemonCard {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const card = value as Record<string, unknown>;

  const hasRequiredFields =
    isString(card.name) &&
    isString(card.expansion) &&
    isNumber(card.value);

  if (!hasRequiredFields) {
    return false;
  }

  if (card.card_number !== undefined && !isString(card.card_number)) {
    return false;
  }

  if (card.quantity !== undefined && !isNumber(card.quantity)) {
    return false;
  }

  if (card.image_url !== undefined && !isString(card.image_url)) {
    return false;
  }

  if (card.rarity !== undefined && !isOneOf(card.rarity, rarityValues)) {
    return false;
  }

  if (card.condition !== undefined && !isOneOf(card.condition, conditionValues)) {
    return false;
  }

  if (card.market_status !== undefined && !isOneOf(card.market_status, marketStatusValues)) {
    return false;
  }

  if (card.sale_price !== undefined && !isNumber(card.sale_price)) {
    return false;
  }

  if (card.notes !== undefined && !isString(card.notes)) {
    return false;
  }

  return true;
}

export const examplePokemonCard: PokemonCard = createPokemonCard({
  name: "Pikachu",
  expansion: "Base Set",
  card_number: "58/102",
  value: 5000,
  image_url: "https://example.com/pikachu.jpg",
  rarity: "Common",
  condition: "Near Mint",
  market_status: "sale",
  sale_price: 6000,
  notes: "Carta en buen estado, disponible para venta.",
});
