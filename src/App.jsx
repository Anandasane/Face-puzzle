import { useState, useRef } from 'react';
import WebcamCapture from './components/WebcamCapture';
import FaceDetector from './components/FaceDetector';
import PuzzlePage from './pages/PuzzlePage';
import { APP_PHASES } from './utils/constants';

const STEPS = [
  { key: APP_PHASES.CAPTURE, label: 'Capture', icon: '📷' },
  { key: APP_PHASES.DETECT,  label: 'Detect',  icon: '🔍' },
  { key: APP_PHASES.PUZZLE,  label: 'Puzzle',  icon: '🧩' },
];

function Stepper({ currentPhase }) {
  const currentIndex = STEPS.findIndex((s) => s.key === currentPhase);
  return (
    <div className="flex items-center justify-center gap-2 mb-10">
      {STEPS.map((step, i) => {
        const done    = i < currentIndex;
        const active  = i === currentIndex;
        return (
          <div key={step.key} className="flex items-center gap-2">
            <div className="flex flex-col items-center gap-1">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold
                  transition-all duration-500
                  ${active  ? 'bg-indigo-500 text-white scale-110 animate-pulse-ring' : ''}
                  ${done    ? 'bg-green-500 text-white' : ''}
                  ${!active && !done ? 'bg-white/10 text-gray-500 border border-white/10' : ''}
                `}
              >
                {done ? '✓' : step.icon}
              </div>
              <span className={`text-xs font-medium transition-colors duration-300
                ${active ? 'text-indigo-300' : done ? 'text-green-400' : 'text-gray-600'}`}>
                {step.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`w-12 h-px mb-5 transition-all duration-700
                ${i < currentIndex ? 'bg-green-400' : 'bg-white/10'}`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function App() {
  const [phase, setPhase]               = useState(APP_PHASES.CAPTURE);
  const [capturedImage, setCapturedImage] = useState(null);
  const [faceData, setFaceData]         = useState(null);
  const [visible, setVisible]           = useState(true);
  const timerRef                        = useRef(null);

  const transitionTo = (nextPhase, stateFn) => {
    clearTimeout(timerRef.current);
    setVisible(false);
    timerRef.current = setTimeout(() => {
      stateFn();
      setPhase(nextPhase);
      setVisible(true);
    }, 260);
  };

  const handleCapture       = (img)  => transitionTo(APP_PHASES.DETECT,  () => setCapturedImage(img));
  const handleDetectSuccess = (data) => transitionTo(APP_PHASES.PUZZLE,  () => setFaceData(data));
  const handleRetake        = ()     => transitionTo(APP_PHASES.CAPTURE, () => { setCapturedImage(null); setFaceData(null); });

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#080b14] text-white">

      {/* Animated gradient background */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: 'linear-gradient(135deg, #0f0c29, #1a1040, #0d1b4b, #0f0c29)',
          backgroundSize: '400% 400%',
          animation: 'gradientShift 12s ease infinite',
        }}
      />

      {/* Floating orbs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-20 blur-3xl animate-float"
        style={{ background: 'radial-gradient(circle, #6366f1, transparent 70%)' }} />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full opacity-15 blur-3xl animate-float"
        style={{ background: 'radial-gradient(circle, #8b5cf6, transparent 70%)', animationDelay: '3s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full opacity-10 blur-3xl animate-float"
        style={{ background: 'radial-gradient(circle, #3b82f6, transparent 70%)', animationDelay: '1.5s' }} />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-start py-10 px-4">

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black tracking-tight shimmer-text">Face Puzzle</h1>
          <p className="text-gray-500 text-sm mt-1 tracking-wide">Turn your face into a sliding puzzle</p>
        </div>

        <Stepper currentPhase={phase} />

        {/* Phase content */}
        <div
          className="w-full max-w-2xl"
          style={{
            opacity:    visible ? 1 : 0,
            transform:  visible ? 'translateY(0)' : 'translateY(14px)',
            transition: 'opacity 260ms ease, transform 260ms ease',
          }}
        >
          {phase === APP_PHASES.CAPTURE && <WebcamCapture onCapture={handleCapture} />}

          {phase === APP_PHASES.DETECT && capturedImage && (
            <FaceDetector
              capturedImage={capturedImage}
              onSuccess={handleDetectSuccess}
              onRetake={handleRetake}
            />
          )}

          {phase === APP_PHASES.PUZZLE && faceData && (
            <PuzzlePage imageUrl={faceData.croppedImage} onRetake={handleRetake} />
          )}
        </div>
      </div>
    </div>
  );
}
