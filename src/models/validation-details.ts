import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusValidationDetailsSchema, type StatusValidationDetails } from "./status-validation-details.js";

export type ValidationDetails = {
  /** The status of the validation sub-task of the job. */
  status?: StatusValidationDetails;
  /** The start time of the validation sub-task of the job. */
  creationTime?: Date;
  /** The latest update to the validation sub-task of the job. */
  lastModifiedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validationDetailsSchema: Schema<ValidationDetails> = s.object<ValidationDetails>(
  {
    status: s.optional(s.lazy(() => statusValidationDetailsSchema)),
    creationTime: s.optional(s.dateTime()),
    lastModifiedTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
