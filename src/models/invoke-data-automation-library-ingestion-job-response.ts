import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvokeDataAutomationLibraryIngestionJobResponse = {
  /** ARN of the DataAutomationLibraryIngestionJob */
  jobArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invokeDataAutomationLibraryIngestionJobResponseSchema: Schema<InvokeDataAutomationLibraryIngestionJobResponse> =
  s.object<InvokeDataAutomationLibraryIngestionJobResponse>(
    {
      jobArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
