import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { harnessSchema, type Harness } from "./harness.js";

export type GetHarnessResponse = {
  harness: Harness;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getHarnessResponseSchema: Schema<GetHarnessResponse> = s.object<GetHarnessResponse>(
  {
    harness: harnessSchema,
  },
  { additionalProperties: s.json() },
);
