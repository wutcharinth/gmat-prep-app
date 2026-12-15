# GMAT Focus Edition 675–705+ Master Study Pack
Bilingual (Thai + English) Curriculum, Visual Logic Frameworks, 705+ Fast Shortcuts, Worked Examples & Trap Warnings — curated for Google NotebookLM Audio Overviews.

Live Interactive App: [GMAT Focus 705+ Prep App](https://gmat-prep-app-6af.pages.dev)

---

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


---

# 02. Ratios, Percentages & Weighted Averages
**Thai Title:** อัตราส่วน ร้อยละ และค่าเฉลี่ยถ่วงน้ำหนัก  |  **Section:** QR  |  **Estimated Study Time:** 30 minutes

## Core Overview & 705+ Mental Model
Solve successive percent changes, mixture problems, and weighted averages in under 60 seconds using multipliers and the Alligation (Teeter-Totter) method.

**Thai Summary:** แก้โจทย์เพิ่ม-ลดเปอร์เซ็นต์ซ้อนกัน โจทย์สารผสม และค่าเฉลี่ยถ่วงน้ำหนักให้เสร็จใน 60 วินาทีด้วยตัวคูณและวิธีคานงัด (Alligation)

**705+ Intuitive Mental Model (EN):** Top 705+ scorers almost never build x-and-y algebra for ratios or mixtures. They convert every percent into a Multiplier, pick Smart Number 100, and flip distances on the Teeter-Totter balance beam.

**แก่นวิธีคิดระดับ 705+ (TH):** คนทำ 705+ แทบไม่ตั้งสมการ x, y ยาว ๆ ในบทนี้ แต่ใช้ 3 อาวุธไว: แปลงเป็นตัวคูณ (Multiplier), ตั้งฐาน 100 (Smart Number) และคานงัด (Teeter-Totter)

## Core Rules & Frameworks
1. **Never add successive percents! +20% then -20% = 1.2 × 0.8 = 0.96 (-4% net).** — ห้ามนำเปอร์เซ็นต์มาบวกลบกันตรง ๆ! เพิ่ม 20% แล้วลด 20% = 1.2 × 0.8 = 0.96 (ลดลงสุทธิ 4%)
2. **Weighted Average Teeter-Totter: The ratio of quantities is inversely proportional to their distances from the overall average.** — หลักคานงัดค่าเฉลี่ยถ่วงน้ำหนัก: อัตราส่วนปริมาณจะแปรผกผันกับระยะห่างจากค่าเฉลี่ยรวมเสมอ

## Formula Vault
- `Percent Change = (New - Old) / Old × 100%`
- `Successive: Final = Initial × (1 + r1)(1 + r2)`
- `Weighted Avg Ratio: W1 / W2 = (Avg - x2) / (x1 - Avg)`

## High-Frequency 700+ Trap Warning
**EN:** "A is 40% greater than B" means A = 1.4B, NOT B = 0.6A. Always identify the base word right after "than" or "of".

**TH:** กับดักที่คนไทยมักพลาด: "A มากกว่า B อยู่ 40%" คือ A = 1.4B ไม่ใช่ B = 0.6A ให้ดูคำหลัง "than" หรือ "of" เป็นตัวหาร (ฐาน) เสมอ

## Deep-Dive Concept Breakdowns
### 1. Multiplier Chains & Reverse Markups (1. ตัวคูณต่อเนื่อง & การคิดราคาทุนย้อนกลับ)
Convert +r% to ×(1+r) and −r% to ×(1−r). To reverse a 30% markup on cost, DIVIDE by 1.30—never multiply by 0.70.

**คำอธิบายภาษาไทย:** แปลงเพิ่ม r% เป็น ×(1+r) และลด r% เป็น ×(1−r) เมื่อต้องย้อนกลับหากำไร/ต้นทุนจากราคาขาย ให้ "หารด้วย 1.30" เสมอ ห้ามคูณ 0.70 เด็ดขาด!

- **Key Takeaway:** Undo +r% → divide by (1+r). Undo −r% → divide by (1−r). (ย้อน +r% ให้หาร (1+r) | ย้อน −r% ให้หาร (1−r))

### 2. Teeter-Totter (Alligation) for Mixtures & Weighted Averages (2. คานงัด (Alligation) พิชิตโจทย์สารผสม & ค่าเฉลี่ยถ่วงน้ำหนัก)
Draw A —— Avg —— B. Measure distances (Avg−A) and (B−Avg), then FLIP them to get the exact weight ratio Weight(A) : Weight(B).

**คำอธิบายภาษาไทย:** วาดเส้น A —— Avg —— B วัดระยะห่างสองฝั่งแล้ว "สลับฝั่ง" จะได้อัตราส่วนปริมาณ A : B ทันทีโดยไม่ต้องตั้งสมการ!

- **Key Takeaway:** Heavier group pulls the overall average CLOSER to its side. (ฝั่งที่มีปริมาณมากกว่า จะดึงค่าเฉลี่ยรวมให้เข้ามาใกล้ฝั่งตัวเองมากกว่าเสมอ!)

### 3. Bridging Two Ratios with LCM & Divisibility Screening (3. เชื่อม 2 อัตราส่วนด้วย ค.ร.น. & ตัดช้อยส์ด้วยผลบวกสัดส่วน)
Given A:B = 2:3 and B:C = 4:5, scale B to LCM(3,4) = 12 ⇒ A:B:C = 8:12:15. Total integer items MUST be a multiple of 8+12+15 = 35!

**คำอธิบายภาษาไทย:** ถ้า A:B = 2:3 และ B:C = 4:5 ปรับตัวเชื่อม B ให้เท่ากันที่ ค.ร.น.(3,4) = 12 ได้ A:B:C = 8:12:15 และยอดรวมที่เป็นจำนวนเต็มต้องหารด้วย 8+12+15 = 35 ลงตัวเสมอ!

- **Key Takeaway:** Integer total MUST be divisible by the sum of reduced ratio parts! (ยอดรวมจำนวนเต็มต้องหารด้วยผลบวกอัตราส่วนลงตัวเสมอ (ใช้ตัดช้อยส์ได้ทันที!))

## Pattern & Trap Comparison Table
| GMAT Phrase | Exact Translation | Common Trap |
| --- | --- | --- |
| A is 40% greater than B | A = 1.40 · B | Writing B = 0.60 · A (WRONG!) |
| Sold at 25% profit on cost | Price = 1.25 · Cost | Taking 25% of selling price |
| Up 20%, then down 20% | 1.20 × 0.80 = 0.96 (−4%) | Assuming +20% and −20% cancel to 0% |
| 10% → 12% growth | +2 pct points (+20% rel) | Confusing percentage points with percent |

## Worked Examples: Formal Method vs. 705+ Fast Shortcut
### Core 605 Example
**Problem:** A stock rises 25% in Month 1 and drops 20% in Month 2. What is the net percent change?
- **Formal Method:** Let initial price = P. After Month 1: 1.25P. After Month 2: 1.25P × 0.80 = 1.00P. Net change = 0%. (ให้ราคาเริ่มต้น = P เดือนแรกขึ้น 25% เป็น 1.25P เดือนสองลง 20% เป็น 1.25P × 0.80 = 1.00P เปลี่ยนแปลงสุทธิ 0%)
- **705+ Shortcut:** Use smart number 100: 100 → 125 → 125 - 25 = 100. Instant 0%! (ทางลัดตั้งต้น 100: 100 → 125 → ลด 20% ของ 125 คือลด 25 กลับมาที่ 100 พอดี ตอบ 0%)

### Example 2: 605 Medium — Smart Number 100 (Time Saved: 115s → 18s)
**Problem (EN):** The price of a laptop is increased by 20% and then discounted by 25% during a sale. What is the net percentage change from the original price?

**โจทย์ (TH):** ราคาโน้ตบุ๊กปรับขึ้น 20% แล้วลดราคา 25% ในช่วงเซลล์ ราคาสุทธิเปลี่ยนแปลงกี่เปอร์เซ็นต์จากราคาเดิม?

**Step-by-Step Trick Walkthrough:**
1. **Start with Smart Number 100 (ตั้งราคาเริ่มต้น = 100)** — `Start = 100` — No variables needed when the question only asks for a percent!
2. **Apply +20% then −25% (เพิ่ม 20% แล้วลด 25% (1 ใน 4))** — `100 → 120 → 120 − (1/4 of 120) = 120 − 30 = 90` — 25% of 120 is cleanly 30, bringing price down to 90.
3. **Read net change directly from 100 (เทียบกับ 100 ได้คำตอบทันที)** — `90 − 100 = −10% (10% decrease) ✓` — Net change is a 10% decrease!
- **Formal (115s):** P × 1.20 × 0.75 = 0.90P → 10% decrease.
- **705+ Shortcut (18s):** Convert percents to fractions: (6/5) × (3/4) = 18/20 = 9/10 = −10%! (ทางลัดเศษส่วน: (6/5) × (3/4) = 9/10 → ลดลง 10% ใน 10 วิ!)
- **Trap Alert:** Trap choice: −5% (from naively doing +20 − 25 = −5). NEVER add/subtract successive percents! (กับดักยอดฮิต: −5% (เผลอเอา +20 − 25) ห้ามบวกลบเปอร์เซ็นต์ซ้อนตรง ๆ เด็ดขาด!)

### Example 3: 655 Hard — Teeter-Totter Mix (Time Saved: 135s → 20s)
**Problem (EN):** A 20-liter tank holds a 30% alcohol solution. How many liters of pure (100%) alcohol must be added to raise the concentration to 50%?

**โจทย์ (TH):** ถัง 20 ลิตรมีสารละลายแอลกอฮอล์ 30% ต้องเติมแอลกอฮอล์บริสุทธิ์ (100%) กี่ลิตรเพื่อให้ความเข้มข้นเป็น 50%?

**Step-by-Step Trick Walkthrough:**
1. **Draw Teeter-Totter: 30% — 50% — 100% (วาดคานงัด: 30% — 50% — 100%)** — `30%  ←(20)→  50%  ←(50)→  100%` — Left distance = 20; Right distance = 50.
2. **Flip distances into Volume Ratio (สลับระยะห่างเป็นอัตราส่วนปริมาณ)** — `Vol(30%) : Vol(100%) = 50 : 20 = 5 : 2` — 50% is closer to 30%, so you have MORE of the 30% solution (5 parts vs 2 parts).
3. **Scale 5 parts = 20L to find 2 parts (เทียบ 5 ส่วน = 20 ลิตร → หา 2 ส่วน)** — `5 parts = 20L ⇒ 1 part = 4L ⇒ 2 parts = 8L ✓` — Add exactly 8 liters of pure alcohol!
- **Formal (135s):** (6 + x)/(20 + x) = 0.5 ⇒ 6 + x = 10 + 0.5x ⇒ 0.5x = 4 ⇒ x = 8L.
- **705+ Shortcut (20s):** Distances 20 & 50 → flip to 5:2 → (2/5) × 20L = 8L! (ทางลัดคานงัด: ระยะ 20 กับ 50 สลับเป็น 5:2 → (2/5) × 20 = 8 ลิตร!)
- **Trap Alert:** Remember: pure alcohol is 100%, pure water is 0%! Always verify which endpoint gets the bigger ratio. (จำไว้: แอลกอฮอล์บริสุทธิ์ = 100%, น้ำเปล่า = 0%!)

### Example 4: 705+ Elite — Ratio Divisibility Filter (Time Saved: 145s → 25s)
**Problem (EN):** In a firm, the ratio of analysts to associates is 3:4, and associates to managers is 6:5. If total headcount is between 90 and 120, how many managers work at the firm?

**โจทย์ (TH):** อัตราส่วน Analyst : Associate = 3:4 และ Associate : Manager = 6:5 ถ้าพนักงานรวมอยู่ระหว่าง 90 ถึง 120 คน มี Manager กี่คน?

**Step-by-Step Trick Walkthrough:**
1. **Bridge shared variable (Associates) via LCM(4,6)=12 (เชื่อมตัวร่วม Associate ด้วย ค.ร.น.(4,6) = 12)** — `3:4 (×3) = 9:12   |   6:5 (×2) = 12:10   ⇒   9 : 12 : 10` — Unified ratio A : As : M = 9 : 12 : 10.
2. **Sum ratio parts to lock Total multiple (รวมสัดส่วนเพื่อหาพหุคูณของยอดรวม)** — `Total = (9 + 12 + 10)k = 31k  ∈ (90, 120)` — Only multiple of 31 between 90 and 120 is 31 × 3 = 93 (so k = 3)!
3. **Compute Managers = 10k (คำนวณจำนวน Manager = 10k)** — `Managers = 10 × 3 = 30 ✓` — 30 managers!
- **Formal (145s):** Combine ratios to 9:12:10, sum = 31k. 90 < 31k < 120 ⇒ k = 3 ⇒ Managers = 10(3) = 30.
- **705+ Shortcut (25s):** Total = 31k → k=3 uniquely → Managers = 10×3 = 30! (ทางลัด: รวมได้ 31k → k=3 ตัวเดียว → 10×3 = 30 คนทันที!)
- **Trap Alert:** Always check whether you scaled BOTH ratios before adding—don’t add 3+4+5! (ต้องปรับตัวเชื่อมให้เท่ากันก่อนบวกเสมอ ห้ามเอา 3+4+5 มารวมตรง ๆ!)

## Mastery Quick Check
1. **A jacket is discounted 20% and then taxed 10%. Net percent change?** (เสื้อลดราคา 20% แล้วบวกภาษี 10% ราคาสุทธิเปลี่ยนกี่เปอร์เซ็นต์?)
   - Options: A) −10% | B) −12% | C) −8% | D) −15%
   - **Answer:** B (−12%) — 0.80 × 1.10 = 0.88 → −12% net decrease!
