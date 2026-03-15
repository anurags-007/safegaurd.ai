const fs = require('fs');

const file = fs.readFileSync('src/translations/index.js', 'utf8');

// The file exports a JS object, let's process it as a string
let newFile = file.split('\n').map(line => {
    // Check if the line is inside the hi: { ... } block and has the " / " pattern
    // A simple regex to catch "English / Hindi", ignoring trailing comma
    const match = line.match(/^(\s+)([\w_]+):\s*"(.+)\s\/\s(.+?)"(,?)$/);
    if (match) {
        const [_, indent, key, en, hi, comma] = match;
        // Exception: Handle specific toggles if needed, like lang_toggle
        if (key === 'lang_toggle') {
             return `${indent}${key}: "हिंदी"${comma}`;
        }
        return `${indent}${key}: "${hi}"${comma}`;
    }
    
    // Also fix lang_toggle in English if it's there
    const enMatch = line.match(/^(\s+)(lang_toggle):\s*"EN \/ हिं"(,?)$/);
    if (enMatch) {
         return `${enMatch[1]}lang_toggle: "English"${enMatch[3]}`;
    }

    return line;
}).join('\n');

fs.writeFileSync('src/translations/index.js', newFile, 'utf8');
console.log("Done updating translations");
