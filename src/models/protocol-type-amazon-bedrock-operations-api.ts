import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The application protocol that the passthrough target implements. This value is required for
 * passthrough targets: MCP - The Model Context Protocol. A2A - The Agent-to-Agent protocol.
 * INFERENCE - The protocol for routing requests to a large language model (LLM) provider. CUSTOM -
 * A custom application protocol.
 */
export const ProtocolTypeAmazonBedrockOperationsApi = {
  Mcp: "MCP",
  A2A: "A2A",
  Inference: "INFERENCE",
  Custom: "CUSTOM",
} as const;
export type ProtocolTypeAmazonBedrockOperationsApi =
  | (typeof ProtocolTypeAmazonBedrockOperationsApi)[keyof typeof ProtocolTypeAmazonBedrockOperationsApi]
  | (string & {});

export const protocolTypeAmazonBedrockOperationsApiSchema: EnumSchema<ProtocolTypeAmazonBedrockOperationsApi> =
  s.enumOf<ProtocolTypeAmazonBedrockOperationsApi>(ProtocolTypeAmazonBedrockOperationsApi);
