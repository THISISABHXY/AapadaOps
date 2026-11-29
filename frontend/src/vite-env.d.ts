/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL?: string;
  readonly VITE_API_BASE_URL?: string;
  readonly VITE_WS_BASE_URL?: string;
  readonly VITE_DEMO_MODE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare module 'tailwind-merge' {
  export function twMerge(...classLists: (string | undefined | null | false)[]): string;
}

declare module '@react-leaflet/core' {
  import type { LeafletEventHandlerFnMap, PathOptions } from 'leaflet';

  export interface EventedProps {
    eventHandlers?: LeafletEventHandlerFnMap;
  }

  export interface LayerProps extends EventedProps {
    pane?: string;
    attribution?: string;
  }

  export interface PathProps extends LayerProps {
    pathOptions?: PathOptions;
  }
}

