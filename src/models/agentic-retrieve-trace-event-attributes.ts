import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agenticRetrieveActionSchema, type AgenticRetrieveAction } from "./agentic-retrieve-action.js";
import {
  agenticRetrieveAppliedInstructionSchema,
  type AgenticRetrieveAppliedInstruction,
} from "./agentic-retrieve-applied-instruction.js";
import { agenticRetrieveFailureSchema, type AgenticRetrieveFailure } from "./agentic-retrieve-failure.js";
import {
  agenticRetrieveSourceMetadataSchema,
  type AgenticRetrieveSourceMetadata,
} from "./agentic-retrieve-source-metadata.js";
import {
  agenticRetrieveTraceResultItemSchema,
  type AgenticRetrieveTraceResultItem,
} from "./agentic-retrieve-trace-result-item.js";
import { agenticRetrieveWarningSchema, type AgenticRetrieveWarning } from "./agentic-retrieve-warning.js";
import {
  statusAgenticRetrieveTraceEventAttributesSchema,
  type StatusAgenticRetrieveTraceEventAttributes,
} from "./status-agentic-retrieve-trace-event-attributes.js";
import { stepSchema, type Step } from "./step.js";

export type AgenticRetrieveTraceEventAttributes = {
  /** The current step in the retrieval process. */
  step: Step;
  /** The status of the current step. */
  status: StatusAgenticRetrieveTraceEventAttributes;
  /** A human-readable message describing the trace event. */
  message: string;
  /** The list of actions taken during this step. */
  actions?: AgenticRetrieveAction[];
  /** Warnings generated during this step. */
  warnings?: AgenticRetrieveWarning[];
  /** Failures that occurred during this step. */
  failures?: AgenticRetrieveFailure[];
  /** Metadata about the retrieval sources used. */
  retrievalMetadata?: AgenticRetrieveSourceMetadata[];
  /** The retrieval results from this step. */
  retrievalResponse?: AgenticRetrieveTraceResultItem[];
  appliedInstruction?: AgenticRetrieveAppliedInstruction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveTraceEventAttributesSchema: Schema<AgenticRetrieveTraceEventAttributes> =
  s.object<AgenticRetrieveTraceEventAttributes>(
    {
      step: stepSchema,
      status: statusAgenticRetrieveTraceEventAttributesSchema,
      message: s.string(),
      actions: s.optional(s.array(s.lazy(() => agenticRetrieveActionSchema))),
      warnings: s.optional(s.array(s.lazy(() => agenticRetrieveWarningSchema))),
      failures: s.optional(s.array(s.lazy(() => agenticRetrieveFailureSchema))),
      retrievalMetadata: s.optional(s.array(s.lazy(() => agenticRetrieveSourceMetadataSchema))),
      retrievalResponse: s.optional(s.array(s.lazy(() => agenticRetrieveTraceResultItemSchema))),
      appliedInstruction: s.optional(s.lazy(() => agenticRetrieveAppliedInstructionSchema)),
    },
    { additionalProperties: s.json() },
  );
