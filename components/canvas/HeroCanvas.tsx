"use client";

import React, { Component, Suspense, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => <HeroCanvasFallback />,
});

function HeroCanvasFallback() {
  return (
    <div
      aria-hidden="true"
      className="h-full w-full bg-[radial-gradient(ellipse_at_68%_45%,rgba(30,136,229,0.20),rgba(5,9,17,0.92)_62%)]"
    />
  );
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <HeroCanvasFallback />;
    }
    return this.props.children;
  }
}

const emptySubscribe = () => () => {};

function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onStoreChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onStoreChange);
      return () => mql.removeEventListener("change", onStoreChange);
    },
    () => window.matchMedia(query).matches,
    () => false
  );
}

export function HeroCanvas() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const isMobile = useMediaQuery("(max-width: 768px)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  if (!mounted || reducedMotion) {
    return (
      <div className="pointer-events-none absolute inset-0 select-none overflow-hidden">
        <HeroCanvasFallback />
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 select-none overflow-hidden">
      <WebGLErrorBoundary>
        <Suspense fallback={<HeroCanvasFallback />}>
          <HeroScene isMobile={isMobile} />
        </Suspense>
      </WebGLErrorBoundary>
    </div>
  );
}
