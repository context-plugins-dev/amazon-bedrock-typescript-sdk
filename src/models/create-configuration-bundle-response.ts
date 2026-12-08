import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateConfigurationBundleResponse = {
  /** The Amazon Resource Name (ARN) of the created configuration bundle. */
  bundleArn: string;
  /** The unique identifier of the created configuration bundle. */
  bundleId: string;
  /** The initial version identifier of the configuration bundle. */
  versionId: string;
  /** The timestamp when the configuration bundle was created. */
  createdAt: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createConfigurationBundleResponseSchema: Schema<CreateConfigurationBundleResponse> =
  s.object<CreateConfigurationBundleResponse>(
    {
      bundleArn: s.string(),
      bundleId: s.string(),
      versionId: s.string(),
      createdAt: s.string(),
    },
    { additionalProperties: s.json() },
  );
