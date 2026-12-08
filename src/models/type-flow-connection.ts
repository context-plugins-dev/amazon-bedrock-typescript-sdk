import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Whether the source node that the connection begins from is a condition node (Conditional) or not
 * (Data).
 */
export const TypeFlowConnection = {
  Data: "Data",
  Conditional: "Conditional",
} as const;
export type TypeFlowConnection = (typeof TypeFlowConnection)[keyof typeof TypeFlowConnection] | (string & {});

export const typeFlowConnectionSchema: EnumSchema<TypeFlowConnection> =
  s.enumOf<TypeFlowConnection>(TypeFlowConnection);
