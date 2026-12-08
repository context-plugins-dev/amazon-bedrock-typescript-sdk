import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImportedModelSummary = {
  /** The Amazon Resource Name (ARN) of the imported model. */
  modelArn: string;
  /** Name of the imported model. */
  modelName: string;
  /** Creation time of the imported model. */
  creationTime: Date;
  /** Specifies if the imported model supports converse. */
  instructSupported?: boolean;
  /** The architecture of the imported model. */
  modelArchitecture?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importedModelSummarySchema: Schema<ImportedModelSummary> = s.object<ImportedModelSummary>(
  {
    modelArn: s.string(),
    modelName: s.string(),
    creationTime: s.dateTime(),
    instructSupported: s.optional(s.boolean()),
    modelArchitecture: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
