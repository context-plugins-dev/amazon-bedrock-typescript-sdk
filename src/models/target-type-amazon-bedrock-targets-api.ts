import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the target. */
export const TargetTypeAmazonBedrockTargetsApi = {
  OpenApiSchema: "OPEN_API_SCHEMA",
  SmithyModel: "SMITHY_MODEL",
  McpServer: "MCP_SERVER",
  Lambda: "LAMBDA",
  ApiGateway: "API_GATEWAY",
  Connector: "CONNECTOR",
  AgentcoreRuntime: "AGENTCORE_RUNTIME",
  Passthrough: "PASSTHROUGH",
  Provider: "PROVIDER",
  HttpConnector: "HTTP_CONNECTOR",
} as const;
export type TargetTypeAmazonBedrockTargetsApi =
  | (typeof TargetTypeAmazonBedrockTargetsApi)[keyof typeof TargetTypeAmazonBedrockTargetsApi]
  | (string & {});

export const targetTypeAmazonBedrockTargetsApiSchema: EnumSchema<TargetTypeAmazonBedrockTargetsApi> =
  s.enumOf<TargetTypeAmazonBedrockTargetsApi>(TargetTypeAmazonBedrockTargetsApi);
