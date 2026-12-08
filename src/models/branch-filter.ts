import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BranchFilter = {
  /** The name of the branch to filter by. */
  name: string;
  /**
   * Specifies whether to include parent branches in the results. Set to true to include parent
   * branches, or false to exclude them.
   */
  includeParentBranches?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const branchFilterSchema: Schema<BranchFilter> = s.object<BranchFilter>(
  {
    name: s.string(),
    includeParentBranches: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
