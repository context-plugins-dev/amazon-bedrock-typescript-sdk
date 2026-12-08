import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeInterpreterStreamOutputSchema,
  type CodeInterpreterStreamOutput,
} from "./code-interpreter-stream-output.js";

export type InvokeCodeInterpreterResponse = {
  /** The identifier of the code interpreter session. */
  sessionId?: string;
  /** Exactly one member is set. */
  stream: CodeInterpreterStreamOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invokeCodeInterpreterResponseSchema: Schema<InvokeCodeInterpreterResponse> =
  s.object<InvokeCodeInterpreterResponse>(
    {
      sessionId: s.optional(s.string()),
      stream: codeInterpreterStreamOutputSchema,
    },
    { additionalProperties: s.json() },
  );
