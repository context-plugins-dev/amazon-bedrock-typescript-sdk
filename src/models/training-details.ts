import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusTrainingDetailsSchema, type StatusTrainingDetails } from "./status-training-details.js";

export type TrainingDetails = {
  /** The status of the training sub-task of the job. */
  status?: StatusTrainingDetails;
  /** The start time of the training sub-task of the job. */
  creationTime?: Date;
  /** The latest update to the training sub-task of the job. */
  lastModifiedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trainingDetailsSchema: Schema<TrainingDetails> = s.object<TrainingDetails>(
  {
    status: s.optional(s.lazy(() => statusTrainingDetailsSchema)),
    creationTime: s.optional(s.dateTime()),
    lastModifiedTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
