import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { generatedResponsePartSchema, type GeneratedResponsePart } from "./generated-response-part.js";
import { retrievedReferenceSchema, type RetrievedReference } from "./retrieved-reference.js";

export type BedrockAgentRuntimeCitation = {
  generatedResponsePart?: GeneratedResponsePart;
  /** Contains metadata about the sources cited for the generated response. */
  retrievedReferences?: RetrievedReference[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentRuntimeCitationSchema: Schema<BedrockAgentRuntimeCitation> =
  s.object<BedrockAgentRuntimeCitation>(
    {
      generatedResponsePart: s.optional(s.lazy(() => generatedResponsePartSchema)),
      retrievedReferences: s.optional(s.array(s.lazy(() => retrievedReferenceSchema))),
    },
    { additionalProperties: s.json() },
  );
