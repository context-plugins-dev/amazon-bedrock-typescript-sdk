import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modifyConsolidationConfigurationSchema,
  type ModifyConsolidationConfiguration,
} from "./modify-consolidation-configuration.js";
import {
  modifyExtractionConfigurationSchema,
  type ModifyExtractionConfiguration,
} from "./modify-extraction-configuration.js";
import {
  modifyReflectionConfigurationSchema,
  type ModifyReflectionConfiguration,
} from "./modify-reflection-configuration.js";
import {
  modifySelfManagedConfigurationSchema,
  type ModifySelfManagedConfiguration,
} from "./modify-self-managed-configuration.js";

export type ModifyStrategyConfiguration = {
  /** Exactly one member is set. */
  extraction?: ModifyExtractionConfiguration;
  /** Exactly one member is set. */
  consolidation?: ModifyConsolidationConfiguration;
  /** Exactly one member is set. */
  reflection?: ModifyReflectionConfiguration;
  selfManagedConfiguration?: ModifySelfManagedConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyStrategyConfigurationSchema: Schema<ModifyStrategyConfiguration> =
  s.object<ModifyStrategyConfiguration>(
    {
      extraction: s.optional(s.lazy(() => modifyExtractionConfigurationSchema)),
      consolidation: s.optional(s.lazy(() => modifyConsolidationConfigurationSchema)),
      reflection: s.optional(s.lazy(() => modifyReflectionConfigurationSchema)),
      selfManagedConfiguration: s.optional(s.lazy(() => modifySelfManagedConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
