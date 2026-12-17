import { getIdpErrorCodeDescription } from "../idpErrorCode";

describe("getSpidErrorCodeDescription", () => {
  it.each([
    ["1", "Autenticazione corretta"],
    [
      "19",
      "Autenticazione fallita per ripetuta sottomissione di credenziali errate (superato numero  tentativi secondo le policy adottate) "
    ],
    ["1002", "Utente con identità bloccata da ioapp.it"]
  ])(
    "Should return the correct description for error code '%s'",
    (errorCode, expectedDescription) => {
      expect(getIdpErrorCodeDescription(errorCode)).toBe(expectedDescription);
    }
  );

  it.each([["9999"], [""], ["not_a_code"]])(
    "Should return 'N/A' for unknown error code '%s'",
    errorCode => {
      expect(getIdpErrorCodeDescription(errorCode)).toBe("N/A");
    }
  );
});
