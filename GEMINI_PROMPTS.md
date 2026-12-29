# Prompt สำหรับ Gemini (คัดลอกทีละบล็อก)

ทุกรูปให้ดาวน์โหลดเป็น PNG แล้วตั้งชื่อตามที่เขียนไว้ ถ้าชื่อหรือโฟลเดอร์ผิด เกมจะใช้กราฟิกเดิมแทน

## 1. รูปมอนสเตอร์ (1 รูป = 25 ตัว) → assets/cards/sheetN.png
หลังได้รูป ให้เช็กว่าเป็นตาราง 5×5 เท่ากันและเรียงตรงตามลำดับ ถ้าเพี้ยนให้สั่งสร้างใหม่ เริ่มจาก sheet1 ก่อนแล้วแนบเป็นภาพอ้างอิงสไตล์ในรูปถัดไป

### assets/cards/sheet1.png
```
Create ONE square image (2048x2048) that is a sprite sheet: an exact 5x5 grid of 25 equal square cells, no gaps, no grid lines, no borders, no text, no numbers. 16-bit pixel art, dark fantasy JRPG style like Ragnarok Online, crisp hard-edged pixels, no anti-aliasing blur, rich colors, consistent lighting from top-left. Each cell has the same plain very dark navy background (#14102a) and one full-body monster centered, filling about 80% of the cell, never crossing into another cell. Higher rarity monsters look more majestic with a glow. Cells in reading order (left to right, top to bottom), names are in Thai:
1. สไลม์ 🟢 (1-star, common)
2. โพริง 🍄 (1-star, common)
3. หมาป่าเด็ก 🐺 (1-star, common)
4. ค้างคาวกระหาย 🦇 (1-star, normal)
5. กระต่ายจอมซน 🐇 (1-star, normal)
6. แมงมุมพิษ 🕷️ (1-star, normal)
7. นางฟ้าน้อย 🧚 (1-star, rare)
8. ลูกมังกร 🐲 (1-star, rare)
9. ออร์ค 👹 (2-star, common)
10. โครงกระดูก 💀 (2-star, common)
11. นักดาบพเนจร 🤺 (2-star, normal)
12. หมีป่า 🐻 (2-star, normal)
13. แม่มดไฟ 🧙 (2-star, normal)
14. อัศวินศักดิ์สิทธิ์ 🛡️ (2-star, rare)
15. อสูรเงา 👻 (2-star, rare)
16. เซนทอร์นักธนู 🏹 (2-star, rare)
17. มังกรเพลิง 🐉 (3-star, normal)
18. ไททันหิน 🗿 (3-star, normal)
19. ราชาภูตผี ☠️ (3-star, rare)
20. เฟนริลทมิฬ 🌑 (3-star, rare)
21. อาร์คแองเจิล 👼 (3-star, rare)
22. จอมมารเดโมเนีย 😈 (3-star, legendary)
23. ฟีนิกซ์ราชัน 🔥 (3-star, legendary)
24. เทพมังกรกาล ⏳ (3-star, legendary)
25. หมาป่าพายุ 🐺 (1-star, common)
```

### assets/cards/sheet2.png
```
Create ONE square image (2048x2048) that is a sprite sheet: an exact 5x5 grid of 25 equal square cells, no gaps, no grid lines, no borders, no text, no numbers. 16-bit pixel art, dark fantasy JRPG style like Ragnarok Online, crisp hard-edged pixels, no anti-aliasing blur, rich colors, consistent lighting from top-left. Each cell has the same plain very dark navy background (#14102a) and one full-body monster centered, filling about 80% of the cell, never crossing into another cell. Higher rarity monsters look more majestic with a glow. Cells in reading order (left to right, top to bottom), names are in Thai:
1. ม้าศึกป่าลึก 🐴 (1-star, rare)
2. ปลาหมึกเงามืด 🦑 (1-star, normal)
3. ฉลามมหาสมุทร 🦈 (1-star, common)
4. นินจาโลหะ 🥷 (1-star, rare)
5. ม้าศึกน้ำแข็ง 🐴 (1-star, common)
6. กิ้งก่าป่าลึก 🦎 (1-star, rare)
7. หมูป่าน้ำแข็ง 🐗 (1-star, rare)
8. ฉลามโลหะ 🦈 (1-star, common)
9. หมูป่าเงามืด 🐗 (1-star, normal)
10. วานรพิษ 🐒 (1-star, normal)
11. เสือป่าลึก 🐯 (1-star, common)
12. วานรน้ำแข็ง 🐒 (1-star, rare)
13. ช้างศึกสายฟ้า 🐘 (1-star, normal)
14. จระเข้มหาสมุทร 🐊 (1-star, rare)
15. จอมเวทสายฟ้า 🧙 (1-star, normal)
16. หมีเงามืด 🐻 (1-star, rare)
17. จอมเวทพายุ 🧙 (1-star, common)
18. ยักษ์พิษ 👹 (1-star, common)
19. มังกรป่าลึก 🐉 (1-star, normal)
20. จระเข้น้ำแข็ง 🐊 (1-star, normal)
21. ช้างศึกพายุ 🐘 (1-star, rare)
22. เสือสายฟ้า 🐯 (1-star, common)
23. จอมเวทป่าลึก 🧙 (1-star, common)
24. แมงป่องพายุ 🦂 (1-star, rare)
25. นินจาน้ำแข็ง 🥷 (1-star, normal)
```

