import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockDataAutomationRuntimeTagSchema,
  type BedrockDataAutomationRuntimeTag,
} from "./bedrock-data-automation-runtime-tag.js";

export type BedrockDataAutomationRuntimeListTagsForResourceResponse = {
  tags?: BedrockDataAutomationRuntimeTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockDataAutomationRuntimeListTagsForResourceResponseSchema: Schema<BedrockDataAutomationRuntimeListTagsForResourceResponse> =
  s.object<BedrockDataAutomationRuntimeListTagsForResourceResponse>(
    {
      tags: s.optional(s.array(s.lazy(() => bedrockDataAutomationRuntimeTagSchema))),
    },
    { additionalProperties: s.json() },
  );
