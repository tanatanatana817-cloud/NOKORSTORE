import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  accent?: boolean;
}

const StatsCard = ({ icon: Icon, label, value, accent }: StatsCardProps) => (
  <div className="rounded-lg border bg-card p-4 flex items-center gap-4 animate-fade-in">
    <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${accent ? "bg-primary/10" : "bg-muted"}`}>
      <Icon className={`h-5 w-5 ${accent ? "text-primary" : "text-muted-foreground"}`} />
    </div>
    <div>
      <p className="text-2xl font-bold text-foreground">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  </div>
);

export default StatsCard;
