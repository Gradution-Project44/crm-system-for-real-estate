import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import type { IChatMessage } from "@/interfaces";
import { Bot } from "lucide-react";

interface IProps {
  messages: IChatMessage[];
  pendingText: string | null;
  isSending: boolean;
  error: string | null;
  animatedId: number | null;
  onRetry: () => void;
}

const ERROR_TEXT: Record<string, string> = {
  rate_limit:
    "The assistant is busy right now (rate limit). Please wait a minute and try again.",
  model_error: "The assistant couldn’t answer this time. Please try again.",
};
const DEFAULT_ERROR = "Something went wrong. Please try again.";

const markdownComponents: Components = {
  h3: ({ children }) => (
    <h3 className="mb-1.5 text-sm font-semibold">{children}</h3>
  ),
  p: ({ children }) => <p className="my-1.5">{children}</p>,
  ul: ({ children }) => <ul className="my-1.5 list-disc ps-5">{children}</ul>,
  ol: ({ children }) => (
    <ol className="my-1.5 list-decimal ps-5">{children}</ol>
  ),
  table: ({ children }) => (
    <div className="my-2 overflow-x-auto">
      <table className="w-full border-collapse text-[13px]">{children}</table>
    </div>
  ),
  th: ({ children }) => (
    <th className="border border-[#E4DED3] bg-[#F1ECE3] px-2.5 py-1.5 text-left font-semibold">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="border border-[#E4DED3] px-2.5 py-1.5">{children}</td>
  ),
};

const TICK_MS = 30;
const MAX_TICKS = 120;

const TypewriterMarkdown = ({
  text,
  onTick,
}: {
  text: string;
  onTick: () => void;
}) => {
  const tokens = useMemo(() => text.match(/\S+\s*/g) ?? [], [text]);
  const step = Math.max(1, Math.ceil(tokens.length / MAX_TICKS));
  const [count, setCount] = useState(0);
  const done = count >= tokens.length;

  useEffect(() => {
    if (done) return;
    const timer = setTimeout(() => setCount((c) => c + step), TICK_MS);
    return () => clearTimeout(timer);
  }, [count, done, step]);

  useEffect(() => {
    onTick();
  }, [count, onTick]);

  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
      {tokens.slice(0, count).join("")}
    </ReactMarkdown>
  );
};

const UserBubble = ({ text }: { text: string }) => {
  return (
    <div className="flex justify-end">
      <div
        dir="auto"
        className="max-w-[min(720px,88%)] whitespace-pre-wrap wrap-break-word rounded-2xl rounded-br-sm bg-[#0B4F4A] px-3.5 py-2.5 text-white"
      >
        {text}
      </div>
    </div>
  );
};

const AssistantRow = ({
  children,
  danger = false,
}: {
  children: ReactNode;
  danger?: boolean;
}) => {
  return (
    <div className="flex gap-2.5">
      <div
        className={`mt-0.5 flex h-7.5 w-7.5 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white ${
          danger ? "bg-[#a23b36]" : "bg-[#0B4F4A]"
        }`}
      >
        {danger ? "!" : <Bot />}
      </div>
      <div
        className={`max-w-[min(720px,88%)] wrap-break-word rounded-2xl rounded-bl-sm border px-3.5 py-2.5 ${
          danger
            ? "border-[#a23b36] bg-[#fbeceb] text-[#a23b36]"
            : "border-[#E4DED3] bg-[#F6F3EE]"
        }`}
      >
        {children}
      </div>
    </div>
  );
};

const ChatWindow = ({
  messages,
  pendingText,
  isSending,
  error,
  animatedId,
  onRetry,
}: IProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    const el = containerRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, pendingText, isSending, error, scrollToBottom]);

  return (
    <div ref={containerRef} className="flex-1 overflow-y-auto px-5.5 py-5">
      <div className="flex flex-col gap-4">
        {messages.map((message) =>
          message.sender === "admin" ? (
            <UserBubble key={message.id} text={message.content} />
          ) : (
            <AssistantRow key={message.id}>
              {message.id === animatedId ? (
                <TypewriterMarkdown
                  text={message.content}
                  onTick={scrollToBottom}
                />
              ) : (
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={markdownComponents}
                >
                  {message.content}
                </ReactMarkdown>
              )}
            </AssistantRow>
          ),
        )}

        {pendingText && <UserBubble text={pendingText} />}

        {isSending && (
          <AssistantRow>
            <span className="inline-flex items-center gap-2 text-sm">
              <span className="inline-flex gap-1">
                <i className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#C8793B]" />
                <i className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#C8793B] [animation-delay:150ms]" />
                <i className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#C8793B] [animation-delay:300ms]" />
              </span>
              Thinking…
            </span>
          </AssistantRow>
        )}

        {error && (
          <AssistantRow danger>
            <p>{ERROR_TEXT[error] ?? DEFAULT_ERROR}</p>
            <button
              type="button"
              onClick={onRetry}
              className="mt-2 h-7.5 rounded-md cursor-pointer bg-[#a23b36] px-3 text-sm font-semibold text-[#fbeceb]"
            >
              Retry
            </button>
          </AssistantRow>
        )}
      </div>
    </div>
  );
};

export default ChatWindow;
