import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metadataSchema, type Metadata } from "./metadata.js";

export type FinalResponse = {
  /** The text in the response to the user. */
  text?: string;
  metadata?: Metadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const finalResponseSchema: Schema<FinalResponse> = s.object<FinalResponse>(
  {
    text: s.optional(s.string()),
    metadata: s.optional(s.lazy(() => metadataSchema)),
  },
  { additionalProperties: s.json() },
);
