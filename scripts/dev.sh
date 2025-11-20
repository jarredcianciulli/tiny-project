#!/bin/bash
# Ensure we're using the correct Node.js version from nvm
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

# Use the version specified in .nvmrc
nvm use > /dev/null 2>&1

# Run vite with the correct node
exec node node_modules/vite/bin/vite.js "$@"

