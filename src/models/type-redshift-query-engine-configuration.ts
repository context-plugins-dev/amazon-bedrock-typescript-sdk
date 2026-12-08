import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of query engine. */
export const TypeRedshiftQueryEngineConfiguration = {
  Serverless: "SERVERLESS",
  Provisioned: "PROVISIONED",
} as const;
export type TypeRedshiftQueryEngineConfiguration =
  | (typeof TypeRedshiftQueryEngineConfiguration)[keyof typeof TypeRedshiftQueryEngineConfiguration]
  | (string & {});

export const typeRedshiftQueryEngineConfigurationSchema: EnumSchema<TypeRedshiftQueryEngineConfiguration> =
  s.enumOf<TypeRedshiftQueryEngineConfiguration>(TypeRedshiftQueryEngineConfiguration);
