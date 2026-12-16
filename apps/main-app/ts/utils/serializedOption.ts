// Mirrors the runtime shape of fp-ts' Option ({ _tag: "None" } or
// { _tag: "Some", value }), so values with that shape can be read without
// importing fp-ts: data that versions of this app built with fp-ts persisted
// to disk, and fp-ts Options still returned by other parts of the app.
export type SerializedOption<T> = { _tag: "None" } | { _tag: "Some"; value: T };

export const serializedNone: SerializedOption<never> = { _tag: "None" };

export const serializedSome = <T>(value: T): SerializedOption<T> => ({
  _tag: "Some",
  value
});

export const isSerializedSome = <T>(
  option: SerializedOption<T>
  // eslint-disable-next-line no-underscore-dangle
): option is { _tag: "Some"; value: T } => option._tag === "Some";

export const serializedToUndefined = <T>(
  option: SerializedOption<T>
): T | undefined => (isSerializedSome(option) ? option.value : undefined);

export const serializedFromNullable = <T>(
  value: null | T | undefined
): SerializedOption<T> =>
  value != null ? serializedSome(value) : serializedNone;
