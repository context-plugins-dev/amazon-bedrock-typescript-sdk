import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateRegistryResponse = {
  /** The Amazon Resource Name (ARN) of the created registry. */
  registryArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRegistryResponseSchema: Schema<CreateRegistryResponse> = s.object<CreateRegistryResponse>(
  {
    registryArn: s.string(),
  },
  { additionalProperties: s.json() },
);