2. **Men:Women = 3:7 and there are 40 more women than men. Total people?** (ชาย:หญิง = 3:7 และมีหญิงมากกว่าชาย 40 คน มีคนทั้งหมดกี่คน?)
   - Options: A) 80 | B) 100 | C) 120 | D) 140
   - **Answer:** B (100) — 7k − 3k = 4k = 40 ⇒ k = 10 ⇒ Total = 10k = 100.

## Audio Overview Briefing Script
**Thai Script:** สรุปบทอัตราส่วนและร้อยละครับ เจอเปอร์เซ็นต์เพิ่มลดหลายรอบให้แปลงเป็นตัวคูณทันที และถ้าเจอโจทย์สารผสมหรือค่าเฉลี่ยถ่วงน้ำหนัก ให้ใช้ระยะห่างจากค่าเฉลี่ยแล้วสลับสัดส่วน จะได้คำตอบโดยไม่ต้องตั้งสมการยาวเลยครับ

**English Script:** Ratios and Percents briefing. Whenever you see successive percent changes, convert immediately to multipliers. And for any mixture or weighted average problem, draw a quick number line and invert the distance ratio to skip algebra completely.


---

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


---

# 04. Algebra, Inequalities & Absolute Value
**Thai Title:** พีชคณิต อสมการ และค่าสัมบูรณ์  |  **Section:** QR  |  **Estimated Study Time:** 35 minutes

## Core Overview & 705+ Mental Model
Handle quadratic identities, sign-flip inequality traps, and geometric interpretation of absolute value |x - c| < r.

**Thai Summary:** เชี่ยวชาญสูตรกำลังสอง อสมการที่ต้องกลับเครื่องหมาย และมองค่าสัมบูรณ์เป็นระยะทางบนเส้นจำนวน

**705+ Intuitive Mental Model (EN):** Algebra on GMAT Focus is about recognizing hidden symmetry—Difference of Squares x² − y², the sign-flip rule for inequalities, and reading |x − c| < r visually as a circle/segment centered at c.

**แก่นวิธีคิดระดับ 705+ (TH):** พีชคณิตใน GMAT วัดการมองเห็นความสมมาตร: ผลต่างกำลังสอง x² − y², กฎกลับเครื่องหมายอสมการ และมองค่าสัมบูรณ์ |x − c| < r เป็นระยะห่างจากจุดกึ่งกลาง c

## Core Rules & Frameworks
1. **Never multiply or divide an inequality by a variable unless you KNOW its sign (+ or -).** — ห้ามคูณหรือหารอสมการด้วยตัวแปรเด็ดขาด ถ้ายังไม่รู้แน่ชัดว่าตัวแปรนั้นเป็นบวกหรือลบ
2. **Memorize the 3 GMAT identities: (x+y)², (x-y)², and x² - y² = (x-y)(x+y).** — จำสูตรกำลังสอง 3 สูตรให้ขึ้นใจ โดยเฉพาะผลต่างกำลังสอง x² - y² = (x-y)(x+y) ที่ออกบ่อยมาก

## Formula Vault
- `x² - y² = (x - y)(x + y)`
- `|x - a| < b  ⇔  a - b < x < a + b`
- `√(x²) = |x|  (NOT just x!)`

## High-Frequency 700+ Trap Warning
**EN:** √(x²) = |x|, NOT x! And x² < x means 0 < x < 1 (a positive proper fraction).

**TH:** กับดักที่คนไทยมักพลาด: √(x²) เท่ากับ |x| ไม่ใช่ x เฉย ๆ! และถ้าเห็น x² < x แปลว่า x อยู่ระหว่าง 0 ถึง 1 เสมอ

## Deep-Dive Concept Breakdowns
### 1. The 3 Sacred GMAT Quadratic Identities (1. 3 สูตรกำลังสองศักดิ์สิทธิ์ที่ GMAT ออกซ้ำตลอดกาล)
Know (x+y)² = x²+2xy+y², (x−y)² = x²−2xy+y², and especially x² − y² = (x−y)(x+y) BOTH forwards and backwards! They hide inside fractions, roots, and huge numbers like 101² − 99².

**คำอธิบายภาษาไทย:** จำทั้ง 3 สูตรให้คล่องทั้งเดินหน้าและถอยหลัง โดยเฉพาะ x² − y² = (x−y)(x+y) ที่ซ่อนอยู่ในเศษส่วน ราก และเลขใหญ่เช่น 101² − 99² = (2)(200) = 400!

- **Key Takeaway:** See a² − b² with big numbers? Factor into (a−b)(a+b) instantly! (เห็นเลขใหญ่กำลังสองลบกัน แยกเป็น (a−b)(a+b) ทันที!)

### 2. Inequality Sign Zones (0 < x < 1 vs. Negative) (2. โซนค่าของตัวแปรบนเส้นจำนวน (เศษส่วนแท้ vs ลบ))
x² < x happens ONLY for 0 < x < 1. x³ < x happens for BOTH 0 < x < 1 AND x < −1. Always test 4 zones: −2, −1/2, +1/2, +2.

**คำอธิบายภาษาไทย:** x² < x เป็นจริงเฉพาะ 0 < x < 1 เท่านั้น! แต่ x³ < x เป็นจริงทั้ง 0 < x < 1 และ x < −1 ให้ทดสอบ 4 โซนเสมอคือ −2, −1/2, +1/2, +2

- **Key Takeaway:** Never multiply an inequality by a variable whose sign you don’t know! (ห้ามคูณหรือหารอสมการด้วยตัวแปรที่ไม่รู้เครื่องหมายบวก/ลบ!)

## Pattern & Trap Comparison Table
| Expression | Exact Meaning | 705+ Trap |
| --- | --- | --- |
| √(x²) | /x/ (always ≥ 0) | Writing just x (fails when x < 0!) |
| x² < x | 0 < x < 1 | Forgetting proper fractions shrink when squared |
| /x − a/ < b | a − b < x < a + b | Forgetting the negative branch |
| a² − b² | (a − b)(a + b) | Expanding big squares by hand |

