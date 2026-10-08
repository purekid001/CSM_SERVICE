# เปลี่ยนธีมของ CSM SERVICE

โครงสร้างธีมแบ่งเป็น 3 ส่วน:

1. `assets/css/theme-components.css` กำหนดรูปแบบร่วมของเมนู การ์ด ฟอร์ม ปุ่ม ตาราง Modal หน้า Login และ Loader ผ่านตัวแปร `--theme-*` โดยไม่แตะหน้าที่ไม่มี `data-theme`.
2. `assets/css/halloween-theme.css` กำหนดค่าธีม Halloween ไว้ตอนต้นไฟล์ และเก็บรายละเอียดเฉพาะฤดูกาล เช่น ภาพท่าเรือกลางคืนและกรอบโลโก้.
3. `assets/js/theme.js` รวมภาพการ์ดหน้า Home และรายชื่อหน้าที่ยกเว้นธีม.

เอฟเฟกต์เคลื่อนไหวของ Halloween อยู่ใน `assets/css/halloween-theme.css` ทั้งหมด: ฟักทองกับดาวบนแถบชื่อระบบ ประกายบน Hero การตอบสนองเมื่อชี้การ์ด และแสงกับการเปิดเมนูย่อยในแถบด้านซ้าย หน้าอื่นจึงไม่รับเอฟเฟกต์นี้ และกฎ `prefers-reduced-motion` ปิดการเคลื่อนไหวเมื่อผู้ใช้ตั้งค่าไว้. ลองเมนูได้ที่ `docs/halloween-menu-preview.html`.

## สร้างธีมใหม่

1. สร้างไฟล์ CSS ใหม่ เช่น `assets/css/new-theme.css`. ใส่ `body[data-theme="new-theme"] { ... }` และกำหนดค่า `--theme-*` ตามรายการใน `theme-components.css`. เริ่มจากสีพื้นหลัง พื้นผิว ตัวอักษร กรอบ (`--theme-frame-width`, `--theme-home-frame-width`, `--theme-frame-line`, `--theme-frame-shadow`, `--theme-inset-line`), ปุ่ม Modal และภาพ Hero. เพิ่ม CSS เฉพาะธีมเท่าที่จำเป็น.
2. ใน `index.html` เปลี่ยนค่า `<body data-theme="halloween">` เป็นชื่อธีมใหม่ และเปลี่ยนลิงก์ `halloween-theme.css` เป็นไฟล์ใหม่. โหลด `theme-components.css` ก่อน CSS ของธีมเสมอ.
3. ถ้ามีภาพการ์ดใหม่ ให้เพิ่มชื่อธีมและภาพ `engineering`, `mobility`, `hr` ใน `serviceImages` ของ `assets/js/theme.js`. หากไม่เพิ่ม ระบบใช้ภาพต้นฉบับใน `assets/img/home/`.
4. เปลี่ยนภาพฉาก Login ใน `index.html` และภาพ Logo / Loader เฉพาะธีมใน CSS ใหม่ตามต้องการ.
5. รายงานสำหรับพิมพ์ 3 หน้าใช้ `assets/css/report-theme.css` ร่วมกัน และรับสีรวมถึงกรอบ (`--report-paper-frame`) จาก `assets/css/halloween-report.css` เฉพาะการแสดงบนจอ หากเปลี่ยนธีมทั้งระบบ ให้ทำไฟล์สีรายงานสำหรับธีมใหม่และเปลี่ยนลิงก์ใน `reports/eng/reporteng01.html`, `reports/hr/reporthr01.html`, `reports/hr/reporthr02.html`. กฎพิมพ์กระดาษอยู่ในหน้าเดิม.

หน้า `hr-evaluation`, `hr-evaluation-report` ยังคงใช้หน้าตาเดิมตาม `THEME_EXCLUDED_PAGES` ใน `theme.js`. หน้า `labour-grievance.html` เป็นหน้าแยกและไม่ได้โหลด CSS ของธีม.

หลังเปลี่ยนธีมให้ตรวจหน้า Home, หน้าแบบฟอร์ม, ตาราง, Modal, Login, Loader, รายงานบนจอ และหน้าที่ยกเว้น แล้วรัน `npm run build`.
