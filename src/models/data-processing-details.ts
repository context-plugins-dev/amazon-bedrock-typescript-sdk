import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDataProcessingDetailsSchema,
  type StatusDataProcessingDetails,
} from "./status-data-processing-details.js";

export type DataProcessingDetails = {
  /** The status of the data processing sub-task of the job. */
  status?: StatusDataProcessingDetails;
  /** The start time of the data processing sub-task of the job. */
  creationTime?: Date;
  /** The latest update to the data processing sub-task of the job. */
  lastModifiedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataProcessingDetailsSchema: Schema<DataProcessingDetails> = s.object<DataProcessingDetails>(
  {
    status: s.optional(s.lazy(() => statusDataProcessingDetailsSchema)),
    creationTime: s.optional(s.dateTime()),
    lastModifiedTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
