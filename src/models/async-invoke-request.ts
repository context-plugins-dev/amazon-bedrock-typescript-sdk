import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  asyncInvokeOutputDataConfigSchema,
  type AsyncInvokeOutputDataConfig,
} from "./async-invoke-output-data-config.js";
import { bedrockRuntimeTagSchema, type BedrockRuntimeTag } from "./bedrock-runtime-tag.js";

export type AsyncInvokeRequest = {
  /** Specify idempotency token to ensure that requests are not duplicated. */
  clientRequestToken?: string;
  /** The model to invoke. */
  modelId: string;
  /** Input to send to the model. */
  modelInput: Record<string, unknown>;
  /** Exactly one member is set. */
  outputDataConfig: AsyncInvokeOutputDataConfig;
  /** Tags to apply to the invocation. */
  tags?: BedrockRuntimeTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const asyncInvokeRequestSchema: Schema<AsyncInvokeRequest> = s.object<AsyncInvokeRequest>(
  {
    clientRequestToken: s.optional(s.string()),
    modelId: s.string(),
    modelInput: s.record(s.string(), s.unknown()),
    outputDataConfig: asyncInvokeOutputDataConfigSchema,
    tags: s.optional(s.array(s.lazy(() => bedrockRuntimeTagSchema))),
  },
  { additionalProperties: s.json() },
);