### assets/cards/sheet3.png
```
Create ONE square image (2048x2048) that is a sprite sheet: an exact 5x5 grid of 25 equal square cells, no gaps, no grid lines, no borders, no text, no numbers. 16-bit pixel art, dark fantasy JRPG style like Ragnarok Online, crisp hard-edged pixels, no anti-aliasing blur, rich colors, consistent lighting from top-left. Each cell has the same plain very dark navy background (#14102a) and one full-body monster centered, filling about 80% of the cell, never crossing into another cell. Higher rarity monsters look more majestic with a glow. Cells in reading order (left to right, top to bottom), names are in Thai:
1. งูยักษ์แสงจันทร์ 🐍 (2-star, common)
2. ค้างคาวป่าลึก 🦇 (2-star, common)
3. กิ้งก่าสายฟ้า 🦎 (2-star, normal)
4. เต่าพายุ 🐢 (2-star, rare)
5. จระเข้เพลิง 🐊 (2-star, common)
6. หมาป่าพิษ 🐺 (2-star, legendary)
7. ปูเกราะพายุ 🦀 (2-star, common)
8. หมูป่าเพลิง 🐗 (2-star, common)
9. อินทรีสายฟ้า 🦅 (2-star, normal)
10. กิ้งก่าแสงจันทร์ 🦎 (2-star, legendary)
11. หมีพายุ 🐻 (2-star, rare)
12. เต่าพิษ 🐢 (2-star, normal)
13. ยักษ์ป่าลึก 👹 (2-star, normal)
14. ช้างศึกแสงจันทร์ 🐘 (2-star, normal)
15. ม้าศึกมหาสมุทร 🐴 (2-star, normal)
16. หมีป่าลึก 🐻 (2-star, common)
17. หุ่นกลโลหะ 🤖 (2-star, common)
18. ปลาหมึกพิษ 🦑 (2-star, common)
19. หมีมหาสมุทร 🐻 (2-star, rare)
20. หมาป่าน้ำแข็ง 🐺 (2-star, common)
21. งูยักษ์สายฟ้า 🐍 (2-star, legendary)
22. เต่าโลหะ 🐢 (2-star, rare)
23. กิ้งก่าโลหะ 🦎 (2-star, rare)
24. มังกรพิษ 🐉 (2-star, common)
25. จอมเวทพิษ 🧙 (2-star, rare)
```

