const fs = require('fs');

const file = fs.readFileSync('src/translations/index.js', 'utf8');

let newFile = file.split('\n').map(line => {
    // Check if the line is inside the hi: { ... } block and has the " / " pattern
    const match = line.match(/^(\s+)([\w_]+):\s*"(.+?)\s\/\s(.+?)"(,?)$/);
    if (match) {
        const [_, indent, key, en, hi, comma] = match;
        if (key === 'lang_toggle') {
             return `${indent}${key}: "हिंदी"${comma}`;
        }
        return `${indent}${key}: "${hi}"${comma}`;
    }
    
    // Also fix lang_toggle in English if it's there
    const enMatch = line.match(/^(\s+)lang_toggle:\s*"EN \/ हिं"(,?)$/);
    if (enMatch) {
         return `${enMatch[1]}lang_toggle: "English"${enMatch[2]}`;
    }

    return line;
}).join('\n');

fs.writeFileSync('src/translations/index.js', newFile, 'utf8');
console.log("Done updating translations");
