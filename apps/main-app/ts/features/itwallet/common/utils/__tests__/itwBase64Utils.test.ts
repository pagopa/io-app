import { addPadding, removePadding } from "../itwBase64Utils";

describe("itwBase64Utils", () => {
  const cases = [
    { name: "an empty string", base64: "", base64Url: "" },
    { name: "no padding", base64: "Zm9v", base64Url: "Zm9v" },
    { name: "one padding character", base64: "Zm8=", base64Url: "Zm8" },
    { name: "two padding characters", base64: "Zg==", base64Url: "Zg" },
    {
      name: "repeated special characters",
      base64: "++//+/8=",
      base64Url: "--__-_8"
    }
  ];

  describe("removePadding", () => {
    it.each(cases)(
      "should convert base64 to base64url with $name",
      ({ base64, base64Url }) => {
        expect(removePadding(base64)).toBe(base64Url);
      }
    );

    it("should leave a base64url string unchanged", () => {
      expect(removePadding("--__-_8")).toBe("--__-_8");
    });
  });

  describe("addPadding", () => {
    it.each(cases)(
      "should convert base64url to base64 with $name",
      ({ base64, base64Url }) => {
        expect(addPadding(base64Url)).toBe(base64);
      }
    );

    it("should leave an already padded base64 string unchanged", () => {
      expect(addPadding("++//+/8=")).toBe("++//+/8=");
    });

    it("should throw when the input length is not valid", () => {
      expect(() => addPadding("Zm9vY")).toThrow("Invalid base64url string");
    });
  });
});
