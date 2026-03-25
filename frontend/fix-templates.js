import fs from 'fs';
import path from 'path';

function replaceInDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      replaceInDir(fullPath);
    } else if (fullPath.endsWith('.jsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      content = content.replace(/\\`/g, '`').replace(/\\\$/g, '$');
      fs.writeFileSync(fullPath, content);
    }
  }
}

replaceInDir('c:/Users/Venkatesh/hackthon/frontend/src/pages');
replaceInDir('c:/Users/Venkatesh/hackthon/frontend/src/components');
console.log('Fixed syntax errors');
