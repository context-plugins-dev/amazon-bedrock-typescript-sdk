import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateModelImportJobResponse = {
  /** The Amazon Resource Name (ARN) of the model import job. */
  jobArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createModelImportJobResponseSchema: Schema<CreateModelImportJobResponse> =
  s.object<CreateModelImportJobResponse>(
    {
      jobArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
