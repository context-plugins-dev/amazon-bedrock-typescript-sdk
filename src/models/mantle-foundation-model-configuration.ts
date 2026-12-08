import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  mantleFoundationModelModelConfigurationSchema,
  type MantleFoundationModelModelConfiguration,
} from "./mantle-foundation-model-model-configuration.js";

export type MantleFoundationModelConfiguration = {
  modelConfiguration: MantleFoundationModelModelConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mantleFoundationModelConfigurationSchema: Schema<MantleFoundationModelConfiguration> =
  s.object<MantleFoundationModelConfiguration>(
    {
      modelConfiguration: mantleFoundationModelModelConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
