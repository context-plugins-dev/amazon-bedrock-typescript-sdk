import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { automationStreamSchema, type AutomationStream } from "./automation-stream.js";
import { liveViewStreamSchema, type LiveViewStream } from "./live-view-stream.js";

export type BrowserSessionStream = {
  automationStream: AutomationStream;
  liveViewStream?: LiveViewStream;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const browserSessionStreamSchema: Schema<BrowserSessionStream> = s.object<BrowserSessionStream>(
  {
    automationStream: automationStreamSchema,
    liveViewStream: s.optional(s.lazy(() => liveViewStreamSchema)),
  },
  { additionalProperties: s.json() },
);
