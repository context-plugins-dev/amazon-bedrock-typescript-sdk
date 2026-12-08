import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeAmazonBedrockRuntimesApiSchema,
  type CodeAmazonBedrockRuntimesApi,
} from "./code-amazon-bedrock-runtimes-api.js";
import {
  runtimeAmazonBedrockRuntimesApiSchema,
  type RuntimeAmazonBedrockRuntimesApi,
} from "./runtime-amazon-bedrock-runtimes-api.js";

export type CodeConfiguration = {
  /** Exactly one member is set. */
  code: CodeAmazonBedrockRuntimesApi;
  /**
   * The runtime environment for executing the agent code. Specify the programming language and
   * version to use for the agent runtime. For valid values, see the list of supported runtimes.
   */
  runtime: RuntimeAmazonBedrockRuntimesApi;
  /**
   * The entry point for the code execution, specifying the function or method that should be
   * invoked when the code runs.
   */
  entryPoint: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeConfigurationSchema: Schema<CodeConfiguration> = s.object<CodeConfiguration>(
  {
    code: codeAmazonBedrockRuntimesApiSchema,
    runtime: runtimeAmazonBedrockRuntimesApiSchema,
    entryPoint: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
