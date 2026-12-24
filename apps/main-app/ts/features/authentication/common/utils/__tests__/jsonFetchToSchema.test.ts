import { err, ok } from "neverthrow";
import { z } from "zod";

import { FetchResponse } from "../fetch";
import { jsonFetchToSchema } from "../jsonFetchToSchema";

const schema = z.array(z.string());

const jsonResponse = (status: number, body: unknown): Response =>
  ({
    ok: status >= 200 && status < 300,
    status,
    json: () => Promise.resolve(body)
  }) as unknown as Response;

describe("jsonFetchToSchema", () => {
  it("should return the parsed data when the response is ok and the body matches the schema", async () => {
    const requestPromise = Promise.resolve<FetchResponse>({
      type: "success",
      response: jsonResponse(200, ["a", "b"])
    });

    await expect(jsonFetchToSchema(requestPromise, schema)).resolves.toEqual(
      ok(["a", "b"])
    );
  });

  test.each([
    {
      name: "without a response",
      failure: {
        type: "failure",
        reason: "network-error",
        message: "Network Error"
      } satisfies FetchResponse,
      expected: err({ reason: "Network Error", status: undefined })
    },
    {
      name: "with the status of the last response",
      failure: {
        type: "failure",
        reason: "retryable-status",
        message: "Retryable status",
        response: jsonResponse(429, undefined)
      } satisfies FetchResponse,
      expected: err({ reason: "Retryable status", status: 429 })
    }
  ])(
    "should return the transport failure $name",
    async ({ failure, expected }) => {
      await expect(
        jsonFetchToSchema(Promise.resolve(failure), schema)
      ).resolves.toEqual(expected);
    }
  );

  it("should return a message with the status when the HTTP response status is not ok", async () => {
    const requestPromise = Promise.resolve<FetchResponse>({
      type: "success",
      response: jsonResponse(500, ["a", "b"])
    });

    await expect(jsonFetchToSchema(requestPromise, schema)).resolves.toEqual(
      err({ reason: "Unexpected HTTP status 500", status: 500 })
    );
  });

  it("should return a message when the body cannot be parsed as JSON", async () => {
    const response = {
      ok: true,
      status: 200,
      json: () => Promise.reject(new Error("Invalid JSON"))
    } as unknown as Response;

    const requestPromise = Promise.resolve<FetchResponse>({
      type: "success",
      response
    });

    await expect(jsonFetchToSchema(requestPromise, schema)).resolves.toEqual(
      err({ reason: expect.stringContaining("Invalid JSON") })
    );
  });

  it("should return a prettified message when the body does not match the schema", async () => {
    const requestPromise = Promise.resolve<FetchResponse>({
      type: "success",
      response: jsonResponse(200, { something: "wrong" })
    });

    await expect(jsonFetchToSchema(requestPromise, schema)).resolves.toEqual(
      err({ reason: expect.stringContaining("Invalid input") })
    );
  });
});
