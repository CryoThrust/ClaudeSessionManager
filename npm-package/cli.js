#!/usr/bin/env node
const { execSync } = require('child_process');
const path = require('path');

const APP_PATH = '/Applications/ClaudeSessionManager.app';
const fs = require('fs');

if (fs.existsSync(APP_PATH)) {
  execSync(`open "${APP_PATH}"`, { stdio: 'inherit' });
} else {
  console.log('Claude Code Session Manager is not installed.');
  console.log('Install with: npm install -g claude-session-manager');
  process.exit(1);
}
