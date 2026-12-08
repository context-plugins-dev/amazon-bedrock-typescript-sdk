import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const MethodApiGatewayToolFilter = {
  Get: "GET",
  Delete: "DELETE",
  Head: "HEAD",
  Options: "OPTIONS",
  Patch: "PATCH",
  Put: "PUT",
  Post: "POST",
} as const;
export type MethodApiGatewayToolFilter =
  | (typeof MethodApiGatewayToolFilter)[keyof typeof MethodApiGatewayToolFilter]
  | (string & {});

export const methodApiGatewayToolFilterSchema: EnumSchema<MethodApiGatewayToolFilter> =
  s.enumOf<MethodApiGatewayToolFilter>(MethodApiGatewayToolFilter);
