import { WEBCAM } from './constants';

/**
 * Captures a single frame from a video element and returns a dataURL.
 * Creates a temporary canvas — never reuses one to avoid stale frame data.
 */
export function captureFrame(videoEl) {
  const { videoWidth: w, videoHeight: h } = videoEl;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;

  const ctx = canvas.getContext('2d');
  // Mirror horizontally to match what the user sees in the live preview
  ctx.save();
  ctx.scale(-1, 1);
  ctx.drawImage(videoEl, -w, 0, w, h);
  ctx.restore();

  return canvas.toDataURL('image/jpeg', WEBCAM.JPEG_QUALITY);
}

/**
 * Resizes a dataURL image to the given dimensions.
 * Returns a Promise<string> (dataURL).
 */
export function resizeImage(dataUrl, targetWidth, targetHeight) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      canvas.getContext('2d').drawImage(img, 0, 0, targetWidth, targetHeight);
      resolve(canvas.toDataURL('image/jpeg', WEBCAM.JPEG_QUALITY));
    };
    img.onerror = () => reject(new Error('resizeImage: failed to load image'));
    img.src = dataUrl;
  });
}
