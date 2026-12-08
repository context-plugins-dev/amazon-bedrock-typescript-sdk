import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockSessionContentBlockSchema,
  type BedrockSessionContentBlock,
} from "./bedrock-session-content-block.js";

/** Exactly one member is set. */
export type InvocationStepPayload = {
  /** The content for the invocation step. */
  contentBlocks?: BedrockSessionContentBlock[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invocationStepPayloadSchema: Schema<InvocationStepPayload> = s.object<InvocationStepPayload>(
  {
    contentBlocks: s.optional(s.array(s.lazy(() => bedrockSessionContentBlockSchema))),
  },
  { additionalProperties: s.json() },
);
