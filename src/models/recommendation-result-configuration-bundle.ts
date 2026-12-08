import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RecommendationResultConfigurationBundle = {
  /** The Amazon Resource Name (ARN) of the configuration bundle. */
  bundleArn: string;
  /** The version identifier of the configuration bundle containing the recommendation. */
  versionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommendationResultConfigurationBundleSchema: Schema<RecommendationResultConfigurationBundle> =
  s.object<RecommendationResultConfigurationBundle>(
    {
      bundleArn: s.string(),
      versionId: s.string(),
    },
    { additionalProperties: s.json() },
  );
