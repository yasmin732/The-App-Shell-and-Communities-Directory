import type { ComponentType } from 'react';

export interface PlatformModule {
  id: string;
  name: string;
  path: string;
  enabled: boolean;
  icon?: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}

/** Add implemented platform modules here. Disabled modules stay out of navigation. */
export const PLATFORM_MODULES: PlatformModule[] = [];

export const enabledModules = PLATFORM_MODULES.filter((module) => module.enabled);
