# 01. Number Properties, Divisibility & Remainders
**Thai Title:** สมบัติของจำนวน การหารลงตัว และเศษเหลือ  |  **Section:** QR  |  **Estimated Study Time:** 35 minutes

## Core Overview & 705+ Mental Model
Master prime factorization, LCM/GCD relationships, units-digit cycles, and remainder algebra — the #1 most tested 655–705+ Quant domain.

**Thai Summary:** เจาะลึกการแยกตัวประกอบเฉพาะ ความสัมพันธ์ ห.ร.ม./ค.ร.น. วัฏจักรหลักหน่วย และสมการเศษเหลือ ซึ่งเป็นบทที่ออกบ่อยที่สุดในระดับ 655–705+

**705+ Intuitive Mental Model (EN):** GMAT Quant rarely tests tedious multiplication—it tests whether you can see the DNA (prime factors) and parity of numbers. Prime factorization is X-ray vision: breaking 72 into 2³ × 3² instantly exposes divisibility, square roots, LCM, and GCD.

**แก่นวิธีคิดระดับ 705+ (TH):** GMAT คณิตศาสตร์ไม่ได้วัดการคูณเลขยาว ๆ แต่วัดว่าคุณมองเห็น "DNA ของตัวเลข" (ตัวประกอบเฉพาะ คู่/คี่) หรือไม่ การแยกตัวประกอบเฉพาะเหมือนแว่นเอกซเรย์ แตก 72 เป็น 2³ × 3² ปุ๊บ โจทย์หารลงตัว รากที่สอง ห.ร.ม. ค.ร.น. จะชัดเจนทันที

## Core Rules & Frameworks
1. **For any positive integers a and b: a × b = GCD(a, b) × LCM(a, b).** — สำหรับจำนวนเต็มบวก a และ b ใด ๆ: a × b = ห.ร.ม.(a, b) × ค.ร.น.(a, b) เสมอ
2. **Remainder equation: N = kq + r, where 0 ≤ r < k. Always test r = 0 if divisibility is possible.** — สมการเศษเหลือ: N = kq + r โดย 0 ≤ r < k อย่าลืมเช็กกรณีเศษเป็น 0 ด้วย
3. **Product of n consecutive integers is ALWAYS divisible by n! (e.g., 3 consecutive integers are always divisible by 6).** — ผลคูณของจำนวนเต็มเรียงติดกัน n ตัว จะหารด้วย n! ลงตัวเสมอ (เช่น เรียงติดกัน 3 ตัว หารด้วย 6 ลงตัวเสมอ)

## Formula Vault
- `a × b = GCD(a,b) × LCM(a,b)`
- `Number of factors of p^a · q^b = (a+1)(b+1)`
- `Remainder: N = d·q + r  (0 ≤ r < d)`

## High-Frequency 700+ Trap Warning
**EN:** 700+ Trap: Never assume a variable x is an integer or positive unless explicitly stated! 0 is an even integer, and 1 is NOT prime.

**TH:** กับดักที่คนไทยมักพลาด: ห้ามเหมารวมว่า x เป็นจำนวนเต็มบวกถ้าโจทย์ไม่ได้บอก! จำไว้ว่า 0 เป็นจำนวนคู่ (even integer) และ 1 ไม่ใช่จำนวนเฉพาะ

## Deep-Dive Concept Breakdowns
### 1. Prime Factorization & Factor Counting (Why "+1" Works) (1. การแยกตัวประกอบเฉพาะ & นับตัวประกอบ (ทำไมต้อง "+1"?))
To build any factor of a number, you decide how many copies of each prime to include—from 0 copies (skip it) up to its full exponent. For 180 = 2² × 3² × 5¹, you have 3 choices for 2 (2⁰, 2¹, 2²), 3 choices for 3 (3⁰, 3¹, 3²), and 2 choices for 5 (5⁰, 5¹) → 3 × 3 × 2 = 18 factors! For any perfect square (like 36 = 6²), every factor pairs up except √n which pairs with itself—guaranteeing an ODD total number of factors.

