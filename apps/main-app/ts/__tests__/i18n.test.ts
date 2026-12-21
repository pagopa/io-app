import I18n from "i18next";

import {
  itwBrandNoBreak,
  loadRemoteLocales,
  mergeRemoteOverrides,
  SmartI18nextBackend
} from "../i18n";

const WORD_JOINER = "⁠";
const ITW_BRAND_NO_BREAK = `IT-${WORD_JOINER}Wallet`;

describe("itwBrandNoBreak post-processor", () => {
  it.each([
    {
      name: "every brand name",
      value: "IT-Wallet e IT-Wallet",
      expected: `${ITW_BRAND_NO_BREAK} e ${ITW_BRAND_NO_BREAK}`
    },
    {
      name: "an already joined brand name",
      value: `Il tuo ${ITW_BRAND_NO_BREAK} ID`,
      expected: `Il tuo ${ITW_BRAND_NO_BREAK} ID`
    }
  ])("should handle $name", ({ value, expected }) => {
    expect(itwBrandNoBreak.process(value, "", {}, I18n)).toBe(expected);
  });
});

const bundledNamespace = {
  title: "Titolo",
  greeting: "Ciao {{name}}",
  nested: { body: "Vedi $t(title)" }
};

describe("mergeRemoteOverrides", () => {
  it.each([
    {
      name: "a valid override of an existing key",
      remote: { title: "Nuovo titolo" },
      expected: { ...bundledNamespace, title: "Nuovo titolo" }
    },
    {
      name: "a valid override of a nested key",
      remote: { nested: { body: "Leggi $t(title)" } },
      expected: { ...bundledNamespace, nested: { body: "Leggi $t(title)" } }
    },
    {
      name: "new keys at the root and inside a bundled object",
      remote: { unknown: "Valore", nested: { unknown: "Valore" } },
      expected: {
        ...bundledNamespace,
        unknown: "Valore",
        nested: { ...bundledNamespace.nested, unknown: "Valore" }
      }
    },
    {
      name: "a new nested object containing both valid and invalid values",
      remote: {
        messages: {
          tab: { archive: "Pippo", empty: "", list: ["x"], count: 1 },
          greeting: "Ciao {{name}}",
          nesting: "$t(title)",
          emptyObject: { invalid: null }
        }
      },
      expected: {
        ...bundledNamespace,
        messages: { tab: { archive: "Pippo" } }
      }
    },
    {
      name: "reserved property names",
      remote: JSON.parse(
        '{"__proto__":{"title":"Bad"},"nested":{"constructor":"Bad","prototype":"Bad"}}'
      ),
      expected: bundledNamespace
    },
    {
      name: "a value with different interpolations",
      remote: { greeting: "Ciao {{surname}}" },
      expected: bundledNamespace
    },
    {
      name: "a value dropping a nesting",
      remote: { nested: { body: "Vedi titolo" } },
      expected: bundledNamespace
    },
    {
      name: "a value that isn't a non-empty string",
      remote: { title: "", greeting: { name: "x" }, nested: "Testo" },
      expected: bundledNamespace
    },
    {
      name: "a payload that isn't an object",
      remote: ["Titolo"],
      expected: bundledNamespace
    }
  ])("should handle $name", ({ remote, expected }) => {
    expect(mergeRemoteOverrides(bundledNamespace, remote)).toEqual(expected);
  });
});

