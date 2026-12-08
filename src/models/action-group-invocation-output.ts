import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metadataSchema, type Metadata } from "./metadata.js";

export type ActionGroupInvocationOutput = {
  /** The JSON-formatted string returned by the API invoked by the action group. */
  text?: string;
  metadata?: Metadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGroupInvocationOutputSchema: Schema<ActionGroupInvocationOutput> =
  s.object<ActionGroupInvocationOutput>(
    {
      text: s.optional(s.string()),
      metadata: s.optional(s.lazy(() => metadataSchema)),
    },
    { additionalProperties: s.json() },
  );
