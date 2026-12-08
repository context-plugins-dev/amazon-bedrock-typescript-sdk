import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ResourceOwner = {
  Service: "SERVICE",
  Account: "ACCOUNT",
} as const;
export type ResourceOwner = (typeof ResourceOwner)[keyof typeof ResourceOwner] | (string & {});

export const resourceOwnerSchema: EnumSchema<ResourceOwner> = s.enumOf<ResourceOwner>(ResourceOwner);
