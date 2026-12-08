import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  failureSubCategoryClusterSchema,
  type FailureSubCategoryCluster,
} from "./failure-sub-category-cluster.js";

export type FailureCategoryCluster = {
  /** The unique identifier of the failure category cluster. */
  clusterId: number;
  /** The name of the failure category. */
  name: string;
  /** A description of the failure category pattern. */
  description: string;
  /** The number of sessions affected by this failure category. */
  affectedSessionCount: number;
  /** The list of failure subcategories within this category. */
  subCategories: FailureSubCategoryCluster[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failureCategoryClusterSchema: Schema<FailureCategoryCluster> = s.object<FailureCategoryCluster>(
  {
    clusterId: s.int(),
    name: s.string(),
    description: s.string(),
    affectedSessionCount: s.int(),
    subCategories: s.array(s.lazy(() => failureSubCategoryClusterSchema)),
  },
  { additionalProperties: s.json() },
);
