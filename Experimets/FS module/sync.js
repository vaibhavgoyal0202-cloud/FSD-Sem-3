const fs= require('fs');

fs.writeFileSync('example.txt', 'Hello, this is a test file.', 'utf8');
console.log('File written successfully.');
