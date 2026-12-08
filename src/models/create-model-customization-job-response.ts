import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateModelCustomizationJobResponse = {
  /** Amazon Resource Name (ARN) of the fine tuning job */
  jobArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createModelCustomizationJobResponseSchema: Schema<CreateModelCustomizationJobResponse> =
  s.object<CreateModelCustomizationJobResponse>(
    {
      jobArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
