import { useRef, useEffect, useState, useCallback } from 'react';
import { WEBCAM } from '../utils/constants';

const useWebcam = () => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);

  const [status, setStatus] = useState('idle'); // idle | loading | active | error
  const [error, setError] = useState(null);

  const startWebcam = useCallback(async () => {
    setStatus('loading');
    setError(null);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: WEBCAM.FACING_MODE,
          width: { ideal: WEBCAM.WIDTH },
          height: { ideal: WEBCAM.HEIGHT },
        },
        audio: false,
      });

      streamRef.current = stream;
      setStatus('active'); // render the <video> element first, THEN attach stream in useEffect
    } catch (err) {
      const messages = {
        NotAllowedError: 'Camera permission denied. Please allow access in browser settings.',
        NotFoundError: 'No camera found on this device.',
        NotReadableError: 'Camera is in use by another application.',
      };
      setError(messages[err.name] ?? `Camera error: ${err.message}`);
      setStatus('error');
    }
  }, []);

  // Once status flips to 'active', the <video> element is in the DOM — safe to attach stream
  useEffect(() => {
    if (status !== 'active' || !videoRef.current || !streamRef.current) return;
    videoRef.current.srcObject = streamRef.current;
    videoRef.current.play().catch(() => {}); // autoPlay policy — ignore benign errors
  }, [status]);

  const stopWebcam = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setStatus('idle');
  }, []);

  const captureFrame = useCallback(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || video.readyState !== video.HAVE_ENOUGH_DATA) return null;

    const { videoWidth: w, videoHeight: h } = video;
    canvas.width = w;
    canvas.height = h;

    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.scale(-1, 1);
    ctx.drawImage(video, -w, 0, w, h);
    ctx.restore();

    return canvas.toDataURL('image/jpeg', WEBCAM.JPEG_QUALITY);
  }, []);

  // Release camera on unmount
  useEffect(() => () => stopWebcam(), [stopWebcam]);

  return { videoRef, canvasRef, status, error, startWebcam, stopWebcam, captureFrame };
};

export default useWebcam;
