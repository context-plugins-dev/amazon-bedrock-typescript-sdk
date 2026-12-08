import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the custom model. Possible values include: Creating - The model is being
 * created and validated. Active - The model has been successfully created and is ready for use.
 * Failed - The model creation process failed. Check the failureMessage field for details.
 */
export const ModelStatusGetCustomModelResponse = {
  Active: "Active",
  Creating: "Creating",
  Failed: "Failed",
} as const;
export type ModelStatusGetCustomModelResponse =
  | (typeof ModelStatusGetCustomModelResponse)[keyof typeof ModelStatusGetCustomModelResponse]
  | (string & {});

export const modelStatusGetCustomModelResponseSchema: EnumSchema<ModelStatusGetCustomModelResponse> =
  s.enumOf<ModelStatusGetCustomModelResponse>(ModelStatusGetCustomModelResponse);
