import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceSchema, type Source } from "./source.js";

export type RepromptResponse = {
  /** The text reprompting the input. */
  text?: string;
  /** Specifies what output is prompting the agent to reprompt the input. */
  source?: Source;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const repromptResponseSchema: Schema<RepromptResponse> = s.object<RepromptResponse>(
  {
    text: s.optional(s.string()),
    source: s.optional(s.lazy(() => sourceSchema)),
  },
  { additionalProperties: s.json() },
);
