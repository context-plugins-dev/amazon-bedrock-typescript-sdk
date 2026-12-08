import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { updateStatusSchema, type UpdateStatus } from "./update-status.js";

export type CustomModelDeploymentUpdateDetails = {
  /** ARN of the new custom model being deployed as part of the update. */
  modelArn: string;
  /** Current status of the deployment update. */
  updateStatus: UpdateStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customModelDeploymentUpdateDetailsSchema: Schema<CustomModelDeploymentUpdateDetails> =
  s.object<CustomModelDeploymentUpdateDetails>(
    {
      modelArn: s.string(),
      updateStatus: updateStatusSchema,
    },
    { additionalProperties: s.json() },
  );
