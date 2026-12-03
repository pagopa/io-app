import { NavigationProp, ParamListBase } from "@react-navigation/native";

import { getPreviousRouteName } from "..";

type MockState = {
  index: number;
  routes: Array<{ name: string; state?: unknown }>;
  type: string;
};

const mockNavigation = (
  state: MockState,
  parent?: NavigationProp<ParamListBase>
) =>
  ({
    getState: () => state,
    getParent: () => parent
  }) as unknown as NavigationProp<ParamListBase>;

describe("getPreviousRouteName", () => {
  test.each([
    {
      name: "previous screen of the same stack",
      navigation: mockNavigation({
        type: "stack",
        index: 1,
        routes: [{ name: "ITW_ISSUANCE_EID_RESULT" }, { name: "CATALOG" }]
      }),
      expected: "ITW_ISSUANCE_EID_RESULT"
    },
    {
      name: "focused tab of the previous screen of a parent stack",
      navigation: mockNavigation(
        { type: "stack", index: 0, routes: [{ name: "CATALOG" }] },
        mockNavigation({
          type: "stack",
          index: 1,
          routes: [
            {
              name: "MAIN",
              state: {
                type: "tab",
                index: 1,
                routes: [{ name: "MESSAGES_HOME" }, { name: "WALLET_HOME" }]
              }
            },
            { name: "ITW_MAIN" }
          ]
        })
      ),
      expected: "WALLET_HOME"
    },
    {
      name: "tab navigator, which keeps no previous screen",
      navigation: mockNavigation({
        type: "tab",
        index: 1,
        routes: [{ name: "MESSAGES_HOME" }, { name: "WALLET_HOME" }]
      }),
      expected: undefined
    },
    {
      name: "first screen of the root stack",
      navigation: mockNavigation({
        type: "stack",
        index: 0,
        routes: [{ name: "CATALOG" }]
      }),
      expected: undefined
    }
  ])("returns the $name", ({ navigation, expected }) => {
    expect(getPreviousRouteName(navigation)).toBe(expected);
  });
});
