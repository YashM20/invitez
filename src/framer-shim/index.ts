// Framer runtime shim implementing all 37 template-used APIs from API.md
import "./motion-config"; // PORT: global motion config (WillChange) as in the Framer runtime
export { animate, MotionValue, motionValue } from "motion/react";

export {
  ComponentViewportProvider,
  Container,
  CycleVariantState,
  GeneratedComponentContext,
  PropertyOverrides,
  SmartComponentScopedContainer,
  useComponentViewport,
  useHydratedBreakpointVariants,
  useVariantState,
  withCodeBoundaryForOverrides,
} from "./breakpoints";

export {
  addFonts,
  addPropertyControls,
  Color,
  ControlType,
  cx,
  fontStore,
  forwardLoader,
  getFonts,
  getFontsFromSharedStyle,
  RenderTarget,
  runTasksWithYield,
  useCustomCursors,
  useIsInCurrentNavigationTarget,
  useIsOnFramerCanvas,
  useIsStaticRenderer,
  useLocaleInfo,
  useMetadata,
  withCSS,
} from "./css";

export { getLoadingLazyAtYPosition, Image, Link, RichText } from "./media";
export { FramerTemplateRoot, resolveTemplateAssetUrl, useRouteElementId } from "./template-root";
export { withFX, withOptimizedAppearEffect } from "./withFX";
