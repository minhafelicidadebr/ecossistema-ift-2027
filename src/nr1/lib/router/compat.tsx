/**
 * Bounded-context router compatibility layer for NR-1 da Felicidade.
 * Implements the react-router-dom API scoped automatically under /playbook-nr1
 * so all 32 imported pages and 140 components operate seamlessly in complete
 * route isolation alongside the host educational portal.
 */
import * as React from "react";
import {
  Link as RrLink,
  Navigate as RrNavigate,
  Outlet,
  useLocation as useRrLocation,
  useNavigate as useRrNavigate,
  useParams as useRrParams,
  useSearchParams as useRrSearchParams,
} from "react-router-dom";

export { Outlet };

export const NR1_BASE_PATH = "/playbook-nr1";

type To = string | { pathname?: string; search?: string; hash?: string };

export function stripNr1BasePath(pathname: string): string {
  if (pathname === NR1_BASE_PATH || pathname === `${NR1_BASE_PATH}/`) {
    return "/";
  }
  if (pathname.startsWith(`${NR1_BASE_PATH}/`)) {
    return pathname.slice(NR1_BASE_PATH.length) || "/";
  }
  return pathname || "/";
}

function prefixInternalPathname(pathname: string): string {
  if (!pathname) return NR1_BASE_PATH;
  if (
    pathname.startsWith("http://") ||
    pathname.startsWith("https://") ||
    pathname.startsWith("mailto:") ||
    pathname.startsWith("tel:") ||
    pathname.startsWith("#")
  ) {
    return pathname;
  }
  if (pathname === NR1_BASE_PATH || pathname.startsWith(`${NR1_BASE_PATH}/`)) {
    return pathname;
  }
  if (pathname === "/") {
    return NR1_BASE_PATH;
  }
  if (pathname.startsWith("/")) {
    return `${NR1_BASE_PATH}${pathname}`;
  }
  return pathname;
}

function resolveNr1To(to: To): string | { pathname?: string; search?: string; hash?: string } {
  if (typeof to === "string") {
    if (
      to.startsWith("http://") ||
      to.startsWith("https://") ||
      to.startsWith("mailto:") ||
      to.startsWith("tel:") ||
      to.startsWith("#")
    ) {
      return to;
    }
    const hashIdx = to.indexOf("#");
    const hash = hashIdx >= 0 ? to.slice(hashIdx) : "";
    const withoutHash = hashIdx >= 0 ? to.slice(0, hashIdx) : to;
    const qIdx = withoutHash.indexOf("?");
    const search = qIdx >= 0 ? withoutHash.slice(qIdx) : "";
    const rawPath = qIdx >= 0 ? withoutHash.slice(0, qIdx) : withoutHash;
    if (!rawPath) {
      return `${search}${hash}`;
    }
    return `${prefixInternalPathname(rawPath)}${search}${hash}`;
  }

  return {
    ...to,
    pathname: to.pathname ? prefixInternalPathname(to.pathname) : to.pathname,
  };
}

type LinkProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  to: To;
  replace?: boolean;
  state?: unknown;
  children?: React.ReactNode;
};

export const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { to, replace, state, ...rest },
  ref,
) {
  const resolved = resolveNr1To(to);
  return <RrLink ref={ref} to={resolved} replace={replace} state={state} {...rest} />;
});

export type NavLinkProps = Omit<LinkProps, "className" | "style" | "children"> & {
  end?: boolean;
  className?: string | ((s: { isActive: boolean; isPending: boolean }) => string | undefined);
  style?: React.CSSProperties | ((s: { isActive: boolean; isPending: boolean }) => React.CSSProperties | undefined);
  children?: React.ReactNode | ((s: { isActive: boolean; isPending: boolean }) => React.ReactNode);
};

export const NavLink = React.forwardRef<HTMLAnchorElement, NavLinkProps>(function NavLink(
  { to, end, className, style, children, ...rest },
  ref,
) {
  const loc = useRrLocation();
  const current = stripNr1BasePath(loc.pathname).replace(/\/$/, "") || "/";
  const rawTarget =
    typeof to === "string"
      ? to.split("?")[0].split("#")[0]
      : to.pathname ?? "";
  const target = stripNr1BasePath(rawTarget || "/").replace(/\/$/, "") || "/";

  const isActive = end
    ? current === target
    : current === target || (target !== "/" && current.startsWith(`${target}/`));

  const state = { isActive, isPending: false };
  return (
    <Link
      ref={ref}
      to={to}
      {...rest}
      aria-current={isActive ? "page" : undefined}
      className={typeof className === "function" ? className(state) : className}
      style={typeof style === "function" ? style(state) : style}
    >
      {typeof children === "function" ? children(state) : children}
    </Link>
  );
});

export function useNavigate() {
  const rrNavigate = useRrNavigate();
  return React.useCallback(
    (to: To | number, opts?: { replace?: boolean; state?: unknown }) => {
      if (typeof to === "number") {
        rrNavigate(to);
        return;
      }
      rrNavigate(resolveNr1To(to), opts);
    },
    [rrNavigate],
  );
}

export function useParams<T extends Record<string, string | undefined> = Record<string, string | undefined>>() {
  return useRrParams() as T;
}

export function useLocation() {
  const loc = useRrLocation();
  return React.useMemo(
    () => ({
      pathname: stripNr1BasePath(loc.pathname),
      search: loc.search ?? "",
      hash: loc.hash ?? "",
      state: loc.state as unknown,
      key: loc.key ?? "default",
    }),
    [loc.pathname, loc.search, loc.hash, loc.state, loc.key],
  );
}

export function useSearchParams(): [
  URLSearchParams,
  (
    next:
      | URLSearchParams
      | Record<string, string>
      | ((prev: URLSearchParams) => URLSearchParams | Record<string, string>),
    opts?: { replace?: boolean },
  ) => void,
] {
  const [params, setRrParams] = useRrSearchParams();
  const set = React.useCallback(
    (
      next:
        | URLSearchParams
        | Record<string, string>
        | ((prev: URLSearchParams) => URLSearchParams | Record<string, string>),
      opts?: { replace?: boolean },
    ) => {
      const value = typeof next === "function" ? next(new URLSearchParams(params)) : next;
      const sp = value instanceof URLSearchParams ? value : new URLSearchParams(value);
      setRrParams(sp, opts);
    },
    [params, setRrParams],
  );
  return [params, set];
}

export function Navigate({ to, replace }: { to: To; replace?: boolean }) {
  return <RrNavigate to={resolveNr1To(to)} replace={replace} />;
}
