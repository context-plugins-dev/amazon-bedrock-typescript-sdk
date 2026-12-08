import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateSchema, type State } from "./state.js";

export type ModalityProcessingConfiguration = {
  state?: State;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modalityProcessingConfigurationSchema: Schema<ModalityProcessingConfiguration> =
  s.object<ModalityProcessingConfiguration>(
    {
      state: s.optional(s.lazy(() => stateSchema)),
    },
    { additionalProperties: s.json() },
  );
