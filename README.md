# Simple Calculator

โปรเจกต์นี้เป็นเว็บแอปเครื่องคิดเลขอย่างง่าย (Simple Calculator)  
พัฒนาด้วย HTML, CSS และ JavaScript โดยออกแบบตาม Wireframe ที่กำหนด

---

## 📌 Features

- คำนวณเลขพื้นฐาน: บวก (+), ลบ (-), คูณ (×), หาร (÷)
- ปุ่มตัวเลข 0–9 และจุดทศนิยม (.)
- ปุ่มล้างค่า (AC)
- แสดงผลลัพธ์บนหน้าจอ
- แสดงประวัติการคำนวณ (History)
- รองรับการแสดงผลบนอุปกรณ์มือถือ (Responsive)

---

## 🎨 UI & Layout

- ใช้ **CSS Grid** สำหรับปุ่มตัวเลข (3 columns)
- ใช้ **Flexbox** สำหรับปุ่ม Operator
- Display มี border, padding และจัดข้อความชิดขวา
- History มี `max-height` และ `overflow-y: auto` (สามารถ scroll ได้)
- สีปุ่ม:
  - ปุ่มตัวเลข: สีเทา
  - Operator: สีน้ำเงิน
  - Equals (=): สีเขียว
  - AC: สีแดง

---

## 📂 Project Structure
