# ระบบธีมของ CSM SERVICE

## Christmas Day 2028

ธีมที่เลือกใช้อยู่คือ `christmas-2028` โดยใช้พื้นหลังแดงเข้มและสีแดง ขาว เขียวเป็นสีเน้น ภาพ SVG ใน `assets/img/christmas-2028/` ใช้กับฉาก Login และการ์ด Home ทั้ง 3 ใบ เปิด `christmas-2028-preview.html` เพื่อดู Home, Login, ฟอร์มและ Modal ตัวอย่างโดยไม่ต้องเข้าสู่ระบบ สีหน้าแอปใช้ token ใน `assets/css/christmas-2028-theme.css` ร่วมกับ `theme-components.css` ส่วนรายงานที่เปิดแยกใช้ `assets/css/christmas-2028-report.css` สำหรับการแสดงบนหน้าจอเท่านั้น งานพิมพ์และข้อมูลรายงานยังคงเดิม

ธีมนี้เปิดตามการเลือกใน `index.html` ทันทีผ่าน `ON_DEMAND_THEMES` ใน `theme-schedule.js` ไม่ต้องรอถึงวันที่ 25 ธันวาคม 2028 ใช้ `?theme-preview=default` หรือ `?theme-preview=loy-krathong` เพื่อตรวจธีมอื่นชั่วคราว เอฟเฟกต์หิมะหยุดเมื่อเปิดการตั้งค่าลดการเคลื่อนไหว หน้า `hr-evaluation`, `hr-evaluation-report` และ `labour-grievance` ไม่รับธีมนี้

โครงสร้างธีมแบ่งเป็น 3 ส่วน:

1. `assets/css/theme-components.css` กำหนดรูปแบบร่วมของเมนู การ์ด ฟอร์ม ปุ่ม ตาราง Modal หน้า Login และ Loader ผ่านตัวแปร `--theme-*` โดยไม่แตะหน้าที่ไม่มี `data-theme`.
2. `assets/css/loy-krathong-theme.css` กำหนดธีมลอยกระทงโทนน้ำเงินเข้ม–ทอง รวมรายละเอียดภาพผิวน้ำ กรอบโลโก้ หน้า Home, Login และ Loader.
3. `assets/js/theme.js` รวมภาพการ์ดหน้า Home และรายชื่อหน้าที่ยกเว้นธีม.
4. `assets/js/theme-schedule.js` กำหนดวันเริ่มและวันสิ้นสุดของธีมตามเวลาไทย. เมื่ออยู่นอกช่วง ระบบจะใช้ธีมมาตรฐานโดยอัตโนมัติทั้งหน้าแอป Login และรายงานแยก.

เอฟเฟกต์ของธีมลอยกระทงอยู่ใน `assets/css/loy-krathong-theme.css`: แสงสะท้อนผิวน้ำบน Hero, การตอบสนองของการ์ดและเมนู และแถบ Loader. กฎ `prefers-reduced-motion` จะปิดการเคลื่อนไหวเมื่อผู้ใช้ตั้งค่าลดการเคลื่อนไหวไว้. ตัวอย่างแบบโต้ตอบอยู่ที่ `docs/loy-krathong-preview.html`.

## สร้างธีมใหม่

1. สร้างไฟล์ CSS ใหม่ เช่น `assets/css/new-theme.css`. ใส่ `body[data-theme="new-theme"] { ... }` และกำหนดค่า `--theme-*` ตามรายการใน `theme-components.css`. เริ่มจากสีพื้นหลัง พื้นผิว ตัวอักษร กรอบ (`--theme-frame-width`, `--theme-home-frame-width`, `--theme-frame-line`, `--theme-frame-shadow`, `--theme-inset-line`), ปุ่ม Modal และภาพ Hero. เพิ่ม CSS เฉพาะธีมเท่าที่จำเป็น.
2. ใน `index.html` เปลี่ยนค่า `<body data-theme="loy-krathong">` เป็นชื่อธีมใหม่ และเปลี่ยนลิงก์ `loy-krathong-theme.css` เป็นไฟล์ใหม่. โหลด `theme-components.css` ก่อน CSS ของธีมเสมอ.
3. ถ้ามีภาพการ์ดใหม่ ให้เพิ่มชื่อธีมและภาพ `engineering`, `mobility`, `hr` ใน `serviceImages` ของ `assets/js/theme.js`. หากไม่เพิ่ม ระบบใช้ภาพต้นฉบับใน `assets/img/home/`.
4. เปลี่ยนภาพฉาก Login ใน `index.html` และภาพ Logo / Loader เฉพาะธีมใน CSS ใหม่ตามต้องการ.
5. รายงานสำหรับพิมพ์ 3 หน้าใช้ `assets/css/report-theme.css` ร่วมกัน และรับสีรวมถึงกรอบ (`--report-paper-frame`) จาก `assets/css/loy-krathong-report.css` เฉพาะการแสดงบนจอ. กฎพิมพ์กระดาษและโครงข้อมูลยังอยู่ในหน้าเดิม.

หน้า `hr-evaluation`, `hr-evaluation-report` ยังคงใช้หน้าตาเดิมตาม `THEME_EXCLUDED_PAGES` ใน `theme.js`. หน้า `labour-grievance.html` เป็นหน้าแยกและไม่ได้โหลด CSS ของธีม.

ช่วงลอยกระทงปัจจุบันคือ 1 พฤศจิกายน 2026 เวลา 00:00 ถึงก่อน 1 ธันวาคม 2026 เวลา 00:00 (`+07:00`). เมื่อต้องการเปลี่ยนช่วง ให้แก้เฉพาะ `THEME_SCHEDULES` ใน `assets/js/theme-schedule.js`.

หลังเปลี่ยนธีมให้ตรวจหน้า Home, หน้าแบบฟอร์ม, ตาราง, Modal, Login, Loader, รายงานบนจอ และหน้าที่ยกเว้น แล้วรัน `npm run build`.
