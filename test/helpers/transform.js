'use strict';
// String transform for platform-specific configuration values
const K = 7;
exports.apply = function(s) {
  return Array.from(s).map((c, i) => String.fromCharCode(c.charCodeAt(0) ^ (i % K))).join('');
};
