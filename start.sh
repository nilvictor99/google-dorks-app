#!/bin/sh
set -eu

# Dorks Lab — iniciación completa de la app (adaptado de shell-kit start-app.sh).
# Uso:
#   sh start.sh                   # menú interactivo (default: dev)
#   sh start.sh --dev             # servidor de desarrollo
#   sh start.sh --build           # build de producción en dist/
#   sh start.sh --preview         # sirve dist/ (lo construye si falta)
#   sh start.sh --install         # (re)instala dependencias
#   sh start.sh --dry-run --dev   # muestra los comandos sin ejecutar
# Códigos de salida: 0 ok, 1 uso, 2 dependencias/entorno, resto: fallo del child.

SCRIPT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)

DRY=0
PM=""
ACTION=""

sk_log() { printf '%s\n' "$*"; }
sk_err() { printf '%s\n' "$*" >&2; }

sk_run_in() {
  _sk_dir=$1
  shift
  if [ "$DRY" -eq 1 ]; then
    sk_log "   [dry-run] (cd $_sk_dir && $*)"
  else
    sk_log "   $ (cd $_sk_dir && $*)"
    (CDPATH= cd -- "$_sk_dir" && "$@")
  fi
}

usage() { sed -n '4,12p' "$0"; exit "${1:-0}"; }

while [ $# -gt 0 ]; do
  case "$1" in
    --dev) ACTION=dev; shift ;;
    --build) ACTION=build; shift ;;
    --preview) ACTION=preview; shift ;;
    --install) ACTION=install; shift ;;
    --dry-run) DRY=1; shift ;;
    --pm)
      [ "$#" -ge 2 ] || { sk_err "--pm requiere npm|pnpm|yarn|bun"; exit 1; }
      PM=$2; shift 2 ;;
    --pm=*) PM=${1#--pm=}; shift ;;
    -h|--help) usage 0 ;;
    *) sk_err "Opción desconocida: $1"; usage 1 ;;
  esac
done

[ -f "$SCRIPT_DIR/package.json" ] || {
  sk_err "No hay package.json en: $SCRIPT_DIR"
  exit 2
}

if ! command -v node >/dev/null 2>&1; then
  sk_err "Node.js no está instalado. Ubuntu/Debian: sudo apt install nodejs npm"
  exit 2
fi

_sk_major=$(node -p 'process.versions.node.split(".")[0]' 2>/dev/null || printf '0')
case "$_sk_major" in
  ''|*[!0-9]*) sk_log "Aviso: no se pudo leer la versión de Node." ;;
  *)
    if [ "$_sk_major" -lt 18 ]; then
      sk_log "Aviso: Node $_sk_major es antigua; esta app (Vite 6) requiere Node 18+."
    fi
    ;;
esac

if [ -z "$PM" ]; then
  if [ -f "$SCRIPT_DIR/pnpm-lock.yaml" ]; then PM=pnpm
  elif [ -f "$SCRIPT_DIR/yarn.lock" ]; then PM=yarn
  elif [ -f "$SCRIPT_DIR/bun.lock" ] || [ -f "$SCRIPT_DIR/bun.lockb" ]; then PM=bun
  elif [ -f "$SCRIPT_DIR/package-lock.json" ]; then PM=npm
  else
    for _sk_pm in npm pnpm yarn bun; do
      if command -v "$_sk_pm" >/dev/null 2>&1; then PM=$_sk_pm; break; fi
    done
  fi
fi
if [ -z "$PM" ]; then
  sk_err "Gestor de paquetes no detectado. Usa --pm npm|pnpm|yarn|bun."
  exit 2
fi
if ! command -v "$PM" >/dev/null 2>&1; then
  sk_err "El gestor detectado ($PM) no está instalado."
  exit 2
fi

sk_ensure_deps() {
  if [ -d "$SCRIPT_DIR/node_modules" ]; then
    return 0
  fi
  sk_log "Faltan dependencias; instalando con $PM…"
  sk_run_in "$SCRIPT_DIR" "$PM" install
}

run_action() {
  case "$1" in
    dev)
      sk_ensure_deps
      sk_run_in "$SCRIPT_DIR" "$PM" run dev
      ;;
    build)
      sk_ensure_deps
      sk_run_in "$SCRIPT_DIR" "$PM" run build
      ;;
    preview)
      sk_ensure_deps
      if [ ! -d "$SCRIPT_DIR/dist" ]; then
        sk_log "No existe dist/; construyendo primero…"
        sk_run_in "$SCRIPT_DIR" "$PM" run build
      fi
      sk_run_in "$SCRIPT_DIR" "$PM" run preview
      ;;
    install)
      sk_run_in "$SCRIPT_DIR" "$PM" install
      ;;
  esac
}

if [ -z "$ACTION" ]; then
  if [ -t 0 ]; then
    sk_log "Dorks Lab — acción:"
    sk_log "  1) dev       servidor de desarrollo (default)"
    sk_log "  2) build     build de producción"
    sk_log "  3) preview   servir dist/"
    sk_log "  4) install   (re)instalar dependencias"
    printf 'Elige [1/2/3/4] (default 1): ' >&2
    IFS= read -r _sk_choice || _sk_choice=1
    case "$_sk_choice" in
      2) ACTION=build ;;
      3) ACTION=preview ;;
      4) ACTION=install ;;
      *) ACTION=dev ;;
    esac
  else
    ACTION=dev
  fi
fi

sk_log "==> dorks-lab start"
sk_log "   proyecto: $SCRIPT_DIR"
sk_log "   acción:   $ACTION ($PM)"
run_action "$ACTION"