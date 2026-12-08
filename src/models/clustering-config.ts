import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { frequencySchema, type Frequency } from "./frequency.js";

export type ClusteringConfig = {
  /** The list of frequencies at which clustering batch evaluations are triggered. */
  frequencies: Frequency[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusteringConfigSchema: Schema<ClusteringConfig> = s.object<ClusteringConfig>(
  {
    frequencies: s.array(s.lazy(() => frequencySchema)),
  },
  { additionalProperties: s.json() },
);
