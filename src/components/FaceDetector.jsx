import { useEffect, useRef } from 'react';
import useFaceDetection from '../hooks/useFaceDetection';

export default function FaceDetector({ capturedImage, onSuccess, onRetake }) {
  const { status, error, faceData, processFace, reset } = useFaceDetection();
  const hasRun = useRef(false);

  useEffect(() => {
    if (capturedImage && !hasRun.current) {
      hasRun.current = true;
      processFace(capturedImage);
    }
  }, [capturedImage, processFace]);

  useEffect(() => {
    if (status === 'success' && faceData) onSuccess?.(faceData);
  }, [status, faceData, onSuccess]);

  const handleRetake = () => {
    hasRun.current = false;
    reset();
    onRetake?.();
  };

  return (
    <div className="glass-strong rounded-2xl p-8 space-y-6 animate-fade-in">

      {/* Detecting */}
      {status === 'detecting' && (
        <div className="flex flex-col items-center gap-5 py-10">
          <div className="relative w-20 h-20">
            <div className="absolute inset-0 rounded-full border-2 border-indigo-500/20" />
            <div className="absolute inset-0 rounded-full border-2 border-t-indigo-400 animate-spin" />
            <div className="absolute inset-3 rounded-full border border-purple-500/30 animate-ping" />
            <span className="absolute inset-0 flex items-center justify-center text-2xl">🔍</span>
          </div>
          <div className="text-center">
            <p className="text-white font-semibold">Analyzing face...</p>
            <p className="text-gray-500 text-xs mt-1">Running MediaPipe detection</p>
          </div>
        </div>
      )}

      {/* Success */}
      {status === 'success' && faceData && (
        <div className="space-y-5 animate-fade-in">
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-green-500/10 border border-green-500/20">
            <span className="text-green-400 text-lg">✓</span>
            <div>
              <p className="text-green-300 font-semibold text-sm">Face detected</p>
              <p className="text-green-500 text-xs">Confidence: {(faceData.confidence * 100).toFixed(1)}%</p>
            </div>
          </div>

          {/* Face preview with glow */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute -inset-1 rounded-2xl bg-indigo-500/30 blur-md" />
              <img
                src={faceData.croppedImage}
                alt="Cropped face"
                className="relative w-44 h-44 rounded-2xl object-cover ring-1 ring-white/20"
              />
            </div>
          </div>

          <p className="text-center text-gray-600 text-xs">
            {faceData.faceBounds.width.toFixed(0)} × {faceData.faceBounds.height.toFixed(0)} px
          </p>

          <div className="flex gap-3">
            <button onClick={handleRetake} className="btn-ghost flex-1">Retake</button>
            <button onClick={() => onSuccess?.(faceData)} className="btn-primary flex-1">
              Generate Puzzle →
            </button>
          </div>
        </div>
      )}

      {/* Error */}
      {status === 'error' && (
        <div className="space-y-4 animate-fade-in">
          <div className="flex items-start gap-3 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20">
            <span className="text-red-400 text-lg mt-0.5">✕</span>
            <div>
              <p className="text-red-300 font-semibold text-sm">Detection failed</p>
              <p className="text-red-400/80 text-xs mt-0.5">{error}</p>
            </div>
          </div>

          <ul className="space-y-2 px-4 py-3 rounded-xl glass text-xs text-gray-400">
            {['Ensure bright, even lighting', 'Face the camera directly', 'Remove sunglasses or masks', 'Only one face in frame'].map((tip) => (
              <li key={tip} className="flex items-center gap-2">
                <span className="text-indigo-400">›</span> {tip}
              </li>
            ))}
          </ul>

          <button onClick={handleRetake} className="btn-primary w-full">Try Again</button>
        </div>
      )}
    </div>
  );
}
