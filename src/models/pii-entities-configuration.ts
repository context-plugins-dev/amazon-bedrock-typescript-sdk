import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { piiEntityTypeSchema, type PiiEntityType } from "./pii-entity-type.js";
import { redactionMaskModeSchema, type RedactionMaskMode } from "./redaction-mask-mode.js";

export type PiiEntitiesConfiguration = {
  /** Types of PII entities to detect */
  piiEntityTypes?: PiiEntityType[];
  /** Mode for redacting detected PII */
  redactionMaskMode?: RedactionMaskMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const piiEntitiesConfigurationSchema: Schema<PiiEntitiesConfiguration> =
  s.object<PiiEntitiesConfiguration>(
    {
      piiEntityTypes: s.optional(s.array(s.lazy(() => piiEntityTypeSchema))),
      redactionMaskMode: s.optional(s.lazy(() => redactionMaskModeSchema)),
    },
    { additionalProperties: s.json() },
  );
