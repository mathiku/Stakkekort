/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_DATAFORDELER_APIKEY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