### assets/cards/sheet4.png
```
Create ONE square image (2048x2048) that is a sprite sheet: an exact 5x5 grid of 25 equal square cells, no gaps, no grid lines, no borders, no text, no numbers. 16-bit pixel art, dark fantasy JRPG style like Ragnarok Online, crisp hard-edged pixels, no anti-aliasing blur, rich colors, consistent lighting from top-left. Each cell has the same plain very dark navy background (#14102a) and one full-body monster centered, filling about 80% of the cell, never crossing into another cell. Higher rarity monsters look more majestic with a glow. Cells in reading order (left to right, top to bottom), names are in Thai:
1. หมูป่าป่าลึก 🐗 (3-star, normal)
2. เต่าแสงจันทร์ 🐢 (3-star, rare)
3. งูยักษ์ป่าลึก 🐍 (3-star, normal)
4. มังกรสายฟ้า 🐉 (3-star, legendary)
5. ปูเกราะโลหะ 🦀 (3-star, normal)
6. จอมเวทแสงจันทร์ 🧙 (3-star, rare)
7. วิญญาณพายุ 👻 (3-star, normal)
8. เห็ดพิษพิษ 🍄 (3-star, normal)
9. ม้าศึกเงามืด 🐴 (3-star, normal)
10. เต่ามหาสมุทร 🐢 (3-star, normal)
11. วิญญาณเพลิง 👻 (3-star, legendary)
12. เห็ดพิษป่าลึก 🍄 (3-star, normal)
13. แมงป่องสายฟ้า 🦂 (3-star, rare)
14. หุ่นกลสายฟ้า 🤖 (3-star, normal)
15. นินจามหาสมุทร 🥷 (3-star, normal)
16. งูยักษ์เพลิง 🐍 (3-star, normal)
17. เต่าสายฟ้า 🐢 (3-star, normal)
18. ค้างคาวเงามืด 🦇 (3-star, normal)
19. กิ้งก่าพายุ 🦎 (3-star, normal)
20. ยักษ์น้ำแข็ง 👹 (3-star, normal)
21. นินจาเงามืด 🥷 (3-star, normal)
22. ปูเกราะเงามืด 🦀 (3-star, normal)
23. วานรสายฟ้า 🐒 (3-star, normal)
24. จอมเวทโลหะ 🧙 (3-star, rare)
25. อินทรีพิษ 🦅 (3-star, normal)
```

### assets/cards/sheet5.png
```
Create ONE square image (2048x2048) that is a sprite sheet: an exact 5x5 grid of 25 equal square cells, no gaps, no grid lines, no borders, no text, no numbers. 16-bit pixel art, dark fantasy JRPG style like Ragnarok Online, crisp hard-edged pixels, no anti-aliasing blur, rich colors, consistent lighting from top-left. Each cell has the same plain very dark navy background (#14102a) and one full-body monster centered, filling about 80% of the cell, never crossing into another cell. Higher rarity monsters look more majestic with a glow. Cells in reading order (left to right, top to bottom), names are in Thai:
1. เทพเจ้าสายฟ้าซุส 🔱 (3-star, legendary)
2. ราชินีน้ำแข็งนิรันดร์ ❄️ (3-star, legendary)
3. ปีศาจเพลิงอบิสซ์ 👿 (3-star, legendary)
4. อัศวินตำนานอาเธอร์ 🗡️ (3-star, legendary)
5. เทพีแห่งแสงอรุณ 🌅 (3-star, legendary)
6. เจ้าแห่งความตายทานาทอส ⚰️ (3-star, legendary)
7. ไฮดร้าเก้าเศียร 🐲 (3-star, legendary)
8. ราชันย์วิหคสุริยา ☀️ (3-star, legendary)
9. คราเคนผู้กลืนเรือ 🦑 (3-star, legendary)
10. เทพสงครามอาเรส ⚔️ (3-star, legendary)
11. ผู้พิทักษ์หินนิรันดร์ 🏛️ (3-star, legendary)
12. จอมเวทกาลเวลา 🔮 (2-star, legendary)
13. มังกรจักรวาลกาแล็กซี่ 🌌 (3-star, legendary)
14. สิงโตจันทรา 🦁 (1-star, common)
15. จีนีจันทรา 🧞 (1-star, normal)
16. กอริลลาวายุ 🦍 (1-star, rare)
17. เงือกวายุ 🧜 (1-star, normal)
18. หมึกยักษ์วายุ 🐙 (1-star, rare)
19. ยูนิคอร์นธารา 🦄 (1-star, rare)
20. เอลฟ์มรณะ 🧝 (1-star, common)
21. กวางเทพมรณะ 🦌 (1-star, rare)
22. ไก่เพลิงอัคคี 🐓 (1-star, normal)
23. จีนีธารา 🧞 (1-star, normal)
24. แวมไพร์อัคคี 🧛 (1-star, normal)
25. นกฮูกสุริยะ 🦉 (1-star, normal)
```

