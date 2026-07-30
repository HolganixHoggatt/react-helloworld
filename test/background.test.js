var fs = require('fs');
var path = require('path');

var htmlPath = path.join(__dirname, '..', 'index.html');
var html = fs.readFileSync(htmlPath, 'utf8');

var hasDarkGreenBackground = /background-color\s*:\s*darkgreen/i.test(html);

if (!hasDarkGreenBackground) {
  console.error('Regression: page background must be darkgreen');
  process.exit(1);
}

console.log('background.test.js: page background is darkgreen');
