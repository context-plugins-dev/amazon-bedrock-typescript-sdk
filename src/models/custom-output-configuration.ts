import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { blueprintItemSchema, type BlueprintItem } from "./blueprint-item.js";
import {
  documentCustomOutputConfigurationSchema,
  type DocumentCustomOutputConfiguration,
} from "./document-custom-output-configuration.js";

export type CustomOutputConfiguration = {
  blueprints?: BlueprintItem[];
  document?: DocumentCustomOutputConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customOutputConfigurationSchema: Schema<CustomOutputConfiguration> =
  s.object<CustomOutputConfiguration>(
    {
      blueprints: s.optional(s.array(s.lazy(() => blueprintItemSchema))),
      document: s.optional(s.lazy(() => documentCustomOutputConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
