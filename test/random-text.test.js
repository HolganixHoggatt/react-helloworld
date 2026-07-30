var fs = require('fs');
var path = require('path');

var appPath = path.join(__dirname, '..', 'App.jsx');
var appSource = fs.readFileSync(appPath, 'utf8');

var paragraphMatch = appSource.match(/<p>([\s\S]*?)<\/p>/);

if (!paragraphMatch) {
  console.error('Regression: App.jsx must render a paragraph of random text');
  process.exit(1);
}

var paragraphText = paragraphMatch[1].replace(/\s+/g, ' ').trim();

if (paragraphText.length < 20) {
  console.error('Regression: paragraph must contain a non-empty body of random text');
  process.exit(1);
}

console.log('random-text.test.js: page includes a paragraph of random text');