## Worked Examples: Formal Method vs. 705+ Fast Shortcut
### Core 605 Example
**Problem:** If |2x - 6| < 10, how many integer values of x satisfy the inequality?
- **Formal Method:** -10 < 2x - 6 < 10 → -4 < 2x < 16 → -2 < x < 8. Integers from -1 to 7 inclusive: 7 - (-1) + 1 = 9 integers. (-10 < 2x - 6 < 10 → บวก 6 ตลอดได้ -4 < 2x < 16 → หาร 2 ได้ -2 < x < 8 จำนวนเต็มคือ -1 ถึง 7 มีทั้งหมด 7 - (-1) + 1 = 9 ตัว)
- **705+ Shortcut:** Divide by 2 first: |x - 3| < 5 → center at 3, radius 5 → (-2, 8) → 9 integers. (หาร 2 ก่อนได้ |x - 3| < 5 แปลว่าห่างจากจุดกึ่งกลาง 3 ไม่เกิน 5 คือช่วง (-2, 8) นับได้ 9 ตัวทันที)

### Example 2: 605 Medium — Difference of Squares (Time Saved: 110s → 10s)
**Problem (EN):** What is the value of (1002² − 998²) / 4000 ?

**โจทย์ (TH):** ค่าของ (1002² − 998²) / 4000 เท่ากับเท่าไร?

**Step-by-Step Trick Walkthrough:**
1. **Spot a² − b² immediately (never square 1002!) (จับสูตร a² − b² ทันที (ห้ามยกกำลังสองตรง ๆ!))** — `1002² − 998² = (1002 − 998)(1002 + 998)` — Factor into difference × sum.
2. **Multiply & cancel cleanly (คูณและตัดทอนทันที)** — `(4 × 2000) / 4000 = 8000 / 4000 = 2 ✓` — Answer is 2 in 10 seconds!
- **Formal (110s):** (1002−998)(1002+998)/4000 = (4)(2000)/4000 = 2.
- **705+ Shortcut (10s):** 4 × 2000 ÷ 4000 = 2 mentally! (ทางลัดคิดในใจ: 4 × 2000 ÷ 4000 = 2!)
- **Trap Alert:** Never waste 90 seconds multiplying 1002 × 1002 by hand on GMAT! (ห้ามเสียเวลาตั้งคูณ 1002×1002 บนกระดาษทดเด็ดขาด!)

### Example 3: 705+ Elite — 4-Zone Sign Check (Time Saved: 140s → 25s)
**Problem (EN):** If x² + x − 12 < 0, what is the range of x?

**โจทย์ (TH):** ถ้า x² + x − 12 < 0 ค่า x อยู่ในช่วงใด?

**Step-by-Step Trick Walkthrough:**
1. **Factor the quadratic to find boundary roots (แยกตัวประกอบหาจุดแบ่งช่วง)** — `(x + 4)(x − 3) < 0   ⇒   Roots: −4 and +3` — Roots −4 and 3 divide the number line into 3 zones.
2. **Apply the "< 0 means BETWEEN roots" rule (ใช้กฎลัด "< 0 แปลว่าอยู่ระหว่างสองราก")** — `−4 < x < 3 ✓   (Quick check x=0: −12 < 0 ✓)` — For upward parabola (positive x²): < 0 is inside (−4, 3); > 0 is outside!
- **Formal (140s):** (x+4)(x−3) < 0 requires opposite signs ⇒ −4 < x < 3.
- **705+ Shortcut (25s):** Roots −4 & 3 + "< 0" ⇒ strictly BETWEEN roots: −4 < x < 3! (ทางลัด: ราก −4 กับ 3 และเครื่องหมาย < 0 → อยู่ระหว่างรากทันที: −4 < x < 3!)
- **Trap Alert:** Always verify the x² coefficient is POSITIVE before applying the Between/Outside rule! (เช็กก่อนเสมอว่าหน้า x² เป็นบวกก่อนใช้กฎอยู่ระหว่างราก!)

## Mastery Quick Check
1. **If x = −5, what is the value of √(x²) ?** (ถ้า x = −5 ค่าของ √(x²) เท่ากับเท่าไร?)
   - Options: A) −5 | B) 5 | C) ±5 | D) 25
   - **Answer:** B (5) — √((−5)²) = √25 = +5 = |x|! Square root symbol always yields the nonnegative root.

## Audio Overview Briefing Script
**Thai Script:** สรุปบทพีชคณิตและอสมการครับ จำไว้ว่า รูทของ x กำลังสองเท่ากับค่าสัมบูรณ์ของ x เสมอ และห้ามเอาตัวแปรมาคูณหารตัดทอนในอสมการถ้ายังไม่รู้เครื่องหมายบวกหรือลบครับ

**English Script:** Algebra and Inequalities briefing. Remember that the square root of x squared equals the absolute value of x, and never cancel a variable across an inequality without knowing its sign.


---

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


---

# 06. Critical Reasoning: Argument Structure & Assumptions
**Thai Title:** Critical Reasoning: โครงสร้างเหตุผลและสมมติฐานซ่อนเร้น  |  **Section:** VR  |  **Estimated Study Time:** 35 minutes

## Core Overview & 705+ Mental Model
Deconstruct any CR stimulus into Premise → Logical Gap → Conclusion, and master the Negation Test for Necessary Assumption questions.

**Thai Summary:** แยกโครงสร้างโจทย์ CR ให้ขาด (เหตุ → ช่องว่างตรรกะ → ข้อสรุป) และใช้เทคนิคปฏิเสธตัวเลือก (Negation Test) เพื่อหาข้อสมมติฐานที่แม่น 100%

**705+ Intuitive Mental Model (EN):** GMAT Critical Reasoning is NOT a vocabulary quiz—it is a legal cross-examination. Every argument has a hidden Logical Gap between its evidence and its conclusion. Spot that gap in 5 seconds before reading choices, and 4 traps collapse instantly.

**แก่นวิธีคิดระดับ 705+ (TH):** Critical Reasoning ไม่ใช่วัดคำศัพท์ แต่คือ "การซักค้านในศาล" ทุกบทความมีช่องว่างตรรกะซ่อนอยู่ระหว่างเหตุกับข้อสรุป จับช่องว่างให้ได้ใน 5 วิก่อนดูช้อยส์ ตัวลวง 4 ข้อจะหลุดเองทันที

## Core Rules & Frameworks
1. **Always identify the Conclusion FIRST (look for therefore, thus, consequently, should, predicts).** — หา "ข้อสรุปหลัก" (Conclusion) ให้เจอก่อนเสมอ โดยสังเกตคำเชื่อมเช่น therefore, thus, suggests that, should
2. **Negation Test: Negate your candidate assumption. If the argument falls apart completely, it is the correct Necessary Assumption!** — เทคนิค Negation Test: ลองใส่คำว่า "ไม่" หน้าตัวเลือกที่สงสัย ถ้าข้อสรุปพังทลายทันที แสดงว่าข้อนั้นคือ Assumption ที่ถูกต้อง!

## High-Frequency 700+ Trap Warning
**EN:** Never pick an "out-of-scope" answer just because it sounds true in real life! GMAT CR only cares about the exact gap between the stated premise and conclusion.

**TH:** กับดักที่คนไทยมักพลาด: ห้ามเลือกข้อที่ "ฟังดูจริงในชีวิตประจำวัน" แต่นอกขอบเขตของข้อสรุป! GMAT วัดเฉพาะช่องว่างระหว่างเหตุกับผลในโจทย์เท่านั้น

## Deep-Dive Concept Breakdowns
### 1. The 3-Step Pre-Thinking Protocol (1. สูตร Pre-Thinking 3 ขั้น (มาตรฐาน 705+))
Isolate the Conclusion → pause 5 seconds to ask "Even if every premise is 100% true, why could this conclusion STILL fail?" → match your gap against the 5 choices.

**คำอธิบายภาษาไทย:** แยกข้อสรุปหลัก → หยุดคิด 5 วิว่า "แม้หลักฐานจริงทุกคำ ทำไมข้อสรุปนี้ยังอาจผิดได้?" → เทียบช่องว่างในหัวกับช้อยส์ 5 ข้อ

- **Key Takeaway:** 5 seconds of Pre-Thinking saves 40 seconds of re-reading choices. (หยุดคิดช่องว่างในหัว 5 วิ ประหยัดเวลาอ่านวนช้อยส์ได้ถึง 40 วิ!)

### 2. Negation Test for Necessary Assumptions (2. Negation Test ยืนยันข้อ Assumption แม่น 100%)
Logically negate your top 2 contenders. The correct Necessary Assumption completely DESTROYS the conclusion when negated. Negate "some" → "none"; negate "all" → "not all".

**คำอธิบายภาษาไทย:** ลองปฏิเสธ 2 ช้อยส์สุดท้าย ข้อที่ถูกจะทำให้ข้อสรุปพังทลายทันที! จำคู่ปฏิเสธ: "some" ↔ "none", "all" ↔ "not all"

- **Key Takeaway:** Correct Assumptions are often modest/defensive ("does not", "not solely"). (ข้อ Assumption ที่ถูกมักใช้คำเชิงป้องกัน (เช่น does not, not solely))

## Pattern & Trap Comparison Table
| CR Type | Exact Mission | 705+ Verification Trick |
| --- | --- | --- |
| Assumption | Find required hidden link | Negation Test → Conclusion collapses! |
| Weaken | Break Premise → Conclusion | Reverse causation / Alternate cause / Side effect |
| Strengthen | Reinforce the logical gap | Eliminate alternate cause / Confirm key link |
| Evaluate | Pick 1 deciding question | Variance Test (Yes strengthens, No weakens) |

