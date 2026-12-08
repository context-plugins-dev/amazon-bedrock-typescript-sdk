import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvokeAgentRuntimeCommandRequestBody = {
  /**
   * The shell command to execute on the agent runtime. This command is executed in the runtime
   * environment and its output is streamed back to the caller.
   */
  command: string;
  /**
   * The maximum duration in seconds to wait for the command to complete. If the command execution
   * exceeds this timeout, it will be terminated. Default is 300 seconds. Minimum is 1 second.
   * Maximum is 3600 seconds.
   */
  timeout?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invokeAgentRuntimeCommandRequestBodySchema: Schema<InvokeAgentRuntimeCommandRequestBody> =
  s.object<InvokeAgentRuntimeCommandRequestBody>(
    {
      command: s.string(),
      timeout: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
