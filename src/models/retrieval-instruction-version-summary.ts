import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RetrievalInstructionVersionSummary = {
  /** The version number. */
  version: string;
  /** When this version was created. */
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrievalInstructionVersionSummarySchema: Schema<RetrievalInstructionVersionSummary> =
  s.object<RetrievalInstructionVersionSummary>(
    {
      version: s.string(),
      createdAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
