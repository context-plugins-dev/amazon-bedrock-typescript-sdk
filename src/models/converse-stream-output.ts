import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contentBlockDeltaEventSchema, type ContentBlockDeltaEvent } from "./content-block-delta-event.js";
import { contentBlockStartEventSchema, type ContentBlockStartEvent } from "./content-block-start-event.js";
import { contentBlockStopEventSchema, type ContentBlockStopEvent } from "./content-block-stop-event.js";
import {
  converseStreamMetadataEventSchema,
  type ConverseStreamMetadataEvent,
} from "./converse-stream-metadata-event.js";
import { internalServerExceptionSchema, type InternalServerException } from "./internal-server-exception.js";
import { messageStartEventSchema, type MessageStartEvent } from "./message-start-event.js";
import { messageStopEventSchema, type MessageStopEvent } from "./message-stop-event.js";
import {
  modelStreamErrorExceptionSchema,
  type ModelStreamErrorException,
} from "./model-stream-error-exception.js";
import {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "./service-unavailable-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "./throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "./validation-exception.js";

/** Exactly one member is set. */
export type ConverseStreamOutput = {
  messageStart?: MessageStartEvent;
  contentBlockStart?: ContentBlockStartEvent;
  contentBlockDelta?: ContentBlockDeltaEvent;
  contentBlockStop?: ContentBlockStopEvent;
  messageStop?: MessageStopEvent;
  metadata?: ConverseStreamMetadataEvent;
  internalServerException?: InternalServerException;
  modelStreamErrorException?: ModelStreamErrorException;
  validationException?: ValidationException;
  throttlingException?: ThrottlingException;
  serviceUnavailableException?: ServiceUnavailableException;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const converseStreamOutputSchema: Schema<ConverseStreamOutput> = s.object<ConverseStreamOutput>(
  {
    messageStart: s.optional(s.lazy(() => messageStartEventSchema)),
    contentBlockStart: s.optional(s.lazy(() => contentBlockStartEventSchema)),
    contentBlockDelta: s.optional(s.lazy(() => contentBlockDeltaEventSchema)),
    contentBlockStop: s.optional(s.lazy(() => contentBlockStopEventSchema)),
    messageStop: s.optional(s.lazy(() => messageStopEventSchema)),
    metadata: s.optional(s.lazy(() => converseStreamMetadataEventSchema)),
    internalServerException: s.optional(s.lazy(() => internalServerExceptionSchema)),
    modelStreamErrorException: s.optional(s.lazy(() => modelStreamErrorExceptionSchema)),
    validationException: s.optional(s.lazy(() => validationExceptionSchema)),
    throttlingException: s.optional(s.lazy(() => throttlingExceptionSchema)),
    serviceUnavailableException: s.optional(s.lazy(() => serviceUnavailableExceptionSchema)),
  },
  { additionalProperties: s.json() },
);
