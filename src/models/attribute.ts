import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of field or attribute to apply sorting of data. */
export const Attribute = {
  Status: "STATUS",
  StartedAt: "STARTED_AT",
} as const;
export type Attribute = (typeof Attribute)[keyof typeof Attribute] | (string & {});

export const attributeSchema: EnumSchema<Attribute> = s.enumOf<Attribute>(Attribute);
