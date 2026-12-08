import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OperationTypeDataAutomationLibraryIngestionJobSummary = {
  Upsert: "UPSERT",
  Delete: "DELETE",
} as const;
export type OperationTypeDataAutomationLibraryIngestionJobSummary =
  | (typeof OperationTypeDataAutomationLibraryIngestionJobSummary)[keyof typeof OperationTypeDataAutomationLibraryIngestionJobSummary]
  | (string & {});

export const operationTypeDataAutomationLibraryIngestionJobSummarySchema: EnumSchema<OperationTypeDataAutomationLibraryIngestionJobSummary> =
  s.enumOf<OperationTypeDataAutomationLibraryIngestionJobSummary>(
    OperationTypeDataAutomationLibraryIngestionJobSummary,
  );