### assets/cards/sheet6.png
```
Create ONE square image (2048x2048) that is a sprite sheet: an exact 5x5 grid of 25 equal square cells, no gaps, no grid lines, no borders, no text, no numbers. 16-bit pixel art, dark fantasy JRPG style like Ragnarok Online, crisp hard-edged pixels, no anti-aliasing blur, rich colors, consistent lighting from top-left. Each cell has the same plain very dark navy background (#14102a) and one full-body monster centered, filling about 80% of the cell, never crossing into another cell. Higher rarity monsters look more majestic with a glow. Cells in reading order (left to right, top to bottom), names are in Thai:
1. เงือกมรณะ 🧜 (1-star, common)
2. เงือกสุริยะ 🧜 (1-star, rare)
3. จิ้งจอกมรณะ 🦊 (1-star, normal)
4. นกยูงอเวจี 🦚 (1-star, rare)
5. ไดโนเสาร์จักรวาล 🦖 (1-star, rare)
6. เอเลี่ยนจันทรา 👽 (1-star, common)
7. จิ้งจอกอัคคี 🦊 (1-star, common)
8. วาฬจักรวาล 🐋 (1-star, rare)
9. ผึ้งนักรบจันทรา 🐝 (1-star, common)
10. ผึ้งนักรบอัคคี 🐝 (1-star, normal)
11. นกฮูกวายุ 🦉 (1-star, normal)
12. หมึกยักษ์อัคคี 🐙 (1-star, rare)
13. แรดมรณะ 🦏 (1-star, rare)
14. กวางเทพโลกันต์ 🦌 (1-star, rare)
15. ผึ้งนักรบโลกันต์ 🐝 (1-star, rare)
16. กอริลลาจันทรา 🦍 (1-star, rare)
17. ผึ้งนักรบมรณะ 🐝 (2-star, common)
18. เอลฟ์โลกันต์ 🧝 (2-star, normal)
19. หมึกยักษ์มรณะ 🐙 (2-star, rare)
20. เงือกอัคคี 🧜 (2-star, rare)
21. วาฬโลกันต์ 🐋 (2-star, rare)
22. หมึกยักษ์โลกันต์ 🐙 (2-star, normal)
23. เอเลี่ยนสุริยะ 👽 (2-star, legendary)
24. เอเลี่ยนโลกันต์ 👽 (2-star, common)
25. สิงโตวายุ 🦁 (2-star, common)
```

### assets/cards/sheet7.png
```
Create ONE square image (2048x2048) that is a sprite sheet: an exact 5x5 grid of 25 equal square cells, no gaps, no grid lines, no borders, no text, no numbers. 16-bit pixel art, dark fantasy JRPG style like Ragnarok Online, crisp hard-edged pixels, no anti-aliasing blur, rich colors, consistent lighting from top-left. Each cell has the same plain very dark navy background (#14102a) and one full-body monster centered, filling about 80% of the cell, never crossing into another cell. Higher rarity monsters look more majestic with a glow. Cells in reading order (left to right, top to bottom), names are in Thai:
1. ซอมบี้อเวจี 🧟 (2-star, common)
2. อูฐสุริยะ 🐫 (2-star, common)
3. แวมไพร์อเวจี 🧛 (2-star, legendary)
4. นกฮูกจักรวาล 🦉 (2-star, common)
5. กอริลลาธารา 🦍 (2-star, legendary)
6. นกฮูกจันทรา 🦉 (2-star, legendary)
7. ไก่เพลิงธารา 🐓 (2-star, normal)
8. กอริลลาภูผา 🦍 (2-star, common)
9. เงือกภูผา 🧜 (2-star, common)
10. ซอมบี้อัคคี 🧟 (2-star, normal)
11. ยูนิคอร์นสุริยะ 🦄 (2-star, legendary)
12. วาฬสุริยะ 🐋 (2-star, normal)
13. จีนีโลกันต์ 🧞 (2-star, rare)
14. นกยูงสุริยะ 🦚 (2-star, rare)
15. สิงโตโลกันต์ 🦁 (2-star, common)
16. กวางเทพอเวจี 🦌 (2-star, rare)
17. วาฬภูผา 🐋 (2-star, rare)
18. ยูนิคอร์นอเวจี 🦄 (2-star, legendary)
19. ผึ้งนักรบอเวจี 🐝 (2-star, rare)
20. ไก่เพลิงอเวจี 🐓 (2-star, normal)
21. อูฐโลกันต์ 🐫 (2-star, legendary)
22. กวางเทพวายุ 🦌 (3-star, normal)
23. จิ้งจอกวายุ 🦊 (3-star, normal)
24. ซอมบี้ธารา 🧟 (3-star, rare)
25. แรดจักรวาล 🦏 (3-star, normal)
```

