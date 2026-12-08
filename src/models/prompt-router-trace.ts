import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PromptRouterTrace = {
  /** The ID of the invoked model. */
  invokedModelId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const promptRouterTraceSchema: Schema<PromptRouterTrace> = s.object<PromptRouterTrace>(
  {
    invokedModelId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
