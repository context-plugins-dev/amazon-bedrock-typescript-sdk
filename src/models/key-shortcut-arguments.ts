import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KeyShortcutArguments = {
  /** The key combination to press (for example, ["ctrl", "s"]). Maximum 5 keys. */
  keys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const keyShortcutArgumentsSchema: Schema<KeyShortcutArguments> = s.object<KeyShortcutArguments>(
  {
    keys: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
