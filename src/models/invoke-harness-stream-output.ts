import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentcoreValidationExceptionSchema,
  type BedrockAgentcoreValidationException,
} from "./bedrock-agentcore-validation-exception.js";
import {
  harnessContentBlockDeltaEventSchema,
  type HarnessContentBlockDeltaEvent,
} from "./harness-content-block-delta-event.js";
import {
  harnessContentBlockStartEventSchema,
  type HarnessContentBlockStartEvent,
} from "./harness-content-block-start-event.js";
import {
  harnessContentBlockStopEventSchema,
  type HarnessContentBlockStopEvent,
} from "./harness-content-block-stop-event.js";
import { harnessHookEventSchema, type HarnessHookEvent } from "./harness-hook-event.js";
import {
  harnessMessageStartEventSchema,
  type HarnessMessageStartEvent,
} from "./harness-message-start-event.js";
import { harnessMessageStopEventSchema, type HarnessMessageStopEvent } from "./harness-message-stop-event.js";
import { harnessMetadataEventSchema, type HarnessMetadataEvent } from "./harness-metadata-event.js";
import { internalServerExceptionSchema, type InternalServerException } from "./internal-server-exception.js";
import { runtimeClientErrorSchema, type RuntimeClientError } from "./runtime-client-error.js";

/** Exactly one member is set. */
export type InvokeHarnessStreamOutput = {
  messageStart?: HarnessMessageStartEvent;
  contentBlockStart?: HarnessContentBlockStartEvent;
  contentBlockDelta?: HarnessContentBlockDeltaEvent;
  contentBlockStop?: HarnessContentBlockStopEvent;
  messageStop?: HarnessMessageStopEvent;
  metadata?: HarnessMetadataEvent;
  internalServerException?: InternalServerException;
  validationException?: BedrockAgentcoreValidationException;
  runtimeClientError?: RuntimeClientError;
  hookEvent?: HarnessHookEvent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invokeHarnessStreamOutputSchema: Schema<InvokeHarnessStreamOutput> =
  s.object<InvokeHarnessStreamOutput>(
    {
      messageStart: s.optional(s.lazy(() => harnessMessageStartEventSchema)),
      contentBlockStart: s.optional(s.lazy(() => harnessContentBlockStartEventSchema)),
      contentBlockDelta: s.optional(s.lazy(() => harnessContentBlockDeltaEventSchema)),
      contentBlockStop: s.optional(s.lazy(() => harnessContentBlockStopEventSchema)),
      messageStop: s.optional(s.lazy(() => harnessMessageStopEventSchema)),
      metadata: s.optional(s.lazy(() => harnessMetadataEventSchema)),
      internalServerException: s.optional(s.lazy(() => internalServerExceptionSchema)),
      validationException: s.optional(s.lazy(() => bedrockAgentcoreValidationExceptionSchema)),
      runtimeClientError: s.optional(s.lazy(() => runtimeClientErrorSchema)),
      hookEvent: s.optional(s.lazy(() => harnessHookEventSchema)),
    },
    { additionalProperties: s.json() },
  );
