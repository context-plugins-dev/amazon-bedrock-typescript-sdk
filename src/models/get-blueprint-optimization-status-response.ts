import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  blueprintOptimizationOutputConfigurationSchema,
  type BlueprintOptimizationOutputConfiguration,
} from "./blueprint-optimization-output-configuration.js";
import { statusCreatedSchema, type StatusCreated } from "./status-created.js";

export type GetBlueprintOptimizationStatusResponse = {
  /** Job Status. */
  status?: StatusCreated;
  /** Error Type. */
  errorType?: string;
  /** Error Message. */
  errorMessage?: string;
  outputConfiguration?: BlueprintOptimizationOutputConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBlueprintOptimizationStatusResponseSchema: Schema<GetBlueprintOptimizationStatusResponse> =
  s.object<GetBlueprintOptimizationStatusResponse>(
    {
      status: s.optional(s.lazy(() => statusCreatedSchema)),
      errorType: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
      outputConfiguration: s.optional(s.lazy(() => blueprintOptimizationOutputConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
