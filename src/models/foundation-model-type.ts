import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of foundation model to use. CUSTOM uses a specified model, MANAGED uses the service
 * default.
 */
export const FoundationModelType = {
  Custom: "CUSTOM",
  Managed: "MANAGED",
} as const;
export type FoundationModelType =
  | (typeof FoundationModelType)[keyof typeof FoundationModelType]
  | (string & {});

export const foundationModelTypeSchema: EnumSchema<FoundationModelType> =
  s.enumOf<FoundationModelType>(FoundationModelType);
