# Pixel Card Arena (PC)

## ขึ้น GitHub Pages
1. สร้าง repository ใหม่ แล้วอัปโหลดทุกอย่างในโฟลเดอร์นี้ (index.html ต้องอยู่ชั้นบนสุด)
2. Settings → Pages → Source: Deploy from a branch → main / (root) → Save
3. รอสักครู่ เกมจะอยู่ที่ https://ชื่อผู้ใช้.github.io/ชื่อ-repo/

## ต่อ Google Sheet
1. เปิด Apps Script เดิม วาง Code.gs ใหม่ทับ (ไฟล์ Index เดิมใน Apps Script ไม่ต้องใช้แล้ว)
2. Deploy → Manage deployments → ดินสอ → New version → Who has access: Anyone → Deploy
3. คัดลอก URL ที่ลงท้าย /exec ไปใส่ใน config.js ช่อง API_URL แล้วอัปโหลด config.js ใหม่

## Firebase (PVP)
ใส่ apiKey / appId ใน config.js ให้แล้ว แนะนำเพิ่มโดเมน ชื่อผู้ใช้.github.io ที่ Authentication → Settings → Authorized domains

## รูป
ดู GEMINI_PROMPTS.md แล้ววางรูปการ์ดใน assets/cardart (เอฟเฟกต์และฉากหลังเดิมยังใช้ assets/bg, assets/fx)

## ก่อนขึ้น Steam (ยังไม่ได้ทำ)
- เกมฝั่งผู้เล่นเป็นคนคำนวณเงินและการ์ดเอง คนที่รู้วิธีแก้ค่าได้ ควรย้ายการคำนวณไปฝั่งเซิร์ฟเวอร์
- รหัสผ่านเก็บเป็นแฮชแบบง่าย ควรเปลี่ยนไปใช้ Firebase Authentication (อีเมล/รหัสผ่าน)
- ครอบเป็นแอปด้วย Electron หรือ Tauri แล้วเชื่อม Steamworks
- ตรวจสิทธิ์การใช้โลโก้ Claude, ชื่อ และภาพทั้งหมดก่อนวางขาย

## โครงสร้าง (อัปเดต)
- index.html = กรอบจอ 16:9 (เปิดไฟล์นี้) · game.html = ตัวเกม
- ข้อมูลการ์ด: data/cards.js
- รูปการ์ดเต็มใบ: assets/cardart/ (ชื่อไฟล์ตาม GEMINI_PROMPTS.md)
- หีบ: assets/chest/{wood,iron,gold,royal,mythic}.png
- กรอบข้างจอ (ไม่บังคับ): assets/bg/side.png
