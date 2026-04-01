export default function PermissionPrompt({ error, onRetry }) {
  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-start gap-3 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20">
        <span className="text-red-400 text-xl">🚫</span>
        <div>
          <p className="text-red-300 font-semibold text-sm">Camera access required</p>
          <p className="text-red-400/80 text-xs mt-0.5">{error}</p>
        </div>
      </div>

      <ul className="space-y-2 px-4 py-3 rounded-xl glass text-xs text-gray-400">
        {[
          'Click the camera icon in your browser\'s address bar',
          'Select "Allow" for camera access',
          'Make sure no other app is using the camera',
          'Refresh the page and try again',
        ].map((tip) => (
          <li key={tip} className="flex items-center gap-2">
            <span className="text-indigo-400">›</span> {tip}
          </li>
        ))}
      </ul>

      <button onClick={onRetry} className="btn-primary w-full">Try Again</button>
    </div>
  );
}
