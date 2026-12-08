import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { browserActionSchema, type BrowserAction } from "./browser-action.js";

export type BrowsersSessionsInvokeRequest = {
  /** Exactly one member is set. */
  action: BrowserAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const browsersSessionsInvokeRequestSchema: Schema<BrowsersSessionsInvokeRequest> =
  s.object<BrowsersSessionsInvokeRequest>(
    {
      action: browserActionSchema,
    },
    { additionalProperties: s.json() },
  );
