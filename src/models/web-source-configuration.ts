import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { urlConfigurationSchema, type UrlConfiguration } from "./url-configuration.js";

export type WebSourceConfiguration = {
  urlConfiguration: UrlConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webSourceConfigurationSchema: Schema<WebSourceConfiguration> = s.object<WebSourceConfiguration>(
  {
    urlConfiguration: urlConfigurationSchema,
  },
  { additionalProperties: s.json() },
);