### assets/cards/sheet8.png
```
Create ONE square image (2048x2048) that is a sprite sheet: an exact 5x5 grid of 25 equal square cells, no gaps, no grid lines, no borders, no text, no numbers. 16-bit pixel art, dark fantasy JRPG style like Ragnarok Online, crisp hard-edged pixels, no anti-aliasing blur, rich colors, consistent lighting from top-left. Each cell has the same plain very dark navy background (#14102a) and one full-body monster centered, filling about 80% of the cell, never crossing into another cell. Higher rarity monsters look more majestic with a glow. Cells in reading order (left to right, top to bottom), names are in Thai:
1. กอริลลาสุริยะ 🦍 (3-star, rare)
2. กอริลลาโลกันต์ 🦍 (3-star, normal)
3. วาฬธารา 🐋 (3-star, legendary)
4. จิ้งจอกสุริยะ 🦊 (3-star, normal)
5. วาฬมรณะ 🐋 (3-star, normal)
6. แรดอัคคี 🦏 (3-star, normal)
7. ซอมบี้จันทรา 🧟 (3-star, normal)
8. หมึกยักษ์จักรวาล 🐙 (3-star, rare)
9. เอลฟ์จักรวาล 🧝 (3-star, rare)
10. ยูนิคอร์นจักรวาล 🦄 (3-star, normal)
11. กวางเทพจันทรา 🦌 (3-star, rare)
12. อูฐจักรวาล 🐫 (3-star, normal)
13. เอลฟ์ภูผา 🧝 (3-star, normal)
14. จิ้งจอกโลกันต์ 🦊 (3-star, rare)
15. แรดอเวจี 🦏 (3-star, rare)
16. แวมไพร์ธารา 🧛 (3-star, legendary)
17. เอลฟ์อัคคี 🧝 (3-star, normal)
18. ไดโนเสาร์อัคคี 🦖 (3-star, normal)
19. นกยูงโลกันต์ 🦚 (3-star, normal)
20. นกยูงภูผา 🦚 (3-star, rare)
21. นกยูงจันทรา 🦚 (3-star, rare)
22. วาฬจันทรา 🐋 (3-star, legendary)
23. หมึกยักษ์จันทรา 🐙 (3-star, rare)
24. เอเลี่ยนธารา 👽 (3-star, normal)
25. สิงโตจักรวาล 🦁 (3-star, normal)
```

### assets/cards/sheet9.png
```
Create ONE square image (2048x2048) that is a sprite sheet: an exact 5x5 grid of 25 equal square cells, no gaps, no grid lines, no borders, no text, no numbers. 16-bit pixel art, dark fantasy JRPG style like Ragnarok Online, crisp hard-edged pixels, no anti-aliasing blur, rich colors, consistent lighting from top-left. Each cell has the same plain very dark navy background (#14102a) and one full-body monster centered, filling about 80% of the cell, never crossing into another cell. Higher rarity monsters look more majestic with a glow. Cells in reading order (left to right, top to bottom), names are in Thai:
1. ผู้พิทักษ์นิรันดร์ 🛡️ (1-star, normal)
2. จันทราพิโรธ 🌙 (1-star, common)
3. นักล่านิรันดร์ 🏹 (1-star, common)
4. เทวทูตเกล็ดน้ำแข็ง 😇 (1-star, normal)
5. กระดูกพันธนาการ 🦴 (1-star, normal)
6. ปีศาจเถ้าถ่าน 😈 (1-star, normal)
7. กระดูกพิโรธ 🦴 (1-star, normal)
8. เทวทูตเมตตา 😇 (1-star, common)
9. จันทรารุ่งอรุณ 🌙 (1-star, common)
10. พฤกษาเมตตา 🌳 (1-star, normal)
11. อสูรกายรุ่งอรุณ 👾 (1-star, common)
12. คริสตัลมืดมน 💎 (1-star, normal)
13. นักล่าพันธนาการ 🏹 (2-star, normal)
14. กระดูกเถ้าถ่าน 🦴 (2-star, rare)
15. พฤกษานิรันดร์ 🌳 (2-star, normal)
16. จันทราเกล็ดน้ำแข็ง 🌙 (2-star, normal)
17. กระดูกเมตตา 🦴 (2-star, rare)
18. ผู้พิทักษ์มืดมน 🛡️ (2-star, normal)
19. พฤกษารุ่งอรุณ 🌳 (2-star, common)
20. ดวงดาวพันธนาการ ⭐ (2-star, normal)
21. พลังงานพิโรธ 🔆 (2-star, normal)
22. จันทราพันธนาการ 🌙 (2-star, common)
23. ดวงดาวพิโรธ ⭐ (2-star, common)
24. อสูรกายนิรันดร์ 👾 (2-star, common)
25. พลังงานรุ่งอรุณ 🔆 (2-star, common)
```

