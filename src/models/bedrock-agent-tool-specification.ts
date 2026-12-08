import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentToolInputSchemaSchema,
  type BedrockAgentToolInputSchema,
} from "./bedrock-agent-tool-input-schema.js";

export type BedrockAgentToolSpecification = {
  /** The name of the tool. */
  name: string;
  /** The description of the tool. */
  description?: string;
  /** Exactly one member is set. */
  inputSchema: BedrockAgentToolInputSchema;
  /** Whether the tool schema is strictly enforced. */
  strict?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentToolSpecificationSchema: Schema<BedrockAgentToolSpecification> =
  s.object<BedrockAgentToolSpecification>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      inputSchema: bedrockAgentToolInputSchemaSchema,
      strict: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
