var fs = require('fs');
var path = require('path');

var appPath = path.join(__dirname, '..', 'App.jsx');
var appSource = fs.readFileSync(appPath, 'utf8');

var hasGoodbyeWorld = /Goodbye World/i.test(appSource);
var hasHelloWorld = /hello\s*world/i.test(appSource);

if (!hasGoodbyeWorld) {
  console.error('Regression: App.jsx must render Goodbye World');
  process.exit(1);
}

if (hasHelloWorld) {
  console.error('Regression: App.jsx must not render Hello World');
  process.exit(1);
}

console.log('goodbye-world.test.js: homepage text is Goodbye World');
