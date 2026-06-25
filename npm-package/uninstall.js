#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const APP_PATH = '/Applications/ClaudeSessionManager.app';

if (fs.existsSync(APP_PATH)) {
  try {
    require('child_process').execSync(`rm -rf "${APP_PATH}"`, { stdio: 'inherit' });
    console.log('✓ Claude Code Session Manager uninstalled.');
  } catch (e) {
    console.error('Failed to remove. Try: sudo rm -rf /Applications/ClaudeSessionManager.app');
  }
} else {
  console.log('Claude Code Session Manager is not installed.');
}
