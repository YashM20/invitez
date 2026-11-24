export interface ResizeInfo {
  target: Element;
  contentSize: {
    width: number;
    height: number;
  };
}

/**
 * Minimal drop-in replacement for `@motionone/dom`'s `resize(target, callback)`.
 * Used by Framer's ported SlideShow component.
 */
export function resize(
  target: Element | null | undefined,
  callback: (info: ResizeInfo) => void,
): () => void {
  if (!target || typeof ResizeObserver === "undefined") {
    return () => {};
  }

  const ro = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const box = entry.borderBoxSize?.[0];
      const width = box ? box.inlineSize : entry.contentRect.width;
      const height = box ? box.blockSize : entry.contentRect.height;
      callback({
        target: entry.target,
        contentSize: { width, height },
      });
    }
  });

  ro.observe(target);
  return () => ro.disconnect();
}
