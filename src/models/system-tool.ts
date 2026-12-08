import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SystemTool = {
  /** The name of the system-defined tool that you want to call. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const systemToolSchema: Schema<SystemTool> = s.object<SystemTool>(
  {
    name: s.string(),
  },
  { additionalProperties: s.json() },
);
