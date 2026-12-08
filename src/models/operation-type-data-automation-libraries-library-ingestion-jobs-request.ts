import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operation to be performed by DataAutomationLibraryIngestionJob */
export const OperationTypeDataAutomationLibrariesLibraryIngestionJobsRequest = {
  Upsert: "UPSERT",
  Delete: "DELETE",
} as const;
export type OperationTypeDataAutomationLibrariesLibraryIngestionJobsRequest =
  | (typeof OperationTypeDataAutomationLibrariesLibraryIngestionJobsRequest)[keyof typeof OperationTypeDataAutomationLibrariesLibraryIngestionJobsRequest]
  | (string & {});

export const operationTypeDataAutomationLibrariesLibraryIngestionJobsRequestSchema: EnumSchema<OperationTypeDataAutomationLibrariesLibraryIngestionJobsRequest> =
  s.enumOf<OperationTypeDataAutomationLibrariesLibraryIngestionJobsRequest>(
    OperationTypeDataAutomationLibrariesLibraryIngestionJobsRequest,
  );
