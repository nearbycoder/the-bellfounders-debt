#!/usr/bin/env bash
set -eu
root=$(cd "$(dirname "$0")"/.. && pwd)
compiler="${BLOOD:-$HOME/.blood/toolchains/v0.0.24/blood}"
if [[ ! -x "$compiler" ]]; then compiler=blood; fi
export XDG_CACHE_HOME="$root/.cache/xdg"
export BLOOD_HOME="$root/.cache/home"
export TMPDIR="$root/.cache/tmp"
mkdir -p "$XDG_CACHE_HOME" "$BLOOD_HOME" "$TMPDIR"
cd "$root/court"
exec "$compiler" --db "$root/.cache/store" "$@"
