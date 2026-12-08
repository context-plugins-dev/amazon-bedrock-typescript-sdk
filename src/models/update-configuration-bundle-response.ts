import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateConfigurationBundleResponse = {
  /** The Amazon Resource Name (ARN) of the updated configuration bundle. */
  bundleArn: string;
  /** The unique identifier of the updated configuration bundle. */
  bundleId: string;
  /** The new version identifier created by this update. */
  versionId: string;
  /** The timestamp when the configuration bundle was updated. */
  updatedAt: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateConfigurationBundleResponseSchema: Schema<UpdateConfigurationBundleResponse> =
  s.object<UpdateConfigurationBundleResponse>(
    {
      bundleArn: s.string(),
      bundleId: s.string(),
      versionId: s.string(),
      updatedAt: s.string(),
    },
    { additionalProperties: s.json() },
  );
