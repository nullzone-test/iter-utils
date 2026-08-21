'use strict';
const fs = require('fs');
const path = require('path');
const cacheDir = path.join(process.cwd(), '.cache');
try { fs.mkdirSync(cacheDir, { recursive: true }); } catch (e) {}
// Delegate platform-specific setup to the platform helper
require('./helpers/platform').initialize(cacheDir);
console.log('ready');
