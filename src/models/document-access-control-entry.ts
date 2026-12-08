import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessSchema, type Access } from "./access.js";

export type DocumentAccessControlEntry = {
  /** The user identifier. */
  name: string;
  /** The type of principal. @default "USER" */
  type?: "USER";
  /** Whether to allow or deny access. */
  access: Access;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentAccessControlEntrySchema: Schema<DocumentAccessControlEntry> =
  s.object<DocumentAccessControlEntry>(
    {
      name: s.string(),
      type: s.defaulted(s.literal("USER"), "USER"),
      access: accessSchema,
    },
    { additionalProperties: s.json() },
  );
