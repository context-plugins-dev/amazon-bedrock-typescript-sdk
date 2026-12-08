import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { taskStatusSchema, type TaskStatus } from "./task-status.js";

export type ToolResultStructuredContent = {
  /** The identifier of the task that produced the result. */
  taskId?: string;
  /** The status of the task that produced the result. */
  taskStatus?: TaskStatus;
  /** The standard output from the tool execution. */
  stdout?: string;
  /** The standard error output from the tool execution. */
  stderr?: string;
  /** The exit code from the tool execution. */
  exitCode?: number;
  /** The execution time of the tool operation in milliseconds. */
  executionTime?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const toolResultStructuredContentSchema: Schema<ToolResultStructuredContent> =
  s.object<ToolResultStructuredContent>(
    {
      taskId: s.optional(s.string()),
      taskStatus: s.optional(s.lazy(() => taskStatusSchema)),
      stdout: s.optional(s.string()),
      stderr: s.optional(s.string()),
      exitCode: s.optional(s.int()),
      executionTime: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