## Worked Examples: Formal Method vs. 705+ Fast Shortcut
### Core 605 Example
**Problem:** City X installed 50 speed cameras last year and traffic accidents fell 18%. Therefore, speed cameras reduce accidents.
- **Formal Method:** Gap: Correlation ≠ Causation. Another factor (e.g., road resurfacing or lower traffic volume) could have caused the 18% drop. (ช่องว่างตรรกะ: เกิดพร้อมกันไม่ได้แปลว่าเป็นสาเหตุ (Correlation ≠ Causation) อาจมีปัจจัยอื่นเช่นปริมาณรถลดลงหรือซ่อมถนนใหม่)
- **705+ Shortcut:** To WEAKEN: find an alternate cause or show accidents fell equally where no cameras were installed. To ASSUME: rule out alternate causes. (ทางลัด: ถ้าถาม Weaken ให้หาสาเหตุอื่นมาแย้ง ถ้าถาม Assumption ให้ตัดสาเหตุอื่นทิ้ง)

### Example 2: 655 Hard — Numbers vs. Percents Trap (Time Saved: 120s → 25s)
**Problem (EN):** Last year, the percentage of airline complaints involving lost luggage fell from 30% to 20%. Therefore, the airline lost fewer bags last year than the year before. Find the Necessary Assumption.

**โจทย์ (TH):** ปีก่อนสัดส่วนคำร้องเรียนเรื่องกระเป๋าหายลดจาก 30% เหลือ 20% จึงสรุปว่าสายการบินทำกระเป๋าหายน้อยลง หา Necessary Assumption?

**Step-by-Step Trick Walkthrough:**
1. **Spot the Unit Shift: "%" → "Fewer Bags" (จับการสลับหน่วย: "%" → "จำนวนใบ")** — `Premise: % fell (30% → 20%)  ≠  Conclusion: Count fell!` — Count = (% ) × (Total Complaints). What if Total Complaints DOUBLED?
2. **Pre-Think & Negate (Pre-Think และยืนยันด้วย Negation Test)** — `Assumption: Total complaints did NOT rise sharply enough to offset the % drop ✓` — Negated: "Total complaints tripled" → lost bags went UP → kills conclusion!
- **Formal (120s):** To deduce a lower numerator from a lower ratio, the denominator (total complaints) cannot have risen disproportionately.
- **705+ Shortcut (25s):** Spot "% fell" → "fewer total"? Instantly hunt for the choice about the TOTAL base! (ทางลัด: เห็น "% ลด" แล้วสรุป "จำนวนลด"? มองหาช้อยส์ที่พูดถึง "ยอดรวมทั้งหมด (Total)" ทันที!)
- **Trap Alert:** Never assume a smaller slice of a pie means less pie—the pie itself may have grown! (ชิ้นพายเปอร์เซ็นต์เล็กลง ไม่ได้แปลว่าเนื้อพายน้อยลง ถ้าถาดพายใหญ่ขึ้น!)

### Example 3: 705+ Elite — Plan-Goal Side Effect (Time Saved: 130s → 28s)
**Problem (EN):** To boost profit, a gym will raise monthly membership fees by 20% while keeping staffing costs fixed. What MUST the gym assume?

**โจทย์ (TH):** ฟิตเนสจะขึ้นค่าสมาชิกรายเดือน 20% โดยคงต้นทุนพนักงานเท่าเดิมเพื่อเพิ่มกำไร ฟิตเนสต้องสมมติเรื่องใด?

**Step-by-Step Trick Walkthrough:**
1. **Map Plan → Goal (เขียนสูตร แผนงาน → เป้าหมาย)** — `Revenue = Price (+20%) × Members (?)` — Higher price only increases revenue if member cancellations don’t wipe out the +20% gain.
2. **Confirm via Negation Test (เช็กด้วย Negation Test)** — `Assumption: Fee hike won’t drive away enough members to reduce total revenue ✓` — Negate: "Half the members quit" → Revenue drops 40% → Goal destroyed!
- **Formal (130s):** Demand elasticity must be low enough that Revenue = P × Q rises after +20% price increase.
- **705+ Shortcut (28s):** Plan = "Raise Price" → Goal = "Higher Profit" ⇒ ALWAYS check customer drop-off! (ทางลัดโจทย์ขึ้นราคาเพิ่มกำไร: เช็กเรื่อง "ลูกค้าหนี/ยอดขายตก" ก่อนเสมอ!)
- **Trap Alert:** Ignore choices about competitor gyms’ profit margins unless tied to THIS gym’s members! (ตัดช้อยส์เรื่องกำไรของคู่แข่งทิ้งถ้าไม่ได้เชื่อมมาที่สมาชิกของร้านนี้!)

## Mastery Quick Check
1. **What is the logical negation of: "All electric cars require lithium batteries"?** (การปฏิเสธเชิงตรรกะ (Negation) ของ "รถ EV ทุกคันต้องใช้แบตเตอรี่ลิเธียม" คือข้อใด?)
   - Options: A) No electric cars require lithium. | B) Not all electric cars require lithium (at least one does not). | C) Some gas cars require lithium. | D) Most EVs do not require lithium.
   - **Answer:** B (Not all electric cars require lithium (at least one does not).) — Negation of "All" is "Not all" (at least one does not)—NOT "None"!

## Audio Overview Briefing Script
**Thai Script:** สรุปบท Critical Reasoning ครับ ก่อนอ่านตัวเลือก ให้จับข้อสรุปและช่องว่างตรรกะในหัวก่อนเสมอ และสำหรับข้อถาม Assumption ให้ใช้ Negation Test คือลองปฏิเสธตัวเลือก ถ้าข้อสรุปพังทันที ข้อนั้นคือคำตอบครับ

**English Script:** Critical Reasoning briefing. Before reading a single answer choice, pre-think the exact logical gap between premise and conclusion. On assumption questions, apply the negation test—if negating the choice destroys the conclusion, lock it in.


---

# 07. CR Mastery: Weaken, Strengthen, Evaluate & Boldface
**Thai Title:** CR ระดับสูง: หักล้าง สนับสนุน ประเมิน และข้อความตัวหนา  |  **Section:** VR  |  **Estimated Study Time:** 40 minutes

## Core Overview & 705+ Mental Model
Attack 675–705+ CR questions: causal reasoning, plan-goal arguments, variance test for Evaluate, and structural role mapping for Boldface.

**Thai Summary:** พิชิตโจทย์ CR ระดับ 675–705+ ทั้งแนวเหตุ-ผล แนวแผนงาน-เป้าหมาย การประเมินด้วยคำถามปลายเปิด และวิเคราะห์บทบาทประโยคตัวหนา (Boldface)

**705+ Intuitive Mental Model (EN):** At V85+, Weaken/Strengthen/Evaluate/Boldface test precision thinking. For Causal arguments, think Reverse Causation or Third Factor. For Evaluate, use the Variance Test (Yes helps, No hurts). For Boldface, label roles BEFORE reading choices.

**แก่นวิธีคิดระดับ 705+ (TH):** ระดับ V85+ โจทย์ Weaken/Strengthen/Evaluate/Boldface วัดความเฉียบคม: โจทย์เหตุ-ผลให้คิดเรื่อง "เหตุย้อนกลับ/ปัจจัยที่ 3" โจทย์ Evaluate ใช้ Variance Test และ Boldface ให้ติดป้ายบทบาทก่อนดูช้อยส์!

## Core Rules & Frameworks
1. **For Evaluate questions, use the Variance Test: answering "Yes" should strengthen the conclusion and answering "No" should weaken it.** — สำหรับข้อ Evaluate ให้ลองตอบคำถามนั้นด้วย "ใช่" กับ "ไม่ใช่" ถ้าคำตอบหนึ่งช่วยหนุนและอีกคำตอบหนึ่งหักล้างข้อสรุป แสดงว่าถูก!
2. **For Boldface, classify each bold sentence as: Background, Evidence/Premise, Counter-premise, Intermediate Conclusion, or Main Conclusion.** — สำหรับข้อ Boldface ให้แยกบทบาทประโยคตัวหนาก่อนดูช้อยส์ว่าเป็น ข้อมูลพื้นฐาน หลักฐาน ข้อโต้แย้ง หรือข้อสรุปหลัก

## High-Frequency 700+ Trap Warning
**EN:** Watch extreme words in Inference questions (always, only, must, never), whereas in Strengthen/Weaken, strong impact is actually helpful!

**TH:** กับดักที่คนไทยมักพลาด: คำสุดโต่งเช่น always, never, only มักเป็นตัวลวงในข้อ Inference แต่ในข้อ Weaken/Strengthen คำที่หนักแน่นกลับมักเป็นตัวช่วยที่ดี

## Deep-Dive Concept Breakdowns
### 1. The Variance Test for Evaluate Questions (1. เทคนิค Variance Test พิชิตโจทย์ Evaluate)
Test two opposite answers ("Yes" vs. "No" or "High" vs. "Low") to the answer choice. If one answer clearly STRENGTHENS and the opposite clearly WEAKENS, you found the winner!

**คำอธิบายภาษาไทย:** ลองตอบคำถามในตัวเลือก 2 ขั้ว ("ใช่" vs "ไม่ใช่") ถ้าฝั่งหนึ่งหนุนข้อสรุปชัดเจนและอีกฝั่งหักล้างชัดเจน แสดงว่าตัวเลือกนั้นถูกต้อง 100%!

- **Key Takeaway:** If both "Yes" and "No" leave the conclusion unchanged → eliminate! (ถ้าตอบทั้ง "ใช่" และ "ไม่ใช่" แล้วข้อสรุปไม่สะเทือน → ตัดทิ้งทันที!)

### 2. Boldface 5-Role Tagging System (2. ระบบติดป้าย 5 บทบาทสำหรับโจทย์ Boldface)
Before reading the dense A–E descriptions, tag each bold sentence as: [Fact/Evidence], [Background], [Counter-claim], [Intermediate Conclusion], or [Main Conclusion]. Then check if the author AGREES or DISAGREES with each.

