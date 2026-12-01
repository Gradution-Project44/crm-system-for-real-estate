import { FunctionsHttpError } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabaseClient";
import type { IChatMessage, IConversation } from "@/interfaces";

// An error that carries the code returned by the Edge Function
// (for example "rate_limit", "model_error", "unauthorized")
export class ChatApiError extends Error {
  code: string;
  constructor(code: string) {
    super(code);
    this.code = code;
  }
}

export const getConversations = async (): Promise<IConversation[]> => {
  const { data, error } = await supabase
    .from("Conversations")
    .select("*")
    .order("updated_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
};

export const getMessages = async (
  conversationId: number,
): Promise<IChatMessage[]> => {
  const { data, error } = await supabase
    .from("Messages")
    .select("*")
    .eq("conversation_id", conversationId)
    .order("id");
  if (error) throw error;
  return (data ?? []) as IChatMessage[];
};

// The messages are deleted automatically (ON DELETE CASCADE)
export const removeConversation = async (id: number): Promise<void> => {
  const { error } = await supabase.from("Conversations").delete().eq("id", id);
  if (error) throw error;
};

export const sendChatMessage = async (
  message: string,
  conversationId: number | null,
): Promise<{ conversation_id: number; reply: string }> => {
  const { data, error } = await supabase.functions.invoke("chatbot", {
    body: { message, conversation_id: conversationId },
  });

  if (error) {
    let code = "server_error";
    if (error instanceof FunctionsHttpError) {
      try {
        const body = await error.context.json(); // { error: "rate_limit" }
        code = body?.error ?? code;
      } catch {
        // the response was not JSON: keep "server_error"
      }
    }
    throw new ChatApiError(code);
  }

  return data;
};