### assets/cards/sheet10.png
```
Create ONE square image (2048x2048) that is a sprite sheet: an exact 5x5 grid of 25 equal square cells, no gaps, no grid lines, no borders, no text, no numbers. 16-bit pixel art, dark fantasy JRPG style like Ragnarok Online, crisp hard-edged pixels, no anti-aliasing blur, rich colors, consistent lighting from top-left. Each cell has the same plain very dark navy background (#14102a) and one full-body monster centered, filling about 80% of the cell, never crossing into another cell. Higher rarity monsters look more majestic with a glow. Cells in reading order (left to right, top to bottom), names are in Thai:
1. นักบวชนิรันดร์ ⛪ (2-star, common)
2. สายรุ้งมืดมน 🌈 (3-star, rare)
3. เทวทูตรุ่งอรุณ 😇 (3-star, legendary)
4. นักบวชเกล็ดน้ำแข็ง ⛪ (3-star, normal)
5. นักบวชเมตตา ⛪ (3-star, normal)
6. ผู้พิทักษ์พิโรธ 🛡️ (3-star, normal)
7. ปีศาจมืดมน 😈 (3-star, normal)
8. อสูรกายเถ้าถ่าน 👾 (3-star, rare)
9. นักบวชเถ้าถ่าน ⛪ (3-star, rare)
10. อสูรกายเมตตา 👾 (3-star, rare)
11. นักบวชมืดมน ⛪ (3-star, legendary)
12. ดวงดาวรุ่งอรุณ ⭐ (3-star, normal)
13. กระดูกเกล็ดน้ำแข็ง 🦴 (3-star, normal)
14. ดวงดาวเมตตา ⭐ (3-star, normal)
15. นักล่าพิโรธ 🏹 (3-star, legendary)
16. ลูกมังกรโบราณ 🐲 (1-star, legendary)
17. นางฟ้าแห่งรุ่งอรุณ 🧚 (1-star, legendary)
18. อัศวินน้อยผู้กล้า 🛡️ (1-star, legendary)
19. จิ้งจอกเก้าหาง 🦊 (1-star, legendary)
20. ผีเสื้อแห่งจักรวาล 🦋 (1-star, legendary)
21. แมวนำโชคแห่งสวรรค์ 🐱 (1-star, legendary)
22. ฟีนิกซ์น้อย 🐦 (1-star, legendary)
23. เต่าศิลาโบราณ 🐢 (1-star, legendary)
24. ตุ๊กตาระเบิด 🧨 (1-star, normal)
25. หนูขโมยมานา 🐀 (1-star, normal)
```

