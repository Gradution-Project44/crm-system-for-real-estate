import { Plus, X } from "lucide-react";
import type { IConversation } from "@/interfaces";

interface IProps {
  conversations: IConversation[];
  selectedId: number | null;
  onSelect: (id: number) => void;
  onNew: () => void;
  onDelete: (id: number) => void;
}

const dayLabel = (iso: string) => {
  const days = Math.floor(
    (Date.now() - new Date(iso).getTime()) / (24 * 60 * 60 * 1000),
  );
  if (days < 1) return "Today";
  if (days === 1) return "Yesterday";
  return `${days} days ago`;
};

const ConversationList = ({
  conversations,
  selectedId,
  onSelect,
  onNew,
  onDelete,
}: IProps) => {
  return (
    <aside className="flex w-69 shrink-0 flex-col overflow-hidden rounded-xl border border-[#E4DED3] bg-white">
      <div className="flex flex-col gap-2.5 border-b border-[#E4DED3] p-3.5">
        <h2 className="text-[15px] font-semibold">Conversations</h2>
        <button
          type="button"
          onClick={onNew}
          className="flex cursor-pointer h-9 items-center justify-center gap-1.5 rounded-lg bg-[#0B4F4A] text-sm font-semibold text-white transition-colors hover:bg-[#0d5f59]"
        >
          <Plus size={16} /> New chat
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        {conversations.length === 0 && (
          <p className="p-3 text-xs text-[#6b7775]">No conversations yet.</p>
        )}
        {conversations.map((conversation) => {
          const active = conversation.id === selectedId;
          return (
            <div
              key={conversation.id}
              role="button"
              tabIndex={0}
              onClick={() => onSelect(conversation.id)}
              onKeyDown={(e) => e.key === "Enter" && onSelect(conversation.id)}
              className={`group flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 transition-colors hover:bg-[#F1ECE3] ${
                active
                  ? "bg-[#F1ECE3] font-semibold shadow-[inset_3px_0_0_#C8793B]"
                  : ""
              }`}
            >
              <div className="min-w-0 flex-1">
                <span dir="auto" className="block truncate text-sm">
                  {conversation.title}
                </span>
                <span className="text-[11px] font-normal text-[#6b7775]">
                  {dayLabel(conversation.updated_at)}
                </span>
              </div>
              <button
                type="button"
                aria-label="Delete chat"
                onClick={(e) => {
                  e.stopPropagation(); // do not open the conversation when deleting it
                  onDelete(conversation.id);
                }}
                className="flex h-6.5 w-6.5 items-center justify-center rounded-md text-[#6b7775] opacity-0 transition-opacity hover:bg-[#fbeceb] hover:text-[#a23b36] group-hover:opacity-100"
              >
                <X size={15} />
              </button>
            </div>
          );
        })}
      </div>
    </aside>
  );
};

export default ConversationList;
