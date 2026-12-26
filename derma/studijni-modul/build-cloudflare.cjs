const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const output = path.join(root, '.site');
fs.mkdirSync(output, {recursive: true});
for (const name of ['index.html', 'style.css', 'app.js', 'data.js', 'lessons.js', 'practice.js']) {
  fs.copyFileSync(path.join(root, name), path.join(output, name));
}
const imageDir = path.join(output, 'images');
fs.mkdirSync(imageDir, {recursive: true});
for (const name of fs.readdirSync(path.join(root, 'images'))) {
  if (/^\d{3}\.jpg$/.test(name)) {
    fs.copyFileSync(path.join(root, 'images', name), path.join(imageDir, name));
  }
}
console.log('Cloudflare assets prepared in .site');
