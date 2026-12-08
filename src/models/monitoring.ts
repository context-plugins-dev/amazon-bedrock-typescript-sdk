import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The monitoring level for the instances. */
export const Monitoring = {
  Basic: "BASIC",
  Detailed: "DETAILED",
} as const;
export type Monitoring = (typeof Monitoring)[keyof typeof Monitoring] | (string & {});

export const monitoringSchema: EnumSchema<Monitoring> = s.enumOf<Monitoring>(Monitoring);
