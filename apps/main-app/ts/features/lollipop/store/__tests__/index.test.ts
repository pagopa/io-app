import {
  migrationKeyTagFunctional,
  migrationKeyTagToStringUndefined,
  PersistedLollipopStateV0V1
} from "..";
import {
  serializedNone,
  serializedSome
} from "../../../../utils/serializedOption";

describe("Test migration KeyTag", () => {
  describe("Test migrationKeyTagFunctional", () => {
    it("should return a keyTag as Some(string) when keyTagOption is Some(string)", () => {
      const persistedState = {
        keyTag: serializedSome("tag")
      } as PersistedLollipopStateV0V1;

      expect(migrationKeyTagFunctional(persistedState).keyTag).toEqual(
        serializedSome("tag")
      );
    });

    it("should return a keyTag equal to None when keyTagOption is not Some", () => {
      const persistedState = {
        keyTag: serializedSome(serializedSome("tag"))
      } as unknown as PersistedLollipopStateV0V1;

      expect(migrationKeyTagFunctional(persistedState).keyTag).toEqual(
        serializedSome("tag")
      );
    });

    it("should return keyTag as None when keyTag value is Some(None)", () => {
      const persistedState = {
        keyTag: serializedSome(serializedNone)
      } as unknown as PersistedLollipopStateV0V1;

      expect(migrationKeyTagFunctional(persistedState).keyTag).toEqual(
        serializedNone
      );
    });

    it("should return the original state when keyTagOption is None", () => {
      const persistedState = {
        keyTag: serializedNone
      } as PersistedLollipopStateV0V1;

      expect(migrationKeyTagFunctional(persistedState).keyTag).toEqual(
        serializedNone
      );
    });
  });

  describe("Test migrationKeyTagToStringUndefined", () => {
    it("should return a keyTag as string when keyTagOption is Some(string)", () => {
      const persistedState = {
        keyTag: serializedSome("tag")
      } as PersistedLollipopStateV0V1;

      expect(migrationKeyTagToStringUndefined(persistedState).keyTag).toEqual(
        "tag"
      );
    });

    it("should return a keyTag as undefined when keyTagOption is None", () => {
      const persistedState = {
        keyTag: serializedNone
      } as PersistedLollipopStateV0V1;

      expect(migrationKeyTagToStringUndefined(persistedState).keyTag).toEqual(
        undefined
      );
    });
  });
});
