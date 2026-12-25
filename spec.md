# PS Stories: spec

สถานะ: ใช้งานแล้ว แก้ล่าสุด 25 ธ.ค. 2026 (หน้าตาแบบ WordPress เดิม, Books อยู่ใต้ Blog, Research แยกหน้า)
ที่มา: phisinee.wordpress.com (10 หน้า) และแผนผัง PS Stories Architecture

จุดที่ขึ้นต้นด้วย `TODO` คือข้อมูลที่เจ้าของเว็บต้องเติม จุดที่เขียนว่า "ข้อเสนอ" คือสิ่งที่เลือกไว้ให้และเปลี่ยนได้

## 1. เว็บนี้ทำให้ใคร

| ผู้ใช้ | มาเพื่ออะไร | ต้องได้อะไรกลับไป |
| --- | --- | --- |
| HR agency | ประเมินประสบการณ์ทำงาน | ประวัติย่อ, CV และช่องทางติดต่อ |
| แบรนด์หรือผู้ที่อยากให้เป็น influencer | ดูว่าสไตล์และกลุ่มผู้ติดตามเหมาะไหม | โพสต์ในบล็อก ช่องทางโซเชียล และวิธีติดต่อ |
| ผู้อ่านที่ชอบเนื้อหา | อ่านบล็อกและสนับสนุน | โพสต์อ่านจบในเว็บ และปุ่ม Donate |

ลำดับความสำคัญเมื่อต้องเลือก: HR agency และแบรนด์มาก่อนผู้อ่านทั่วไป

## 2. ขอบเขต

**ทำในเวอร์ชันแรก**

- หน้า Home, About, Blog, Research, หน้าอ่านโพสต์, Contact และ 404
- บล็อก 5 หมวด: Tech, Travel, Food, Books, Life
- Donate ผ่านหน้าของผู้ให้บริการภายนอก
- นำบทความ Medium เดิม 1 บทความมาลงฉบับเต็ม
- Deploy อัตโนมัติจาก GitHub

**ยังไม่ทำ**

- ระบบสมาชิก คอมเมนต์ ฐานข้อมูล และแบบฟอร์มติดต่อ
- รับข้อมูลบัตรหรือรับเงินในตัวเว็บ
- หน้าเขียนโพสต์ในเว็บ เพราะเวอร์ชันนี้เขียนเป็นไฟล์ Markdown บน GitHub
- ฝังหน้า Medium ด้วย iframe

## 3. แผนผังเว็บ

```mermaid
flowchart TD
  H[Home /] --> A[About /about/]
  H --> B[Blog /blog/]
  H --> R[Research /research/]
  H --> C[Contact /contact/]
  A --> V[Volunteers & Events /volunteers/]
  B --> CAT[หมวด /blog/category/ชื่อหมวด/]
  CAT --> P[โพสต์ /blog/ชื่อโพสต์/]
  R --> RP[บันทึกงานวิจัย /research/ชื่อเรื่อง/]
  H -. Donate .-> D[หน้าของผู้ให้บริการ donate]
  P -. Donate .-> D
  RP -. Donate .-> D
```

**เมนูหลัก:** About, Blog (Tech, Travel, Food, Books อยู่ข้างใต้), Research, Contact และปุ่ม Donate บนมือถือหมวดของ Blog อยู่ในหน้า Blog และหน้า Home

**กฎหน้าว่าง**

- Tech, Travel, Food, Books และ Research แสดงเสมอ ถ้ายังไม่มีเนื้อหา หน้านั้นต้องบอกว่ายังไม่มีอะไร ไม่ปล่อยว่าง
- Life และ Volunteers ยังไม่ขึ้นและไม่สร้างหน้า จนกว่าจะมีเนื้อหาที่ `draft: false` อย่างน้อย 1 รายการ

**หน้าตา:** ตาม phisinee.wordpress.com คือพื้นขาว ตัวหนังสือสีเทาเข้ม ฟอนต์ Figtree แบบบาง 16px (ภาษาไทยใช้ Anuphan) เมนูอยู่ด้านซ้ายบนจอกว้าง และใช้เส้นสีเทาบางแทนพื้นสี

## 4. รายละเอียดแต่ละหน้า

### Home

1. ชื่อ และ 1 ประโยคว่าทำอะไร
2. ปุ่ม 2 ปุ่ม: `View CV` และ `Contact` ต้องเห็นบนมือถือโดยไม่ต้องเลื่อน
3. รูปโปรไฟล์ และโพสต์ล่าสุดไม่เกิน 3 โพสต์
4. รายการหมวดและ Research พร้อมลิงก์
5. ปุ่ม Donate

