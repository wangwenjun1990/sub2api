import { sanitizeUrl } from '@/utils/url'

// Public configuration for the standalone Infinite Canvas deployment.
// Set this to the canvas website URL, not the Sub2API API URL. Never put credentials here.
export const CREATION_PLATFORM_URL =
  sanitizeUrl(import.meta.env.VITE_CREATION_PLATFORM_URL || '') || 'https://canvas.queqiaohub.com/canvas'
