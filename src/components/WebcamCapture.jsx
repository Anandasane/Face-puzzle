import { useState } from 'react';
import useWebcam from '../hooks/useWebcam';
import PermissionPrompt from './PermissionPrompt';

export default function WebcamCapture({ onCapture }) {
  const { videoRef, canvasRef, status, error, startWebcam, stopWebcam, captureFrame } = useWebcam();
  const [isMirrored, setIsMirrored] = useState(true);

  const handleCapture = () => {
    const imageData = captureFrame();
    if (imageData) onCapture(imageData);
  };

  return (
    <div className="glass-strong rounded-2xl p-8 space-y-6 animate-fade-in">
      <canvas ref={canvasRef} className="hidden" />

      {/* IDLE */}
      {status === 'idle' && (
        <div className="text-center space-y-6">
          <div className="w-24 h-24 mx-auto rounded-full glass flex items-center justify-center text-4xl
                          ring-1 ring-white/10 shadow-lg">
            📷
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Ready to capture?</h2>
            <p className="text-gray-400 text-sm mt-1">Make sure you're in good lighting and your camera is connected.</p>
          </div>
          <button onClick={startWebcam} className="btn-primary mx-auto block">
            Start Camera
          </button>
        </div>
      )}

      {/* LOADING */}
      {status === 'loading' && (
        <div className="flex flex-col items-center gap-4 py-10">
          <div className="relative w-14 h-14">
            <div className="absolute inset-0 rounded-full border-2 border-indigo-500/20" />
            <div className="absolute inset-0 rounded-full border-2 border-t-indigo-400 animate-spin" />
          </div>
          <p className="text-gray-400 text-sm tracking-wide">Initializing camera...</p>
        </div>
      )}

      {/* ERROR */}
      {status === 'error' && <PermissionPrompt error={error} onRetry={startWebcam} />}

      {/* ACTIVE */}
      {status === 'active' && (
        <div className="space-y-4">
          {/* Video feed */}
          <div className="relative rounded-xl overflow-hidden ring-1 ring-white/10 shadow-2xl">
            <video
              ref={videoRef}
              autoPlay playsInline muted
              className="w-full h-auto block"
              style={{ transform: isMirrored ? 'scaleX(-1)' : 'none' }}
            />
            {/* Live badge */}
            <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-black/50 backdrop-blur-sm
                            px-2.5 py-1 rounded-full border border-red-500/30">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="text-red-400 text-xs font-semibold tracking-widest">LIVE</span>
            </div>
            {/* Face guide overlay */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-48 h-48 rounded-full border-2 border-dashed border-white/20" />
            </div>
          </div>

          <p className="text-center text-gray-500 text-xs tracking-wide">
            Align your face within the circle
          </p>

          {/* Controls */}
          <div className="flex gap-3">
            <button
              onClick={() => setIsMirrored((m) => !m)}
              className="btn-ghost text-sm px-4 py-2.5"
            >
              {isMirrored ? '⇄ Mirror ON' : '⇄ Mirror OFF'}
            </button>
            <button onClick={handleCapture} className="btn-primary flex-1 py-2.5 text-sm">
              📸 Capture
            </button>
            <button onClick={stopWebcam} className="btn-ghost text-sm px-4 py-2.5">
              ✕ Stop
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
