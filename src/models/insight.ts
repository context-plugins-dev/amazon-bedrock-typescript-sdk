import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Insight = {
  /** The unique identifier of the insight to run. */
  insightId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const insightSchema: Schema<Insight> = s.object<Insight>(
  {
    insightId: s.string(),
  },
  { additionalProperties: s.json() },
);