describe("SmartI18nextBackend", () => {
  const TIMEOUT_MS = 100;
  const fetchMock = jest.fn<Promise<unknown>, []>();

  const createBackend = () => {
    const backend = new SmartI18nextBackend();
    backend.init(undefined, {
      localResources: { it: { index: bundledNamespace } } as never,
      remoteNamespaces: ["index"],
      loadPath: (language, namespace) => `https://cdn/${language}/${namespace}`,
      timeoutMs: TIMEOUT_MS
    });
    return backend;
  };

  const read = (backend: SmartI18nextBackend) =>
    new Promise((resolve, reject) => {
      backend.read("it", "index", (error, data) =>
        error ? reject(error) : resolve(data)
      );
    });

  const jsonResponse = (body: unknown, ok = true) => ({
    ok,
    json: () => Promise.resolve(body)
  });

  beforeEach(() => {
    fetchMock.mockReset();
    jest.spyOn(globalThis, "fetch").mockImplementation(fetchMock as never);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("should return the bundled values without fetching a static namespace", async () => {
    const backend = createBackend();
    backend.init(undefined, { ...backend.options, remoteNamespaces: [] });

    await expect(read(backend)).resolves.toEqual(bundledNamespace);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("should return the remote overrides merged onto the bundled values", async () => {
    fetchMock.mockResolvedValue(jsonResponse({ title: "Nuovo titolo" }));

    await expect(read(createBackend())).resolves.toEqual({
      ...bundledNamespace,
      title: "Nuovo titolo"
    });
    expect(fetchMock).toHaveBeenCalledWith("https://cdn/it/index", {
      signal: expect.any(AbortSignal)
    });
  });

  it("should fall back to index when a remote-only key is removed on reload", async () => {
    const i18n = I18n.createInstance();
    const index = { messages: { tab: { archive: "Archivio" } } };
    fetchMock.mockResolvedValueOnce(
      jsonResponse({ messages: { tab: { archive: "Pippo" } } })
    );
    fetchMock.mockResolvedValueOnce(jsonResponse({}));

    await i18n.use(SmartI18nextBackend).init({
      lng: "it",
      fallbackLng: "it",
      ns: ["index", "remote"],
      defaultNS: "index",
      fallbackNS: "index",
      partialBundledLanguages: true,
      resources: { it: { index, remote: {} } }
    });

    await i18n.reloadResources(["it"], ["remote"]);
    expect(i18n.t("remote:messages.tab.archive")).toBe("Pippo");
    expect(i18n.t("messages.tab.archive")).toBe("Archivio");

    await i18n.reloadResources(["it"], ["remote"]);
    expect(i18n.t("remote:messages.tab.archive")).toBe("Archivio");
  });

  it.each([
    {
      name: "an error response",
      setup: () => Promise.resolve(jsonResponse({}, false))
    },
    { name: "a network error", setup: () => Promise.reject(new Error("x")) }
  ])("should return the bundled values on $name", async ({ setup }) => {
    fetchMock.mockImplementation(setup);

    await expect(read(createBackend())).resolves.toEqual(bundledNamespace);
  });

  it("should answer once with the bundled values when the remote is late", async () => {
    jest.useFakeTimers();
    const lateResponse: { resolve: (value: unknown) => void } = {
      resolve: () => undefined
    };
    fetchMock.mockImplementation(
      () =>
        new Promise(resolve => {
          // eslint-disable-next-line functional/immutable-data
          lateResponse.resolve = resolve;
        })
    );
    const callback = jest.fn();

    createBackend().read("it", "index", callback);
    jest.advanceTimersByTime(TIMEOUT_MS);
    lateResponse.resolve(jsonResponse({ title: "Nuovo titolo" }));
    jest.useRealTimers();
    await new Promise(resolve => setTimeout(resolve, 0));

    expect(callback).toHaveBeenCalledTimes(1);
    expect(callback).toHaveBeenCalledWith(null, bundledNamespace);
    expect(
      jest.mocked(globalThis.fetch).mock.calls[0][1]?.signal?.aborted
    ).toBe(true);
  });
});

describe("loadRemoteLocales", () => {
  afterEach(() => jest.restoreAllMocks());

  it.each([
    ["en", ["en", "it"]],
    ["it", ["it"]]
  ] as const)(
    "reloads the remote namespace of %s and of the fallback language",
    async (locale, languages) => {
      const reload = jest
        .spyOn(I18n, "reloadResources")
        .mockResolvedValue(undefined);

      await loadRemoteLocales(locale);

      expect(reload).toHaveBeenCalledWith(languages, ["remote"]);
    }
  );
});
