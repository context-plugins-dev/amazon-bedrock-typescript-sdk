import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { blueprintItemSchema, type BlueprintItem } from "./blueprint-item.js";

export type DocumentCustomOutputConfiguration = {
  fallbackBlueprints?: BlueprintItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentCustomOutputConfigurationSchema: Schema<DocumentCustomOutputConfiguration> =
  s.object<DocumentCustomOutputConfiguration>(
    {
      fallbackBlueprints: s.optional(s.array(s.lazy(() => blueprintItemSchema))),
    },
    { additionalProperties: s.json() },
  );
