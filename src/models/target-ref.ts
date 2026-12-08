import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TargetRef = {
  /** The name of the gateway target. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetRefSchema: Schema<TargetRef> = s.object<TargetRef>(
  {
    name: s.string(),
  },
  { additionalProperties: s.json() },
);
