export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center gap-3 py-12">
      <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />

      <p className="text-gray-500 text-sm">
        Summarizing your PDF...
      </p>
    </div>
  );
}