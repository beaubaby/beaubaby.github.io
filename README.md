# PS Stories

เว็บส่วนตัวแบบ static สร้างด้วย Astro และ deploy ด้วย GitHub Pages รายละเอียดทั้งหมดอยู่ใน `spec.md`

## เริ่มใช้

ต้องมี Node 22.23.4 ขึ้นไป

```sh
npm ci
npm run dev
```

## สิ่งที่ต้องเติมก่อนเปิดเว็บ

| สิ่งที่เติม | ที่ไหน |
| --- | --- |
| CV | `public/files/cv.pdf` |
| Success Stories | `public/files/success-stories.pdf` |
| GitHub username ถ้าเปลี่ยนจาก `beaubaby` | `SITE_ORIGIN` ใน `site.config.mjs` |

ค่าที่ยังว่างจะทำให้ปุ่มหรือส่วนนั้นไม่แสดง ดูว่ายังขาดอะไรด้วย `npm run build && npm run check:release`

## เขียนโพสต์

สร้างไฟล์ `src/content/blog/ชื่อ-ภาษาอังกฤษ.md` ชื่อไฟล์จะเป็นที่อยู่ของโพสต์

```md
---
title: ชื่อโพสต์
description: สรุปไม่เกิน 160 ตัวอักษร
date: 2026-12-25
category: life
lang: th
draft: true
---

เนื้อหา
```

รูปปก (ไม่บังคับ): วางรูปไว้ข้างไฟล์โพสต์ แล้วเพิ่ม `cover: ./ชื่อรูป.jpg` กับ `coverAlt: คำอธิบายรูป`

หมวดที่ใช้ได้: `tech`, `travel`, `food`, `books`, `life` ถ้าเป็น `books` ต้องเพิ่ม `author: ชื่อผู้เขียนหนังสือ` ด้วย เปลี่ยนเป็น `draft: false` เมื่อพร้อมแสดง

งานวิจัยอยู่ใน `src/content/research/` และขึ้นที่หน้า Research ส่วนกิจกรรมอยู่ใน `src/content/events/` ทั้งสองแบบไม่ใช้ `category`

ถ้า repo เป็น public คนอื่นอ่านไฟล์ที่เป็น `draft: true` บน GitHub ได้

## ตรวจ

```sh
npm test
```

ชุดเต็มที่ GitHub Actions รัน ต้องมี Chromium ของ Playwright

```sh
npx playwright install chromium
npm run test:ci
```

## Deploy

1. สร้าง repo ชื่อ `beaubaby.github.io` แล้ว push code เข้า branch `main`
2. เปิด **Settings > Pages** แล้วตั้ง **Source** เป็น **GitHub Actions**
3. push ครั้งต่อไปจะ deploy เองเมื่อเทสต์ผ่าน

ถ้าใช้ชื่อ repo อื่น ให้ตั้ง `BASE = '/ชื่อ-repo'` ใน `site.config.mjs`
