import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAuth } from "@core/contexts/AuthContext";
import NotificacoesPopover from "@pdi/components/pdi/NotificacoesPopover";

const AppHeader = () => {
  const { profile, roles } = useAuth();

  const initials = profile?.nome
    ? profile.nome.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
    : "U";

  const roleLabel = roles.length > 0 ? roles[0].replace("_", " ") : "—";

  return (
    <header className="h-16 border-b border-border bg-card flex items-center justify-between px-6">
      <div />
      <div className="flex items-center gap-4">
        <NotificacoesPopover />
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-primary text-primary-foreground font-display font-bold text-xs">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="hidden md:block">
            <p className="text-sm font-medium text-foreground leading-none">
              {profile?.nome ?? "Usuário"}
            </p>
            <p className="text-xs text-muted-foreground">{roleLabel}</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
