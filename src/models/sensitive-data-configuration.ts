import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { detectionModeSchema, type DetectionMode } from "./detection-mode.js";
import { detectionScopeSchema, type DetectionScope } from "./detection-scope.js";
import {
  piiEntitiesConfigurationSchema,
  type PiiEntitiesConfiguration,
} from "./pii-entities-configuration.js";

export type SensitiveDataConfiguration = {
  /** Mode for sensitive data detection */
  detectionMode: DetectionMode;
  /** Scope of detection - what types of sensitive data to detect */
  detectionScope?: DetectionScope[];
  piiEntitiesConfiguration?: PiiEntitiesConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sensitiveDataConfigurationSchema: Schema<SensitiveDataConfiguration> =
  s.object<SensitiveDataConfiguration>(
    {
      detectionMode: detectionModeSchema,
      detectionScope: s.optional(s.array(s.lazy(() => detectionScopeSchema))),
      piiEntitiesConfiguration: s.optional(s.lazy(() => piiEntitiesConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
