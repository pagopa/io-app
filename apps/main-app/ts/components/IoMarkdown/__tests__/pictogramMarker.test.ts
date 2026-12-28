import { readPictogramMarker } from "../renderRules";

describe("readPictogramMarker", () => {
  test.each([
    { name: "LF", separator: "\n", expected: "info" },
    { name: "spaces", separator: "  \n", expected: "info" },
    { name: "tab and CRLF", separator: "\t\r\n", expected: "info" },
    { name: "literal s", separator: "s\n", expected: undefined },
    { name: "blank line", separator: "\n\n", expected: undefined }
  ])("$name", ({ separator, expected }) => {
    expect(readPictogramMarker("> [!info]" + separator + "> Body")).toBe(
      expected
    );
  });
});
