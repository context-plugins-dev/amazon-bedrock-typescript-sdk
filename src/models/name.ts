import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the code interpreter to invoke. */
export const Name = {
  ExecuteCode: "executeCode",
  ExecuteCommand: "executeCommand",
  ReadFiles: "readFiles",
  ListFiles: "listFiles",
  RemoveFiles: "removeFiles",
  WriteFiles: "writeFiles",
  StartCommandExecution: "startCommandExecution",
  GetTask: "getTask",
  StopTask: "stopTask",
} as const;
export type Name = (typeof Name)[keyof typeof Name] | (string & {});

export const nameSchema: EnumSchema<Name> = s.enumOf<Name>(Name);
