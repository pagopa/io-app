import { convertReferenceLinksToInline } from "../markdownRenderer";

describe("reference links across lines", () => {
  const url = "https://example.org";
  const definition = "\n\n[ref]: " + url;

  test.each([
    { name: "blank line", gap: "\n\n" },
    { name: "blank line with spaces", gap: "\r\n  \r\n" }
  ])("preserves the next link after a $name", ({ gap }) => {
    const prefix = "[First]" + gap;
    expect(
      convertReferenceLinksToInline(prefix + "[Second][ref]" + definition)
    ).toContain(prefix + "[Second](" + url + ")");
  });

  test.each([
    { name: "adjacent", gap: "" },
    { name: "single newline", gap: "\n " },
    { name: "spaces", gap: "  " }
  ])("still resolves references with $name labels", ({ gap }) => {
    expect(
      convertReferenceLinksToInline("[Text]" + gap + "[ref]" + definition)
    ).toContain("[Text](" + url + ")");
  });
});
