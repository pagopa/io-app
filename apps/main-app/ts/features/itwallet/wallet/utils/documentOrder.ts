type Card = { key: string };

/** Ignore removed cards and append new ones in their original order. */
export const orderDocuments = <T extends Card>(
  cards: ReadonlyArray<T>,
  order?: ReadonlyArray<string>
): ReadonlyArray<T> => {
  if (!order?.length) {
    return cards;
  }
  const ranks = new Map(order.map((key, index) => [key, index] as const));
  const rank = (card: T) => ranks.get(card.key) ?? order.length;
  return [...cards].sort((a, b) => rank(a) - rank(b));
};

/** Move a document by one position without wrapping at the ends. */
export const moveDocument = (
  keys: ReadonlyArray<string>,
  index: number,
  direction: "up" | "down"
): ReadonlyArray<string> => {
  const target = direction === "up" ? index - 1 : index + 1;
  if (index < 0 || index >= keys.length || target < 0 || target >= keys.length) {
    return keys;
  }
  return keys.map((key, position) => {
    if (position === index) {
      return keys[target];
    }
    return position === target ? keys[index] : key;
  });
};
