# Layout — PDI Blips

## Visão Geral

Módulo de layout do app. Define a estrutura visual de todas as páginas autenticadas: sidebar com navegação por role, header com informações do usuário, rota protegida e estilos globais.

---

## Arquivos

| Arquivo | Descrição |
|---------|-----------|
| `src/layouts/AppLayout.tsx` | Layout wrapper — compõe sidebar + header + `<Outlet />`. Rastreia navegação: `logAcesso('page_view', pathname)` na troca de rota (via `@core/lib/activityLog`). |
| `src/layouts/AppSidebar.tsx` | Sidebar com itens de navegação filtrados por role |
| `src/layouts/AppHeader.tsx` | Header com nome do usuário, avatar e botão de logout |
| `src/layouts/NavLink.tsx` | Componente de link de navegação com estado ativo |
| `src/layouts/ProtectedRoute.tsx` | Guard de rota — redireciona para `/login` se não autenticado |
| `src/index.css` | Estilos globais + variáveis CSS HSL (tema claro/escuro) |
| `src/App.css` | Estilos de reset e base da aplicação |
| `tailwind.config.ts` | Configuração Tailwind — tema, fontes, variáveis CSS |

---

## Contexto Técnico

### Sidebar com Role-Based Visibility

Os itens do sidebar são filtrados com base no array `roles` do `AuthContext`:

```ts
const navItems = [
  { path: '/app', label: 'Dashboard', icon: LayoutDashboard, roles: [] }, // todos
  { path: '/app/organograma', label: 'Organograma', icon: Users, roles: [] },
  { path: '/app/pdi', label: 'PDI', icon: Target, roles: [] },
  { path: '/app/testes', label: 'Testes', icon: ClipboardList, roles: [] },
  { path: '/app/salarios', label: 'Salários', icon: DollarSign, roles: ['admin_geral', 'admin_ceo'] },
  { path: '/app/beneficios', label: 'Benefícios', icon: Gift, roles: [] },
  { path: '/app/usuarios', label: 'Usuários', icon: UserCog, roles: ['admin_geral'] },
  { path: '/app/logs', label: 'Logs', icon: ScrollText, roles: ['admin_geral'] },
  { path: '/app/customizacao', label: 'Customização', icon: Palette, roles: ['admin_geral'] },
]

// Filtro: roles: [] = todos; roles: [...] = apenas esses roles
const visibleItems = navItems.filter(
  item => item.roles.length === 0 || item.roles.some(r => userRoles.includes(r))
)
```

### ProtectedRoute

```tsx
// Redireciona para /login se user === null após loading terminar
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth()
  if (loading) return <LoadingSpinner />
  if (!user) return <Navigate to="/login" replace />
  return children
}
```

O destino de redirect é **sempre `/login`** — não alterar sem atualizar todas as instâncias.

### CSS Variables (HSL sem wrapper)

O projeto usa variáveis CSS HSL **sem a função `hsl()`** para permitir uso com opacidade no Tailwind:

```css
/* index.css */
:root {
  --background: 0 0% 100%;      /* HSL values, sem hsl() */
  --foreground: 222.2 84% 4.9%;
  --primary: 221.2 83.2% 53.3%;
}
```

```ts
// tailwind.config.ts
colors: {
  background: 'hsl(var(--background))',  // Tailwind adiciona hsl()
  primary: 'hsl(var(--primary) / <alpha-value>)',  // permite opacity
}
```

Nunca usar `hsl(var(--primary))` diretamente no CSS — deixar o Tailwind fazer o wrapping.

### Fonte

Fonte global: **Poppins** (Google Fonts), definida em `index.css` e `tailwind.config.ts`.

---

## Imports

```ts
import AppLayout from '@layout/layouts/AppLayout'
import ProtectedRoute from '@layout/layouts/ProtectedRoute'
```

---

## Restrições

1. **`ProtectedRoute` redireciona para `/login`** — não alterar o destino de redirect
2. **CSS vars HSL sem `hsl()`** — manter o padrão para compatibilidade com opacidade no Tailwind
3. **Sidebar items**: ao adicionar nova rota, adicionar o item correspondente no sidebar com roles adequados
4. **Sem lógica de negócio no layout** — AppLayout, AppSidebar e AppHeader são puramente apresentacionais

---

## Modo Standalone vs Delegado

**Standalone**: clonar para trabalhar no layout, sidebar e estilos globais de forma isolada. Permite ajustar a estrutura visual sem precisar de dados reais.

**Delegado**: o orquestrador injeta este módulo ao coordenar tarefas que envolvam navegação, roles de visibilidade ou customização de tema junto com o módulo de customização.
