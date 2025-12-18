export function LoadingSpinner() {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-green-800 via-red-700 to-yellow-600 flex items-center justify-center z-50">
      <div className="text-center">
        <div className="flex justify-center space-x-2 mb-4">
          <div className="w-4 h-4 bg-yellow-400 rounded-full animate-bounce"></div>
          <div className="w-4 h-4 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
          <div className="w-4 h-4 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        </div>
        <p className="text-white text-lg">Loading Ghana Countdown...</p>
      </div>
    </div>
  );
}