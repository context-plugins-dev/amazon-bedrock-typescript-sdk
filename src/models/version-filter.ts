import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VersionFilter = {
  /** Filter by branch name. */
  branchName?: string;
  /** Filter by creation source name. */
  createdByName?: string;
  /**
   * When true, returns only the latest version for each branch. When false or not specified,
   * returns all versions. Can be combined with branchName to get the latest version for a specific
   * branch.
   */
  latestPerBranch?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const versionFilterSchema: Schema<VersionFilter> = s.object<VersionFilter>(
  {
    branchName: s.optional(s.string()),
    createdByName: s.optional(s.string()),
    latestPerBranch: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
