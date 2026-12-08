import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowValidationDetailsSchema, type FlowValidationDetails } from "./flow-validation-details.js";
import { severitySchema, type Severity } from "./severity.js";
import { typeFlowValidationSchema, type TypeFlowValidation } from "./type-flow-validation.js";

export type FlowValidation = {
  /** A message describing the validation error. */
  message: string;
  /** The severity of the issue described in the message. */
  severity: Severity;
  /** Exactly one member is set. */
  details?: FlowValidationDetails;
  /** The type of validation issue encountered in the flow. */
  type?: TypeFlowValidation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowValidationSchema: Schema<FlowValidation> = s.object<FlowValidation>(
  {
    message: s.string(),
    severity: severitySchema,
    details: s.optional(s.lazy(() => flowValidationDetailsSchema)),
    type: s.optional(s.lazy(() => typeFlowValidationSchema)),
  },
  { additionalProperties: s.json() },
);
