import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MantleFoundationModelModelConfiguration = {
  /** The ARN of the Mantle foundation model. */
  modelArn: string;
  /**
   * The Amazon Bedrock project ID used for billing and usage attribution. If you don't specify a
   * value, the service uses the default project.
   */
  projectId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mantleFoundationModelModelConfigurationSchema: Schema<MantleFoundationModelModelConfiguration> =
  s.object<MantleFoundationModelModelConfiguration>(
    {
      modelArn: s.string(),
      projectId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
