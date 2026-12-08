import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rootCauseClusterSchema, type RootCauseCluster } from "./root-cause-cluster.js";

export type FailureSubCategoryCluster = {
  /** The unique identifier of the failure subcategory cluster. */
  clusterId: number;
  /** The name of the failure subcategory. */
  name: string;
  /** A description of the failure subcategory pattern. */
  description: string;
  /** The number of sessions affected by this failure subcategory. */
  affectedSessionCount: number;
  /** The list of root cause clusters identified within this subcategory. */
  rootCauses: RootCauseCluster[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failureSubCategoryClusterSchema: Schema<FailureSubCategoryCluster> =
  s.object<FailureSubCategoryCluster>(
    {
      clusterId: s.int(),
      name: s.string(),
      description: s.string(),
      affectedSessionCount: s.int(),
      rootCauses: s.array(s.lazy(() => rootCauseClusterSchema)),
    },
    { additionalProperties: s.json() },
  );
