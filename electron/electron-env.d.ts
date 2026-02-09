/// <reference types="vite-plugin-electron/electron-env" />

declare namespace NodeJS {
  interface ProcessEnv {
    APP_ROOT: string;
    VITE_PUBLIC: string;
    VITE_DEV_SERVER_URL: string;
  }
}

interface FFmpegHWAccelInfo {
  encoder: string;
  hwaccel: string;
  available: boolean;
}

interface FFmpegProbeResult {
  duration: number;
  width: number;
  height: number;
  fps: number;
  codec: string;
  audioCodec: string | null;
  bitrate: number;
}

interface FFmpegExportOptions {
  inputPath: string;
  outputPath: string;
  width?: number;
  height?: number;
  fps?: number;
  format: 'mp4' | 'webm' | 'mov';
  quality: 'low' | 'medium' | 'high' | 'very_high';
  useHardwareAccel?: boolean;
}

interface OpenCutAPI {
  dialog: {
    openFile: (options?: {
      title?: string;
      multiple?: boolean;
      filters?: { name: string; extensions: string[] }[];
    }) => Promise<string | string[] | null>;
    saveFile: (options?: {
      title?: string;
      defaultPath?: string;
      filters?: { name: string; extensions: string[] }[];
    }) => Promise<string | null>;
  };
  shell: {
    openExternal: (url: string) => Promise<void>;
    showItemInFolder: (fullPath: string) => Promise<void>;
  };
  ffmpeg: {
    /** Check if FFmpeg is available and get version + HW accel info */
    check: () => Promise<{
      available: boolean;
      version: string;
      path: string;
      hwAccel: FFmpegHWAccelInfo;
    }>;
    /** Probe a media file for metadata */
    probe: (filePath: string) => Promise<FFmpegProbeResult>;
    /** Generate a thumbnail at a specific time */
    thumbnail: (filePath: string, timeSeconds: number) => Promise<string>;
    /** Export/transcode a video file */
    export: (options: FFmpegExportOptions) => Promise<void>;
    /** Cancel an in-progress export */
    cancelExport: () => Promise<boolean>;
    /** Listen for export progress updates (0-1). Returns cleanup function. */
    onExportProgress: (callback: (progress: number) => void) => () => void;
  };
}

declare global {
  interface Window {
    opencut: OpenCutAPI;
    ipcRenderer: import('electron').IpcRenderer;
  }
}
