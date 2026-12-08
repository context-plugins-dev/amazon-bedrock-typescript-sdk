import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDeleteMemoryOutputSchema,
  type StatusDeleteMemoryOutput,
} from "./status-delete-memory-output.js";

export type DeleteMemoryOutput = {
  /** The unique identifier of the deleted AgentCore Memory resource. */
  memoryId: string;
  /** The current status of the AgentCore Memory resource deletion. */
  status?: StatusDeleteMemoryOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteMemoryOutputSchema: Schema<DeleteMemoryOutput> = s.object<DeleteMemoryOutput>(
  {
    memoryId: s.string(),
    status: s.optional(s.lazy(() => statusDeleteMemoryOutputSchema)),
  },
  { additionalProperties: s.json() },
);
