import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListVpcConfigurations = {
  Creating: "CREATING",
  Created: "CREATED",
  Deleting: "DELETING",
  CreateFailed: "CREATE_FAILED",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusListVpcConfigurations =
  | (typeof StatusListVpcConfigurations)[keyof typeof StatusListVpcConfigurations]
  | (string & {});

export const statusListVpcConfigurationsSchema: EnumSchema<StatusListVpcConfigurations> =
  s.enumOf<StatusListVpcConfigurations>(StatusListVpcConfigurations);
