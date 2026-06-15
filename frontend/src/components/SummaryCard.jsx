export default function SummaryCard({ result }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-800">
          Summary
        </h2>

        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
          {result.model_used}
        </span>
      </div>

      <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
        {result.summary}
      </p>

      <div className="grid grid-cols-3 gap-3 pt-3 border-t border-gray-100 text-center">
        <div>
          <p className="text-xl font-bold text-blue-600">
            {result.page_count}
          </p>

          <p className="text-xs text-gray-400">
            pages
          </p>
        </div>

        <div>
          <p className="text-xl font-bold text-blue-600">
            {result.word_count.toLocaleString()}
          </p>

          <p className="text-xs text-gray-400">
            words
          </p>
        </div>

        <div>
          <p className="text-xl font-bold text-blue-600">
            {result.chunks_processed}
          </p>

          <p className="text-xs text-gray-400">
            chunks
          </p>
        </div>
      </div>

      <p className="text-xs text-gray-400 text-right">
        📄 {result.filename}
      </p>
    </div>
  );
}