import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operating system and CPU architecture for the instances. */
export const OperatingSystem = {
  LinuxX8664: "LINUX_X86_64",
  LinuxArm64: "LINUX_ARM64",
} as const;
export type OperatingSystem = (typeof OperatingSystem)[keyof typeof OperatingSystem] | (string & {});

export const operatingSystemSchema: EnumSchema<OperatingSystem> = s.enumOf<OperatingSystem>(OperatingSystem);
