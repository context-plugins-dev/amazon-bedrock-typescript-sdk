import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreatePromptRouterResponse = {
  /** The Amazon Resource Name (ARN) that uniquely identifies the prompt router. */
  promptRouterArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPromptRouterResponseSchema: Schema<CreatePromptRouterResponse> =
  s.object<CreatePromptRouterResponse>(
    {
      promptRouterArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
