import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockDataAutomationRuntimeOutputConfigurationSchema,
  type BedrockDataAutomationRuntimeOutputConfiguration,
} from "./bedrock-data-automation-runtime-output-configuration.js";
import { outputSegmentSchema, type OutputSegment } from "./output-segment.js";
import { semanticModalitySchema, type SemanticModality } from "./semantic-modality.js";

export type InvokeDataAutomationResponse = {
  outputConfiguration?: BedrockDataAutomationRuntimeOutputConfiguration;
  /** Detected semantic modality */
  semanticModality: SemanticModality;
  /** List of outputs for each logical sub-doc */
  outputSegments?: OutputSegment[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invokeDataAutomationResponseSchema: Schema<InvokeDataAutomationResponse> =
  s.object<InvokeDataAutomationResponse>(
    {
      outputConfiguration: s.optional(s.lazy(() => bedrockDataAutomationRuntimeOutputConfigurationSchema)),
      semanticModality: semanticModalitySchema,
      outputSegments: s.optional(s.array(s.lazy(() => outputSegmentSchema))),
    },
    { additionalProperties: s.json() },
  );
