import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeIndexedKeySchema, type TypeIndexedKey } from "./type-indexed-key.js";

export type IndexedKey = {
  /** The metadata key name to index. */
  key: string;
  /** The data type of the indexed key. */
  type: TypeIndexedKey;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const indexedKeySchema: Schema<IndexedKey> = s.object<IndexedKey>(
  {
    key: s.string(),
    type: typeIndexedKeySchema,
  },
  { additionalProperties: s.json() },
);
