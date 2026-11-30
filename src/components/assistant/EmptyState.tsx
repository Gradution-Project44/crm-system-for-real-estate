const EXAMPLES = [
  "Summarize this month’s deals",
  "Show the properties report",
  "Analyze client notes",
  "Suggest a marketing plan",
];

interface IProps {
  onPick: (text: string) => void;
}

const EmptyState = ({ onPick }: IProps) => {
  return (
    <div className="flex flex-1 items-center justify-center overflow-y-auto p-6">
      <div className="max-w-xl text-center">
        <h1 className="mb-1.5 text-3xl font-semibold text-[#0B4F4A]">
          How can I help today?
        </h1>
        <p className="mb-5 text-sm text-[#6b7775]">
          Ask about your deals, properties and client notes. I only read your
          data and never change it.
        </p>
        <div className="grid grid-cols-2 gap-2.5">
          {EXAMPLES.map((example) => (
            <button
              key={example}
              type="button"
              onClick={() => onPick(example)}
              className="rounded-[10px] cursor-pointer border border-[#E4DED3] bg-white p-3 text-left text-sm font-medium transition-colors hover:border-[#C8793B] hover:bg-[#faeee0]"
            >
              {example}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EmptyState;
