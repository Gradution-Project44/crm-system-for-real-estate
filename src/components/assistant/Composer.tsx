import { useState, type KeyboardEvent } from "react";
import { SendHorizontal } from "lucide-react";

interface IProps {
  onSend: (text: string) => void;
  disabled: boolean;
}

const Composer = ({ onSend, disabled }: IProps) => {
  const [text, setText] = useState("");

  const submit = () => {
    if (!text.trim() || disabled) return;
    onSend(text);
    setText("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    // Enter sends, Shift+Enter adds a new line
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <div className="shrink-0 border-t border-[#E4DED3] px-5 py-3">
      <div className="flex items-end gap-2.5">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          rows={1}
          dir="auto"
          placeholder="Ask about deals, properties or client notes…"
          className="field-sizing-content max-h-36 min-h-10 flex-1 resize-none rounded-[10px] border border-[#E4DED3] bg-[#F6F3EE] px-3 py-2 text-sm outline-none focus:border-[#0B4F4A] disabled:opacity-60"
        />
        <button
          type="button"
          onClick={submit}
          disabled={disabled || !text.trim()}
          aria-label="Send"
          className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#0B4F4A] text-white transition-colors hover:bg-[#0d5f59] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <SendHorizontal size={18} />
        </button>
      </div>
      <p className="mt-1.5 text-[11px] text-[#6b7775] pt-1.5">
        Enter to send · Shift+Enter for a new line · The assistant can’t change
        your data.
      </p>
    </div>
  );
};

export default Composer;
