import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeCitationSchema,
  type BedrockAgentRuntimeCitation,
} from "./bedrock-agent-runtime-citation.js";

export type Attribution = {
  /** A list of citations and related information for a part of an agent response. */
  citations?: BedrockAgentRuntimeCitation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributionSchema: Schema<Attribution> = s.object<Attribution>(
  {
    citations: s.optional(s.array(s.lazy(() => bedrockAgentRuntimeCitationSchema))),
  },
  { additionalProperties: s.json() },
);