**คำอธิบายภาษาไทย:** หัวใจของการนับตัวประกอบคือ "การเลือกหยิบตัวประกอบเฉพาะมาประกอบร่าง" เช่น 180 = 2² × 3² × 5¹ เลข 2 เลือกหยิบได้ 0, 1 หรือ 2 ตัว (รวม 2+1 = 3 แบบ เพราะนับกรณี "ไม่หยิบเลย = 2⁰" ด้วย!) เลข 3 เลือกได้ 3 แบบ และเลข 5 เลือกได้ 2 แบบ นำจำนวนวิธีมาคูณกันได้ 3 × 3 × 2 = 18 ตัวพอดี! ส่วนกำลังสองสมบูรณ์อย่าง 36 (6²) ตัวประกอบทุกตัวจะจับคู่กันหมด (1×36, 2×18, 3×12, 4×9) ยกเว้น 6 ที่จับคู่ตัวเอง (6×6) ทำให้มีจำนวนตัวประกอบรวมเป็น "เลขคี่ตัว" เสมอ!

- **Key Takeaway:** Add +1 to every prime exponent to include power 0 • Odd # of factors ⇔ Perfect Square (36 has 9). (บวก 1 ที่เลขชี้กำลังทุกตัวเพื่อนับกรณีกำลัง 0 • ตัวประกอบเป็นเลขคี่ตัว ⇔ กำลังสองสมบูรณ์เสมอ (36 มี 9 ตัว))
- **Quick Proof:** `180 = 2² × 3² × 5¹  ⇒  Choices: (2+1) × (2+1) × (1+1) = 3 × 3 × 2 = 18 positive factors.`

### 2. Units-Digit Cyclicity (Powers like 7²⁰²⁶) (2. วัฏจักรหลักหน่วยของเลขยกกำลัง (เช่น 7²⁰²⁶))
Units digits cycle in lengths of 1, 2, or 4: [0,1,5,6] never change; [4,9] alternate every 2; [2,3,7,8] repeat every 4. Divide the exponent by 4 and match the remainder (remainder 0 = 4th term!).

**คำอธิบายภาษาไทย:** หลักหน่วยวนซ้ำไม่เกินรอบละ 4 เสมอ: 0,1,5,6 ลงท้ายเดิมตลอด | 4,9 วนรอบ 2 | 2,3,7,8 วนรอบ 4 แค่เอาเลขชี้กำลังหาร 4 ดูเศษ (เศษ 0 = ตัวที่ 4 ของรอบ!)

- **Key Takeaway:** Cycle of 7: [7, 9, 3, 1]. Divide exponent by 4; rem 0 → 4th term (1). (รอบของ 7 คือ [7, 9, 3, 1] หาร 4 เศษ 0 ให้หยิบตัวที่ 4 คือ 1)
- **Quick Proof:** `7²⁰²⁶: 2026 ÷ 4 leaves rem 2 → 2nd term in [7, 9, 3, 1] = 9.`

### 3. Trailing Zeros & Combining Remainder Conditions (3. ศูนย์ต่อท้ายใน n! & การรวมเงื่อนไขเศษเหลือ 2 ตัว)
Trailing zeros in n! = count of 5s: ⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋. For two remainder equations (N = 4a+1 and N = 5b+3), list the LARGER divisor first to spot the first common match (13), then write N = LCM(4,5)·m + 13 = 20m + 13.

**คำอธิบายภาษาไทย:** ศูนย์ต่อท้ายใน n! ให้นับเลข 5 ด้วย ⌊n/5⌋ + ⌊n/25⌋ + ... ส่วนโจทย์เศษเหลือ 2 เงื่อนไข ให้ไล่จากตัวหารที่ "ใหญ่กว่า" เพื่อหาเลขตัวแรกที่ตรงทั้งคู่ แล้วบวก ค.ร.น.×m

- **Key Takeaway:** General Match Formula: N = LCM(d₁, d₂)·m + First Match. (สูตรรวม 2 เงื่อนไข: N = ค.ร.น.(d₁, d₂)·m + เลขตัวแรกที่ตรงทั้งคู่)

## Pattern & Trap Comparison Table
| Pattern | 705+ Fast Trick | Classic Trap |
| --- | --- | --- |
| Total positive factors | (a+1)(b+1)(c+1) | Forgetting exponent 1 on single primes |
| Consecutive n integers | Always divisible by n! | Forgetting 0 is divisible by every integer |
| Units digit of a^n | Cycle of 1, 2, or 4 (n mod 4) | Treating remainder 0 as 0th instead of 4th |
| Trailing zeros in n! | ⌊n/5⌋ + ⌊n/25⌋ + ... | Forgetting 25 adds TWO 5s (5²) |