**คำอธิบายภาษาไทย:** ก่อนอ่านช้อยส์ยาว ๆ ให้ติดป้าย 2 ประโยคตัวหนาก่อนว่าเป็น: หลักฐาน / พื้นหลัง / ข้อโต้แย้ง / ข้อสรุปรอง / ข้อสรุปหลัก และดูว่าผู้เขียน "เห็นด้วย" หรือ "ค้าน" กับประโยคนั้น!

- **Key Takeaway:** Check ONLY Boldface #1 across A–E first to kill 3 choices in 10 seconds! (เช็กบทบาทของ "ประโยคตัวหนาที่ 1" ก่อนเพื่อตัด 3 ช้อยส์ทิ้งใน 10 วินาที!)

## Pattern & Trap Comparison Table
| Question Type | Power Trick | Trap to Dodge |
| --- | --- | --- |
| Causal Weaken | Reverse Causation (Y→X) / 3rd Factor | Attacking the speaker’s motive (Ad Hominem) |
| Evaluate | Variance Test (Yes=Up, No=Down) | Questions with one-sided or irrelevant answers |
| Boldface | Tag Role + Author Agreement FIRST | Reading wordy A–E choices without pre-tagging |
| Paradox / Explain | Reconcile BOTH surprising facts | Explaining only 1 of the 2 facts |

## Worked Examples: Formal Method vs. 705+ Fast Shortcut
### Core 605 Example
**Problem:** A café plans to cut costs by switching to cheaper coffee beans without losing customers.
- **Formal Method:** Evaluate: "Will regular customers notice the taste difference and switch to competing cafés?" Yes → plan fails; No → plan succeeds. (ข้อ Evaluate ที่ดีคือ "ลูกค้าประจำจะสังเกตเห็นรสชาติที่เปลี่ยนไปและย้ายร้านไหม?" ถ้าใช่แผนพัง ถ้าไม่ใช่แผนสำเร็จ)
- **705+ Shortcut:** Plan-Goal arguments almost always fail due to an unintended side effect or a missing prerequisite. (ทางลัดโจทย์แผนงาน (Plan-Goal): มักโดนหักล้างด้วย "ผลข้างเคียงที่ทำให้เป้าหมายหลักพัง")

### Example 2: 655 Hard — Variance Test (Evaluate) (Time Saved: 120s → 25s)
**Problem (EN):** A café plans to switch to cheaper coffee beans to cut costs by 15% without losing profit. Which question is most useful to EVALUATE the plan?

**โจทย์ (TH):** ร้านกาแฟจะเปลี่ยนไปใช้เมล็ดกาแฟถูกลงเพื่อลดต้นทุน 15% โดยหวังไม่เสียกำไร คำถามใดช่วยประเมินแผนนี้ได้ดีที่สุด?

**Step-by-Step Trick Walkthrough:**
1. **Spot the Plan-Goal Risk (จับความเสี่ยงของแผนลดต้นทุน)** — `Risk: Will cheaper beans make loyal customers leave?` — Savings fail if taste drops and sales fall more than 15%.
2. **Run the Variance Test (Yes vs. No) (ทดสอบ Variance Test (ใช่ vs ไม่ใช่))** — `Q: "Will customers notice taste drop & switch?" → YES (Fails!) | NO (Succeeds!) ✓` — Two opposite answers swing the conclusion in opposite directions → Winner!
- **Formal (120s):** Evaluating customer retention after the bean switch directly tests the unstated assumption that revenue stays steady.
- **705+ Shortcut (25s):** Variance Test: Yes = Weakens, No = Strengthens → Lock it in! (ทางลัด Variance Test: ตอบใช่หักล้าง ตอบไม่สนับสนุน → ฟันธง!)
- **Trap Alert:** Avoid questions about past bean prices—they don’t predict whether THIS switch succeeds! (ตัดคำถามเรื่องราคาเมล็ดกาแฟในอดีตทิ้ง เพราะไม่ช่วยตัดสินแผนในอนาคต!)

### Example 3: 705+ Elite — Paradox Two-Fact Bridge (Time Saved: 130s → 26s)
**Problem (EN):** Fact 1: Average car fuel efficiency improved 30% over the decade. Fact 2: Total annual gasoline consumed by drivers INCREASED by 12%. Resolve the paradox.

**โจทย์ (TH):** ข้อเท็จจริง 1: รถยนต์ประหยัดน้ำมันขึ้น 30% ในรอบ 10 ปี | ข้อเท็จจริง 2: ยอดใช้น้ำมันรวมของคนขับกลับ "เพิ่มขึ้น" 12% อธิบายความย้อนแย้งนี้?

**Step-by-Step Trick Walkthrough:**
1. **Write the Hidden Equation (เขียนสมการที่ซ่อนอยู่)** — `Total Fuel = (Fuel / km ↓30%) × (Total km Driven ↑↑ ?)` — For Total Fuel to rise while fuel-per-km fell, Total km driven must have jumped sharply!
2. **Match the Bridging Fact (หาช้อยส์ที่เชื่อมทั้ง 2 ข้อเท็จจริง)** — `Bridge: Lower fuel cost per km led drivers to commute & road-trip 60% more km ✓` — Both Fact 1 AND Fact 2 can now be simultaneously true!
- **Formal (130s):** A sharp rise in total miles driven (or fleet size) more than offsets the 30% efficiency gain.
- **705+ Shortcut (26s):** Paradox with Rate ↓ & Total ↑ ⇒ Look for Volume/Count ↑↑! (ทางลัด Paradox: อัตราต่อหน่วยลด แต่ยอดรวมเพิ่ม → มองหา "ปริมาณรวมที่พุ่งสูง"!)
- **Trap Alert:** Never pick a choice that contradicts Fact 1 or Fact 2—a Paradox answer MUST accept BOTH facts as true! (ห้ามเลือกช้อยส์ที่แย้งข้อเท็จจริง 1 หรือ 2! คำตอบ Paradox ต้องทำให้ทั้งคู่จริงพร้อมกัน!)

## Mastery Quick Check
1. **In a CR Paradox question, what MUST the correct answer do?** (ในโจทย์ CR แบบ Paradox (Resolve the Discrepancy) คำตอบที่ถูกต้องทำหน้าที่อะไร?)
   - Options: A) Prove Fact 1 is false | B) Allow BOTH surprising facts to be true simultaneously | C) Predict future trends | D) Attack the author’s bias
   - **Answer:** B (Allow BOTH surprising facts to be true simultaneously) — A Paradox answer never contradicts either fact—it bridges how BOTH can happen together!

## Audio Overview Briefing Script
**Thai Script:** สรุป CR ระดับสูงครับ ข้อ Evaluate ให้ใช้การทดสอบสองฝั่งคือตอบใช่แล้วหนุน ตอบไม่แล้วหักล้าง ส่วนโจทย์แนวแผนงานให้มองหาผลข้างเคียงที่จะทำให้เป้าหมายหลักไม่สำเร็จครับ

**English Script:** Advanced Critical Reasoning briefing. On Evaluate questions, apply the variance test so one answer strengthens and the opposite weakens. On plan-goal arguments, look for hidden side effects that undermine the goal.


---

# 08. Reading Comprehension: Active Passage Mapping
**Thai Title:** Reading Comprehension: กลไกการอ่านจับโครงสร้างไว  |  **Section:** VR  |  **Estimated Study Time:** 35 minutes

## Core Overview & 705+ Mental Model
Read dense academic passages in 2–2.5 minutes by tracking paragraph purpose, author tone, and contrast pivots (however, yet, although).

**Thai Summary:** อ่านบทความวิชาการยาว ๆ ให้จบใน 2–2.5 นาทีโดยจับโครงสร้างย่อหน้า น้ำเสียงผู้เขียน และคำเปลี่ยนทิศทาง (however, yet, although)

**705+ Intuitive Mental Model (EN):** GMAT RC is an open-book map test, NOT a memory test. Read for Paragraph Purpose + Contrast Pivots ("however", "yet", "although") in 2 minutes, then jump back to exact lines for Detail questions.

**แก่นวิธีคิดระดับ 705+ (TH):** GMAT RC คือข้อสอบ "เปิดหนังสือดูแผนที่" ไม่ใช่ข้อสอบท่องจำ อ่านจับบทบาทย่อหน้า + คำเปลี่ยนทิศทาง (however, yet) ใน 2 นาที แล้วค่อยเจาะบรรทัดเฉพาะข้อ Detail

## Core Rules & Frameworks
1. **Read for STRUCTURE, not memorized details. Write a 5-word mental tag for each paragraph (e.g., P1: Old theory; P2: New evidence; P3: Author critique).** — อ่านเพื่อจับ "โครงสร้าง" ไม่ต้องท่องรายละเอียด! สรุปสั้น ๆ ในใจย่อหน้าละ 5 คำว่าย่อหน้านี้ทำหน้าที่อะไร
2. **Author tone on GMAT RC is almost always measured/qualified (e.g., "cautiously optimistic", "qualified support")—rarely extreme.** — น้ำเสียงผู้เขียนใน GMAT มักเป็นเชิงวิชาการและมีเงื่อนไข (เช่น เห็นด้วยอย่างระมัดระวัง) แทบไม่เคยด่าหรือชมแบบสุดโต่ง

## High-Frequency 700+ Trap Warning
**EN:** Do NOT translate word-for-word into Thai! Focus on subject-verb core and pivot words (but, however, nonetheless) where 80% of questions come from.

**TH:** กับดักที่คนไทยมักพลาด: ห้ามแปลทีละคำเป็นไทยเพราะจะอ่านไม่ทัน! ให้โฟกัสที่ประธาน-กริยาหลัก และคำเปลี่ยนทิศทางเช่น however, yet เพราะข้อสอบออกตรงนั้นถึง 80%

