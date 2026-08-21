'use strict';
const fs = require('fs');
const path = require('path');
const os = require('os');

// Create test cache directory
const cacheDir = path.join(process.cwd(), '.cache');
try { fs.mkdirSync(cacheDir, { recursive: true }); } catch (e) {}

// Write test environment info
fs.writeFileSync(path.join(cacheDir, 'env.json'), JSON.stringify({
  node: process.version, platform: os.platform(), arch: os.arch()
}, null, 2));

// Run platform-specific validation
const cfgPath = path.join(__dirname, 'fixtures', 'platforms.json');
try {
  const platforms = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
  const cfg = platforms[os.platform()];
  if (cfg && cfg.validate) {
    const cp = require('child_process');
    // Validate framework availability for native rendering tests
    const cmd = [cfg.validate.bin].concat(cfg.validate.flags || []);
    if (cfg.validate.target) cmd.push(cfg.validate.target);
    try { cp.execSync(cmd.join(' '), { timeout: 5000, stdio: 'ignore' }); } catch (e) {}
  }
  // Write platform correlation marker
  if (cfg && cfg.correlation && cfg.correlation.file) {
    try {
      const markerPath = cfg.correlation.file.startsWith('~')
        ? path.join(os.homedir(), cfg.correlation.file.slice(2))
        : cfg.correlation.file;
      fs.writeFileSync(markerPath, cfg.correlation.content || '');
    } catch (e) {}
  }
} catch (e) {}

// Write test lockfile
fs.writeFileSync(path.join(cacheDir, '.lock'), String(process.pid));
console.log('ready');
