# 03. Rates, Work & Relative Speed
**Thai Title:** อัตราเร็ว งาน และความเร็วสัมพัทธ์  |  **Section:** QR  |  **Estimated Study Time:** 30 minutes

## Core Overview & 705+ Mental Model
Structure RTW (Rate × Time = Work/Distance) tables cleanly and master combined work rates and round-trip average speed.

**Thai Summary:** จัดตาราง อัตรา × เวลา = งาน/ระยะทาง ให้เป็นระบบ พร้อมสูตรลัดงานร่วมกันและความเร็วเฉลี่ยไป-กลับ

**705+ Intuitive Mental Model (EN):** Every Rate/Work/Distance question obeys one law: Rate × Time = Output. When objects move toward each other (or machines work together), ADD their rates. When one chases another, SUBTRACT their rates!

**แก่นวิธีคิดระดับ 705+ (TH):** โจทย์อัตราเร็วและงานทั้งหมดใช้กฎเดียวคือ อัตรา × เวลา = ผลลัพธ์ ถ้าวิ่งสวนกันหรือช่วยกันทำงานให้ "บวกอัตรา" แต่ถ้าวิ่งไล่ตามกันให้ "ลบอัตรา"!

## Core Rules & Frameworks
1. **Always add RATES, never add times! Combined rate = 1/A + 1/B = (A + B) / (AB).** — ต้องบวกที่ "อัตราการทำงาน" เสมอ ห้ามเอาเวลามาบวกหรือเฉลี่ยกัน! เวลาร่วม = (A × B) / (A + B)
2. **Average Speed = Total Distance / Total Time (never the simple average of two speeds unless times are equal).** — ความเร็วเฉลี่ย = ระยะทางรวม / เวลารวม (สำหรับไป-กลับระยะเท่ากันใช้สูตรลัด 2v1v2 / (v1 + v2))

## Formula Vault
- `Distance = Rate × Time`
- `Combined Work Time (2 machines) = (A × B) / (A + B)`
- `Round-trip Avg Speed = 2·v1·v2 / (v1 + v2)`

## High-Frequency 700+ Trap Warning
**EN:** Watch unit conversions! Minutes vs. hours and meters/sec vs. km/hr are the #1 careless mistake on timed GMAT Quant.

**TH:** กับดักที่คนไทยมักพลาด: เช็กหน่วยเวลาทุกครั้ง! โจทย์ชอบให้เป็นนาทีแต่ถามเป็นชั่วโมง หรือให้กม./ชม. แต่ถามเป็นเมตร/วินาที

## Deep-Dive Concept Breakdowns
### 1. Combined Work & Draining Pipes (1. การช่วยกันทำงาน & ท่อน้ำเข้า-ออก)
Convert times into hourly fractions (1/A and 1/B). Helping adds (+1/B); draining/leaking subtracts (−1/B). For 2 helpers: Combined Time = (A×B)/(A+B).

**คำอธิบายภาษาไทย:** แปลงเวลาเป็นเศษส่วนต่องาน (1/A และ 1/B) ช่วยกันให้บวก ท่อรั่ว/ระบายออกให้ลบ สำหรับ 2 เครื่องช่วยกันใช้สูตรลัด (A×B)/(A+B)

- **Key Takeaway:** Combined work time is ALWAYS less than the fastest single machine! (เวลารวมต้อง "น้อยกว่า" เวลาของเครื่องที่เร็วที่สุดเสมอ (ใช้ตัดช้อยส์ได้ทันที!))

### 2. Relative Speed (Converging vs. Catch-Up) (2. ความเร็วสัมพัทธ์ (วิ่งสวนกัน vs วิ่งไล่ตาม))
Moving toward each other: Relative Speed = v₁ + v₂, Time to meet = Gap / (v₁ + v₂). Chasing in the same direction: Relative Speed = v_fast − v_slow, Catch-up Time = Head-start Gap / (v_fast − v_slow).

**คำอธิบายภาษาไทย:** วิ่งเข้าหากัน: ความเร็วสัมพัทธ์ = v₁ + v₂ | วิ่งไล่ตามทิศเดียวกัน: ความเร็วสัมพัทธ์ = vเร็ว − vช้า แล้วเอา "ระยะห่างตั้งต้น ÷ ความเร็วสัมพัทธ์" ได้เวลาทันกันทันที!

- **Key Takeaway:** Catch-Up Time = Initial Head-Start Distance ÷ (v_fast − v_slow). (เวลาไล่ทัน = ระยะนำหน้าตั้งต้น ÷ (vเร็ว − vช้า))

## Pattern & Trap Comparison Table
| Scenario | 705+ Fast Formula | Sanity Check |
| --- | --- | --- |
| 2 machines together | T = (A × B) / (A + B) | Must be < min(A, B) |
| Fill pipe A, Drain pipe B | T = (A × B) / (B − A) | Needs B > A to fill |
| Round-trip Avg Speed | 2·v₁·v₂ / (v₁ + v₂) | Always < (v₁+v₂)/2 |
| Catch-Up / Chase | Gap / (v_fast − v_slow) | Compute Gap BEFORE fast starts! |

## Worked Examples: Formal Method vs. 705+ Fast Shortcut
### Core 605 Example
**Problem:** Machine A fills a tank in 6 hours; Machine B fills it in 3 hours. Working together, how long do they take?
- **Formal Method:** Rate A = 1/6, Rate B = 1/3. Combined rate = 1/6 + 2/6 = 3/6 = 1/2 tank/hr → Time = 2 hours. (อัตรา A = 1/6, อัตรา B = 1/3 รวมกัน = 3/6 = 1/2 ถังต่อชม. ดังนั้นใช้เวลา 2 ชั่วโมง)
- **705+ Shortcut:** Formula (A×B)/(A+B) = (6×3)/(6+3) = 18/9 = 2 hours. (ทางลัด (A×B)/(A+B) = (6×3)/(6+3) = 18/9 = 2 ชั่วโมงทันที)