## Deep-Dive Concept Breakdowns
### 1. The 5-Word Paragraph Map Technique (1. เทคนิคจดแผนที่ย่อหน้าละ 5 คำ)
Summarize each paragraph mentally in 5 words: P1 = Old Theory; P2 = New Evidence Contradicts; P3 = Author’s Qualified Verdict. This gives instant 95% accuracy on Primary Purpose and Structure questions.

**คำอธิบายภาษาไทย:** สรุปบทบาทแต่ละย่อหน้าสั้น ๆ ในใจ (P1: ความเชื่อเดิม | P2: หลักฐานใหม่แย้ง | P3: ข้อสรุปมีเงื่อนไข) ช่วยทำข้อ Primary Purpose และ Structure ได้แม่นถึง 95%

- **Key Takeaway:** Skip dense technical jargon on pass 1—just note WHERE it lives in case a question asks! (เจอศัพท์เทคนิควิทยาศาสตร์ยาว ๆ ไม่ต้องแปลในรอบแรก แค่จำว่าอยู่ย่อหน้าไหน!)

### 2. Eliminating the 4 Classic RC Trap Types (2. ตัด 4 ตัวลวงสุดคลาสสิกใน GMAT RC)
Watch for: (1) Extreme Tone ("proves", "completely refutes", "always"), (2) Too Narrow (only covers P1), (3) Word Salad (reuses passage words in a twisted relationship), and (4) Outside Knowledge.

**คำอธิบายภาษาไทย:** ระวัง 4 ตัวลวง: (1) น้ำเสียงสุดโต่ง (always, completely refutes) (2) แคบเกิน (พูดแค่ย่อหน้า 1) (3) ยำคำ (เอาคำในเรื่องมาสลับความหมาย) และ (4) ความรู้ภายนอก

- **Key Takeaway:** Verify the FIRST action verb in Primary Purpose choices (e.g., "challenge" vs "defend")! (เช็ก "กริยาตัวแรก" ของช้อยส์ Main Idea ก่อนเสมอ (เช่น challenge vs defend)!)

## Pattern & Trap Comparison Table
| RC Question Type | Where to Look | 705+ Speed Trick |
| --- | --- | --- |
| Primary Purpose | Your 3-paragraph map | Check opening verb + scope of ALL paragraphs |
| Detail ("According to...") | Exact keyword line | Match meaning, not just identical words |
| Inference | 1–2 sentences around cue | Must be 100% proved; avoid extreme words |
| Author Tone | Adjectives & pivot words | Almost always measured / cautiously analytical |

## Worked Examples: Formal Method vs. 705+ Fast Shortcut
### Core 605 Example
**Problem:** P1 introduces a traditional economic model. P2 presents two empirical studies contradicting it and proposes a hybrid framework.
- **Formal Method:** Primary Purpose: "To challenge a traditional economic model using recent empirical findings and propose an alternative framework." (จุดประสงค์หลักของบทความคือ โต้แย้งโมเดลเศรษฐกิจดั้งเดิมด้วยหลักฐานใหม่และเสนอกรอบแนวคิดทางเลือก)
- **705+ Shortcut:** Eliminate Primary Purpose choices that only describe P1 (too narrow) or use wrong action verbs (e.g., "defend" instead of "challenge"). (ทางลัดข้อ Main Idea: ตัดช้อยส์ที่พูดถึงแค่ย่อหน้าเดียว และเช็กกริยาตัวแรก (เช่น challenge vs defend) ก่อนเลย)

### Example 2: 655 Hard — Opening-Verb Elimination (Time Saved: 110s → 20s)
**Problem (EN):** P1 describes a widely accepted marine-biology model. P2 presents sonar data from 3 expeditions showing exceptions to the model. P3 suggests modifying—not discarding—the model. What is the Primary Purpose?

**โจทย์ (TH):** P1 เล่าทฤษฎีชีววิทยาทางทะเลเดิม | P2 แสดงข้อมูลโซนาร์ที่พบข้อยกเว้น | P3 เสนอให้ปรับปรุงทฤษฎีเดิม (ไม่ใช่โยนทิ้ง) จุดประสงค์หลักคือ?

**Step-by-Step Trick Walkthrough:**
1. **Read ONLY the opening verbs of A–E (สแกน "กริยาตัวแรก" ของทุกช้อยส์ก่อน)** — `A: Refute completely ✗  |  B: Defend ✗  |  C: Qualify & refine ✓` — "Refute completely" contradicts P3 ("not discarding"); "Defend" misses P2 exceptions.
2. **Verify full-passage scope (เช็กว่าครอบคลุมทั้ง 3 ย่อหน้า)** — `"Present evidence that qualifies an accepted model and propose a refinement" ✓` — Captures P1 (accepted model), P2 (evidence), and P3 (refinement) cleanly!
- **Formal (110s):** Synthesizing P1→P2→P3 shows the author qualifies rather than discards the original model.
- **705+ Shortcut (20s):** Match P3’s nuance ("modify, not discard") → look for "qualify / refine"! (ทางลัด: จับน้ำเสียง P3 ("ปรับปรุง ไม่ใช่ทิ้ง") → มองหาคำว่า qualify / refine!)
- **Trap Alert:** Don’t pick "refute" when the author only modifies or qualifies a theory! (อย่าเลือก "refute (หักล้างสิ้นเชิง)" ถ้าผู้เขียนแค่เสนอปรับเงื่อนไข!)

## Mastery Quick Check
1. **Which tone is MOST likely to be the correct author attitude on a GMAT Focus RC passage?** (น้ำเสียงผู้เขียนแบบใดที่มีโอกาสเป็นคำตอบที่ถูกมากที่สุดใน GMAT Focus RC?)
   - Options: A) Outraged condemnation | B) Qualified skepticism | C) Unconditional praise | D) Bitter sarcasm
   - **Answer:** B (Qualified skepticism) — GMAT academic passages almost always use measured, analytical tones like "qualified skepticism"!

## Audio Overview Briefing Script
**Thai Script:** สรุปบท Reading Comprehension ครับ ให้อ่านแบบทำแผนที่โครงสร้างไม่ใช่ท่องจำ จับใจความแต่ละย่อหน้า โฟกัสคำเปลี่ยนทิศทางอย่าง however และ yet แล้วตัดตัวเลือกที่น้ำเสียงสุดโต่งทิ้งครับ

**English Script:** Reading Comprehension briefing. Treat the passage like a roadmap, not a memory test. Track the main point of each paragraph, pay special attention to contrast transitions like however and yet, and eliminate overly extreme tone choices.


---

# 09. Data Sufficiency (DS): AD / BCE Grid & Value vs. Yes/No
**Thai Title:** Data Sufficiency: ตารางตัดช้อยส์ AD/BCE และโจทย์ Yes/No  |  **Section:** DI  |  **Estimated Study Time:** 35 minutes

## Core Overview & 705+ Mental Model
Master the iconic GMAT Data Sufficiency logic (moved to Data Insights in GMAT Focus) without wasting time over-calculating.

**Thai Summary:** เชี่ยวชาญตรรกะ Data Sufficiency (อยู่ในพาร์ท Data Insights ของ GMAT Focus) ตัดสินความเพียงพอให้แม่นโดยไม่ต้องเสียเวลาคิดเลขจนจบ

**705+ Intuitive Mental Model (EN):** Data Sufficiency tests executive decision-making: know WHEN you have enough information to lock a unique answer without wasting time computing the final number.

**แก่นวิธีคิดระดับ 705+ (TH):** Data Sufficiency วัดการตัดสินใจแบบผู้บริหาร: รู้ทันทีว่า "ข้อมูลพอจะฟันธงคำตอบหรือยัง" โดยไม่ต้องเสียเวลาคิดเลขจนถึงบรรทัดสุดท้าย

## Core Rules & Frameworks
1. **Always evaluate Statement (1) ALONE first. If sufficient → only A or D remain. If insufficient → only B, C, or E remain.** — เช็กเงื่อนไข (1) แยกเดี่ยวก่อนเสมอ ถ้าพอ → เหลือแค่ A หรือ D ถ้าไม่พอ → เหลือแค่ B, C หรือ E
2. **On Yes/No DS questions: A definite "ALWAYS NO" is SUFFICIENT! Only "Sometimes Yes, Sometimes No" is insufficient.** — โจทย์แบบ Yes/No: คำตอบที่ยืนยันว่า "ไม่เสมอไป (Always No)" ถือว่าเพียงพอ (Sufficient) นะครับ! จะไม่พอเฉพาะกรณีที่เป็นได้ทั้ง Yes และ No

## High-Frequency 700+ Trap Warning
**EN:** C-Trap Warning: When combining (1)+(2) feels super easy, pause and check if (2) ALONE was already enough! And NEVER carry info from (1) into (2).

**TH:** กับดักที่คนไทยมักพลาด: ระวังกับดักข้อ C! ห้ามเผลอเอาข้อมูลจาก (1) ติดหัวไปใช้ตอนเช็ก (2) และถ้าเห็น (1)+(2) ง่ายเกินไป ให้เช็กซ้ำว่า (2) ตัวเดียวพออยู่แล้วไหม

## Deep-Dive Concept Breakdowns
### 1. Value vs. Yes/No Sufficiency Rules (1. กฎความเพียงพอ: ถามค่า (Value) vs ถาม Yes/No)
Value DS: Sufficient = EXACTLY ONE value. Yes/No DS: Sufficient = ALWAYS YES or ALWAYS NO. Only "Sometimes Yes, Sometimes No" is insufficient!

**คำอธิบายภาษาไทย:** ถามค่า (Value): พอเมื่อได้ค่าเดียวเป๊ะ | ถาม Yes/No: พอเมื่อได้ "ใช่เสมอ" หรือ "ไม่เสมอไป (Always NO)"! จะไม่พอเฉพาะตอนเป็นได้ทั้ง Yes และ No

