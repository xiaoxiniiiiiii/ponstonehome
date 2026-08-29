import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
const boards = ['kitchen','comfort','storage','light','essentials'];
await mkdir('public/products',{recursive:true});
for (let group=0; group<boards.length; group++) {
  const input = `public/boards/${boards[group]}.png`;
  // The generated boards are 1774x887: five 355px columns and two 443px rows.
  // Keep a 4px inset so the white grid dividers never enter a product image.
  for (let i=0;i<10;i++) {
    const left=(i%5)*355+4;
    const top=Math.floor(i/5)*443+4;
    await sharp(input).extract({left,top,width:347,height:435}).resize(700,700,{fit:'cover'}).webp({quality:86}).toFile(`public/products/${String(group*10+i+1).padStart(2,'0')}.webp`);
  }
}
console.log('Created 50 distinct local WebP product images.');
