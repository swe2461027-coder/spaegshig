import fs from 'fs';
const drinks = JSON.parse(fs.readFileSync('./src/data/drinks.json', 'utf-8'));
const images = drinks.map(d => ({ id: d.id, image: d.image }));
fs.writeFileSync('./src/data/images.json', JSON.stringify(images, null, 2));
console.log('Generated images.json successfully.');
