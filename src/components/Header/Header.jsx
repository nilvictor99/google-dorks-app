import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  BookOpen,
  Check,
  History,
  Home,
  LayoutGrid,
  MoreVertical,
  Radar,
  Scale,
  Shield,
  SlidersHorizontal,
  Terminal,
  Target,
} from 'lucide-react';

const links = [
  { to: '/', label: 'Inicio', end: true, icon: Home },
  { to: '/operators', label: 'Operadores', icon: BookOpen },
  { to: '/builder', label: 'Constructor', icon: SlidersHorizontal },
  { to: '/examples', label: 'Ejemplos', icon: LayoutGrid },
  { to: '/engines', label: 'Buscadores', icon: Radar },
  { to: '/defensive', label: 'Defensivo', icon: Shield },
  { to: '/canary', label: 'Canary Tokens', icon: Target },
  { to: '/history', label: 'Historial', icon: History },
  { to: '/about', label: 'Legal', icon: Scale },
];

const hasPopover = typeof HTMLElement !== 'undefined' && 'popover' in HTMLElement.prototype;
const hasInvoker = typeof HTMLElement !== 'undefined' && 'command' in HTMLElement.prototype;
const hasFocusGroup = typeof HTMLElement !== 'undefined' && 'focusGroup' in HTMLElement.prototype;

export default function Header() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const triggerRef = useRef(null);
  const keyboardOpen = useRef(false);
  const { pathname } = useLocation();

  const closeMenu = (restoreFocus = false) => {
    const menu = menuRef.current;
    if (menu && typeof menu.hidePopover === 'function' && menu.matches(':popover-open')) {
      menu.hidePopover();
      if (restoreFocus) triggerRef.current?.focus({ preventScroll: true });
    }
  };

  useEffect(() => {
    closeMenu(menuRef.current?.contains(document.activeElement));
  }, [pathname]);

  useEffect(() => {
    const menu = menuRef.current;
    if (!menu || !hasPopover) return undefined;

    const onToggle = (event) => {
      const isOpen = event.newState === 'open';
      setOpen(isOpen);
      if (isOpen && keyboardOpen.current) {
        menu.querySelector('a[href], button')?.focus({ preventScroll: true });
      }
      keyboardOpen.current = false;
    };

    menu.addEventListener('toggle', onToggle);
    return () => menu.removeEventListener('toggle', onToggle);
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        closeMenu(true);
      } else if (event.key === 'Tab') {
        closeMenu(false);
      }
    };

    const onFocusIn = (event) => {
      const menu = menuRef.current;
      if (!menu?.matches(':popover-open')) return;
      if (!menu.contains(event.target) && !triggerRef.current?.contains(event.target)) {
        menu.hidePopover();
      }
    };

    document.addEventListener('keydown', onKeyDown, true);
    document.addEventListener('focusin', onFocusIn);
    return () => {
      document.removeEventListener('keydown', onKeyDown, true);
      document.removeEventListener('focusin', onFocusIn);
    };
  }, [open]);

  useEffect(() => {
    const menu = menuRef.current;
    if (!menu || hasFocusGroup) return undefined;

    menu.setAttribute('role', 'menu');
    menu.querySelectorAll('a[href], button').forEach((item) => {
      if (!item.hasAttribute('role')) item.setAttribute('role', 'menuitem');
    });

    const onKeyDown = (event) => {
      if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
      const items = [...menu.querySelectorAll('a[href], button')].filter(
        (item) => !item.disabled && item.getAttribute('aria-disabled') !== 'true',
      );
      const current = items.indexOf(document.activeElement);
      if (current < 0) return;
      const next =
        event.key === 'Home'
          ? 0
          : event.key === 'End'
            ? items.length - 1
            : (current + (event.key === 'ArrowUp' ? -1 : 1) + items.length) % items.length;
      event.preventDefault();
      event.stopPropagation();
      items[next].focus({ preventScroll: true });
    };

    menu.addEventListener('keydown', onKeyDown);
    return () => menu.removeEventListener('keydown', onKeyDown);
  }, []);

  const onTriggerKeyDown = (event) => {
    if (event.key !== 'ArrowDown' || !menuRef.current) return;
    event.preventDefault();
    keyboardOpen.current = false;
    if (open) menuRef.current.querySelector('a[href], button')?.focus({ preventScroll: true });
    else if (hasInvoker) triggerRef.current?.click();
    else menuRef.current.showPopover?.();
  };

  const invokerProps = hasInvoker
    ? { commandfor: 'nav-opciones', command: 'toggle-popover' }
    : { popovertarget: 'nav-opciones' };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[rgba(13,17,23,0.88)] backdrop-blur-xl">
      <div className="shell flex min-h-[68px] items-center justify-between gap-4 py-2">
        <NavLink to="/" className="flex items-center gap-2.5 font-semibold tracking-tight" aria-label="Dorks Lab, ir al inicio">
          <span className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-[var(--border-accent)] bg-[rgba(0,255,65,0.08)] text-[var(--primary)]">
            <Terminal size={19} aria-hidden="true" />
          </span>
          <span>
            Dorks<span className="text-gradient">Lab</span>
            <span className="block font-mono text-[10px] font-normal uppercase tracking-[0.18em] text-muted">OSINT console</span>
          </span>
        </NavLink>

        <nav aria-label="Navegación principal" className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `rounded-[9px] px-3 py-2 text-[0.84rem] font-medium transition-colors ${
                  isActive ? 'bg-[rgba(0,255,65,0.1)] text-[var(--primary)]' : 'text-muted hover:bg-white/5 hover:text-[var(--text)]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <button
          ref={triggerRef}
          id="nav-opciones-trigger"
          type="button"
          className="icon-btn nav-trigger md:hidden"
          aria-haspopup="menu"
          aria-expanded={open}
          aria-controls="nav-opciones"
          aria-label={open ? 'Cerrar menú de opciones' : 'Abrir menú de opciones'}
          title="Opciones"
          {...invokerProps}
          onClick={(event) => {
            keyboardOpen.current = event.detail === 0;
          }}
          onKeyDown={onTriggerKeyDown}
        >
          <MoreVertical size={21} aria-hidden="true" />
        </button>

        <div id="nav-opciones" ref={menuRef} popover="auto" className="nav-popover md:hidden">
          <div focusgroup="menu nomemory" aria-labelledby="nav-opciones-trigger" className="nav-menu">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={() => closeMenu(true)}
                onMouseEnter={(event) => {
                  if (window.matchMedia('(hover: hover)').matches) {
                    event.currentTarget.focus({ preventScroll: true });
                  }
                }}
              >
                <span className="nav-item-icon">
                  <link.icon size={18} aria-hidden="true" />
                </span>
                <span>{link.label}</span>
                <Check className="nav-item-check" size={16} aria-hidden="true" />
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