## Worked Examples: Formal Method vs. 705+ Fast Shortcut
### Core 605 Example
**Problem:** If n is a positive integer, what is the remainder when (n³ - n) is divided by 6?
- **Formal Method:** Factor n³ - n = n(n² - 1) = (n - 1)n(n + 1). This is the product of 3 consecutive integers, so at least one is even (divisible by 2) and one is a multiple of 3. Thus it is divisible by 6, giving remainder 0. (แยกตัวประกอบได้ n³ - n = (n - 1)n(n + 1) ซึ่งเป็นจำนวนเต็มเรียงติดกัน 3 ตัว จึงมีอย่างน้อย 1 ตัวหารด้วย 2 ลงตัว และ 1 ตัวหารด้วย 3 ลงตัว ผลคูณจึงหารด้วย 6 ลงตัว เศษ = 0)
- **705+ Shortcut:** Plug in n = 2: 8 - 2 = 6, remainder 0. Plug in n = 3: 27 - 3 = 24, remainder 0. Done in 15 seconds! (ทางลัดแทนค่า: ลอง n = 2 ได้ 8 - 2 = 6 (เศษ 0), ลอง n = 3 ได้ 27 - 3 = 24 (เศษ 0) ตอบ 0 ได้ใน 15 วินาที!)

### Example 2: 605 Medium — Units-Digit Cycle (Time Saved: 110s → 15s)
**Problem (EN):** What is the units digit of (3⁴³ × 7²⁸)?

**โจทย์ (TH):** หลักหน่วยของ (3⁴³ × 7²⁸) คือเลขอะไร?

**Step-by-Step Trick Walkthrough:**
1. **Find units digit of 3⁴³ (หาหลักหน่วยของ 3⁴³)** — `Cycle of 3: [3, 9, 7, 1]  |  43 ÷ 4 → rem 3  ⇒  7` — 43 = 4(10) + 3, so pick the 3rd term in [3, 9, 7, 1] which is 7.
2. **Find units digit of 7²⁸ (หาหลักหน่วยของ 7²⁸)** — `Cycle of 7: [7, 9, 3, 1]  |  28 ÷ 4 → rem 0 (4th!)  ⇒  1` — 28 is a multiple of 4 (rem 0), so pick the 4th term in [7, 9, 3, 1] which is 1.
3. **Multiply ONLY the units digits (คูณเฉพาะหลักหน่วยเข้าด้วยกัน)** — `7 × 1 = 7 ✓` — 7 × 1 = 7. Done in 15 seconds!
- **Formal (110s):** Compute modular residues mod 10 separately: 3⁴ ≡ 1 (mod 10) ⇒ 3⁴³ ≡ 3³ ≡ 7; 7⁴ ≡ 1 ⇒ 7²⁸ ≡ 1. Product ≡ 7.
- **705+ Shortcut (15s):** 43 mod 4 = 3 → 3³ ends in 7; 28 mod 4 = 0 → 7⁴ ends in 1 → 7 × 1 = 7! (ทางลัด: 43 mod 4 = 3 (ลงท้าย 7) | 28 mod 4 = 0 (ลงท้าย 1) → 7 × 1 = 7!)
- **Trap Alert:** Remainder 0 ALWAYS means the 4th item in the cycle—never raise to power 0 carelessly! (เศษ 0 แปลว่าตัวที่ 4 ในรอบเสมอ อย่าเผลอผิดตำแหน่ง!)

### Example 3: 655 Hard — Factorial 5-Counter (Time Saved: 130s → 12s)
**Problem (EN):** What is the greatest integer k such that 10^k divides 30! ?

**โจทย์ (TH):** จำนวนเต็ม k ที่มากที่สุดซึ่งทำให้ 10^k หาร 30! ลงตัวคือเท่าไร?

**Step-by-Step Trick Walkthrough:**
1. **Split 10^k into primes (แยก 10^k เป็นตัวประกอบเฉพาะ)** — `10^k = 2^k × 5^k  (5 is the limiting factor!)` — In 30!, there are far more 2s than 5s, so just count all 5s.
2. **Divide 30 repeatedly by 5 (หาร 30 ด้วย 5 ซ้ำ (ปัดเศษทิ้ง))** — `⌊30 / 5⌋ = 6   |   ⌊6 / 5⌋ = 1` — Multiples of 5 give 6 fives; 25 contributes 1 bonus five.
3. **Sum the counts (บวกจำนวนทั้งหมด)** — `k = 6 + 1 = 7 ✓` — Maximum k = 7.
- **Formal (130s):** Count multiples of 5 (5,10,15,20,25,30 → 6) plus multiples of 25 (25 → 1) = 7 powers of 5.
- **705+ Shortcut (12s):** 30 ÷ 5 = 6; 6 ÷ 5 = 1 → 6 + 1 = 7 in 10 seconds! (ทางลัดหาร 5 ต่อเนื่อง: 30÷5 = 6 → 6÷5 = 1 → รวม 6+1 = 7 ใน 10 วิ!)
- **Trap Alert:** Most students answer 6 because they forget 25 = 5² has TWO fives! (คนส่วนใหญ่มักตอบ 6 เพราะลืมว่า 25 = 5² มีเลข 5 ถึง 2 ตัว!)

