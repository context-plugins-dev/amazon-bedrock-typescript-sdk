import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of tool. */
export const TypeAmazonBedrockHarnessesApi = {
  RemoteMcp: "remote_mcp",
  AgentcoreBrowser: "agentcore_browser",
  AgentcoreGateway: "agentcore_gateway",
  InlineFunction: "inline_function",
  AgentcoreCodeInterpreter: "agentcore_code_interpreter",
} as const;
export type TypeAmazonBedrockHarnessesApi =
  | (typeof TypeAmazonBedrockHarnessesApi)[keyof typeof TypeAmazonBedrockHarnessesApi]
  | (string & {});

export const typeAmazonBedrockHarnessesApiSchema: EnumSchema<TypeAmazonBedrockHarnessesApi> =
  s.enumOf<TypeAmazonBedrockHarnessesApi>(TypeAmazonBedrockHarnessesApi);
