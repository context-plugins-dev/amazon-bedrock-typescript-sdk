import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customOutputStatusSchema, type CustomOutputStatus } from "./custom-output-status.js";

export type OutputSegment = {
  /** Status of blueprint match */
  customOutputStatus?: CustomOutputStatus;
  /** Custom output response */
  customOutput?: string;
  /** Standard output response */
  standardOutput?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputSegmentSchema: Schema<OutputSegment> = s.object<OutputSegment>(
  {
    customOutputStatus: s.optional(s.lazy(() => customOutputStatusSchema)),
    customOutput: s.optional(s.string()),
    standardOutput: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
