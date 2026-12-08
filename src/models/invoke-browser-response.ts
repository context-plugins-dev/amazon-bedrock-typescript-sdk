import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { browserActionResultSchema, type BrowserActionResult } from "./browser-action-result.js";

export type InvokeBrowserResponse = {
  /** Exactly one member is set. */
  result: BrowserActionResult;
  /** The unique identifier of the browser session on which the action was performed. */
  sessionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invokeBrowserResponseSchema: Schema<InvokeBrowserResponse> = s.object<InvokeBrowserResponse>(
  {
    result: browserActionResultSchema,
    sessionId: s.string(),
  },
  { additionalProperties: s.json() },
);
