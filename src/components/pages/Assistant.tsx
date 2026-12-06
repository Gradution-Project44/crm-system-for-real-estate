import { useChat } from "@/hooks/useChat";
import ConversationList from "@/components/assistant/ConversationList";
import ChatWindow from "@/components/assistant/ChatWindow";
import EmptyState from "@/components/assistant/EmptyState";
import Composer from "@/components/assistant/Composer";

const Assistant = () => {
  const chat = useChat();

  const selected = chat.conversations.find((c) => c.id === chat.selectedId);
  const showEmptyState =
    chat.messages.length === 0 && chat.pendingText === null;

  return (
    <div className="flex h-[calc(100vh-8rem)] min-h-105 gap-4">
      <ConversationList
        conversations={chat.conversations}
        selectedId={chat.selectedId}
        onSelect={chat.selectConversation}
        onNew={chat.newChat}
        onDelete={chat.deleteConversation}
      />

      <section className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-[#E4DED3] bg-white">
        <div className="flex h-13 shrink-0 items-center gap-2.5 border-b border-[#E4DED3] px-5">
          <h2 dir="auto" className="flex-1 truncate text-[15px] font-semibold">
            {selected?.title ?? "New chat"}
          </h2>
          <span className="rounded-full border border-[#E4DED3] px-2.5 py-0.5 text-[11px] text-[#6b7775]">
            Read-only assistant
          </span>
        </div>

        {showEmptyState ? (
          <EmptyState onPick={(text) => chat.sendMessage(text)} />
        ) : (
          <ChatWindow
            messages={chat.messages}
            pendingText={chat.pendingText}
            isSending={chat.isSending}
            error={chat.error}
            animatedId={chat.animatedId}
            onRetry={chat.retry}
          />
        )}

        <Composer
          onSend={(text) => chat.sendMessage(text)}
          disabled={chat.isSending}
        />
      </section>
    </div>
  );
};

export default Assistant;
