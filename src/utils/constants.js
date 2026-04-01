export const FACE_DETECTION = {
  CONFIDENCE_THRESHOLD: 0.75,
  CROP_OUTPUT_SIZE: 400,
  CROP_PADDING: 0.2,
  // Local model file served from public/ — no CDN, no 404s
  MODEL_URL: '/face_detector.task',
  // Local WASM files served from public/wasm/ — matches installed tasks-vision version
  WASM_URL: '/wasm',
};

export const WEBCAM = {
  WIDTH: 1280,
  HEIGHT: 720,
  FACING_MODE: 'user',
  JPEG_QUALITY: 0.95,
};

export const APP_PHASES = {
  CAPTURE: 'capture',
  DETECT: 'detect',
  PUZZLE: 'puzzle',
};

export const PUZZLE = {
  SIZES: [3, 4, 5],
  DEFAULT_SIZE: 3,
  TILE_SIZE: 120,
  GAP: 2,
  PREVIEW_DURATION_MS: 2000,
};
