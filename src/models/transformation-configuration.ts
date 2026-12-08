import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { textToSqlConfigurationSchema, type TextToSqlConfiguration } from "./text-to-sql-configuration.js";

export type TransformationConfiguration = {
  /** The mode of the transformation. @default "TEXT_TO_SQL" */
  mode?: "TEXT_TO_SQL";
  textToSqlConfiguration?: TextToSqlConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transformationConfigurationSchema: Schema<TransformationConfiguration> =
  s.object<TransformationConfiguration>(
    {
      mode: s.defaulted(s.literal("TEXT_TO_SQL"), "TEXT_TO_SQL"),
      textToSqlConfiguration: s.optional(s.lazy(() => textToSqlConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
