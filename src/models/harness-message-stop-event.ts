import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stopReasonAmazonBedrockHarnessesApiSchema,
  type StopReasonAmazonBedrockHarnessesApi,
} from "./stop-reason-amazon-bedrock-harnesses-api.js";

export type HarnessMessageStopEvent = {
  /** The reason the agent stopped generating. */
  stopReason: StopReasonAmazonBedrockHarnessesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessMessageStopEventSchema: Schema<HarnessMessageStopEvent> =
  s.object<HarnessMessageStopEvent>(
    {
      stopReason: stopReasonAmazonBedrockHarnessesApiSchema,
    },
    { additionalProperties: s.json() },
  );
