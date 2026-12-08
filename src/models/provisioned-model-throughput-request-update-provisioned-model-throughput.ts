import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProvisionedModelThroughputRequestUpdateProvisionedModelThroughput = {
  /** The new name for this Provisioned Throughput. */
  desiredProvisionedModelName?: string;
  /**
   * The Amazon Resource Name (ARN) of the new model to associate with this Provisioned Throughput.
   * You can't specify this field if this Provisioned Throughput is associated with a base model. If
   * this Provisioned Throughput is associated with a custom model, you can specify one of the
   * following options: The base model from which the custom model was customized. Another custom
   * model that was customized from the same base model as the custom model.
   */
  desiredModelId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const provisionedModelThroughputRequestUpdateProvisionedModelThroughputSchema: Schema<ProvisionedModelThroughputRequestUpdateProvisionedModelThroughput> =
  s.object<ProvisionedModelThroughputRequestUpdateProvisionedModelThroughput>(
    {
      desiredProvisionedModelName: s.optional(s.string()),
      desiredModelId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
