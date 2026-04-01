/**
 * faceDetectionService.js
 *
 * Thin service layer kept for backward compatibility with FaceDetector.jsx.
 * All core logic lives in utils/faceUtils.js.
 * This service composes the utilities into a single pipeline call.
 */
import { loadFaceDetector, getFaceConfidence, extractFaceCrop } from '../utils/faceUtils';
import { FACE_DETECTION } from '../utils/constants';

export const processFaceImage = async (imageDataUrl) => {
  const detector = await loadFaceDetector();

  const img = new Image();
  img.src = imageDataUrl;
  await new Promise((res, rej) => {
    img.onload = res;
    img.onerror = () => rej(new Error('Failed to load image for detection'));
  });

  const result = detector.detect(img);
  const faces = result.detections;

  if (faces.length === 0) {
    throw new Error('No face detected. Please ensure your face is visible and well-lit.');
  }

  if (faces.length > 1) {
    throw new Error('Multiple faces detected. Please ensure only one face is in frame.');
  }

  const confidence = getFaceConfidence(faces[0]);

  if (confidence < FACE_DETECTION.CONFIDENCE_THRESHOLD) {
    throw new Error('Face unclear. Please improve lighting and try again.');
  }

  const box = faces[0].boundingBox;
  const croppedImage = await extractFaceCrop(imageDataUrl, box);

  return {
    croppedImage,
    confidence,
    faceBounds: {
      x: box.originX,
      y: box.originY,
      width: box.width,
      height: box.height,
    },
    detectionCount: faces.length,
  };
};
