import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributionSchema, type Attribution } from "./attribution.js";

export type BedrockAgentRuntimePayloadPart = {
  /** A part of the agent response in bytes. */
  bytes?: string;
  attribution?: Attribution;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimePayloadPartSchema: Schema<BedrockAgentRuntimePayloadPart> =
  s.object<BedrockAgentRuntimePayloadPart>(
    {
      bytes: s.optional(s.string()),
      attribution: s.optional(s.lazy(() => attributionSchema)),
    },
    { additionalProperties: s.json() },
  );
