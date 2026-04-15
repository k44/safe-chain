import { describe, it } from "node:test";
import assert from "node:assert";
import { mergeSafeChainProxyEnvironmentVariables } from "./registryProxy.js";

describe("mergeSafeChainProxyEnvironmentVariables", () => {
  it("copies environment variables with empty string values", () => {
    const envVars = mergeSafeChainProxyEnvironmentVariables({
      EMPTY_VAR: "",
    });

    assert.strictEqual(envVars.EMPTY_VAR, "");
  });

  it("does not copy environment variables with undefined values", () => {
    const envVars = mergeSafeChainProxyEnvironmentVariables({
      UNDEFINED_VAR: undefined,
    });

    assert.strictEqual("UNDEFINED_VAR" in envVars, false);
  });
});
