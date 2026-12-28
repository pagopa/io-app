import { receiptCsv } from "../receiptCsv";

const headers = ["Data", "Importo", "Ente"] as const;
const receipt = {
  noticeDate: "2025-03-15T12:00:00",
  amount: "12.30",
  payeeName: 'Comune; "Roma"',
  isCart: false,
  isPayer: true,
  isDebtor: false
};

describe("receiptCsv", () => {
  it("quotes separators and double quotes and filters by local year", () => {
    expect(
      receiptCsv([receipt, { ...receipt, noticeDate: undefined }], headers, "2025")
    ).toBe(
      '\uFEFF"Data";"Importo";"Ente"\r\n15/03/2025 12:00;12,30;"Comune; ""Roma"""'
    );
  });

  it("avoids sharing an empty year", () => {
    expect(receiptCsv([receipt], headers, "2024")).toBeUndefined();
  });

  it("escapes formula prefixes and leaves missing dates blank", () => {
    expect(
      receiptCsv(
        [{ ...receipt, noticeDate: undefined, payeeName: " =1+1" }],
        headers,
        ""
      )
    ).toContain("\r\n;12,30;\"' =1+1\"");
  });
});
