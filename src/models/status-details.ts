import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataProcessingDetailsSchema, type DataProcessingDetails } from "./data-processing-details.js";
import { trainingDetailsSchema, type TrainingDetails } from "./training-details.js";
import { validationDetailsSchema, type ValidationDetails } from "./validation-details.js";

export type StatusDetails = {
  validationDetails?: ValidationDetails;
  dataProcessingDetails?: DataProcessingDetails;
  trainingDetails?: TrainingDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statusDetailsSchema: Schema<StatusDetails> = s.object<StatusDetails>(
  {
    validationDetails: s.optional(s.lazy(() => validationDetailsSchema)),
    dataProcessingDetails: s.optional(s.lazy(() => dataProcessingDetailsSchema)),
    trainingDetails: s.optional(s.lazy(() => trainingDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
