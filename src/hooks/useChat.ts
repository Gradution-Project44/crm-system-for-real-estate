import { useEffect, useState } from "react";
import type { IChatMessage, IConversation } from "@/interfaces";
import {
  ChatApiError,
  getConversations,
  getMessages,
  removeConversation,
  sendChatMessage,
} from "@/api/chatbot";

export function useChat() {
  const [conversations, setConversations] = useState<IConversation[]>([]);
  const [messages, setMessages] = useState<IChatMessage[]>([]); // messages of the selected conversation
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [pendingText, setPendingText] = useState<string | null>(null); // the message being sent
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null); // an error code such as "rate_limit"

  // Load the conversation list once, when the page opens
  useEffect(() => {
    let cancelled = false;
    getConversations()
      .then((data) => {
        if (!cancelled) setConversations(data);
      })
      .catch(console.error);
    return () => {
      cancelled = true;
    };
  }, []);

  const resetStatus = () => {
    setPendingText(null);
    setError(null);
  };

  const selectConversation = async (id: number) => {
    setSelectedId(id);
    resetStatus();
    try {
      setMessages(await getMessages(id));
    } catch (e) {
      console.error(e);
      setMessages([]);
    }
  };

  const newChat = () => {
    setSelectedId(null);
    setMessages([]);
    resetStatus();
  };

  const deleteConversation = async (id: number) => {
    try {
      await removeConversation(id);
      setConversations((prev) => prev.filter((c) => c.id !== id));
      if (selectedId === id) newChat();
    } catch (e) {
      console.error(e);
    }
  };

  const sendMessage = async (text: string) => {
    const clean = text.trim();
    if (!clean || isSending) return;

    setPendingText(clean);
    setError(null);
    setIsSending(true);

    try {
      const { conversation_id } = await sendChatMessage(clean, selectedId);
      setSelectedId(conversation_id);

      // The function already saved both messages: read them back from the database
      try {
        const [freshMessages, freshConversations] = await Promise.all([
          getMessages(conversation_id),
          getConversations(),
        ]);
        setMessages(freshMessages);
        setConversations(freshConversations);
      } catch (refreshError) {
        console.error(refreshError);
      }
      setPendingText(null);
    } catch (e) {
      // pendingText stays, so the message is still visible and Retry can send it again
      setError(e instanceof ChatApiError ? e.code : "server_error");
    } finally {
      setIsSending(false);
    }
  };

  const retry = async () => {
    if (pendingText) await sendMessage(pendingText);
  };

  return {
    conversations,
    messages,
    selectedId,
    pendingText,
    isSending,
    error,
    selectConversation,
    newChat,
    deleteConversation,
    sendMessage,
    retry,
  };
}
