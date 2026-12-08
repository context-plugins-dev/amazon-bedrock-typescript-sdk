import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The runtime environment for executing the agent code. Specify the programming language and
 * version to use for the agent runtime. For valid values, see the list of supported runtimes.
 */
export const RuntimeAmazonBedrockRuntimesApi = {
  Python310: "PYTHON_3_10",
  Python311: "PYTHON_3_11",
  Python312: "PYTHON_3_12",
  Python313: "PYTHON_3_13",
  Python314: "PYTHON_3_14",
  Node22: "NODE_22",
} as const;
export type RuntimeAmazonBedrockRuntimesApi =
  | (typeof RuntimeAmazonBedrockRuntimesApi)[keyof typeof RuntimeAmazonBedrockRuntimesApi]
  | (string & {});

export const runtimeAmazonBedrockRuntimesApiSchema: EnumSchema<RuntimeAmazonBedrockRuntimesApi> =
  s.enumOf<RuntimeAmazonBedrockRuntimesApi>(RuntimeAmazonBedrockRuntimesApi);
