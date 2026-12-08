import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PromptSummary = {
  /** The name of the prompt. */
  name: string;
  /** The description of the prompt. */
  description?: string;
  /** The unique identifier of the prompt. */
  id: string;
  /**
   * The Amazon Resource Name (ARN) of the prompt or the prompt version (if you specified a version
   * in the request).
   */
  arn: string;
  /** The version of the prompt that this summary applies to. */
  version: string;
  /** The time at which the prompt was created. */
  createdAt: Date;
  /** The time at which the prompt was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const promptSummarySchema: Schema<PromptSummary> = s.object<PromptSummary>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    id: s.string(),
    arn: s.string(),
    version: s.string(),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
