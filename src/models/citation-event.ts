import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentRuntimeCitationSchema,
  type BedrockAgentRuntimeCitation,
} from "./bedrock-agent-runtime-citation.js";
import { generatedResponsePartSchema, type GeneratedResponsePart } from "./generated-response-part.js";
import { retrievedReferenceSchema, type RetrievedReference } from "./retrieved-reference.js";

export type CitationEvent = {
  citation?: BedrockAgentRuntimeCitation;
  generatedResponsePart?: GeneratedResponsePart;
  /** The retrieved references of the citation event. */
  retrievedReferences?: RetrievedReference[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const citationEventSchema: Schema<CitationEvent> = s.object<CitationEvent>(
  {
    citation: s.optional(s.lazy(() => bedrockAgentRuntimeCitationSchema)),
    generatedResponsePart: s.optional(s.lazy(() => generatedResponsePartSchema)),
    retrievedReferences: s.optional(s.array(s.lazy(() => retrievedReferenceSchema))),
  },
  { additionalProperties: s.json() },
);
