import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of KMS key (CustomerManagedKey or ServiceManagedKey). */
export const KeyType = {
  CustomerManagedKey: "CustomerManagedKey",
  ServiceManagedKey: "ServiceManagedKey",
} as const;
export type KeyType = (typeof KeyType)[keyof typeof KeyType] | (string & {});

export const keyTypeSchema: EnumSchema<KeyType> = s.enumOf<KeyType>(KeyType);
