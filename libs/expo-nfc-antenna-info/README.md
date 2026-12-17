# NFC antenna information

This Expo module reads Near Field Communication (NFC) antenna data on Android and estimates antenna position when the device API cannot provide usable data.

## API

Import the functions and types from `@io-app/expo-nfc-antenna-info`:

```typescript
import {
  getNfcAntennaInfo,
  getNfcAntennaPosition,
  isHceSupported
} from "@io-app/expo-nfc-antenna-info";
import type { NfcAntennaPositionInfo } from "@io-app/expo-nfc-antenna-info";

const antennaInfo = await getNfcAntennaInfo();
const position: NfcAntennaPositionInfo = await getNfcAntennaPosition();
const supportsHce = await isHceSupported();
```

`getNfcAntennaInfo()` returns the Android antenna dimensions, foldable status, and antenna coordinates. `getNfcAntennaPosition()` returns a position result. `isHceSupported()` reports whether the device supports Host Card Emulation (HCE).

All three functions reject if the Android native module is unavailable, including on iOS. `getNfcAntennaInfo()` also rejects when Android cannot provide antenna information.

Known position results include their source and confidence:

```typescript
{
  position: "top" | "center" | "bottom";
  source: "api" | "mapping";
  confidence: "high" | "medium" | "low";
}
```

When the position cannot be determined, the result is `{ position: "unknown" }` without source or confidence. The public types are defined in `types.ts`.

## Position resolution

On Android 14 (API level 34) and later, the module first reads antenna coordinates from Android's `NfcAntennaInfo` API. It divides the device height into equal top, center, and bottom thirds. The module returns an API result with high confidence only when every antenna has valid coordinates and falls in the same third.

If Android reports an unsupported device, an unavailable NFC adapter, or unavailable antenna data, the module looks up the device in the mapping. It also uses the mapping when the API returns no antennas or invalid geometry. Geometry is invalid if a dimension or coordinate is zero or negative, or a coordinate exceeds the device dimensions. The module matches Android's `Build.BRAND` and `Build.MODEL` without regard to case or surrounding whitespace.

If valid antennas fall in different thirds, the module returns an unknown position without checking the mapping. It also returns an unknown position when the mapping has no match. Unexpected native errors reject the promise.

## Mapping data

The mapping comes from an internal study that classifies antenna positions and assigns confidence levels to device models. The classified marketing names are matched by brand against the [Google Play supported devices catalog](https://storage.googleapis.com/play_public/supported_devices.html) to find retail brands and model identifiers. The mapping retains the study's confidence levels: `Alta` becomes `high`, `Media` becomes `medium`, and `Bassa` becomes `low`.

The mapping excludes pairs with conflicting classifications or additional unclassified marketing names. A catalog retail brand that differs from Android's `Build.BRAND` will not match. The catalog does not establish that every regional variant has the same antenna.

The mapping uses the catalog dated 2026-11-18, with CSV SHA-256 `1a298dda3a709b47719cd999bce69afc741dd9fd784d8a390c5f8399f34b1d5c`. It covers 175 of 184 classified source rows and excludes 32 ambiguous pairs. Some remaining rows lack an exact catalog match. For example, Reno6 5G is represented by the separately listed CPH2251 code.

The main app's Android NFC Playground displays the result. No production flow uses this module yet.
