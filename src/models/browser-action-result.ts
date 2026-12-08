import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyPressResultSchema, type KeyPressResult } from "./key-press-result.js";
import { keyShortcutResultSchema, type KeyShortcutResult } from "./key-shortcut-result.js";
import { keyTypeResultSchema, type KeyTypeResult } from "./key-type-result.js";
import { mouseClickResultSchema, type MouseClickResult } from "./mouse-click-result.js";
import { mouseDragResultSchema, type MouseDragResult } from "./mouse-drag-result.js";
import { mouseMoveResultSchema, type MouseMoveResult } from "./mouse-move-result.js";
import { mouseScrollResultSchema, type MouseScrollResult } from "./mouse-scroll-result.js";
import { screenshotResultSchema, type ScreenshotResult } from "./screenshot-result.js";

/** Exactly one member is set. */
export type BrowserActionResult = {
  mouseClick?: MouseClickResult;
  mouseMove?: MouseMoveResult;
  mouseDrag?: MouseDragResult;
  mouseScroll?: MouseScrollResult;
  keyType?: KeyTypeResult;
  keyPress?: KeyPressResult;
  keyShortcut?: KeyShortcutResult;
  screenshot?: ScreenshotResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const browserActionResultSchema: Schema<BrowserActionResult> = s.object<BrowserActionResult>(
  {
    mouseClick: s.optional(s.lazy(() => mouseClickResultSchema)),
    mouseMove: s.optional(s.lazy(() => mouseMoveResultSchema)),
    mouseDrag: s.optional(s.lazy(() => mouseDragResultSchema)),
    mouseScroll: s.optional(s.lazy(() => mouseScrollResultSchema)),
    keyType: s.optional(s.lazy(() => keyTypeResultSchema)),
    keyPress: s.optional(s.lazy(() => keyPressResultSchema)),
    keyShortcut: s.optional(s.lazy(() => keyShortcutResultSchema)),
    screenshot: s.optional(s.lazy(() => screenshotResultSchema)),
  },
  { additionalProperties: s.json() },
);
