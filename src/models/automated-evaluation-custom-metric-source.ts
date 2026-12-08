import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customMetricDefinitionSchema, type CustomMetricDefinition } from "./custom-metric-definition.js";

/** Exactly one member is set. */
export type AutomatedEvaluationCustomMetricSource = {
  customMetricDefinition?: CustomMetricDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedEvaluationCustomMetricSourceSchema: Schema<AutomatedEvaluationCustomMetricSource> =
  s.object<AutomatedEvaluationCustomMetricSource>(
    {
      customMetricDefinition: s.optional(s.lazy(() => customMetricDefinitionSchema)),
    },
    { additionalProperties: s.json() },
  );
