import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyPressArgumentsSchema, type KeyPressArguments } from "./key-press-arguments.js";
import { keyShortcutArgumentsSchema, type KeyShortcutArguments } from "./key-shortcut-arguments.js";
import { keyTypeArgumentsSchema, type KeyTypeArguments } from "./key-type-arguments.js";
import { mouseClickArgumentsSchema, type MouseClickArguments } from "./mouse-click-arguments.js";
import { mouseDragArgumentsSchema, type MouseDragArguments } from "./mouse-drag-arguments.js";
import { mouseMoveArgumentsSchema, type MouseMoveArguments } from "./mouse-move-arguments.js";
import { mouseScrollArgumentsSchema, type MouseScrollArguments } from "./mouse-scroll-arguments.js";
import { screenshotArgumentsSchema, type ScreenshotArguments } from "./screenshot-arguments.js";

/** Exactly one member is set. */
export type BrowserAction = {
  mouseClick?: MouseClickArguments;
  mouseMove?: MouseMoveArguments;
  mouseDrag?: MouseDragArguments;
  mouseScroll?: MouseScrollArguments;
  keyType?: KeyTypeArguments;
  keyPress?: KeyPressArguments;
  keyShortcut?: KeyShortcutArguments;
  screenshot?: ScreenshotArguments;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const browserActionSchema: Schema<BrowserAction> = s.object<BrowserAction>(
  {
    mouseClick: s.optional(s.lazy(() => mouseClickArgumentsSchema)),
    mouseMove: s.optional(s.lazy(() => mouseMoveArgumentsSchema)),
    mouseDrag: s.optional(s.lazy(() => mouseDragArgumentsSchema)),
    mouseScroll: s.optional(s.lazy(() => mouseScrollArgumentsSchema)),
    keyType: s.optional(s.lazy(() => keyTypeArgumentsSchema)),
    keyPress: s.optional(s.lazy(() => keyPressArgumentsSchema)),
    keyShortcut: s.optional(s.lazy(() => keyShortcutArgumentsSchema)),
    screenshot: s.optional(s.lazy(() => screenshotArgumentsSchema)),
  },
  { additionalProperties: s.json() },
);
