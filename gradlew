#!/usr/bin/env sh
set -eu
GRADLE_VERSION=8.9
BASE_DIR=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
DIST="$HOME/.gradle/wrapper/dists/gradle-$GRADLE_VERSION-bin/manual"
mkdir -p "$DIST"
if [ ! -x "$DIST/gradle-$GRADLE_VERSION/bin/gradle" ]; then
  mkdir -p "$DIST"
  curl -fsSL "https://services.gradle.org/distributions/gradle-$GRADLE_VERSION-bin.zip" -o "$DIST/gradle.zip"
  unzip -q -o "$DIST/gradle.zip" -d "$DIST"
fi
exec "$DIST/gradle-$GRADLE_VERSION/bin/gradle" "$@"
