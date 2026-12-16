import {
  isSerializedSome,
  serializedFromNullable,
  serializedNone,
  serializedSome,
  serializedToUndefined
} from "../serializedOption";

describe("serializedOption", () => {
  describe("serializedNone", () => {
    it("should have the same shape fp-ts used to persist None", () => {
      expect(serializedNone).toEqual({ _tag: "None" });
    });
  });

  describe("serializedSome", () => {
    it("should have the same shape fp-ts used to persist Some", () => {
      expect(serializedSome("tag")).toEqual({ _tag: "Some", value: "tag" });
    });
  });

  describe("isSerializedSome", () => {
    it("should return true for Some", () => {
      expect(isSerializedSome(serializedSome("tag"))).toBe(true);
    });

    it("should return false for None", () => {
      expect(isSerializedSome(serializedNone)).toBe(false);
    });
  });

  describe("serializedToUndefined", () => {
    it("should return the value for Some", () => {
      expect(serializedToUndefined(serializedSome("tag"))).toBe("tag");
    });

    it("should return undefined for None", () => {
      expect(serializedToUndefined(serializedNone)).toBeUndefined();
    });
  });

  describe("serializedFromNullable", () => {
    it.each([null, undefined])("should return None for %p", value => {
      expect(serializedFromNullable(value)).toEqual(serializedNone);
    });

    it.each(["tag", "", 0, false])("should return Some for %p", value => {
      expect(serializedFromNullable(value)).toEqual(serializedSome(value));
    });
  });
});
