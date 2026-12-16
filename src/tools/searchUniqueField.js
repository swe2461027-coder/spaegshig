// Book 2.9 style helper — list unique categories from drinks.json
import fs from 'fs';
const data = JSON.parse(fs.readFileSync(new URL('../data/drinks.json', import.meta.url), 'utf8'));
const cats = [...new Set(data.map(d => d.category))];
console.log(cats.join('\n'));