### assets/cards/sheet11.png
```
Create ONE square image (2048x2048) that is a sprite sheet: an exact 5x5 grid of 25 equal square cells, no gaps, no grid lines, no borders, no text, no numbers. 16-bit pixel art, dark fantasy JRPG style like Ragnarok Online, crisp hard-edged pixels, no anti-aliasing blur, rich colors, consistent lighting from top-left. Each cell has the same plain very dark navy background (#14102a) and one full-body monster centered, filling about 80% of the cell, never crossing into another cell. Higher rarity monsters look more majestic with a glow. Cells in reading order (left to right, top to bottom), names are in Thai:
1. หอยทากผู้เสียสละ 🐌 (1-star, normal)
2. เด็กหนุ่มขวานคลั่ง 🪓 (1-star, rare)
3. ผีน้อยไม่ยอมตาย 🎃 (1-star, rare)
4. ลูกปีศาจตะกละ 👿 (1-star, rare)
5. นักบวชโลหิต 🩸 (1-star, rare)
6. อัศวินต้องสาป 🗡️ (2-star, normal)
7. กอเลมระเบิด 🧱 (2-star, normal)
8. นักล่าวิญญาณ 🏹 (2-star, rare)
9. ยักษ์โกรธา 👺 (2-star, rare)
10. จอมโจรรัตติกาล 🌒 (2-star, rare)
11. วิหคทมิฬอมตะ 🐦 (2-star, legendary)
12. เพชฌฆาตโลหิต 🔪 (3-star, rare)
13. มังกรพลีชีพ 🐲 (3-star, rare)
14. จอมมารสัญญาเลือด 👹 (3-star, legendary)
15. เทพีผู้เสียสละ 🕊️ (3-star, legendary)
16. ราชันย์ศพคืนชีพ 🧟 (3-star, legendary)
17. เทพบิดาแห่งสรรพสิ่ง 🌌 (4-star, mythic)
18. มังกรปฐมกาลอนันตะ 🐉 (4-star, mythic)
19. ราชินีแห่งกาลเวลา ⌛ (4-star, mythic)
20. อสูรกลืนตะวัน 🌑 (4-star, mythic)
21. จักรพรรดิหมื่นวิญญาณ 👑 (4-star, mythic)
Cells 22-25: leave as empty dark navy.
```

## 2. เอฟเฟกต์ (1 รูปต่อ 1 เอฟเฟกต์) → assets/fx/ชื่อ.png
ต้องเป็นแถบแนวนอนแถวเดียว พื้นหลังดำสนิท (เกมจะทำให้สีดำโปร่งใสเอง) และจำนวนเฟรมต้องตรงตามที่ระบุ

### assets/fx/hit.png
```
Pixel art VFX sprite strip: exactly 6 equal square frames in ONE horizontal row (image aspect ratio 6:1), pure solid black background #000000, no text, no borders, no gaps. Animation of a white-orange slash impact with sparks: starts small, peaks in the middle, fades out in the last frame. Effect centered identically in every frame. 16-bit style, hard-edged pixels, vivid glowing colors.
```

### assets/fx/summon.png
```
Pixel art VFX sprite strip: exactly 6 equal square frames in ONE horizontal row (image aspect ratio 6:1), pure solid black background #000000, no text, no borders, no gaps. Animation of a golden magic summoning circle erupting into a pillar of light: starts small, peaks in the middle, fades out in the last frame. Effect centered identically in every frame. 16-bit style, hard-edged pixels, vivid glowing colors.
```

### assets/fx/heal.png
```
Pixel art VFX sprite strip: exactly 6 equal square frames in ONE horizontal row (image aspect ratio 6:1), pure solid black background #000000, no text, no borders, no gaps. Animation of green healing light with rising plus-shaped sparkles: starts small, peaks in the middle, fades out in the last frame. Effect centered identically in every frame. 16-bit style, hard-edged pixels, vivid glowing colors.
```

### assets/fx/burn.png
```
Pixel art VFX sprite strip: exactly 6 equal square frames in ONE horizontal row (image aspect ratio 6:1), pure solid black background #000000, no text, no borders, no gaps. Animation of a burst of fire that rises and fades: starts small, peaks in the middle, fades out in the last frame. Effect centered identically in every frame. 16-bit style, hard-edged pixels, vivid glowing colors.
```

### assets/fx/bolt.png
```
Pixel art VFX sprite strip: exactly 4 equal square frames in ONE horizontal row (image aspect ratio 4:1), pure solid black background #000000, no text, no borders, no gaps. Animation of a yellow lightning strike with electric arcs: starts small, peaks in the middle, fades out in the last frame. Effect centered identically in every frame. 16-bit style, hard-edged pixels, vivid glowing colors.
```

### assets/fx/poison.png
```
Pixel art VFX sprite strip: exactly 6 equal square frames in ONE horizontal row (image aspect ratio 6:1), pure solid black background #000000, no text, no borders, no gaps. Animation of purple toxic bubbles and mist: starts small, peaks in the middle, fades out in the last frame. Effect centered identically in every frame. 16-bit style, hard-edged pixels, vivid glowing colors.
```

