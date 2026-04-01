const { spawn } = require('child_process');
const path = require('path');
const os = require('os');

// Use the correct script based on OS
const nextPath = os.platform() === 'win32'
  ? path.join(__dirname, '../node_modules/.bin/next.cmd')
  : path.join(__dirname, '../node_modules/.bin/next');

const child = spawn(nextPath, ['dev'], {
  cwd: path.join(__dirname, '..'),
  stdio: 'inherit',
  shell: os.platform() === 'win32',
});

child.on('error', (err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

child.on('exit', (code) => {
  process.exit(code);
});
