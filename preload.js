import { contextBridge } from 'electron';

// Expose a minimal, safe API to the renderer if needed later
contextBridge.exposeInMainWorld('electronAPI', {
  // add methods here as needed
});
