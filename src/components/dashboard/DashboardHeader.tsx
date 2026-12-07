// UX-1 + Luz Solar Acolhedora — Cabeçalho unificado do shell dos dashboards.
//
// Preserva todos os contratos de primeira viewport: papel atual, ContextSwitcher
// renderizado UMA única vez, busca rápida por papel (Cmd+K), alternância fluida
// entre os dois programas unificados, tema solar/crepuscular e frescor tabular.

import { Link, useInRouterContext } from "react-router-dom";
import { Compass, GraduationCap } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import ContextSwitcher from "./ContextSwitcher";
import QuickCommandPalette from "./QuickCommandPalette";
import PWAInstallButton from "@/components/pwa/PWAInstallButton";
import DarkModeToggle from "@/components/DarkModeToggle";
import { formatFreshness } from "@/lib/dashboard-format";
import { DASHBOARD_ROLE_LABEL, type DashboardRole } from "@/lib/role-home";
import type { NavResolutionContext } from "@/config/dashboard-navigation";
import type { DashboardOrganization } from "@/hooks/useDashboardContext";
import { cn } from "@/lib/utils";

interface DashboardHeaderProps {
    role: DashboardRole;
    navContext?: NavResolutionContext;
    title: string;
    /** Uma linha de contexto: o que esta tela responde. */
    subtitle?: string;
    organizations: DashboardOrganization[];
    activeOrganization: DashboardOrganization | null;
    onOrganizationChange: (organizationId: string) => void;
    updatedAt?: string | null;
    /** Ação primária da tela (contrato §3, item 5). */
    action?: React.ReactNode;
    className?: string;
}

export default function DashboardHeader({
    role,
    navContext,
    title,
    subtitle,
    organizations,
    activeOrganization,
    onOrganizationChange,
    updatedAt,
    action,
    className,
}: DashboardHeaderProps) {
    const inRouter = useInRouterContext();
    const courseTarget =
        role === "educator" || role === "school_admin" || role === "org_admin" || role === "platform_admin"
            ? "/ciencia-da-felicidade/docente"
            : "/ciencia-da-felicidade/painel";

    const switcherLinkClass =
        "inline-flex min-h-[32px] items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold text-muted-foreground hover:bg-card hover:text-foreground transition-colors whitespace-nowrap";

    return (
        <header
            className={cn(
                "sticky top-0 z-30 border-b border-border/80 bg-background/95 backdrop-blur-md safe-top",
                className,
            )}
            data-testid="dashboard-header"
        >
            <div className="flex items-center gap-2 px-3 py-2.5 sm:px-5">
                {/* Abre a navegação completa em mobile/tablet (drawer do primitivo). */}
                <SidebarTrigger className="h-11 w-11 shrink-0 md:hidden" />

                <div className="min-w-0 flex-1">
                    <p className="truncate font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
                        {DASHBOARD_ROLE_LABEL[role]}
                    </p>
                    <h1 className="truncate font-editorial text-lg font-semibold leading-tight tracking-tight sm:text-xl">
                        {title}
                    </h1>
                </div>

                {/* Ponte rápida entre os 2 programas unificados (desktop) */}
                <nav
                    aria-label="Alternar programa"
                    className="hidden xl:flex items-center gap-1 rounded-xl border border-border bg-muted/60 p-1"
                >
                    {inRouter ? (
                        <>
                            <Link to="/" className={switcherLinkClass}>
                                <Compass className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                                Portal
                            </Link>
                            <Link to={courseTarget} className={switcherLinkClass}>
                                <GraduationCap className="h-3.5 w-3.5 text-[#3730A3] dark:text-[#818CF8]" aria-hidden="true" />
                                Curso 7 Eixos
                            </Link>
                        </>
                    ) : (
                        <>
                            <a href="/" className={switcherLinkClass}>
                                <Compass className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                                Portal
                            </a>
                            <a href={courseTarget} className={switcherLinkClass}>
                                <GraduationCap className="h-3.5 w-3.5 text-[#3730A3] dark:text-[#818CF8]" aria-hidden="true" />
                                Curso 7 Eixos
                            </a>
                        </>
                    )}
                </nav>

                <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                    <QuickCommandPalette
                        role={role}
                        navContext={navContext ?? {}}
                        organizations={organizations}
                        activeOrganization={activeOrganization}
                        onOrganizationChange={onOrganizationChange}
                    />
                    <DarkModeToggle />
                    <PWAInstallButton compact />
                    {action && <div className="shrink-0">{action}</div>}
                </div>
            </div>

            {/* Linha de contexto. O ContextSwitcher é renderizado UMA única vez
          e reflui aqui em qualquer viewport. */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 px-3 pb-2.5 sm:px-5">
                <div className="min-w-0 max-w-full">
                    <ContextSwitcher
                        organizations={organizations}
                        activeOrganization={activeOrganization}
                        onSelect={onOrganizationChange}
                    />
                </div>
                {subtitle && (
                    <p className="min-w-0 flex-1 text-xs font-ui text-muted-foreground">{subtitle}</p>
                )}
                <p className="font-mono text-[11px] tabular-nums text-muted-foreground">
                    {formatFreshness(updatedAt)}
                </p>
            </div>
        </header>
    );
}
