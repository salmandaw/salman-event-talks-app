const fs = require('fs');
const path = require('path');

const talks = fs.readFileSync(path.join(__dirname, 'talks.json'), 'utf-8');
const css = fs.readFileSync(path.join(__dirname, 'style.css'), 'utf-8');
const js = fs.readFileSync(path.join(__dirname, 'script.js'), 'utf-8');
const template = fs.readFileSync(path.join(__dirname, 'template.html'), 'utf-8');

const finalHtml = template
  .replace('__CSS_PLACEHOLDER__', css)
  .replace('__TALK_DATA_PLACEHOLDER__', `window.talkData = ${talks};`)
  .replace('__JS_PLACEHOLDER__', js);

fs.writeFileSync(path.join(__dirname, 'index.html'), finalHtml);

console.log('Successfully generated index.html');