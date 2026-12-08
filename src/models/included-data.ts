import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IncludedData = {
  AllData: "ALL_DATA",
  MetadataOnly: "METADATA_ONLY",
} as const;
export type IncludedData = (typeof IncludedData)[keyof typeof IncludedData] | (string & {});

export const includedDataSchema: EnumSchema<IncludedData> = s.enumOf<IncludedData>(IncludedData);
