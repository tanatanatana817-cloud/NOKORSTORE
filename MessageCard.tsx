import { Bot, User } from "lucide-react";

interface MessageCardProps {
  fromName: string | null;
  fromUsername: string | null;
  text: string | null;
  aiResponse: string | null;
  responded: boolean;
  createdAt: string;
}

const MessageCard = ({ fromName, fromUsername, text, aiResponse, responded, createdAt }: MessageCardProps) => {
  const time = new Date(createdAt).toLocaleString();

  return (
    <div className="rounded-lg border bg-card p-4 animate-slide-up space-y-3">
      {/* User message */}
      <div className="flex gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-telegram/10">
          <User className="h-4 w-4 text-telegram" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-2">
            <span className="font-medium text-sm text-foreground">
              {fromName || "Unknown"}
            </span>
            {fromUsername && (
              <span className="text-xs text-muted-foreground">@{fromUsername}</span>
            )}
            <span className="ml-auto text-xs text-muted-foreground">{time}</span>
          </div>
          <p className="mt-1 text-sm text-foreground/80">{text || "(no text)"}</p>
        </div>
      </div>

      {/* AI response */}
      {responded && aiResponse && (
        <div className="flex gap-3 pl-2 border-l-2 border-primary/30 ml-4">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
            <Bot className="h-4 w-4 text-primary" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="font-medium text-sm text-primary">AI Bot</span>
            <p className="mt-1 text-sm text-foreground/80">{aiResponse}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default MessageCard;
