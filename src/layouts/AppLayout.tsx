import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import AppSidebar from "@layout/components/AppSidebar";
import AppHeader from "@layout/components/AppHeader";
import { useAuth } from "@core/contexts/AuthContext";
import { supabase } from "@core/integrations/supabase/client";
import { useCustomTheme } from "@customizacao/hooks/useCustomTheme";
import { useIsMobile } from "@core/hooks/use-mobile";
import { logAcesso } from "@core/lib/activityLog";

const AppLayout = () => {
  const { user } = useAuth();
  const checkedRef = useRef(false);
  const isMobile = useIsMobile();
  const location = useLocation();
  const lastPathRef = useRef<string | null>(null);
  useCustomTheme();

  useEffect(() => {
    if (user && !checkedRef.current) {
      checkedRef.current = true;
      supabase.functions.invoke("pdi-check-overdue").catch(() => {});
    }
    if (!user) {
      checkedRef.current = false;
    }
  }, [user]);

  // Rastreia navegação (page_view) — só quando autenticado e a rota muda de fato.
  useEffect(() => {
    if (!user) return;
    if (lastPathRef.current === location.pathname) return;
    lastPathRef.current = location.pathname;
    logAcesso("page_view", location.pathname);
  }, [user, location.pathname]);

  return (
    <div className="min-h-screen bg-background">
      <AppSidebar />
      <div className={isMobile ? "ml-0" : "ml-64"}>
        <AppHeader />
        <main className={isMobile ? "p-4 pt-16" : "p-6"}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