### assets/fx/curse.png
```
Pixel art VFX sprite strip: exactly 6 equal square frames in ONE horizontal row (image aspect ratio 6:1), pure solid black background #000000, no text, no borders, no gaps. Animation of a dark violet swirling curse vortex: starts small, peaks in the middle, fades out in the last frame. Effect centered identically in every frame. 16-bit style, hard-edged pixels, vivid glowing colors.
```

### assets/fx/mana.png
```
Pixel art VFX sprite strip: exactly 6 equal square frames in ONE horizontal row (image aspect ratio 6:1), pure solid black background #000000, no text, no borders, no gaps. Animation of blue mana crystals spiralling upward: starts small, peaks in the middle, fades out in the last frame. Effect centered identically in every frame. 16-bit style, hard-edged pixels, vivid glowing colors.
```

### assets/fx/shield.png
```
Pixel art VFX sprite strip: exactly 4 equal square frames in ONE horizontal row (image aspect ratio 4:1), pure solid black background #000000, no text, no borders, no gaps. Animation of a blue hexagonal energy shield appearing and shimmering: starts small, peaks in the middle, fades out in the last frame. Effect centered identically in every frame. 16-bit style, hard-edged pixels, vivid glowing colors.
```

### assets/fx/levelup.png
```
Pixel art VFX sprite strip: exactly 6 equal square frames in ONE horizontal row (image aspect ratio 6:1), pure solid black background #000000, no text, no borders, no gaps. Animation of a golden star burst with rays, level up: starts small, peaks in the middle, fades out in the last frame. Effect centered identically in every frame. 16-bit style, hard-edged pixels, vivid glowing colors.
```

### assets/fx/death.png
```
Pixel art VFX sprite strip: exactly 6 equal square frames in ONE horizontal row (image aspect ratio 6:1), pure solid black background #000000, no text, no borders, no gaps. Animation of a soul dissolving into red embers: starts small, peaks in the middle, fades out in the last frame. Effect centered identically in every frame. 16-bit style, hard-edged pixels, vivid glowing colors.
```

## 3. ฉากหลัง → assets/bg/ชื่อ.png (หรือ .jpg)

### assets/bg/title.png
```
Pixel art game background, 16:9 (1920x1080), night sky with crescent moon, pine forest, misty mountains and a distant castle on a cliff, empty space in the upper middle for a logo. 16-bit dark fantasy, purple-blue night palette with warm torch light. Background only: no UI, no buttons, no panels, no text, no logo, no cards, no characters in the centre.
```

### assets/bg/menu.png
```
Pixel art game background, 16:9 (1920x1080), night forest with a gothic castle and stone bridge with torches, ruins in the foreground, calm darker areas on the left and right for menu panels. 16-bit dark fantasy, purple-blue night palette with warm torch light. Background only: no UI, no buttons, no panels, no text, no logo, no cards, no characters in the centre.
```

### assets/bg/play.png
```
Pixel art game background, 16:9 (1920x1080), castle courtyard at night with stone walls, towers and braziers, darker centre. 16-bit dark fantasy, purple-blue night palette with warm torch light. Background only: no UI, no buttons, no panels, no text, no logo, no cards, no characters in the centre.
```

### assets/bg/pvp.png
```
Pixel art game background, 16:9 (1920x1080), stone arena at night with banners, crossed weapons and torches, darker centre. 16-bit dark fantasy, purple-blue night palette with warm torch light. Background only: no UI, no buttons, no panels, no text, no logo, no cards, no characters in the centre.
```

### assets/bg/shop.png
```
Pixel art game background, 16:9 (1920x1080), dungeon treasure vault with a faint purple magic circle on the floor. 16-bit dark fantasy, purple-blue night palette with warm torch light. Background only: no UI, no buttons, no panels, no text, no logo, no cards, no characters in the centre.
```

### assets/bg/battle.png
```
Pixel art game background, 16:9 (1920x1080), top-down view of a stone duel arena floor with gargoyles and blue torches around the edges, plain centre. 16-bit dark fantasy, purple-blue night palette with warm torch light. Background only: no UI, no buttons, no panels, no text, no logo, no cards, no characters in the centre.
```