### Example 4: 705+ Elite — Dual-Remainder Bridge (Time Saved: 150s → 22s)
**Problem (EN):** Positive integer N leaves remainder 2 when divided by 3, and remainder 3 when divided by 5. What is the remainder when N is divided by 15?

**โจทย์ (TH):** จำนวนเต็มบวก N หาร 3 เหลือเศษ 2 และหาร 5 เหลือเศษ 3 ถามว่า N หาร 15 เหลือเศษเท่าไร?

**Step-by-Step Trick Walkthrough:**
1. **List the LARGER divisor first (÷ 5 rem 3) (ไล่ตัวหารที่ "ใหญ่กว่า" ก่อน (หาร 5 เศษ 3))** — `N ∈ { 3,  8,  13,  18, ... }` — Listing the bigger divisor (5) means far fewer candidates to test!
2. **Check each against ÷ 3 rem 2 (เช็กทีละตัวว่าตัวไหนหาร 3 เหลือเศษ 2)** — `3 ÷ 3 → rem 0 ✗   |   8 ÷ 3 → rem 2 ✓!` — 8 hits the exact match on the very 2nd try!
3. **Write general form with LCM(3,5) = 15 (เขียนรูปทั่วไปด้วย ค.ร.น.(3,5) = 15)** — `N = 15m + 8  ⇒  Remainder ÷ 15 is ALWAYS 8 ✓` — Every valid N has remainder 8 when divided by 15.
- **Formal (150s):** Solve 5b + 3 ≡ 2 (mod 3) ⇒ 2b ≡ 2 (mod 3) ⇒ b = 3k + 1 ⇒ N = 5(3k+1) + 3 = 15k + 8.
- **705+ Shortcut (22s):** Larger divisor list: 3 (no), 8 (8÷3 rem 2 ✓!) → Answer = 8 in 20 seconds! (ทางลัดไล่แม่ 5: 3 (ไม่), 8 (หาร 3 เศษ 2 เป๊ะ!) → ตอบ 8 ใน 20 วินาที!)
- **Trap Alert:** Don’t waste time trying to solve two linear Diophantine equations—listing the bigger divisor is 4× faster! (อย่าเสียเวลาแก้สมการ 2 ตัวแปร การไล่จากตัวหารใหญ่เร็วกว่า 4 เท่า!)

## Mastery Quick Check
1. **How many trailing zeros does 25! have?** (25! มีเลขศูนย์ต่อท้ายทั้งหมดกี่ตัว?)
   - Options: A) 5 | B) 6 | C) 7 | D) 10
   - **Answer:** B (6) — ⌊25/5⌋ + ⌊25/25⌋ = 5 + 1 = 6 trailing zeros!
2. **If positive integer x has an ODD number of total positive factors, which MUST be true?** (ถ้าจำนวนเต็มบวก x มีจำนวนตัวประกอบบวกทั้งหมดเป็น "เลขคี่ตัว" ข้อใดต้องเป็นจริงเสมอ?)
   - Options: A) x is prime | B) x is odd | C) x is a perfect square | D) x is divisible by 3
   - **Answer:** C (x is a perfect square) — Factors pair up except √x, so odd factor count ⇔ perfect square!

## Audio Overview Briefing Script
**Thai Script:** สรุปบทสมบัติของจำนวนสำหรับเป้า 705 บวก จำกฎทอง 3 ข้อครับ ข้อหนึ่ง ศูนย์เป็นจำนวนคู่ และหนึ่งไม่ใช่จำนวนเฉพาะ ข้อสอง ผลคูณจำนวนเต็มเรียงติดกัน n ตัว หารด้วย n แฟกทอเรียลลงตัวเสมอ และข้อสาม เช็กทุกครั้งว่าโจทย์กำหนดให้ตัวแปรเป็นจำนวนเต็มหรือไม่ก่อนแทนค่าครับ

**English Script:** Number Properties briefing for GMAT 705 plus. Remember three golden rules: first, zero is even and one is not prime. Second, the product of n consecutive integers is always divisible by n factorial. Third, always check whether the question restricts variables to integers before picking numbers.
