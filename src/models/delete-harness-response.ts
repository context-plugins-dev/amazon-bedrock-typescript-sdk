import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { harnessSchema, type Harness } from "./harness.js";

export type DeleteHarnessResponse = {
  harness?: Harness;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteHarnessResponseSchema: Schema<DeleteHarnessResponse> = s.object<DeleteHarnessResponse>(
  {
    harness: s.optional(s.lazy(() => harnessSchema)),
  },
  { additionalProperties: s.json() },
);
