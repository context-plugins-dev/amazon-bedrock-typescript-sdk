import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customizationTypeModelCustomizationJobSummarySchema,
  type CustomizationTypeModelCustomizationJobSummary,
} from "./customization-type-model-customization-job-summary.js";
import { statusDetailsSchema, type StatusDetails } from "./status-details.js";
import {
  statusModelCustomizationJobSummarySchema,
  type StatusModelCustomizationJobSummary,
} from "./status-model-customization-job-summary.js";

export type ModelCustomizationJobSummary = {
  /** Amazon Resource Name (ARN) of the customization job. */
  jobArn: string;
  /** Amazon Resource Name (ARN) of the base model. */
  baseModelArn: string;
  /** Name of the customization job. */
  jobName: string;
  /** Status of the customization job. */
  status: StatusModelCustomizationJobSummary;
  statusDetails?: StatusDetails;
  /** Time that the customization job was last modified. */
  lastModifiedTime?: Date;
  /** Creation time of the custom model. */
  creationTime: Date;
  /** Time that the customization job ended. */
  endTime?: Date;
  /** Amazon Resource Name (ARN) of the custom model. */
  customModelArn?: string;
  /** Name of the custom model. */
  customModelName?: string;
  /**
   * Specifies whether to carry out continued pre-training of a model or whether to fine-tune it.
   * For more information, see Custom models.
   */
  customizationType?: CustomizationTypeModelCustomizationJobSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelCustomizationJobSummarySchema: Schema<ModelCustomizationJobSummary> =
  s.object<ModelCustomizationJobSummary>(
    {
      jobArn: s.string(),
      baseModelArn: s.string(),
      jobName: s.string(),
      status: statusModelCustomizationJobSummarySchema,
      statusDetails: s.optional(s.lazy(() => statusDetailsSchema)),
      lastModifiedTime: s.optional(s.dateTime()),
      creationTime: s.dateTime(),
      endTime: s.optional(s.dateTime()),
      customModelArn: s.optional(s.string()),
      customModelName: s.optional(s.string()),
      customizationType: s.optional(s.lazy(() => customizationTypeModelCustomizationJobSummarySchema)),
    },
    { additionalProperties: s.json() },
  );