### About

- รูปโปรไฟล์, Who am I, Work Experience, Projects & Portfolio และ Let’s connect ข้อความมาจากหน้า About เดิม
- ลิงก์ CV (PDF) และ Success Stories and Experiences (PDF)
- Awards & Certificates แสดงเมื่อมีข้อมูลเท่านั้น

### Blog และหน้าอ่านโพสต์

- หน้า Blog เรียงจากใหม่ไปเก่า และเลือกดูตามหมวดได้
- หน้าโพสต์มีชื่อ วันที่ หมวด เนื้อหา และปุ่ม Donate ท้ายบทความ หมวด Books แสดงชื่อผู้เขียนหนังสือด้วย
- ถ้ามี `originalUrl` ให้แสดงข้อความ "Originally published on Medium" พร้อมลิงก์

### Research

- แยกจาก Blog เรียงจากใหม่ไปเก่า และไม่ขึ้นในโพสต์ล่าสุดของ Home
- หน้าอ่านใช้รูปแบบเดียวกับโพสต์

### Contact

- อีเมลเป็นทั้งปุ่ม `mailto:` และข้อความที่คัดลอกได้
- ลิงก์ LinkedIn, Instagram, Facebook และ GitHub
- ข้อเสนอ: ไม่แสดงที่อยู่และเบอร์โทร

## 5. ระบบทำงานอย่างไร

```mermaid
flowchart LR
  O[เจ้าของเว็บ] -->|เขียน .md แล้ว push| G[GitHub repo]
  G -->|GitHub Actions| T[build และตรวจ]
  T -->|ผ่านทุกข้อ| S[GitHub Pages]
  T -->|ไม่ผ่าน| X[หยุด เว็บเดิมยังอยู่]
  R[ผู้เข้าชม] --> S
  S -->|ลิงก์| F[หน้า donate]
  S -->|ลิงก์| M[โซเชียลและ Medium]
```

| ส่วน | ข้อเสนอ | เหตุผล |
| --- | --- | --- |
| Framework | Astro แบบ static | เหมาะกับเว็บเนื้อหา และเขียนโพสต์เป็น Markdown ได้ |
| ที่เก็บเนื้อหา | ไฟล์ Markdown ใน repo | ไม่มีฐานข้อมูลให้ดูแล และย้อนเวอร์ชันได้ |
| Hosting | GitHub Pages | deploy จาก repo เดียวกัน |
| Donate | Ko-fi | ผู้สนับสนุนจ่ายที่หน้า Ko-fi เงินเข้าบัญชี PayPal หรือ Stripe ของเจ้าของ |

**วิธีเขียนโพสต์ใหม่**

1. สร้างไฟล์ใน `src/content/blog/` จากหน้าเว็บ GitHub หรือจากเครื่อง
2. ใส่ frontmatter ตามข้อ 6 แล้วเขียนเนื้อหา
3. ตั้ง `draft: false` แล้ว commit เข้า `main` เว็บจะ deploy เอง

## 6. โครงสร้างไฟล์และข้อมูล

```text
.
├── .github/workflows/deploy.yml
├── .claude/agents/qa-product-engineer.md   ผู้ตรวจ code
├── astro.config.mjs
├── site.config.mjs         ที่อยู่เว็บและ base
├── package.json
├── package-lock.json
├── public/files/            CV และ PDF
├── src/
│   ├── config.ts            ชื่อเว็บ อีเมล โซเชียล ลิงก์ donate
│   ├── content.config.ts    ตรวจ frontmatter ตอน build
│   ├── content/blog/        โพสต์ .md
│   ├── content/research/    บันทึกงานวิจัย .md
│   ├── content/events/      กิจกรรม .md
│   ├── layouts/
│   ├── components/
│   └── pages/
├── tests/                   Playwright
└── spec.md
```

**Frontmatter ของโพสต์** ถ้าผิดจากตารางนี้ build ต้องไม่ผ่าน

| ฟิลด์ | ชนิด | บังคับ | หมายเหตุ |
| --- | --- | --- | --- |
| `title` | string | ใช่ | |
| `description` | string | ใช่ | ไม่เกิน 160 ตัวอักษร |
| `date` | date | ใช่ | |
| `category` | `tech`, `travel`, `food`, `books`, `life` | ใช่ | Research ไม่ใช้ฟิลด์นี้ |
| `author` | string | เฉพาะ `books` | ชื่อผู้เขียนหนังสือ หมวดอื่นใส่ไม่ได้ |
| `lang` | `th`, `en` | ใช่ | ใช้กับ `lang` ของบทความ |
| `draft` | boolean | ใช่ | `true` จะไม่ขึ้นเว็บ |
| `cover` และ `coverAlt` | string | ไม่ | ถ้ามี `cover` ต้องมี `coverAlt` |
| `originalUrl` | URL | ไม่ | ใช้กับบทความที่ย้ายมา |