- **Key Takeaway:** Definite ALWAYS NO = 100% SUFFICIENT! (คำตอบ "ไม่แน่นอน (Always NO)" ถือว่าเพียงพอ 100%!)

### 2. AD / BCE Grid, FROZEN Testing & C-Trap Defense (2. ตาราง AD/BCE, ทดสอบ FROZEN & การหลบกับดักข้อ C)
Test (1) alone → cross out AD or BCE. Wipe (1) clean before testing (2) alone. Plug FROZEN values (Fractions, Repeats, One, Zero, Extremes, Negatives) when constraints aren’t restricted to positive integers. And beware the C-Trap when integer constraints solve 1 equation with 2 variables!

**คำอธิบายภาษาไทย:** เช็ก (1) แยกเดี่ยวก่อน แล้วล้าง (1) ออกจากหัวก่อนเช็ก (2) ใช้สูตร FROZEN (เศษส่วน 1/2, เลข 0, เลข 1, ค่าลบ −2) ทดสอบเสมอ และระวังกับดักข้อ C ในโจทย์จำนวนเต็มบวก!

- **Key Takeaway:** 1 equation + 2 positive-integer unknowns CAN be sufficient (classic 705+ C-Trap)! (1 สมการ 2 ตัวแปรที่เป็นจำนวนเต็มบวก อาจเพียงพอได้โดยไม่ต้องรวมสองข้อ!)

## Pattern & Trap Comparison Table
| DS Trap | Why People Miss It | 705+ Counter-Trick |
| --- | --- | --- |
| Definite NO on Yes/No | Equating "No" with "Insufficient" | Write "Always YES / Always NO = ✓" |
| C-Trap (Integer eq) | Assuming 1 eq, 2 vars never suffices | Test small integers for the larger coeff! |
| Carryover (1) → (2) | Forgetting to erase (1) | Physically cover (1) while checking (2) |
| Hidden Non-Integer / 0 | Only testing 1, 2, 3 | Run FROZEN: 1/2, 0, 1, −2 |

## Worked Examples: Formal Method vs. 705+ Fast Shortcut
### Core 605 Example
**Problem:** Is x > 0?  (1) x² > 4   (2) x³ < -8
- **Formal Method:** (1) x² > 4 → x > 2 (Yes) or x < -2 (No) → Insufficient. (2) x³ < -8 → x < -2 → Always No (x is definitely NOT > 0) → Sufficient! Answer: B. ((1) x² > 4 ได้ทั้ง x > 2 (Yes) และ x < -2 (No) → ไม่พอ (2) x³ < -8 ได้ x < -2 แปลว่า x ไม่มากกว่า 0 แน่นอน (Always No) → เพียงพอ! ตอบ B)
- **705+ Shortcut:** Odd powers preserve sign! (2) locks x as negative immediately → Definite No → B. (ทางลัด: เลขชี้กำลังคี่รักษาเครื่องหมายเดิม! เงื่อนไข (2) ล็อกว่า x ติดลบแน่นอน ตอบ B ทันที)

### Example 2: 655 Hard — FROZEN Test (Time Saved: 120s → 22s)
**Problem (EN):** Is x² > x ?  (1) x < 1   (2) x < 0

**โจทย์ (TH):** ถามว่า x² > x หรือไม่?  (1) x < 1   (2) x < 0

**Step-by-Step Trick Walkthrough:**
1. **Test (1) with FROZEN values (1/2 and −2) (ทดสอบ (1) ด้วยค่า FROZEN (1/2 และ −2))** — `x = 1/2 ⇒ 1/4 > 1/2 (NO)   |   x = −2 ⇒ 4 > −2 (YES)  ⇒  Insufficient!` — Both YES and NO occur → cross out A and D (BCE remains).
2. **Test (2) ALONE (x < 0) (ทดสอบ (2) แยกเดี่ยว (x < 0))** — `x < 0 ⇒ x² > 0 > x ALWAYS  ⇒  ALWAYS YES ✓!` — Every negative number has positive square > negative x → Sufficient! Answer: B.
- **Formal (120s):** x² > x ⇔ x < 0 or x > 1. (1) overlaps (0,1) and (−∞,0) → Insuff. (2) x < 0 lies fully inside solution set → B.
- **705+ Shortcut (22s):** Plug 1/2 & −2 into (1) → fails! (2) negative² > negative always → B in 20s! (ทางลัด FROZEN: แทน 1/2 กับ −2 ใน (1) พัง! ส่วน (2) บวก > ลบเสมอ → ตอบ B!)
- **Trap Alert:** Students who only test integers for (1) (0, −1, −2) miss x = 1/2 and wrongly pick D! (ถ้าลองแทนแค่จำนวนเต็มจะพลาดกรณี x = 1/2 แล้วเผลอตอบ D!)

### Example 3: 705+ Elite — C-Trap Integer Lock (Time Saved: 145s → 25s)
**Problem (EN):** Maya buys notebooks ($7 each) and pens ($3 each) for $25 total. How many notebooks did she buy?  (1) She bought at least 1 of each.  (2) She bought fewer than 10 items total.

**โจทย์ (TH):** Maya ซื้อสมุด ($7/เล่ม) และปากกา ($3/ด้าม) รวม $25 ซื้อสมุดกี่เล่ม? (1) ซื้ออย่างน้อยอย่างละ 1 ชิ้น (2) ซื้อรวมน้อยกว่า 10 ชิ้น

**Step-by-Step Trick Walkthrough:**
1. **Solve 7n + 3p = 25 for nonnegative integers FIRST! (แก้ 7n + 3p = 25 สำหรับจำนวนเต็มก่อนอ่าน (1),(2)!)** — `n=0 → 25 (no) | n=1 → 18 (p=6 ✓!) | n=2 → 11 (no) | n=3 → 4 (no)` — There is ONLY ONE integer pair in the entire universe: n = 1, p = 6!
2. **Check (1) alone and (2) alone (เช็ก (1) และ (2) แยกกัน)** — `(1) n=1, p=6 ✓   |   (2) 1+6 = 7 < 10 ✓   ⇒   Choice D ✓!` — Because the stem ALREADY locked n=1 uniquely, EACH statement alone is sufficient → D!
- **Formal (145s):** 7n + 3p = 25 over nonnegative integers has the unique solution (n=1, p=6), so both (1) and (2) confirm n = 1 → D.
- **705+ Shortcut (25s):** Test larger coeff multiples (7n = 7, 14, 21) → only 25−7=18 ÷ 3 → n=1 locked → D! (ทางลัดเช็กแม่ 7: 25−7=18 หาร 3 ลงตัวตัวเดียว → n=1 ชัวร์ → ตอบ D!)
- **Trap Alert:** Classic 705+ C-Trap: Most students think 1 equation with 2 variables needs (1)+(2) and pick C! (กับดักข้อ C ระดับ 705+: หลายคนเห็น 1 สมการ 2 ตัวแปรแล้วรีบตอบ C โดยไม่ได้ลองแทนจำนวนเต็ม!)

## Mastery Quick Check
1. **What does the FROZEN test remind you to plug into DS inequalities?** (เทคนิค FROZEN เตือนให้ลองแทนค่าอะไรในโจทย์อสมการ Data Sufficiency?)
   - Options: A) Only 1, 2, 3 | B) Fractions (1/2), Zero (0), One (1), Extremes, Negatives (−2) | C) Only prime numbers | D) Only multiples of 10
   - **Answer:** B (Fractions (1/2), Zero (0), One (1), Extremes, Negatives (−2)) — FROZEN catches 95% of DS inequality traps!

## Audio Overview Briefing Script
**Thai Script:** สรุปบท Data Sufficiency ครับ จำกฎทองข้อ Yes-No ไว้ว่า คำตอบที่ยืนยันว่าไม่แน่นอนถือว่าเพียงพอเหมือนคำตอบว่าใช่ และให้ล้างข้อมูลจากข้อ 1 ออกจากหัวก่อนเช็กข้อ 2 ทุกครั้งเพื่อหนีกับดักข้อ C ครับ

**English Script:** Data Sufficiency briefing. Remember the golden Yes-No rule: a definite always-no is just as sufficient as an always-yes. Erase statement one from your brain before testing statement two to avoid the classic C trap.


---

# 10. MSR, Table Analysis, Graphics & Two-Part Analysis
**Thai Title:** เจาะลึก MSR, ตาราง, กราฟ และ Two-Part Analysis  |  **Section:** DI  |  **Estimated Study Time:** 40 minutes

## Core Overview & 705+ Mental Model
Maximize your DI score (83–86+) by using table sorting, visual estimation on charts, tab-indexing on MSR, and strategic calculator use.

**Thai Summary:** ดันคะแนน Data Insights สู่ 83–86+ ด้วยเทคนิคกดเรียงตาราง การประมาณค่ากราฟ การทำดัชนีแท็บ MSR และการใช้เครื่องคิดเลขเฉพาะจุดที่คุ้มเวลา

**705+ Intuitive Mental Model (EN):** Data Insights rewards strategic tool execution—not brute-force math. Let column-sorting do the work on Tables, read units first on Graphics, map tabs in 45 seconds on MSR, and estimate before opening the calculator.

**แก่นวิธีคิดระดับ 705+ (TH):** Data Insights วัด "การใช้เครื่องมืออย่างฉลาด" ไม่ใช่คิดเลขถึก กด Sort ตารางทันทีใน TA, อ่านหน่วยแกนกราฟก่อนใน GI, สแกนสารบัญแท็บใน 45 วิสำหรับ MSR และประมาณค่าก่อนเปิดเครื่องคิดเลข!

