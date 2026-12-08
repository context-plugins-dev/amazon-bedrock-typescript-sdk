import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockDataAutomationRuntimeTagSchema,
  type BedrockDataAutomationRuntimeTag,
} from "./bedrock-data-automation-runtime-tag.js";

export type TagResourceRequest = {
  resourceArn: string;
  tags: BedrockDataAutomationRuntimeTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagResourceRequestSchema: Schema<TagResourceRequest> = s.object<TagResourceRequest>(
  {
    resourceArn: s.string(),
    tags: s.array(s.lazy(() => bedrockDataAutomationRuntimeTagSchema)),
    _keysMap: {
      resourceArn: "resourceARN",
    },
  },
  { additionalProperties: s.json() },
);