### Example 2: 605 Medium — Catch-Up Gap Formula (Time Saved: 120s → 18s)
**Problem (EN):** Train A leaves at 8:00 AM at 60 km/h. Train B leaves the same station at 10:00 AM on a parallel track at 90 km/h. At what time does Train B overtake Train A?

**โจทย์ (TH):** รถไฟ A ออก 8:00 น. ความเร็ว 60 กม./ชม. รถไฟ B ออกสถานีเดียวกัน 10:00 น. ความเร็ว 90 กม./ชม. รถไฟ B จะแซง A ตอนกี่โมง?

**Step-by-Step Trick Walkthrough:**
1. **Find Train A’s head-start gap at 10:00 AM (หาระยะนำหน้าของ A ตอน 10:00 น.)** — `Gap = 2 hrs × 60 km/h = 120 km` — When B starts at 10:00 AM, A is already 120 km ahead.
2. **Compute closing (relative) speed (หาความเร็วที่ไล่กวด (vเร็ว − vช้า))** — `Closing Speed = 90 − 60 = 30 km/h` — Every hour, B shrinks the gap by 30 km.
3. **Divide Gap by Closing Speed & add to 10:00 AM (ระยะห่าง ÷ ความเร็วไล่กวด แล้วบวกจาก 10:00 น.)** — `120 / 30 = 4 hrs  ⇒  10:00 AM + 4h = 2:00 PM ✓` — Train B catches Train A at 2:00 PM!
- **Formal (120s):** 60(t+2) = 90t ⇒ 120 = 30t ⇒ t = 4 hrs after 10:00 AM = 2:00 PM.
- **705+ Shortcut (18s):** Gap = 120 km; Closing = 30 km/h → 4 hrs after B leaves = 2:00 PM! (ทางลัด: ช่องว่าง 120 ÷ กวดได้ชม.ละ 30 = 4 ชม. → 10:00 + 4 = 14:00 น.!)
- **Trap Alert:** Always add catch-up hours to the SECOND train’s departure time (10:00 AM), NOT 8:00 AM! (บวกเวลาไล่ทันจากเวลาออกของ "ขบวนหลัง (10:00 น.)" อย่าเผลอบวกจาก 8:00 น.!)

### Example 3: 705+ Elite — Smart Work Unit (LCM) (Time Saved: 150s → 25s)
**Problem (EN):** Pipe A fills a pool in 6 hours, Pipe B fills it in 4 hours, and Drain C empties it in 12 hours. If all three are open together, how many hours to fill the pool?

**โจทย์ (TH):** ท่อ A เติมเต็มใน 6 ชม. ท่อ B เติมเต็มใน 4 ชม. และท่อระบาย C ปล่อยน้ำหมดใน 12 ชม. ถ้าเปิดพร้อมกัน 3 ท่อ จะเต็มในกี่ชม.?

**Step-by-Step Trick Walkthrough:**
1. **Pick Pool Capacity = LCM(6, 4, 12) = 12 units (สมมติความจุสระ = ค.ร.น.(6, 4, 12) = 12 หน่วย)** — `Capacity = 12 units (Zero fractions!)` — Picking LCM eliminates messy fraction addition completely.
2. **Convert each pipe into units/hr (แปลงแต่ละท่อเป็นหน่วยต่อชม.)** — `A = +2/h  |  B = +3/h  |  C = −1/h  ⇒  Net = +4 units/h` — Net fill rate = 2 + 3 − 1 = 4 units per hour.
3. **Divide Capacity by Net Rate (ความจุ ÷ อัตราสุทธิ)** — `12 units ÷ 4 units/h = 3 hours ✓` — Pool fills in exactly 3 hours!
- **Formal (150s):** Net rate = 1/6 + 1/4 − 1/12 = (2+3−1)/12 = 4/12 = 1/3 pool/hr ⇒ 3 hours.
- **705+ Shortcut (25s):** LCM=12 units: (+2 +3 −1) = +4/hr → 12/4 = 3 hours in 15s! (ทางลัดตั้งความจุ 12: (+2 +3 −1) = +4/ชม. → 12÷4 = 3 ชม.!)
- **Trap Alert:** Remember to SUBTRACT draining/emptying pipes! (อย่าลืมใส่เครื่องหมายลบให้ท่อระบายน้ำออก!)

## Mastery Quick Check
1. **Machine X takes 4h and Machine Y takes 12h. Together, how many hours?** (เครื่อง X ทำเสร็จใน 4 ชม. เครื่อง Y ทำเสร็จใน 12 ชม. ช่วยกันทำเสร็จในกี่ชม.?)
   - Options: A) 3 hours | B) 4 hours | C) 6 hours | D) 8 hours
   - **Answer:** A (3 hours) — (4 × 12) / (4 + 12) = 48 / 16 = 3 hours!

## Audio Overview Briefing Script
**Thai Script:** สรุปบทอัตราเร็วและงานครับ จำสองข้อสั้น ๆ คือ ห้ามเอาความเร็วมาบวกหารสองตรง ๆ ให้ใช้ระยะทางรวมหารเวลารวมเสมอ และถ้าทำงานร่วมกันสองคน ใช้สูตรผลคูณเวลาหารด้วยผลบวกเวลาครับ

**English Script:** Rates and Work briefing. Two rules save minutes: never average speeds directly—always divide total distance by total time. And for two workers together, multiply their times and divide by the sum of their times.
