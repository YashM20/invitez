import type { ReactNode } from "react";

export interface FramerTemplateRootProps {
  slug: string;
  anchors: Record<string, string>;
  assetManifest: unknown;
  children: ReactNode;
}

export function FramerTemplateRoot({ children }: FramerTemplateRootProps) {
  return <>{children}</>;
}
