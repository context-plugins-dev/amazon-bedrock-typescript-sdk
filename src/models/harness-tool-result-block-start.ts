import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSuccessSchema, type StatusSuccess } from "./status-success.js";

export type HarnessToolResultBlockStart = {
  /** The tool use ID that this result corresponds to. */
  toolUseId: string;
  /** The status of the tool execution. */
  status?: StatusSuccess;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessToolResultBlockStartSchema: Schema<HarnessToolResultBlockStart> =
  s.object<HarnessToolResultBlockStart>(
    {
      toolUseId: s.string(),
      status: s.optional(s.lazy(() => statusSuccessSchema)),
    },
    { additionalProperties: s.json() },
  );
