import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data deletion policy for the data source. */
export const DataDeletionPolicy = {
  Retain: "RETAIN",
  Delete: "DELETE",
} as const;
export type DataDeletionPolicy = (typeof DataDeletionPolicy)[keyof typeof DataDeletionPolicy] | (string & {});

export const dataDeletionPolicySchema: EnumSchema<DataDeletionPolicy> =
  s.enumOf<DataDeletionPolicy>(DataDeletionPolicy);
