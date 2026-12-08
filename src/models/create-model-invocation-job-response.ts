import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateModelInvocationJobResponse = {
  /** The Amazon Resource Name (ARN) of the batch inference job. */
  jobArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createModelInvocationJobResponseSchema: Schema<CreateModelInvocationJobResponse> =
  s.object<CreateModelInvocationJobResponse>(
    {
      jobArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
