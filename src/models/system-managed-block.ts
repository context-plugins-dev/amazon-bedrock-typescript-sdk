import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SystemManagedBlock = {
  /** The identifier of the system or process that manages this rule. */
  managedBy: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const systemManagedBlockSchema: Schema<SystemManagedBlock> = s.object<SystemManagedBlock>(
  {
    managedBy: s.string(),
  },
  { additionalProperties: s.json() },
);
