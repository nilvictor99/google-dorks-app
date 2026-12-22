#!/bin/sh
set -eu

# Dorks Lab — iniciación completa con autogestión de puertos.
# Uso:
#   sh start.sh                   # menú interactivo (default: dev)
#   sh start.sh --dev             # servidor de desarrollo (busca puerto libre)
#   sh start.sh --build           # build de producción en dist/
#   sh start.sh --preview         # sirve dist/ (lo construye si falta)
#   sh start.sh --install         # (re)instala dependencias
#   sh start.sh --dry-run --dev   # muestra los comandos sin ejecutar
#   sh start.sh --dev --port 3000 # fuerza puerto específico (si libre)
# Códigos: 0 ok, 1 uso, 2 dependencias/entorno, 3 no hay puertos libres, resto: fallo child.

SCRIPT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)

DRY=0
PM=""
ACTION=""
FORCE_PORT=""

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

usage() { sed -n '4,14p' "$0"; exit "${1:-0}"; }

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
    --port)
      [ "$#" -ge 2 ] || { sk_err "--port requiere un número"; exit 1; }
      FORCE_PORT=$2; shift 2 ;;
    --port=*) FORCE_PORT=${1#--port=}; shift ;;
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

# ── Puerto: busca uno libre ──
DEFAULT_PORT=5173
MAX_PORT=5200  # límite superior para no deambular indefinidamente

is_port_free() {
  _p=$1
  # Comprueba si hay algo escuchando en el puerto (TCP)
  # Usa ss (moderno) o netstat (legacy) o /proc/net/tcp (Linux)
  if command -v ss >/dev/null 2>&1; then
    ss -ltn 2>/dev/null | grep -q ":${_p} " && return 1 || return 0
  elif command -v netstat >/dev/null 2>&1; then
    netstat -ltn 2>/dev/null | grep -q ":${_p} " && return 1 || return 0
  elif [ -r /proc/net/tcp ]; then
    # /proc/net/tcp usa hex para puerto local
    _hex=$(printf '%04X' "$_p")
    grep -q ":${_hex}" /proc/net/tcp && return 1 || return 0
  else
    # Fallback: intenta abrir socket con timeout (bash/socat/nc no garantizados)
    # Asumimos libre si no podemos verificar
    return 0
  fi
}

find_free_port() {
  _start=${1:-$DEFAULT_PORT}
  _end=${2:-$MAX_PORT}
  _p=$_start
  while [ "$_p" -le "$_end" ]; do
    if is_port_free "$_p"; then
      printf '%s' "$_p"
      return 0
    fi
    _p=$((_p + 1))
  done
  return 1
}

PORT=""
if [ -n "$FORCE_PORT" ]; then
  # Validar que sea número
  case "$FORCE_PORT" in
    ''|*[!0-9]*) sk_err "Puerto inválido: $FORCE_PORT"; exit 1 ;;
  esac
  if is_port_free "$FORCE_PORT"; then
    PORT=$FORCE_PORT
    sk_log "Puerto forzado libre: $PORT"
  else
    sk_err "Puerto forzado $FORCE_PORT ya está en uso."
    exit 3
  fi
else
  PORT=$(find_free_port "$DEFAULT_PORT" "$MAX_PORT") || {
    sk_err "No hay puertos libres en rango $DEFAULT_PORT-$MAX_PORT"
    exit 3
  }
  if [ "$PORT" != "$DEFAULT_PORT" ]; then
    sk_log "Puerto $DEFAULT_PORT ocupado → usando $PORT"
  fi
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
      sk_log "Iniciando Vite en puerto $PORT…"
      sk_run_in "$SCRIPT_DIR" "$PM" run dev -- --port "$PORT" --host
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
      # preview también respeta puerto
      sk_log "Sirviendo preview en puerto $PORT…"
      sk_run_in "$SCRIPT_DIR" "$PM" run preview -- --port "$PORT" --host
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
sk_log "   puerto:   $PORT"
run_action "$ACTION"