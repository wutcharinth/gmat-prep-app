# 05. Combinatorics, Probability & Overlapping Sets
**Thai Title:** การนับ ความน่าจะเป็น และเซตซ้อนทับ  |  **Section:** QR  |  **Estimated Study Time:** 40 minutes

## Core Overview & 705+ Mental Model
Conquer 705+ counting & probability problems using slot method, complement rule (1 - P(none)), and 2×2 Double-Set Matrices.

**Thai Summary:** พิชิตโจทย์ระดับ 705+ ด้วยวิธีช่องว่าง กฎส่วนเติมเต็ม (1 - โอกาสที่ไม่เกิดเลย) และตาราง 2×2 สำหรับโจทย์เซต

**705+ Intuitive Mental Model (EN):** Counting & Probability at 705+ comes down to two decision switches: (1) Does order matter? (Slot Method / nPr vs. nCr) and (2) Is the complement "1 − P(none)" faster than counting every case?

**แก่นวิธีคิดระดับ 705+ (TH):** การนับและความน่าจะเป็นระดับ 705+ อยู่ที่ 2 ปุ่มตัดสินใจ: (1) ลำดับสำคัญไหม (จัดตำแหน่ง vs เลือกทีม) และ (2) ใช้ "1 − P(ไม่เกิดเลย)" เร็วกว่านับตรงไหม?

## Core Rules & Frameworks
1. **Whenever you see "at least one", immediately compute 1 - P(none).** — เมื่อไหร่ที่เจอคำว่า "อย่างน้อย 1" (at least one) ให้ใช้สูตร 1 - P(ไม่เกิดเลย) ทันที เร็วกว่ามาก
2. **For 2 overlapping sets, always draw a 2×2 Matrix instead of a Venn diagram — it handles percents and ratios effortlessly.** — โจทย์เซต 2 กลุ่มให้วาดตาราง 2×2 แทนแผนภาพเวนน์ จะใส่อัตราส่วนและเปอร์เซ็นต์ได้ง่ายและไม่พลาด

## Formula Vault
- `nCr = n! / [r!(n - r)!]`
- `P(at least one) = 1 - P(none)`
- `Total = A + B - Both + Neither`

## High-Frequency 700+ Trap Warning
**EN:** Order matters = Permutation (nPr); Order does NOT matter = Combination (nCr). Watch for "with replacement" vs "without replacement".

**TH:** กับดักที่คนไทยมักพลาด: เช็กให้ดีว่า "ลำดับสำคัญไหม" (เลือกตำแหน่ง = nPr, เลือกเป็นทีม = nCr) และหยิบแล้วใส่คืนหรือไม่ใส่คืน

## Deep-Dive Concept Breakdowns
### 1. Slot Method vs. Combination (nCr) (1. วิธีช่องว่าง (Slot Method) vs การเลือกหมู่ (nCr))
Always fill the MOST RESTRICTED slot first (e.g., "must start with a vowel" or "A and B must sit together" → glue A+B into 1 super-block!). Divide by r! ONLY when order among chosen items does not matter.

**คำอธิบายภาษาไทย:** ใส่เงื่อนไขที่ "จำกัดที่สุด" ก่อนเสมอ (เช่น ถ้า A กับ B ต้องนั่งติดกัน ให้มัดรวมเป็น 1 ก้อนใหญ่ แล้วอย่าลืมคูณ 2! สำหรับการสลับที่ภายในก้อน!)

- **Key Takeaway:** Glue-Block Trick: N items with 2 glued together = (N−1)! × 2! arrangements. (สูตรมัดติดกัน: N คน มัด 2 คนติดกัน = (N−1)! × 2! วิธี)

### 2. 2×2 Double-Set Matrix for Overlapping Sets (2. ตาราง 2×2 สำหรับโจทย์เซตซ้อนทับ (เร็วกว่าแผนภาพเวนน์ 3 เท่า))
Rows = A / Not A; Columns = B / Not B; Right & Bottom = Totals. Every row and column adds up cleanly—even when the problem mixes percents, fractions, and ratios.

**คำอธิบายภาษาไทย:** สร้างตาราง 2×2 (แถว = A / ไม่ใช่ A, คอลัมน์ = B / ไม่ใช่ B) ทุกแถวและคอลัมน์บวกกันลงตัว แม้โจทย์จะปนทั้งร้อยละและอัตราส่วน!

- **Key Takeaway:** Total = A + B − Both + Neither. (ทั้งหมด = A + B − ทั้งคู่ + ไม่ใช่ทั้งคู่)

## Pattern & Trap Comparison Table
| Trigger Phrase | 705+ Method | Formula |
| --- | --- | --- |
| "At least one..." | Complement Rule | 1 − P(none) |
| "A & B sit together" | Glue-Block Trick | (n−1)! × 2! |
| "Choose a committee" | Order does NOT matter | nCr = n! / (r!(n−r)!) |
| "2 overlapping groups" | 2×2 Matrix | Total = A + B − Both + Neither |

