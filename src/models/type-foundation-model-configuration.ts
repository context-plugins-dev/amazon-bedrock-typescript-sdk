import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of foundation model configuration. */
export const TypeFoundationModelConfiguration = {
  BedrockFoundationModel: "BEDROCK_FOUNDATION_MODEL",
  MantleFoundationModel: "MANTLE_FOUNDATION_MODEL",
} as const;
export type TypeFoundationModelConfiguration =
  | (typeof TypeFoundationModelConfiguration)[keyof typeof TypeFoundationModelConfiguration]
  | (string & {});

export const typeFoundationModelConfigurationSchema: EnumSchema<TypeFoundationModelConfiguration> =
  s.enumOf<TypeFoundationModelConfiguration>(TypeFoundationModelConfiguration);
