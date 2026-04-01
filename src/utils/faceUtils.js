import { FaceDetector, FilesetResolver } from '@mediapipe/tasks-vision';
import { FACE_DETECTION } from './constants';

// Singleton — model loads once, reused on every detection call
let detector = null;

export async function loadFaceDetector() {
  if (detector) return detector;

  const vision = await FilesetResolver.forVisionTasks(FACE_DETECTION.WASM_URL);

  detector = await FaceDetector.createFromOptions(vision, {
    baseOptions: {
      modelAssetPath: FACE_DETECTION.MODEL_URL,
      delegate: 'GPU',
    },
    runningMode: 'IMAGE',
  });

  return detector;
}

/**
 * Returns the confidence score (0–1) from a single MediaPipe detection.
 */
export function getFaceConfidence(detection) {
  return detection.categories?.[0]?.score ?? 0;
}

/**
 * Crops the detected face region to a square dataURL.
 * Adds padding so the face isn't clipped at the edges.
 */
export function extractFaceCrop(dataUrl, box) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const pad = FACE_DETECTION.CROP_PADDING;
      const padX = box.width * pad;
      const padY = box.height * pad;

      const x = Math.max(0, box.originX - padX);
      const y = Math.max(0, box.originY - padY);
      const size = Math.min(
        img.width - x,
        img.height - y,
        Math.max(box.width + padX * 2, box.height + padY * 2)
      );

      const out = FACE_DETECTION.CROP_OUTPUT_SIZE;
      const canvas = document.createElement('canvas');
      canvas.width = out;
      canvas.height = out;
      canvas.getContext('2d').drawImage(img, x, y, size, size, 0, 0, out, out);
      resolve(canvas.toDataURL('image/jpeg', 0.92));
    };
    img.onerror = () => reject(new Error('extractFaceCrop: failed to load image'));
    img.src = dataUrl;
  });
}