**ค่าใน `src/config.ts`**

| ค่า | ต้องเติม |
| --- | --- |
| `SITE_ORIGIN` ใน `site.config.mjs` | ใส่แล้ว: `https://beaubaby.github.io` |
| `SITE.email` | ใส่แล้ว |
| `SITE.donateUrl` | ใส่แล้ว: `https://ko-fi.com/ps_beau` |
| `SOCIALS` | ย้ายจากหน้า About เดิม |

ระหว่าง build ถ้าค่าใดยังว่าง ให้ซ่อนปุ่มหรือส่วนนั้นไว้ ก่อนปิดงานทุกค่าต้องครบตามข้อ 9

## 7. Donate

- ปุ่ม Donate เป็นลิงก์ธรรมดาไปที่ `SITE.donateUrl` อยู่ใน header, footer และท้ายโพสต์
- เว็บไม่รับ ไม่ส่ง และไม่เก็บข้อมูลการจ่ายเงิน เพราะ GitHub ระบุว่าไม่ควรใช้ Pages กับธุรกรรมที่มีข้อมูลอ่อนไหว เช่น เลขบัตร
- Ko-fi เก็บ 5% จากยอด donate ครั้งเดียวในสถานะเริ่มต้น และปิดได้ในการตั้งค่า ส่วน PayPal หรือ Stripe มีค่าธรรมเนียมของตัวเอง
- ก่อนเลือก ให้เช็กว่า PayPal หรือ Stripe เปิดรับเงินในประเทศที่จะรับเงินได้

## 8. ย้ายเนื้อหาเดิม

| ของเดิม | ทำอะไร |
| --- | --- |
| Home, About, รูปโปรไฟล์ | ย้ายและปรับข้อความให้ตรงกับผู้ใช้ในข้อ 1 |
| CV และ Success Stories (PDF) | ย้ายหลังเจ้าของตรวจข้อมูลส่วนตัวและข้อมูลบริษัทในไฟล์แล้ว |
| โพสต์ Temp | ไม่ย้าย |
| Tech 3 รายการที่ลิงก์ซ้ำกัน | เหลือ 1 บทความ ลงฉบับเต็มพร้อมรูป 2 รูปและ code 4 ชุด |
| Food, Research, Books | มีหน้าในเว็บใหม่ แต่ยังไม่มีเนื้อหาให้ย้าย |
| Volunteers | ไม่ย้าย เพราะยังว่าง |

หลังบทความขึ้นเว็บใหม่แล้ว ให้ตั้ง canonical link ในบทความเดิมบน Medium ให้ชี้มาที่เว็บใหม่ เพื่อบอก search engine ว่าต้นฉบับอยู่ที่ไหน

## 9. เสร็จแปลว่าอะไร

ทุกข้อต้องผ่าน ใครตรวจก็ต้องได้ผลเดียวกัน จอมือถือที่ใช้ตรวจคือ 390 x 844 px

| # | เกณฑ์ | วิธีตรวจ |
| --- | --- | --- |
| 1 | Home บนมือถือเห็นชื่อ, `View CV` และ `Contact` ครบโดยไม่ต้องเลื่อน | Playwright |
| 2 | `View CV` เปิดไฟล์ PDF ได้ ตอบกลับสถานะ 200 | Playwright |
| 3 | จาก Home ไปถึงอีเมลติดต่อได้ใน 2 คลิก | Playwright |
| 4 | ปุ่ม Donate มีใน header, footer และทุกโพสต์ และชี้ไปที่ `SITE.donateUrl` เดียวกัน | Playwright |
| 5 | กด Donate แล้วเจอหน้าที่เป็นชื่อเจ้าของเว็บ และยอดทดสอบจริง 1 ครั้งขึ้นในบัญชีผู้รับ | เจ้าของตรวจเอง |
| 6 | ไม่มีช่องกรอกข้อมูลบัตรในทุกหน้า | Playwright |
| 7 | ลิงก์ภายในทุกลิงก์ไม่เจอ 404 | link checker ใน CI |
| 8 | ลิงก์ภายนอกทุกลิงก์เปิดได้ โดยกดโซเชียลเองเพราะเว็บเหล่านี้อาจบล็อกตัวตรวจอัตโนมัติ | link checker และกดเอง |
| 9 | เมนูมี Tech, Travel, Food, Books ใต้ Blog และ Research แยกต่างหาก ทุกหน้ามีเนื้อหา หรือบอกชัดว่ายังไม่มี | เทสต์หลัง build |
| 10 | ไม่มีคำว่า `TODO`, `Temp`, `lorem` หรือ "Discover a world of possibilities" ใน `dist/` | grep ใน CI |
| 11 | บทความจาก Medium อ่านจบในเว็บ มีรูป 2 รูป code 4 ชุด และลิงก์ต้นฉบับ | Playwright |
| 12 | ทุกหน้าไม่เลื่อนไปด้านข้างบนมือถือ | Playwright |
| 13 | Lighthouse มือถือของ Home และหน้าโพสต์ได้ Performance และ Accessibility อย่างน้อย 90 | Lighthouse |
| 14 | push โพสต์ใหม่ที่ `draft: false` เข้า `main` แล้วเห็นบนเว็บโดยไม่ต้องทำอะไรเพิ่ม | ทดสอบ 1 โพสต์ |
| 15 | โพสต์ที่ `draft: true` ไม่มีหน้าในเว็บ | Playwright |

