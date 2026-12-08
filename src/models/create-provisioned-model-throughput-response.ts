import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateProvisionedModelThroughputResponse = {
  /** The Amazon Resource Name (ARN) for this Provisioned Throughput. */
  provisionedModelArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createProvisionedModelThroughputResponseSchema: Schema<CreateProvisionedModelThroughputResponse> =
  s.object<CreateProvisionedModelThroughputResponse>(
    {
      provisionedModelArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