## Worked Examples: Formal Method vs. 705+ Fast Shortcut
### Core 605 Example
**Problem:** A fair coin is flipped 4 times. What is the probability of getting at least one Heads?
- **Formal Method:** Total outcomes = 2⁴ = 16. Only 1 outcome has zero Heads (TTTT). So P(at least one H) = 1 - 1/16 = 15/16. (ผลลัพธ์ทั้งหมด = 2⁴ = 16 แบบ มีเพียง 1 แบบที่ไม่ออกหัวเลย (ก้อยล้วน) ดังนั้น P(อย่างน้อย 1 หัว) = 1 - 1/16 = 15/16)
- **705+ Shortcut:** 1 - (1/2)⁴ = 1 - 1/16 = 15/16 in 5 seconds. (ใช้ 1 - (1/2)⁴ = 15/16 เสร็จใน 5 วินาที)

### Example 2: 655 Hard — Glue-Block Trick (Time Saved: 120s → 18s)
**Problem (EN):** In how many ways can 5 executives sit in a row of 5 chairs if Alice and Bob MUST sit next to each other?

**โจทย์ (TH):** จัดผู้บริหาร 5 คนนั่งเรียงแถว 5 เก้าอี้ โดย Alice และ Bob ต้องนั่งติดกันเสมอ ได้กี่วิธี?

**Step-by-Step Trick Walkthrough:**
1. **Glue Alice + Bob into 1 Super-Block (มัด Alice + Bob รวมเป็น 1 ก้อน)** — `[AB]  +  C  +  D  +  E   =  4 objects` — Now we are just arranging 4 objects in a row: 4! = 24 ways.
2. **Un-glue: swap Alice & Bob inside the block (× 2!) (สลับที่ Alice กับ Bob ภายในก้อน (× 2!))** — `24 × 2! = 24 × 2 = 48 ways ✓` — [AB] and [BA] are both valid → 48 total arrangements!
- **Formal (120s):** 4! × 2! = 24 × 2 = 48 arrangements.
- **705+ Shortcut (18s):** Glue = (5−1)! × 2! = 48 in 10 seconds! (ทางลัดสูตรมัดก้อน: (5−1)! × 2! = 48 วิธีใน 10 วินาที!)
- **Trap Alert:** Classic trap: Picking 24 (forgetting to multiply by 2! for [AB] vs [BA])! (กับดักคลาสสิก: ตอบ 24 เพราะลืมคูณ 2! สำหรับการสลับ AB กับ BA!)

### Example 3: 705+ Elite — 2×2 Overlapping Matrix (Time Saved: 135s → 22s)
**Problem (EN):** In a class of 60 MBA students, 38 speak Spanish, 30 speak French, and 10 speak NEITHER. How many students speak BOTH?

**โจทย์ (TH):** นักเรียน MBA 60 คน พูดสเปน 38 คน พูดฝรั่งเศส 30 คน และพูดไม่ได้เลยทั้งคู่ 10 คน มีกี่คนที่พูดได้ทั้งสองภาษา?

**Step-by-Step Trick Walkthrough:**
1. **Plug directly into Total = A + B − Both + Neither (แทนตรงเข้าสูตร Total = A + B − Both + Neither)** — `60 = 38 + 30 − Both + 10` — Combine known numbers: 38 + 30 + 10 = 78.
2. **Solve for Both in 1 step (หาค่า Both ในขั้นเดียว)** — `Both = 78 − 60 = 18 students ✓` — 18 students speak both Spanish and French!
- **Formal (135s):** 60 − 10 = 50 speak at least one. 38 + 30 − 50 = 18 speak both.
- **705+ Shortcut (22s):** (38 + 30 + 10) − 60 = 18 in 8 seconds! (ทางลัด: (38 + 30 + 10) − 60 = 18 ใน 8 วินาที!)
- **Trap Alert:** Never forget the "+ Neither" term—omitting it gives 8 instead of 18! (ห้ามลืมบวกกลุ่ม Neither (10 คน) เด็ดขาด!)

## Mastery Quick Check
1. **A fair coin is flipped 3 times. Probability of getting AT LEAST ONE Heads?** (โยนเหรียญเที่ยงตรง 3 ครั้ง โอกาสออกหัวอย่างน้อย 1 ครั้งคือเท่าไร?)
   - Options: A) 3/8 | B) 1/2 | C) 7/8 | D) 5/8
   - **Answer:** C (7/8) — 1 − P(TTT) = 1 − (1/2)³ = 1 − 1/8 = 7/8!

## Audio Overview Briefing Script
**Thai Script:** สรุปบทการนับและความน่าจะเป็นครับ เครื่องมือทำแต้มไวระดับ 700 คือสูตร 1 ลบกรณีไม่เกิดเลยสำหรับคำว่าอย่างน้อยหนึ่ง และตาราง 2 คูณ 2 สำหรับโจทย์เซตครับ

**English Script:** Combinatorics and Probability briefing. The two highest-ROI tools for 700-level questions are the complement rule for at-least-one questions and the two-by-two matrix for overlapping sets.
