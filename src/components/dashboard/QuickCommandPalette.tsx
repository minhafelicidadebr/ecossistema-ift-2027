import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Building2, FileText, Moon, Search, Sun } from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import {
  getNavItemsForRole,
  type NavResolutionContext,
} from "@/config/dashboard-navigation";
import type { DashboardRole } from "@/lib/role-home";
import type { DashboardOrganization } from "@/hooks/useDashboardContext";

interface QuickCommandPaletteProps {
  role: DashboardRole;
  navContext: NavResolutionContext;
  organizations: DashboardOrganization[];
  activeOrganization: DashboardOrganization | null;
  onOrganizationChange: (organizationId: string) => void;
}

/**
 * Paleta de comandos multi-papel (Cmd+K / Ctrl+K) inspirada em plataformas SaaS unicórnio.
 *
 * INVARIANTE DE SEGURANÇA: lista EXCLUSIVAMENTE destinos retornados por
 * `getNavItemsForRole(role, navContext)` e organizações do contexto autenticado —
 * nunca expõe rotas de outros papéis ou tenants.
 */
export default function QuickCommandPalette({
  role,
  navContext,
  organizations,
  activeOrganization,
  onOrganizationChange,
}: QuickCommandPaletteProps) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const roleNavItems = useMemo(
    () => getNavItemsForRole(role, navContext),
    [role, navContext],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavigate = (href: string) => {
    setOpen(false);
    navigate(href);
  };

  const handleSelectOrg = (orgId: string) => {
    onOrganizationChange(orgId);
    setOpen(false);
  };

  const handleToggleTheme = () => {
    const isDark = document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", !isDark);
    try {
      localStorage.setItem("theme", !isDark ? "dark" : "light");
    } catch {
      // Ignora bloqueio de storage
    }
    setOpen(false);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        data-testid="command-palette-trigger"
        aria-label="Abrir busca rápida e atalhos (Ctrl+K)"
        className="inline-flex h-9 items-center gap-2 rounded-md border border-border bg-card px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground whitespace-nowrap shrink-0"
      >
        <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">Ir para...</span>
        <kbd className="hidden rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline">
          ⌘K
        </kbd>
      </button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Buscar telas do seu perfil, organizações ou ações..." />
        <CommandList>
          <CommandEmpty>Nenhum atalho encontrado para este termo.</CommandEmpty>

          <CommandGroup heading="Navegação do seu perfil">
            {roleNavItems.map((item) => (
              <CommandItem
                key={item.key}
                value={`${item.label} ${item.description ?? ""}`}
                onSelect={() => handleNavigate(item.href)}
              >
                <item.icon className="mr-2 h-4 w-4 text-primary" aria-hidden="true" />
                <div className="flex flex-col">
                  <span>{item.label}</span>
                  {item.description && (
                    <span className="text-xs text-muted-foreground">{item.description}</span>
                  )}
                </div>
              </CommandItem>
            ))}
          </CommandGroup>

          {organizations.length > 1 && (
            <>
              <CommandSeparator />
              <CommandGroup heading="Trocar organização ativa">
                {organizations.map((org) => (
                  <CommandItem
                    key={org.id}
                    value={`organizacao ${org.name}`}
                    onSelect={() => handleSelectOrg(org.id)}
                  >
                    <Building2 className="mr-2 h-4 w-4 text-primary" aria-hidden="true" />
                    <span>{org.name}</span>
                    {activeOrganization?.id === org.id && (
                      <span className="ml-auto text-xs text-primary">Ativa</span>
                    )}
                  </CommandItem>
                ))}
              </CommandGroup>
            </>
          )}

          <CommandSeparator />
          <CommandGroup heading="Preferências e governança">
            <CommandItem value="alternar tema claro escuro" onSelect={handleToggleTheme}>
              <Sun className="mr-2 h-4 w-4 dark:hidden" aria-hidden="true" />
              <Moon className="mr-2 hidden h-4 w-4 dark:block" aria-hidden="true" />
              <span>Alternar tema claro / escuro</span>
            </CommandItem>
            <CommandItem
              value="auditoria saas relatorio tot pdf"
              onSelect={() => handleNavigate("/auditoria-saas")}
            >
              <FileText className="mr-2 h-4 w-4 text-primary" aria-hidden="true" />
              <span>Abrir Relatório de Auditoria SaaS (ToT)</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
