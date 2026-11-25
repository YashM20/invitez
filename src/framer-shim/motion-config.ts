// PORT: mirror the Framer runtime's global motion config (framer.CkRZfaDr.mjs:
// `je.WillChange = class extends Ie { add(e) { e !== "backgroundColor" && super.add(e) } }`,
// where `je` is MotionGlobalConfig and `Ie` is WillChangeMotionValue). With this, motion adds
// `will-change: transform` to elements whose transforms it animates (appear effects,
// variants), as in the original. That composites them into their own layers, which
// changes sub-pixel snapping (e.g. ayodhya's Event Card art was 1px off without it).
import { MotionGlobalConfig, WillChangeMotionValue } from "motion/react";

class FramerWillChange extends WillChangeMotionValue {
  override add(name: string): void {
    if (name !== "backgroundColor") super.add(name);
  }
}

MotionGlobalConfig.WillChange = FramerWillChange;
