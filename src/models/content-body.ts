import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageInputSchema, type ImageInput } from "./image-input.js";

export type ContentBody = {
  /** The body of the API response. */
  body?: string;
  /**
   * Lists details, including format and source, for the image in the response from the function
   * call. You can specify only one image and the function in the returnControlInvocationResults
   * must be a computer use action. For more information, see Configure an Amazon Bedrock Agent to
   * complete tasks with computer use tools.
   */
  images?: ImageInput[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contentBodySchema: Schema<ContentBody> = s.object<ContentBody>(
  {
    body: s.optional(s.string()),
    images: s.optional(s.array(s.lazy(() => imageInputSchema))),
  },
  { additionalProperties: s.json() },
);
