import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DatasetVersionSummary = {
  /** The version number of this published snapshot. */
  datasetVersion: string;
  /** The number of examples in this version. */
  exampleCount: number;
  /** The timestamp when this version was published. */
  createdAt: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datasetVersionSummarySchema: Schema<DatasetVersionSummary> = s.object<DatasetVersionSummary>(
  {
    datasetVersion: s.string(),
    exampleCount: s.int(),
    createdAt: s.string(),
  },
  { additionalProperties: s.json() },
);
