import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Bot, MessageCircle, Users, Zap } from "lucide-react";
import MessageCard from "@/components/MessageCard";
import StatsCard from "@/components/StatsCard";

interface TelegramMessage {
  update_id: number;
  chat_id: number;
  from_username: string | null;
  from_first_name: string | null;
  text: string | null;
  ai_response: string | null;
  responded: boolean;
  created_at: string;
}

const Index = () => {
  const [messages, setMessages] = useState<TelegramMessage[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMessages = async () => {
    const { data, error } = await supabase
      .from("telegram_messages")
      .select("update_id, chat_id, from_username, from_first_name, text, ai_response, responded, created_at")
      .order("created_at", { ascending: false })
      .limit(50);

    if (!error && data) {
      setMessages(data);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchMessages();

    const channel = supabase
      .channel("telegram_messages_realtime")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "telegram_messages" },
        (payload) => {
          setMessages((prev) => [payload.new as TelegramMessage, ...prev].slice(0, 50));
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const uniqueChats = new Set(messages.map((m) => m.chat_id)).size;
  const respondedCount = messages.filter((m) => m.responded).length;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto flex items-center gap-3 px-4 py-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-telegram">
            <Bot className="h-5 w-5 text-telegram-foreground" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-foreground">Telegram AI Bot</h1>
            <p className="text-xs text-muted-foreground">Powered by Lovable AI</p>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-success" />
            </span>
            <span className="text-xs text-muted-foreground">Active</span>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatsCard icon={MessageCircle} label="Total Messages" value={messages.length} accent />
          <StatsCard icon={Users} label="Unique Chats" value={uniqueChats} />
          <StatsCard icon={Zap} label="AI Replies" value={respondedCount} accent />
          <StatsCard icon={Bot} label="Response Rate" value={messages.length ? `${Math.round((respondedCount / messages.length) * 100)}%` : "—"} />
        </div>

        {/* Messages */}
        <div>
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            Recent Conversations
          </h2>
          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-24 rounded-lg bg-muted animate-pulse" />
              ))}
            </div>
          ) : messages.length === 0 ? (
            <div className="rounded-lg border bg-card p-12 text-center">
              <Bot className="mx-auto h-12 w-12 text-muted-foreground/40" />
              <p className="mt-3 text-sm text-muted-foreground">
                No messages yet. Send a message to your bot on Telegram!
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {messages.map((msg) => (
                <MessageCard
                  key={msg.update_id}
                  fromName={msg.from_first_name}
                  fromUsername={msg.from_username}
                  text={msg.text}
                  aiResponse={msg.ai_response}
                  responded={msg.responded}
                  createdAt={msg.created_at}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Index;
