import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies what kind of information the agent returns in the observation. The following values are
 * possible. ACTION_GROUP – The agent returns the result of an action group. KNOWLEDGE_BASE – The
 * agent returns information from a knowledge base. FINISH – The agent returns a final response to
 * the user with no follow-up. ASK_USER – The agent asks the user a question. REPROMPT – The agent
 * prompts the user again for the same information.
 */
export const TypeObservation = {
  ActionGroup: "ACTION_GROUP",
  AgentCollaborator: "AGENT_COLLABORATOR",
  KnowledgeBase: "KNOWLEDGE_BASE",
  Finish: "FINISH",
  AskUser: "ASK_USER",
  Reprompt: "REPROMPT",
} as const;
export type TypeObservation = (typeof TypeObservation)[keyof typeof TypeObservation] | (string & {});

export const typeObservationSchema: EnumSchema<TypeObservation> = s.enumOf<TypeObservation>(TypeObservation);
