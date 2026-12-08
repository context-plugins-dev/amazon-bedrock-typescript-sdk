import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowValidationSchema, type FlowValidation } from "./flow-validation.js";

export type ValidateFlowDefinitionResponse = {
  /** Contains an array of objects, each of which contains an error identified by validation. */
  validations: FlowValidation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validateFlowDefinitionResponseSchema: Schema<ValidateFlowDefinitionResponse> =
  s.object<ValidateFlowDefinitionResponse>(
    {
      validations: s.array(s.lazy(() => flowValidationSchema)),
    },
    { additionalProperties: s.json() },
  );
