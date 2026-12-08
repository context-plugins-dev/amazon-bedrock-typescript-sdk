import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether the agent is invoking an action group or a knowledge base. */
export const InvocationType = {
  ActionGroup: "ACTION_GROUP",
  KnowledgeBase: "KNOWLEDGE_BASE",
  Finish: "FINISH",
  ActionGroupCodeInterpreter: "ACTION_GROUP_CODE_INTERPRETER",
  AgentCollaborator: "AGENT_COLLABORATOR",
} as const;
export type InvocationType = (typeof InvocationType)[keyof typeof InvocationType] | (string & {});

export const invocationTypeSchema: EnumSchema<InvocationType> = s.enumOf<InvocationType>(InvocationType);
