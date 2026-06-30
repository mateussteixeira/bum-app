import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { healthResponse, loginResponse } from "../src/handlers.js";

describe("bum-app", () => {
  it("responds to health checks", async () => {
    assert.deepEqual(healthResponse(), { ok: true });
  });

  it("validates login payloads", () => {
    assert.deepEqual(loginResponse(), {
      status: 400,
      body: { error: "username is required" }
    });

    assert.deepEqual(loginResponse("mateus"), {
      status: 200,
      body: { message: "Welcome, mateus" }
    });
  });
});
