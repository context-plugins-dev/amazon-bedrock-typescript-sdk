import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customizationTypeSchema, type CustomizationType } from "./customization-type.js";
import { modelStatusSchema, type ModelStatus } from "./model-status.js";

export type CustomModelSummary = {
  /** The Amazon Resource Name (ARN) of the custom model. */
  modelArn: string;
  /** The name of the custom model. */
  modelName: string;
  /** Creation time of the model. */
  creationTime: Date;
  /** The base model Amazon Resource Name (ARN). */
  baseModelArn: string;
  /** The base model name. */
  baseModelName: string;
  /**
   * Specifies whether to carry out continued pre-training of a model or whether to fine-tune it.
   * For more information, see Custom models.
   */
  customizationType?: CustomizationType;
  /** The unique identifier of the account that owns the model. */
  ownerAccountId?: string;
  /**
   * The current status of the custom model. Possible values include: Creating - The model is being
   * created and validated. Active - The model has been successfully created and is ready for use.
   * Failed - The model creation process failed.
   */
  modelStatus?: ModelStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customModelSummarySchema: Schema<CustomModelSummary> = s.object<CustomModelSummary>(
  {
    modelArn: s.string(),
    modelName: s.string(),
    creationTime: s.dateTime(),
    baseModelArn: s.string(),
    baseModelName: s.string(),
    customizationType: s.optional(s.lazy(() => customizationTypeSchema)),
    ownerAccountId: s.optional(s.string()),
    modelStatus: s.optional(s.lazy(() => modelStatusSchema)),
  },
  { additionalProperties: s.json() },
);