## 10. Deploy

1. สร้าง repo แบบ public ข้อเสนอคือชื่อ `<username>.github.io` เพื่อไม่ต้องตั้ง `BASE`
2. ไปที่ **Settings > Pages** แล้วตั้ง **Source** เป็น **GitHub Actions**
3. ใส่ `SITE_ORIGIN` ใน `site.config.mjs` เป็น `https://<username>.github.io`
4. commit `package-lock.json` เพราะ action ใช้ไฟล์นี้เลือก package manager
5. เพิ่ม workflow ด้านล่าง

```yaml
name: Deploy
on:
  push:
    branches: [main]
  pull_request:
  workflow_dispatch:
permissions:
  contents: read
concurrency:
  group: pages-${{ github.ref }}
  cancel-in-progress: false
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - run: npx playwright install --with-deps chromium
      - run: npm test
      - run: npm run test:browser
      # These two still run when an earlier check fails, so one push shows every problem.
      - run: npm run test:lighthouse
        if: ${{ !cancelled() }}
      - run: npm run test:links
        if: ${{ !cancelled() }}
  build:
    if: github.ref == 'refs/heads/main'
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: withastro/action@v6
  deploy:
    if: github.ref == 'refs/heads/main'
    needs: build
    runs-on: ubuntu-latest
    permissions:
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v5
```

`npm run test:ci` รัน Playwright, link checker, การค้นหาข้อความค้าง และ Lighthouse ตามข้อ 9 เช็กเลขเวอร์ชันของ action อีกครั้งก่อนใช้

**ข้อควรรู้**

- repo แบบ public ทำให้คนอื่นเห็นทุกไฟล์ รวมถึงโพสต์ที่ `draft: true` และประวัติของไฟล์ที่ลบแล้ว
- GitHub Pages ไม่อนุญาตให้ใช้เป็น hosting ฟรีสำหรับธุรกิจออนไลน์ ถ้าเริ่มขายสินค้าหรือบริการผ่านเว็บ ให้ย้าย hosting
- เว็บที่เผยแพร่มีขนาดได้ไม่เกิน 1 GB

## 11. ลำดับการ build

1. ตั้งโปรเจกต์, config, layout, เมนู และ workflow แล้ว deploy หน้าเปล่าให้ผ่าน
2. Home, About และ Contact
3. Blog, หมวด และบทความ Medium
4. Donate
5. เปิดเทสต์ให้ครบทุกข้อในข้อ 9 แล้วแก้จนผ่าน (ลำดับ 1 ถึง 4 เปิดเฉพาะเทสต์ของส่วนที่ทำแล้ว)

**ผู้ตรวจ code:** หลังจบแต่ละลำดับ ให้ `qa-product-engineer` ตรวจก่อน merge เข้า `main` ผู้ตรวจต้องไม่ใช่ตัวที่เขียน code และรายงานอย่างเดียว ไม่แก้ code ถ้าพบ Blocker ให้แก้แล้วตรวจซ้ำ

## 12. สิ่งที่เจ้าของต้องเตรียม

- [x] บัญชี donate และลิงก์
- [x] อีเมลที่จะแสดงบนเว็บ
- [ ] CV และ Success Stories ที่ตรวจแล้วว่าเผยแพร่ได้
- [x] ชื่อ GitHub username ที่จะใช้
