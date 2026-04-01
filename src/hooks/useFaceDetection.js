import { useState, useCallback } from 'react';
import { loadFaceDetector, getFaceConfidence, extractFaceCrop } from '../utils/faceUtils';
import { FACE_DETECTION } from '../utils/constants';

const useFaceDetection = () => {
  const [status, setStatus] = useState('idle'); // idle | detecting | success | error
  const [error, setError] = useState(null);
  const [faceData, setFaceData] = useState(null); // { croppedImage, confidence, faceBounds, detectionCount }

  const processFace = useCallback(async (imageDataUrl) => {
    setStatus('detecting');
    setError(null);
    setFaceData(null);

    try {
      const detector = await loadFaceDetector();

      const img = new Image();
      img.src = imageDataUrl;
      await new Promise((res, rej) => {
        img.onload = res;
        img.onerror = () => rej(new Error('Failed to load captured image'));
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

      const data = {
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

      setFaceData(data);
      setStatus('success');
      return data;
    } catch (err) {
      setError(err.message);
      setStatus('error');
    }
  }, []);

  const reset = useCallback(() => {
    setStatus('idle');
    setError(null);
    setFaceData(null);
  }, []);

  return { status, error, faceData, processFace, reset };
};

export default useFaceDetection;
