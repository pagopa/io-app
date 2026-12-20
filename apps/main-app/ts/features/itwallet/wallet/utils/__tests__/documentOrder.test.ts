import { moveDocument, orderDocuments } from "../documentOrder";

describe("wallet document order", () => {
  const cards = [{ key: "a" }, { key: "b" }, { key: "c" }];
  const keys = cards.map(card => card.key);

  test.each([
    { name: "no preference", order: undefined, expected: keys },
    { name: "removed card", order: ["x", "c"], expected: ["c", "a", "b"] },
    { name: "new card", order: ["b", "a"], expected: ["b", "a", "c"] }
  ])("$name", ({ order, expected }) => {
    expect(orderDocuments(cards, order).map(card => card.key)).toEqual(expected);
    expect(cards.map(card => card.key)).toEqual(keys);
  });

  test.each([
    { name: "up", at: 1, direction: "up", expected: ["b", "a", "c"] },
    { name: "down", at: 1, direction: "down", expected: ["a", "c", "b"] },
    { name: "first", at: 0, direction: "up", expected: keys },
    { name: "last", at: 2, direction: "down", expected: keys }
  ] as const)("moves $name", ({ at, direction, expected }) => {
    expect(moveDocument(keys, at, direction)).toEqual(expected);
  });
});
