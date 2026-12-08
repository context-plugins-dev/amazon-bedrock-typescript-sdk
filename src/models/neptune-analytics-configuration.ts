import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  neptuneAnalyticsFieldMappingSchema,
  type NeptuneAnalyticsFieldMapping,
} from "./neptune-analytics-field-mapping.js";

export type NeptuneAnalyticsConfiguration = {
  /** The Amazon Resource Name (ARN) of the Neptune Analytics vector store. */
  graphArn: string;
  fieldMapping: NeptuneAnalyticsFieldMapping;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const neptuneAnalyticsConfigurationSchema: Schema<NeptuneAnalyticsConfiguration> =
  s.object<NeptuneAnalyticsConfiguration>(
    {
      graphArn: s.string(),
      fieldMapping: neptuneAnalyticsFieldMappingSchema,
    },
    { additionalProperties: s.json() },
  );
