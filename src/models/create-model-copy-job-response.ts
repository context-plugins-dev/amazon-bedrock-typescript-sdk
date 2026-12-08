import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateModelCopyJobResponse = {
  /** The Amazon Resource Name (ARN) of the model copy job. */
  jobArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createModelCopyJobResponseSchema: Schema<CreateModelCopyJobResponse> =
  s.object<CreateModelCopyJobResponse>(
    {
      jobArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