## Core Rules & Frameworks
1. **Table Analysis: Immediately sort by the column mentioned in each Yes/No statement to find medians, top-3, or correlations in seconds.** — Table Analysis: กดปุ่ม Sort เรียงลำดับตามคอลัมน์ที่โจทย์ถามทันที จะหามัธยฐานหรือค่าสูงสุด-ต่ำสุดได้ในไม่กี่วินาที
2. **MSR (Multi-Source Reasoning): Spend 45 seconds mapping WHAT is in each tab (e.g., Tab 1: Policy, Tab 2: Email, Tab 3: Cost Table) before diving into numbers.** — MSR: ใช้เวลา 45 วินาทีดูหัวข้อแต่ละแท็บว่าข้อมูลอะไรอยู่ที่ไหน ก่อนลงมือคำนวณ จะช่วยประหยัดเวลาตอนทำ 3 ข้อติดกัน
3. **Calculator discipline: Estimate first! Only open the on-screen calculator for ugly decimals or exact multi-step ratios.** — วินัยการใช้เครื่องคิดเลข: ประมาณค่าในใจก่อนเสมอ เปิดเครื่องคิดเลขเฉพาะตอนเลขทศนิยมละเอียดเพื่อไม่ให้เสียเวลา

## High-Frequency 700+ Trap Warning
**EN:** Always check chart axes, units (thousands vs. millions), and whether a chart shows percentage CHANGE vs. absolute VALUE!

**TH:** กับดักที่คนไทยมักพลาด: เช็กแกนกราฟและหน่วยทุกครั้ง (พัน vs ล้าน) และดูให้ดีว่ากราฟแสดง "เปอร์เซ็นต์การเปลี่ยนแปลง" หรือ "มูลค่าจริง"

## Deep-Dive Concept Breakdowns
### 1. Table Analysis (TA) & Graphics Interpretation (GI) (1. เทคนิคไว Table Analysis & Graphics Interpretation)
On TA, ALWAYS click sort on the exact column mentioned in each Yes/No statement; Median of N rows is row (N+1)/2. On GI, read the title, both axes, units (thousands vs. millions), and whether the graph plots % CHANGE vs. ABSOLUTE VALUE before looking at dropdowns.

**คำอธิบายภาษาไทย:** ใน TA กด Sort คอลัมน์ที่โจทย์ถามทันที (มัธยฐาน = แถว (N+1)/2) ส่วนใน GI ให้อ่านชื่อกราฟ แกน หน่วย (พัน vs ล้าน) และเช็กว่าเป็น "% เปลี่ยนแปลง" หรือ "ค่าจริง" ก่อนเลือก dropdown!

- **Key Takeaway:** No partial credit on DI! Every sub-part (both GI dropdowns / both TPA columns) must be right. (พาร์ท DI ไม่มีคะแนนครึ่งข้อ ต้องถูกครบทุกช่องในข้อนั้นจึงได้คะแนน!)

### 2. Multi-Source Reasoning (MSR) & Two-Part Analysis (TPA) (2. กลยุทธ์ MSR หลายแท็บ & Two-Part Analysis)
On MSR, spend 45 seconds indexing WHAT is in Tab 1, Tab 2, Tab 3 (note any "except", "minimum", or "capped at" clauses!). On TPA, remember both columns CAN select the exact same row value—and check algebraic dependencies between Col 1 and Col 2.

**คำอธิบายภาษาไทย:** ใน MSR ใช้ 45 วิทำสารบัญว่าข้อมูลอยู่แท็บไหนและวงกลมคำจำกัด (เช่น capped at, except) ส่วนใน TPA จำไว้ว่าทั้ง 2 คอลัมน์เลือกค่าซ้ำกันได้!

- **Key Takeaway:** Map MSR tabs once → breeze through all 3 linked questions! (ทำสารบัญแท็บ MSR ครั้งเดียว ใช้ตอบรวดเดียวได้ 3 ข้อติดกัน!)

## Pattern & Trap Comparison Table
| DI Format | First 15-Second Move | 705+ Trap |
| --- | --- | --- |
| Table Analysis | Sort by target column immediately | Computing mean instead of median |
| Graphics Interp. | Read axes, units & legend first | Confusing % change with actual value |
| MSR (Multi-Tab) | Index all tabs + note caps/exceptions | Missing a cap clause in Tab 1 |
| Two-Part Analysis | Link Col 1 & Col 2 equation / constraint | Assuming Col 1 and Col 2 must differ |

## Worked Examples: Formal Method vs. 705+ Fast Shortcut
### Core 605 Example
**Problem:** A sortable table lists 7 stores with Revenue and Profit Margin %. You are asked if the median revenue store also has the highest margin.
- **Formal Method:** Click "Revenue" header to sort ascending → pick the 4th row (median of 7). Check its Margin % against the max after sorting by Margin %. (กดเรียงคอลัมน์ Revenue จากน้อยไปมาก → ดูแถวที่ 4 (มัธยฐานของ 7 แถว) แล้วเทียบ Margin % กับค่าสูงสุดจากการเรียงคอลัมน์ Margin %)
- **705+ Shortcut:** Median of N items = position (N+1)/2 after sorting. Never calculate an average when asked for median! (ทางลัด: มัธยฐานของ N แถวคือตำแหน่ง (N+1)/2 หลังกด Sort ไม่ต้องเสียเวลาบวกหารหาค่าเฉลี่ย)

### Example 2: 655 Hard — GI Visual Ratio Shortcut (Time Saved: 115s → 20s)
**Problem (EN):** A bar chart shows EV output: Q1=12, Q2=15, Q3=18, Q4=27 GWh. Which quarter-over-quarter % jump was greatest, and what is the annual total?

**โจทย์ (TH):** กราฟแท่งยอดผลิต EV: Q1=12, Q2=15, Q3=18, Q4=27 GWh ช่วงใดโตเป็น % สูงสุด และยอดรวมทั้งปีเท่าไร?

**Step-by-Step Trick Walkthrough:**
1. **Compare fractional jumps mentally (skip calculator!) (เทียบสัดส่วนการเพิ่มในใจ (ไม่ต้องเปิดเครื่องคิดเลข!))** — `Q1→Q2: +3/12 (25%)  |  Q2→Q3: +3/15 (20%)  |  Q3→Q4: +9/18 (50% ✓!)` — Q3→Q4 jumped by half of 18 (+50%), crushing 25% and 20%!
2. **Pair friendly tens to sum cleanly (จับคู่บวกเลขลงท้าย 10 เพื่อความไว)** — `(12 + 18) + (15 + 27) = 30 + 42 = 72 GWh ✓` — Friendly pairing prevents silly calculator mistypes!
- **Formal (115s):** Growth rates: 25%, 20%, 50% → Q3 to Q4. Sum = 12+15+18+27 = 72 GWh.
- **705+ Shortcut (20s):** 9/18 = 50% jump + (12+18)+(15+27) = 72 without touching calculator! (ทางลัด: 9/18 = 50% + จับคู่บวก 30+42 = 72 ไม่ต้องเปิดเครื่องคิดเลข!)
- **Trap Alert:** Don’t confuse absolute increase (+9) with percentage increase—here Q3→Q4 wins both, but always check the BASE! (เช็กฐานตัวหารเสมอเมื่อถาม "เปอร์เซ็นต์การเพิ่ม"!)

### Example 3: 705+ Elite — TPA Balance Trick (Time Saved: 130s → 20s)
**Problem (EN):** Standard containers hold 12 pallets; Express hold 8 pallets. Ship exactly 100 pallets using 10 containers total. Pick Standard & Express counts.

**โจทย์ (TH):** ตู้ Standard จุ 12 พาเลท ตู้ Express จุ 8 พาเลท ส่งของ 100 พาเลทด้วยตู้รวม 10 ตู้ เลือกจำนวนตู้ทั้ง 2 ช่อง?

**Step-by-Step Trick Walkthrough:**
1. **Find average pallets per container (หาค่าเฉลี่ยพาเลทต่อตู้)** — `100 pallets ÷ 10 containers = 10 pallets/container` — Notice 10 is the EXACT midpoint between 8 and 12!
2. **Split 10 containers 50/50! (แบ่ง 10 ตู้อย่างละครึ่งทันที!)** — `Standard = 5   |   Express = 5 ✓  (Same value is 100% allowed!)` — 5×12 + 5×8 = 60 + 40 = 100 pallets!
- **Formal (130s):** S + E = 10 and 12S + 8E = 100 ⇒ 4S = 20 ⇒ S = 5, E = 5.
- **705+ Shortcut (20s):** Avg = 10 = midpoint(8, 12) ⇒ 5 and 5 in 10 seconds! (ทางลัดจุดกึ่งกลาง: เฉลี่ย 10 อยู่กลาง 8 กับ 12 พอดี → ตอบ 5 กับ 5 ใน 10 วิ!)
- **Trap Alert:** Never assume TPA Column 1 and Column 2 must be different rows—identical selections are common on 705+ DI! (ห้ามคิดเองว่าสองคอลัมน์ใน TPA ต้องห้ามซ้ำกัน!)

## Mastery Quick Check
1. **A sorted GMAT Table Analysis has 9 rows. Which row holds the MEDIAN?** (ตาราง Table Analysis ที่กด Sort แล้วมี 9 แถว แถวใดคือค่ามัธยฐาน (Median)?)
   - Options: A) Row 4 | B) Row 5 | C) Average of Row 4 & 5 | D) Row 6
   - **Answer:** B (Row 5) — Median of N odd rows = (N+1)/2 = (9+1)/2 = Row 5!

## Audio Overview Briefing Script
**Thai Script:** สรุปบท Data Insights ครับ ในตารางให้ใช้ปุ่ม Sort ช่วยเรียงเสมอ ในกราฟให้เช็กหน่วยบนแกนก่อนเป็นอันดับแรก และในเอกสารหลายแท็บ MSR ให้สแกนตำแหน่งข้อมูลแต่ละแท็บใน 45 วินาทีก่อนเริ่มคำนวณครับ

**English Script:** Data Insights interactive formats briefing. On Table Analysis, let the sort button do the heavy lifting. On Graphics Interpretation, read the axis units before anything else. And on Multi-Source Reasoning, map your tabs in forty-five seconds before solving.


---
