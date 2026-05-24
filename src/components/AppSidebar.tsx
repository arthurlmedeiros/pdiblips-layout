import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  GitBranch,
  Target,
  ClipboardCheck,
  Database,
  DollarSign,
  Settings,
  Users,
  Award,
  Zap,
  LogOut,
  Menu,
  X,
  ScrollText,
} from "lucide-react";
import { cn } from "@core/lib/utils";
import { useAuth } from "@core/contexts/AuthContext";
import { useState, useEffect } from "react";
import { useIsMobile } from "@core/hooks/use-mobile";

const allNavigation = [
  { name: "Dashboard", href: "/app", icon: LayoutDashboard },
  { name: "Score", href: "/app/score", icon: Award },
  { name: "Organograma", href: "/app/organograma", icon: GitBranch },
  { name: "PDI", href: "/app/pdi", icon: Target },
  { name: "Testes", href: "/app/testes", icon: ClipboardCheck },
  { name: "Salários", href: "/app/salarios", icon: DollarSign, roles: ["admin_geral", "admin_ceo"] as const },
  { name: "Benefícios", href: "/app/beneficios", icon: Database },
  { name: "Usuários", href: "/app/usuarios", icon: Users, roles: ["admin_geral"] as const },
  { name: "Logs", href: "/app/logs", icon: ScrollText, roles: ["admin_geral"] as const },
  { name: "Customização", href: "/app/customizacao", icon: Settings, roles: ["admin_geral"] as const },
];

const AppSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { signOut, hasRole } = useAuth();
  const isMobile = useIsMobile();
  const [open, setOpen] = useState(false);

  // Close sidebar on route change (mobile)
  useEffect(() => {
    if (isMobile) setOpen(false);
  }, [location.pathname, isMobile]);

  const navigation = allNavigation.filter((item) => {
    if (!item.roles) return true;
    return item.roles.some((r) => hasRole(r));
  });

  const handleSignOut = async () => {
    await signOut();
    navigate("/login");
  };

  const sidebarContent = (
    <>
      <div className="p-6 flex items-center gap-3 justify-between">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-sidebar-primary flex items-center justify-center">
            <Zap className="h-5 w-5 text-sidebar-primary-foreground" />
          </div>
          <span className="font-display font-bold text-lg text-sidebar-foreground">
            PDI Platform
          </span>
        </div>
        {isMobile && (
          <button onClick={() => setOpen(false)} className="text-sidebar-foreground/70 hover:text-sidebar-foreground">
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        {navigation.map((item) => {
          const isActive =
            item.href === "/app"
              ? location.pathname === "/app"
              : location.pathname.startsWith(item.href);

          return (
            <Link
              key={item.name}
              to={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-primary"
                  : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/50"
              )}
            >
              <item.icon className="h-5 w-5 shrink-0" />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-sidebar-border">
        <button
          onClick={handleSignOut}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/50 transition-colors w-full"
        >
          <LogOut className="h-5 w-5 shrink-0" />
          Sair
        </button>
      </div>
    </>
  );

  // Mobile: overlay drawer
  if (isMobile) {
    return (
      <>
        {/* Hamburger button */}
        <button
          onClick={() => setOpen(true)}
          className="fixed top-4 left-4 z-50 h-10 w-10 rounded-lg bg-sidebar flex items-center justify-center shadow-lg"
          aria-label="Abrir menu"
        >
          <Menu className="h-5 w-5 text-sidebar-foreground" />
        </button>

        {/* Overlay */}
        {open && (
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setOpen(false)}
          />
        )}

        {/* Drawer */}
        <aside
          className={cn(
            "fixed left-0 top-0 bottom-0 w-64 bg-sidebar flex flex-col z-50 transition-transform duration-200",
            open ? "translate-x-0" : "-translate-x-full"
          )}
        >
          {sidebarContent}
        </aside>
      </>
    );
  }

  // Desktop: fixed sidebar
  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 bg-sidebar flex flex-col z-40">
      {sidebarContent}
    </aside>
  );
};

export default AppSidebar;
