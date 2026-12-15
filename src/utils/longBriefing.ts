import type { Lesson } from '../types/gmat';
import type { LessonEnrichment } from '../data/lessonDeepContent';

/**
 * Additional deep coaching commentary per lesson so EVERY lesson briefing is genuinely
 * 5 to 6.5 minutes (~3,600–4,800 Thai chars / ~800–1,050 English words) at 1x speed.
 */
const EXTRA_COACHING_TH: Record<string, string[]> = {
  'qr-number-properties': [
    'มาขยายภาพเรื่องตัวประกอบและเลขชี้กำลังให้ชัดขึ้นอีกระดับครับ เวลาเจอโจทย์ที่ถามว่า จำนวนเต็มบวก n ที่น้อยที่สุดที่ทำให้ n ยกกำลังสอง หรือ n ยกกำลังสาม หารด้วยเลขใหญ่ๆ ลงตัว ให้คิดเสมอว่าเรากำลังประกอบชิ้นส่วนเลโก้ครับ ถ้าเป็นกำลังสองสมบูรณ์ เลขชี้กำลังของทุกตัวประกอบเฉพาะต้องหารด้วยสองลงตัว เช่น สอง สี่ หก ถ้าเป็นกำลังสามสมบูรณ์ เลขชี้กำลังทุกตัวต้องหารด้วยสามลงตัว เช่น สาม หก เก้า เทคนิคนี้ช่วยประหยัดเวลาไปได้มากกว่าหนึ่งนาทีเต็มๆ โดยไม่ต้องคูณเลขหลักหมื่นให้เสียเวลาเลยครับ',
    'อีกจุดที่ข้อสอบระดับเจ็ดร้อยบวกชอบออกคู่กันคือเรื่องเศษเหลือครับ จำไว้นะครับว่า เศษเหลือต้องเป็นจำนวนเต็มที่ไม่ติดลบและน้อยกว่าตัวหารเสมอ ถ้าโจทย์บอกว่าหารด้วยหกแล้วเหลือเศษสอง ให้รีบเขียนในหัวทันทีว่าเลขตัวนั้นอาจจะเป็น สอง แปด สิบสี่ ยี่สิบ อย่าลืมตัวแรกคือเลขสองเด็ดขาด เพราะคนสอบส่วนใหญ่เผลอเริ่มที่แปดแล้วพลาดคำตอบในข้อ Data Sufficiency บ่อยมากครับ ส่วนถ้าต้องรวมสองเงื่อนไขเศษเหลือ ให้ไล่เลขจากเงื่อนไขที่ตัวหารใหญ่กว่าเสมอ จะเจอตัวแรกที่ตรงกันภายในสามถึงสี่ตัว จากนั้นบวกด้วย คูณร่วมน้อย ของตัวหารทั้งสองไปเรื่อยๆ ก็ได้สูตรทั่วไปทันทีครับ',
    'ก่อนจะปิดบทสมบัติของจำนวน ฝากเช็กลิสต์สามข้อติดตัวเข้าห้องสอบครับ หนึ่ง ท่องให้ขึ้นใจว่าศูนย์เป็นจำนวนคู่และไม่ใช่จำนวนบวกหรือลบ และหนึ่งไม่ใช่จำนวนเฉพาะ สอง เช็กเสมอว่าโจทย์บังคับให้ตัวแปรเป็นจำนวนเต็มหรือเปล่า ถ้าไม่บังคับ อย่าลืมทดลองแทนค่าเศษส่วน เช่น หนึ่งส่วนสอง และเลขติดลบ สาม เวลาเจอโจทย์เลขยกกำลังหลักร้อยหลักพันที่ถามหลักหน่วย ให้ดูรอบวัฏจักรของเลขฐานแค่สี่ตัวพอครับ ฝึกสามจังหวะนี้ให้คล่อง รับรองเก็บคะแนนพาร์ต Number Properties ได้เกือบเต็มแน่นอนครับ'
  ],
  'qr-ratios-percents': [
    'ลองมาเจาะลึกเรื่องร้อยละซ้อนกันในแบบที่ข้อสอบระดับเจ็ดร้อยบวกชอบพลิกแพลงครับ สมมติร้านค้าตั้งราคาขายไว้สูงกว่าต้นทุนสี่สิบเปอร์เซ็นต์ จากนั้นจัดโปรโมชันลดราคาให้ลูกค้ายี่สิบห้าเปอร์เซ็นต์ หลายคนเผลอเอาสี่สิบลบยี่สิบห้าแล้วตอบว่าได้กำไรสิบห้าเปอร์เซ็นต์ ซึ่งผิดทันทีครับ เพราะลดยี่สิบห้าเปอร์เซ็นต์คิดจากราคาป้ายใหม่ ไม่ใช่ต้นทุนเดิม ถ้าเราใช้ตัวคูณต่อเนื่อง จะเห็นในสามวินาทีว่า หนึ่งจุดสี่ คูณ ศูนย์จุดเจ็ดห้า เท่ากับ หนึ่งจุดศูนย์ห้า แปลว่ากำไรสุทธิจริงๆ แค่ห้าเปอร์เซ็นต์เท่านั้นครับ',
    'ส่วนเทคนิคคานงัดหรือ Alligation สำหรับโจทย์สารผสมและค่าเฉลี่ยถ่วงน้ำหนัก ลองนึกภาพคานกระดกในสนามเด็กเล่นครับ ถ้าคนหนักกว่านั่งใกล้จุดหมุน ระยะห่างจะสั้น ส่วนคนเบากว่าต้องนั่งไกลออกไปเพื่อให้คานสมดุล ดังนั้นถ้าค่าเฉลี่ยรวมอยู่ใกล้กลุ่มไหนมากกว่า กลุ่มนั้นต้องมีปริมาณหรือน้ำหนักมากกว่าเสมอ วิธีใช้คือเขียนค่าต่ำทางซ้าย ค่าสูงทางขวา ค่าเฉลี่ยรวมไว้ตรงกลาง วัดระยะห่างสองฝั่งแล้วสลับฝั่งกันทันที วิธีนี้ใช้ได้กับทั้งโจทย์ผสมสารละลาย ผสมเมล็ดกาแฟ ค่าเฉลี่ยเงินเดือนสองแผนก และแม้แต่อัตราผลตอบแทนพอร์ตลงทุนครับ',
    'เช็กลิสต์กันพลาดของบทนี้มีสามข้อสำคัญครับ หนึ่ง เช็กคำว่า of หรือ than ในโจทย์ภาษาอังกฤษเสมอ คำที่อยู่หลังคำนั้นคือฐานร้อยเปอร์เซ็นต์ ห้ามสลับตัวส่วนเด็ดขาด สอง ถ้าโจทย์ให้แต่อัตราส่วน เช่น เอต่อบีเท่ากับสามต่อห้า อย่าเผลอคิดว่าเอเท่ากับสามจริงๆ ต้องคูณตัวแปรเคกำกับไว้เสมอ สาม ถ้าโจทย์พูดถึงจำนวนคนหรือจำนวนสิ่งของที่เป็นจำนวนเต็ม ผลรวมจริงต้องหารด้วยผลบวกอัตราส่วนอย่างต่ำลงตัวเสมอ แค่นี้ก็ตัดตัวเลือกหลอกทิ้งได้เกือบหมดในสิบวินาทีครับ'
  ],
  'qr-rates-work': [
    'หัวใจที่ทำให้โจทย์อัตราเร็วและงานง่ายขึ้นมากคือการไม่ยึดติดกับสมการเศษส่วนยาวๆ ครับ เวลาเจอโจทย์เครื่องจักรหรือคนงานหลายคนทำงานร่วมกัน ให้ตั้งเป้าหมายว่างานทั้งหมดมีกี่หน่วยโดยเลือกใช้คูณร่วมน้อยของเวลาทุกคน เช่น ถ้าเครื่องเอทำเสร็จในหกชั่วโมง เครื่องบีทำเสร็จในสี่ชั่วโมง ให้สมมติว่างานทั้งหมดคือสิบสองชิ้นทันที เราจะได้อัตราเร็วเป็นเลขจำนวนเต็มสวยๆ คือเครื่องเอทำได้ชั่วโมงละสองชิ้น เครื่องบีทำได้ชั่วโมงละสามชิ้น พอเปิดพร้อมกันก็รวมกันได้ชั่วโมงละห้าชิ้น เสร็จในสิบสองส่วนห้าหรือสองจุดสี่ชั่วโมง ไม่ต้องบวกเศษส่วนให้สับสนเลยครับ',
    'อีกแนวที่เจอบ่อยในระดับหกร้อยเจ็ดสิบห้าขึ้นไปคือโจทย์ไล่กวดหรือวิ่งสวนทางกันครับ หลักการคิดภาพในหัวมีแค่สองแบบ ถ้าวิ่งเข้าหากันให้เอาความเร็วมาบวกกันเพราะระยะห่างลดลงเร็วขึ้น แต่ถ้าวิ่งไล่ตามกันไปทางเดียวกันให้เอาความเร็วมาลบกันเพื่อหาว่าคันหลังตีตื้นได้ชั่วโมงละกี่กิโลเมตร จากนั้นเอาระยะห่างตั้งต้นหารด้วยความเร็วสัมพัทธ์นั้น ก็จะได้เวลาที่ทันกันในบรรทัดเดียวครับ ระวังจุดเดียวคือถ้าคันแรกออกตัวไปก่อนหนึ่งชั่วโมง ต้องคำนวณระยะห่างที่แท้จริงตอนที่คันที่สองเพิ่งเริ่มออกตัวก่อนนะครับ',
    'เช็กลิสต์ก่อนข้ามบทอัตราเร็วและงานครับ หนึ่ง เจอโจทย์ไปกลับระยะทางเท่ากัน ห้ามเอาความเร็วสองขามาบวกหารสองเด็ดขาด ความเร็วเฉลี่ยจริงจะต่ำกว่าค่าเฉลี่ยธรรมดาเสมอเพราะเราใช้เวลาบนถนนตอนขับช้านานกว่า สอง จับตาหน่วยเวลาและระยะทางให้ดี โจทย์ชอบให้มาเป็นนาทีแต่ถามเป็นชั่วโมง หรือให้เมตรต่อวินาทีแต่ถามกิโลเมตรต่อชั่วโมง สาม ในโจทย์ที่มีคนมาช่วยเพิ่มกลางทางหรือหยุดพักกลางคัน ให้แบ่งเส้นเวลาเป็นช่วงๆ แล้วคำนวณงานทีละช่วง จะไม่มีวันหลงทางครับ'
  ],
  'qr-algebra-inequalities': [
    'ในบทพีชคณิตและอสมการ กับดักอันดับหนึ่งที่ทำให้คนเก่งเลขพลาดคะแนนฟรีคือการแก้สมการเหมือนเดิมตอนเจอเครื่องหมายมากกว่าหรือน้อยกว่าครับ จำกฎเหล็กให้ขึ้นใจเลยครับว่า ห้ามเอาตัวแปรคูณหรือหารตลอดทั้งสองข้างของอสมการเด็ดขาดถ้ายังไม่รู้ว่าตัวแปรนั้นเป็นบวกหรือลบ เพราะถ้ามันเป็นลบเครื่องหมายต้องกลับข้าง วิธีที่ปลอดภัยร้อยเปอร์เซ็นต์คือย้ายทุกเทอมมาไว้ฝั่งเดียวกันให้ฝั่งขวาเป็นศูนย์ แล้วแยกตัวประกอบเพื่อหาจุดวิกฤตบนเส้นจำนวนแทนครับ',
    'ส่วนเรื่องค่าสัมบูรณ์ ให้เลิกมองว่ามันเป็นเครื่องหมายที่น่ากลัวแล้วเปลี่ยนมามองเป็นระยะทางบนเส้นจำนวนครับ เช่น ค่าสัมบูรณ์ของ x ลบสาม น้อยกว่าห้า แปลตรงตัวว่าจุด x อยู่ห่างจากเลขสามไม่เกินห้าหน่วย พอวาดภาพในหัวปุ๊บ เราจะเห็นแขนกางออกไปทางซ้ายถึงลบสองและทางขวาถึงแปดทันที และถ้าโจทย์ถามว่ามีจำนวนเต็มกี่ตัวในช่วงนั้น ให้เช็กก่อนว่าเครื่องหมายเป็นน้อยกว่าเฉยๆ หรือน้อยกว่าเท่ากับ แล้วใช้สูตรนับแบบรวมหัวท้ายคือ ปลายลบต้นแล้วบวกหนึ่งเสมอ อย่าลืมบวกหนึ่งเด็ดขาดนะครับ',
    'สุดท้ายคือเรื่องรากที่สองและเลขยกกำลังครับ ข้อสอบชอบเอา รากที่สองของ x กำลังสอง มาหลอกให้เราตอบว่าเท่ากับ x ซึ่งไม่จริงเสมอไป คำตอบที่ถูกต้องคือค่าสัมบูรณ์ของ x ครับ เพราะเครื่องหมายรากที่สองใน GMAT ให้ค่าที่ไม่ติดลบเสมอ และเวลาเจอเงื่อนไขว่า x กำลังสองน้อยกว่า x ให้ภาพช่วงระหว่างศูนย์ถึงหนึ่งลอยขึ้นมาทันที เพราะมีแค่เศษส่วนบวกแท้เท่านั้นที่พอยกกำลังสองแล้วค่าจะเล็กลง ฝึกมองช่วงตัวเลขบนเส้นจำนวนแบบนี้บ่อยๆ จะทำโจทย์อสมการระดับเจ็ดร้อยบวกได้ไวมากครับ'
  ],
  'qr-combinatorics-prob': [
    'สำหรับบทการนับและความน่าจะเป็น เคล็ดลับของคนที่ได้คะแนนระดับท็อปไม่ใช่การจำสูตรเยอะๆ แต่คือการรู้ว่าเมื่อไรควรคิดทางตรงและเมื่อไรควรคิดย้อนกลับครับ ทุกครั้งที่สายตาเห็นคำว่า อย่างน้อยหนึ่ง หรือ at least one ให้หยุดมือทันทีแล้วพลิกมาใช้สูตร หนึ่งลบความน่าจะเป็นที่ไม่เกิดเลย ตัวอย่างเช่น โอกาสที่สุ่มสามคนแล้วจะได้ผู้หญิงอย่างน้อยหนึ่งคน แทนที่จะแยกคิดสามกรณีคือหนึ่งคน สองคน สามคน ให้คิดกรณีเดียวคือได้ผู้ชายล้วนแล้วเอาไปลบออกจากหนึ่ง ประหยัดเวลาและลดโอกาสคิดเลขผิดได้มหาศาลครับ',
    'ส่วนโจทย์เรียงสับเปลี่ยนที่มีเงื่อนไขติดกันหรือห้ามติดกัน ให้ใช้เทคนิคการมัดรวมกับเทคนิคการแทรกช่องว่างครับ ถ้าโจทย์สั่งว่าคนสองคนต้องนั่งติดกัน ให้เอากาวติดสองคนนั้นเป็นก้อนเดียวก่อน แล้วเรียงกับคนที่เหลือ จากนั้นค่อยคูณจำนวนวิธีสลับที่กันเองข้างในก้อนนั้น กลับกันถ้าห้ามสองคนนี้นั่งติดกัน ให้เอาคนอื่นมานั่งเรียงกันก่อนแล้วค่อยนับช่องว่างระหว่างกลางกับหัวท้ายเพื่อให้สองคนนั้นเข้าไปเสียบ แค่นี้ก็แก้โจทย์ระดับเจ็ดร้อยได้แบบเห็นภาพชัดเจนเลยครับ',
    'อีกหัวข้อที่ออกเกือบทุกชุดคือโจทย์เซตซ้อนทับสองกลุ่มและสามกลุ่มครับ ถ้าเป็นสองกลุ่มที่มีเงื่อนไขย่อย เช่น ชายหญิงกับจบโทไม่จบโท อย่าฝืนวาดวงกลมเวนน์ ให้ตีตารางสองคูณสองทันทีแล้วเติมผลรวมด้านขวาและด้านล่าง ตัวเลขที่หายไปจะโผล่ออกมาเองเหมือนเล่นซูโดกุครับ ส่วนถ้าเป็นสามกลุ่ม ให้เช็กถ้อยคำให้ดีว่าโจทย์ให้คำว่า อยู่สองกลุ่มพอดี หรือ อย่างน้อยสองกลุ่ม เพราะสูตรการบวกลบตัวที่นับซ้ำตรงกลางต่างกันครับ'
  ],
  'vr-cr-core': [
    'มาเข้าสู่พาร์ต Verbal เรื่อง Critical Reasoning กันครับ เหตุผลที่คนไทยหลายคนอ่าน CR แล้วรู้สึกว่าตัวเลือกดูถูกไปหมดสองถึงสามข้อ ไม่ใช่เพราะภาษาอังกฤษไม่แข็งแรง แต่เพราะเรายังไม่ได้แยกชิ้นส่วนเหตุและข้อสรุปออกจากกันให้ขาดก่อนไปอ่านตัวเลือกครับ ทุกครั้งที่อ่านย่อหน้าสั้นๆ จบ ให้ถามตัวเองในห้าวิว่า ผู้เขียนกำลังพยายามโน้มน้าวให้เราเชื่ออะไร นั่นคือ Conclusion และเขาอ้างหลักฐานอะไรมาสนับสนุน นั่นคือ Premise จากนั้นให้จับตาดูคำศัพท์ใหม่ที่โผล่มาในข้อสรุปแต่ไม่เคยพูดถึงในหลักฐาน ตรงนั้นแหละครับคือช่องว่างตรรกะหรือ Logical Gap ที่ข้อสอบกำลังถามหา',
    'สำหรับข้อคำถามประเภท Necessary Assumption หรือสมมติฐานที่ขาดไม่ได้ อาวุธที่แม่นยำร้อยเปอร์เซ็นต์คือ Negation Test ครับ วิธีทำคือเมื่อคัดตัวเลือกเหลือสองข้อสุดท้าย ให้เติมคำว่า ไม่ หรือพลิกความหมายของตัวเลือกนั้นให้เป็นตรงข้าม แล้วเอาไปใส่ในบทความ ถ้าข้อสรุปของผู้เขียนพังทลายลงทันที แปลว่าตัวเลือกนั้นคือสมมติฐานที่จำเป็นอย่างแน่นอน แต่ถ้าปฏิเสธแล้วข้อสรุปยังพอถูไถไปต่อได้ แปลว่าตัวเลือกนั้นไม่ใช่คำตอบครับ ระวังอย่าใช้คำปฏิเสธที่รุนแรงเกินไป เช่น คำว่า all ให้ปฏิเสธเป็น not all ไม่ใช่ none นะครับ',
    'เช็กลิสต์ก่อนทำข้อสอบ CR ให้ได้คะแนนระดับแปดสิบห้าขึ้นไปครับ หนึ่ง ฝึก Pre-thinking ห้าวินาทีก่อนก้มลงอ่านตัวเลือก จะช่วยกันตัวเองไม่ให้โดนช้อยส์หลอกจูงจมูก สอง ตัดตัวเลือกที่ออกนอกขอบเขตหรือ Out of Scope ทิ้งทันที แม้มันจะฟังดูจริงในโลกความจริงก็ตาม เพราะใน GMAT เราสนใจเฉพาะตรรกะในย่อหน้านั้นเท่านั้น สาม ระวังตัวเลือกที่สลับเหตุผลหรือพูดถึงกลุ่มอื่นที่ไม่ใช่กลุ่มเป้าหมายของข้อสรุปครับ'
  ],
  'vr-cr-weaken-strengthen': [
    'ต่อยอดจากโครงสร้างเหตุผล มาดูข้อสอบที่ออกเยอะที่สุดใน Verbal อย่าง Weaken, Strengthen และ Evaluate กันครับ จุดเริ่มต้นที่ทำให้ทำข้อสอบกลุ่มนี้ไวขึ้นสองเท่าคือการจับแพตเทิร์นของบทความ ส่วนใหญ่ข้อสอบ GMAT จะมาในสามทรงหลักคือ หนึ่ง เหตุและผล เช่น เอทำให้เกิดบี สอง แผนการ เช่น ถ้าทำวิธีนี้จะบรรลุเป้าหมาย และสาม การเปรียบเทียบหรือสถิติจากกลุ่มตัวอย่าง พอรู้ทรงปุ๊บ เราจะเดาจุดอ่อนได้ล่วงหน้าทันทีครับ',
    'ถ้าบทความอ้างว่าเอทำให้เกิดบี วิธีหักล้างหรือ Weaken ที่ทรงพลังที่สุดมีแค่สามทาง คือหนึ่ง หาสาเหตุอื่นที่ทำให้เกิดบีแทน สอง กลับหัวลูกศรเป็น Reverse Causation คือบีต่างหากที่ทำให้เกิดเอ และสาม ชี้ให้เห็นกรณีที่เกิดเอแต่ไม่เกิดบี ส่วนข้อ Evaluate ที่ถามว่าข้อมูลใดสำคัญที่สุดในการประเมินความน่าเชื่อถือ ให้ใช้ Variance Test ครับ คือลองตอบคำถามในตัวเลือกนั้นสองแบบ แบบหนึ่งตอบว่าใช่ อีกแบบตอบว่าไม่ ถ้าคำตอบหนึ่งทำให้ข้อสรุปแข็งแรงขึ้นมาก และอีกคำตอบทำให้ข้อสรุปพังทันที ตัวเลือกนั้นคือคำตอบที่ถูกต้องครับ',
    'สำหรับข้อ Boldface ที่หลายคนกลัวเพราะประโยคยาว จริงๆ แล้วเป็นข้อแจกคะแนนถ้าเราไม่ไปจมกับเนื้อหาครับ ให้ทำเหมือนอ่านแผนที่โครงสร้าง มองหาคำเชื่อมแสดงจุดเปลี่ยนอย่าง However, Yet, Therefore, Since แล้วระบุบทบาทของข้อความตัวหนาแต่ละท่อนว่าเป็น หลักฐาน ข้อสรุปของผู้เขียน หรือความเห็นของคนอื่นที่ผู้เขียนกำลังจะโต้แย้ง จากนั้นตัดช้อยส์ที่ระบุบทบาทผิดตั้งแต่ครึ่งแรกของประโยค จะได้คำตอบแม่นยำและเร็วกว่าคนอื่นมากครับ'
  ],
  'vr-rc-mechanics': [
    'สำหรับ Reading Comprehension หรือการอ่านจับใจความ ความผิดพลาดใหญ่ที่สุดของผู้สอบคือพยายามอ่านแปลทุกคำและท่องจำรายละเอียดตัวเลขหรือชื่อเฉพาะทั้งหมด ซึ่งทำให้หมดเวลาและจำประเด็นหลักไม่ได้ครับ แนวทางระดับเจ็ดร้อยบวกคือการอ่านแบบ Active Passage Mapping คืออ่านเพื่อจับหน้าที่ของแต่ละย่อหน้าและทัศนคติของผู้เขียน โดยสรุปในใจแค่ย่อหน้าละห้าคำ เช่น ย่อหน้าหนึ่งปูทฤษฎีเก่า ย่อหน้าสองข้อมูลใหม่โต้แย้ง ย่อหน้าสามเสนอทางออกใหม่ ส่วนรายละเอียดค่อยย้อนกลับไปสแกนตอนเจอคำถามเจาะจงครับ',
    'เคล็ดลับสำคัญคือให้หูผึ่งทันทีเมื่อเจอคำเปลี่ยนทิศทางอย่าง However, Nonetheless, Paradoxically หรือคำที่แสดงความเห็นของผู้เขียนอย่าง surprisingly, flawed, compelling เพราะกว่าแปดสิบเปอร์เซ็นต์ของคำถาม Main Idea, Author Tone และ Inference จะพุ่งเป้ามาที่ประโยคหลังคำเชื่อมเหล่านี้เสมอ และจำไว้ว่าโทนของผู้เขียนบทความ GMAT เกือบทั้งหมดเป็นโทนวิชาการที่สุขุมและมีเหตุผล ช้อยส์ที่ใช้คำสุดโต่งอย่าง completely disprove, totally useless หรือ advocate banning มักจะเป็นตัวลวงเกือบทั้งหมดครับ',
    'เวลาเจอคำถาม Inference หรือการอนุมาน ห้ามคิดไกลหรือตีความต่อยอดเองเหมือนเวลาคุยกันทั่วไปครับ ใน GMAT คำว่า Infer แปลว่าสิ่งที่เป็นจริงอย่างหลีกเลี่ยงไม่ได้จากข้อความในบทความโดยตรง หรือพูดง่ายๆ คือการเขียนประโยคเดิมซ้ำด้วยคำศัพท์ใหม่แบบร้อยเปอร์เซ็นต์ ฝึกตัดช้อยส์สุดโต่งและย้อนเช็กหลักฐานตรงบรรทัดก่อนกดตอบทุกครั้ง จะช่วยให้ความแม่นยำใน RC พุ่งขึ้นอย่างเห็นได้ชัดครับ'
  ],
  'di-data-sufficiency': [
    'ในพาร์ต Data Insights โจทย์ที่ชี้ชะตาคะแนนและเวลาได้มากที่สุดคือ Data Sufficiency ครับ กฎทองที่ต้องทำจนเป็นนิสัยคือการเขียนตารางตัดช้อยส์ AD บน BCE ในใจหรือบนกระดาษทดทุกข้อ เริ่มจากอ่านเงื่อนไขที่หนึ่งแยกเดี่ยวๆ เท่านั้น ถ้าเงื่อนไขหนึ่งเพียงพอ ให้ตัดบี ซี อี ทิ้งทันทีเหลือแค่เอหรือดี แต่ถ้าไม่พอ ให้ตัดเอและดีทิ้ง เหลือบี ซี อี จากนั้นสำคัญมากครับ ต้องล้างข้อมูลของเงื่อนไขหนึ่งออกจากสมองให้หมดก่อนเริ่มอ่านเงื่อนไขที่สอง เพื่อไม่ให้เผลอเอาสองเงื่อนไขมาปนกันจนติดกับดักข้อซีครับ',
    'อีกจุดที่คนสอบพลาดบ่อยมากคือโจทย์คำถามแบบ Yes หรือ No ครับ เช่น ถามว่า xy มากกว่าศูนย์หรือไม่ หลายคนเข้าใจผิดว่าต้องตอบว่า Yes เท่านั้นถึงจะเรียกว่าเพียงพอ ซึ่งไม่จริงเลยครับ ถ้าเงื่อนไขนั้นพิสูจน์ได้อย่างเด็ดขาดร้อยเปอร์เซ็นต์ว่าคำตอบคือ No เสมอ หรือ Always NO นั่นก็ถือว่าเพียงพอแล้ว เพราะเราฟันธงคำตอบได้แน่นอน สิ่งเดียวที่ไม่เพียงพอคือกรณีที่แทนค่าหนึ่งได้ Yes แต่อีกค่าได้ No ครับ',
    'และก่อนจะสรุปว่าข้อมูลเพียงพอในโจทย์พีชคณิตหรืออสมการ ให้เรียกเช็กลิสต์ FROZEN มาตรวจทุกครั้งครับ F คือเศษส่วนอย่างหนึ่งส่วนสอง R คือเลขซ้ำ O คือเลขหนึ่ง Z คือเลขศูนย์ E คือค่าสุดโต่ง และ N คือเลขติดลบ อย่าสมมติเองว่าตัวแปรต้องเป็นจำนวนเต็มบวกถ้าโจทย์ไม่ได้เขียนระบุไว้ชัดเจน การเช็กค่าพิเศษหกกลุ่มนี้ใช้เวลาแค่สิบวินาทีแต่ช่วยดักกับดักระดับเจ็ดร้อยได้เกือบทุกข้อครับ'
  ],
  'di-msr-ta-gi-tpa': [
    'มาปิดท้ายด้วยกลุ่มโจทย์ Data Insights รูปแบบใหม่ทั้งสี่แบบที่ทำคะแนนได้ดีมากถ้ามีระบบการทำงานที่ชัดเจนครับ เริ่มจาก Table Analysis ที่มีตารางข้อมูลหลายคอลัมน์ กฎอันดับหนึ่งคืออย่าเพิ่งไล่อ่านทีละแถว ให้คลิกปุ่ม Sort เรียงลำดับคอลัมน์ที่คำถามถามถึงทันที เช่น ถ้าถามหามัธยฐานของข้อมูลสิบห้าแถว พอเรียงจากน้อยไปมากแล้ว แค่จิ้มดูแถวที่แปดก็ตอบได้ในห้าวินาทีโดยไม่ต้องกดเครื่องคิดเลขเลยครับ และระวังข้อสอบแบบ Yes/No สามข้อย่อยที่ต้องถูกครบทั้งสามข้อถึงจะได้คะแนน',
    'ต่อมาคือ Multi-Source Reasoning หรือเอกสารสามแท็บ อย่าเพิ่งอ่านละเอียดทุกตัวอักษรตั้งแต่ต้น ให้ใช้เวลาสี่สิบห้าวินาทีทำสารบัญในหัวว่า แท็บหนึ่งเป็นอีเมลเงื่อนไข แท็บสองเป็นตารางตัวเลข แท็บสามเป็นกราฟแนวโน้ม ที่สำคัญมากคือให้กวาดสายตาหาประโยคเงื่อนไขซ่อนเร้นช่วงท้ายย่อหน้า เช่น เพดานงบประมาณสูงสุด ข้อยกเว้น หรือหน่วยที่เป็นพันหรือล้าน เพราะข้อสอบระดับเจ็ดร้อยบวกแทบทุกชุดจะซ่อนตัวแปรเปลี่ยนคำตอบไว้ตรงบรรทัดสุดท้ายของแท็บครับ',
    'สุดท้ายคือ Graphics Interpretation และ Two-Part Analysis ครับ สำหรับกราฟ ให้อ่านชื่อแกน หน่วย และคำอธิบายสัญลักษณ์ก่อนดูเส้นกราฟเสมอ และใช้การประมาณค่าด้วยสายตาแทนการคำนวณละเอียดเพื่อประหยัดเวลา ส่วน Two-Part Analysis ให้มองหาความสัมพันธ์ระหว่างคอลัมน์หนึ่งกับคอลัมน์สองพร้อมกัน เช่น โจทย์เงื่อนไขตรรกะหรือสมการสองตัวแปร เช็กก่อนว่าโจทย์อนุญาตให้เลือกค่าเดียวกันทั้งสองคอลัมน์ได้ไหม และคุมเวลาไม่ให้เกินสองนาทีครึ่งต่อข้อ ถ้าติดให้เดาและปักธงไว้กลับมาแก้ในโหมด Review ทีหลังครับ'
  ]
};

const EXTRA_COACHING_EN: Record<string, string[]> = {
  'qr-number-properties': [
    'Let us zoom in on why prime factorization acts like X-ray vision on 700-level GMAT Quant. Whenever a question asks for the smallest positive integer n such that n squared or n cubed is divisible by a large constant, think of building equal Lego sets. For a perfect square, every prime exponent must be divisible by two. For a perfect cube, every prime exponent must be divisible by three. This immediately lets you solve huge divisibility questions in fifteen seconds without multiplying gigantic numbers.',
    'Next, let us lock down remainder problems. Always remember that a remainder is a non-negative integer strictly smaller than the divisor. If a positive integer leaves a remainder of two when divided by six, never forget that two itself is the very first valid value, followed by eight, fourteen, and twenty. When combining two remainder conditions, always list multiples from the larger divisor first to find the very first common match, then add multiples of the least common multiple of both divisors.',
    'Let us run a quick ten-second mental speed drill right now. Suppose you want the number of trailing zeros in thirty factorial. Instead of multiplying anything, simply count the fives: thirty divided by five gives six, and thirty divided by twenty-five gives one more extra five, so six plus one equals seven trailing zeros! Now suppose a question asks for the units digit of three to the power of two thousand twenty-six. The cycle of three is three, nine, seven, one. Two thousand twenty-six divided by four leaves a remainder of two, so the second term is nine. Done in five seconds!',
    'Before moving to practice drills, keep this three-point mental checklist ready for test day. First, zero is an even integer and one is not prime. Second, verify whether the stem restricts variables to integers before testing smart numbers. Third, for huge exponents asking for the units digit, divide the exponent by four and match the cycle, remembering that remainder zero means the fourth term in the cycle.'
  ],
  'qr-ratios-percents': [
    'Let us sharpen your speed on successive percent changes. Suppose a retailer marks up cost by forty percent and then offers a twenty-five percent discount. Many test-takers subtract twenty-five from forty and pick fifteen percent profit, falling straight into a classic trap. Because the discount applies to the new marked-up price, always chain multipliers: one point four times zero point seven five equals one point zero five, revealing a true net profit of just five percent.',
    'Now visualize the Alligation or Teeter-Totter shortcut for weighted averages and mixtures. Picture a playground balance beam with the target average as the fulcrum. Whichever endpoint sits closer to the target average carries proportionally more weight. Simply measure the two distances from the endpoints to the target average and flip them to get the exact quantity ratio. This works identically for acid solutions, coffee blends, average salaries across departments, and blended portfolio returns.',
    'Let us do a rapid mental drill to lock this in. Suppose a store raises a jacket price by twenty-five percent, and now asks what percent discount returns it to the original price. Never answer twenty-five percent! Turn twenty-five percent up into the fraction five-fourths; to get back to one, flip the fraction to four-fifths, which is a twenty percent drop. That reciprocal fraction trick handles percent-up then percent-down questions in three seconds flat.',
    'Carry three golden checkpoints into your drills. First, whatever noun immediately follows the words of or than is always your denominator. Second, never assume a ratio like three to five means actual counts of three and five without attaching a multiplier k. Third, when items must be whole integers, the total count must always be divisible by the sum of the reduced ratio parts.'
  ],
  'qr-rates-work': [
    'The fastest way to crush GMAT work and rate questions is eliminating messy fractions up front. Whenever multiple machines or workers complete the same job at different times, assign a smart total job size equal to the least common multiple of all given completion times. If Machine A takes six hours and Machine B takes four hours, set total work to twelve units. Immediately Machine A produces two units per hour and Machine B produces three units per hour, combining to five units per hour cleanly.',
    'For relative speed problems, picture the gap between two moving objects. When two trains travel toward each other, add their speeds because the gap closes faster. When a faster car chases a slower car in the same direction, subtract their speeds to find the catch-up rate per hour, then divide the initial head-start distance by that difference. Always check whether the first traveler started earlier so you compute the exact gap at the moment the second traveler departs.',
    'Let us try a classic 700-level pipe and drain mental drill. Imagine Pipe A fills a tank in three hours, while Leak B drains a full tank in six hours. Assign a smart tank volume of six liters. Pipe A adds two liters per hour, and Leak B subtracts one liter per hour, giving a net fill rate of positive one liter per hour—meaning the tank fills in six hours. Whenever a problem adds a drain or a worker leaves partway through, translating into concrete liters or units per hour makes every step effortless.',
    'Keep three test-day safeguards in mind. First, on equal-distance round trips, the true average speed is always strictly less than the simple arithmetic midpoint because you spend more time driving at the slower speed. Second, double-check unit conversions between minutes and hours or meters and kilometers. Third, when workers join or stop midway, break the timeline cleanly into phases and sum work done in each phase.'
  ],
  'qr-algebra-inequalities': [
    'In Algebra and Inequalities, the single biggest score leak happens when test-takers manipulate inequalities like ordinary equations. Never multiply or divide both sides of an inequality by a variable unless you know with certainty whether it is positive or negative. Instead, move all terms to one side so zero sits on the right, factor the expression, and test signs around critical roots on a quick number line.',
    'Treat every absolute value inequality as a distance problem on a number line rather than memorizing dry formulas. An expression like absolute value of x minus three is less than five literally says that x lies within five units of center three, spanning from negative two to eight. When counting integers in a range, check strict versus inclusive bounds carefully and apply High minus Low plus one so you never miss the off-by-one boundary.',
    'Now let us walk through a high-frequency 705-plus quadratic inequality pattern. Suppose you see x squared minus five x plus six is less than zero. Factor it immediately into x minus two times x minus three is less than zero. Because the parabola opens upward, it dips below zero strictly BETWEEN the two roots—meaning x is strictly between two and three. Conversely, if the sign were greater than zero, the valid region lies OUTSIDE the roots: either less than two or greater than three. Visualizing the parabola curve saves thirty seconds and eliminates sign mistakes.',
    'Watch how GMAT also disguises difference of squares inside huge arithmetic problems. If you ever see something like one hundred and one squared minus ninety-nine squared, never multiply it out! Immediately rewrite it as one hundred and one plus ninety-nine, which is two hundred, multiplied by one hundred and one minus ninety-nine, which is two, giving four hundred in two seconds. That exact same identity—a squared minus b squared equals a plus b times a minus b—appears over and over across 675 to 705-plus Quant.',
    'Finally, watch out for two favorite 705-plus identities. The square root of x squared always simplifies to the absolute value of x, never bare x, because the radical symbol denotes the non-negative root. And whenever you see x squared is less than x, immediately picture the open interval between zero and one where positive proper fractions shrink when squared.'
  ],
  'qr-combinatorics-prob': [
    'Top GMAT scorers rarely win Combinatorics and Probability by memorizing obscure formulas; they win by recognizing structure. The moment you see the phrase at least one, stop direct casework immediately and flip to the complement rule: one minus the probability of none. Instead of adding three or four separate combinations, a single quick fraction product gives you the complement in under twenty seconds.',
    'For seating and arrangement constraints, master two visual models: the glue method and the slot method. When specific people must sit together, glue them into one super-block, arrange the blocks, and multiply by internal arrangements inside the glued block. When they cannot sit together, arrange everyone else first and place the restricted people into the open gaps between and around them.',
    'Let us practice distinguishing permutations from combinations under time pressure. Ask one simple question: if I swap Alice and Bob after picking them, does that create a brand-new outcome? If Alice is President and Bob is Vice President, swapping them changes the result, so order matters—use permutations or simple slot multiplication. If Alice and Bob are just two equal members on a three-person committee, swapping them gives the exact same committee, so order does not matter—divide out the duplicate arrangements using combinations.',
    'Here is a classic 700-level sequential probability trap to master right now. Suppose a bag holds three red marbles and two blue marbles, and you draw two marbles without replacement, wanting one red and one blue. Many test-takers compute three-fifths times two-fourths equals three-tenths and stop—forgetting that you could draw Red then Blue OR Blue then Red! Always ask whether multiple orders produce your desired outcome, and multiply by the number of valid sequences.',
    'For overlapping sets, skip messy Venn diagrams on two-category problems and draw a clean two-by-two matrix with row and column totals so missing cells fill in automatically. On three-set problems, read wording carefully to distinguish between exactly two groups versus at least two groups, since the double-counting adjustment changes depending on which phrase the question uses.'
  ],
  'vr-cr-core': [
    'In Critical Reasoning, test-takers often narrow choices down to two contenders and still pick the wrong one because they jump into the options before dissecting the argument. Spend five seconds separating the author’s main conclusion from the supporting premises. Then spotlight the exact shift in language between evidence and conclusion—that conceptual jump is the Logical Gap the question tests.',
    'For Necessary Assumption questions, your most reliable verification tool is the Negation Test. Take a finalist choice and logically negate it—turn will into will not, or all into not all. Plug that negated statement back into the argument. If the conclusion completely collapses, you have mathematically confirmed the Necessary Assumption. If the argument still survives, eliminate that choice immediately.',
    'Let us examine the difference between Necessary Assumption and Sufficient Assumption—a distinction that separates Verbal eighty from Verbal eighty-five plus. A Necessary Assumption is something the argument MUST rely on; it often sounds modest, cautious, or even defensive, like ruling out one fatal objection. By contrast, extreme words like always, never, or exclusively almost never belong in a Necessary Assumption, because negating an extreme claim barely dents the argument! Whenever you spot an ultra-extreme assumption choice, test it with skepticism immediately.',
    'Watch out as well for Resolve the Paradox questions in Critical Reasoning. Here there is NO conclusion to attack; instead, the prompt hands you two seemingly contradictory facts—for instance, a city lowered bus fares by thirty percent, yet total bus ridership actually dropped. Your winning answer must accept BOTH facts as true and supply a third concrete bridge that explains how both happened simultaneously, such as bus routes being cut in half at the exact same time.',
    'Protect your accuracy with three daily habits. First, pre-think the core gap for five seconds before reading choices so seductive traps cannot steer your thinking. Second, aggressively eliminate out-of-scope choices even if they sound true in the real world. Third, verify that the choice matches the exact subject and timeframe of the conclusion rather than a tangential group.'
  ],
  'vr-cr-weaken-strengthen': [
    'To double your speed on Weaken, Strengthen, and Evaluate questions, classify the argument archetype as you read. Most 675 to 705-plus GMAT prompts fall into three blueprints: causal claims where X allegedly causes Y, business plans aiming for a target outcome, or statistical comparisons drawn from a sample. Identifying the blueprint immediately predicts the winning answer family.',
    'When an author claims X causes Y from correlation alone, the strongest weakeners attack in three classic ways: introducing an alternate cause Z, flipping the causal arrow so Y actually causes X, or showing cases where X occurs without Y. On Evaluate the Argument questions, apply the Variance Test: answer the candidate question both Yes and No. The winning choice dramatically strengthens the argument under one answer and shatters it under the other.',
    'Now let us sharpen your eye for Business Plan arguments—these show up constantly on GMAT Focus Verbal. Whenever a company or city proposes Plan A to achieve Goal B, a winning Weakener does one of two things: it either reveals an unintended side effect that backfires against Goal B, or it shows that a hidden condition required for Plan A to work is missing. Conversely, a winning Strengthener removes a plausible rival explanation or confirms that the plan will not trigger negative side effects.',
    'Watch out for the classic Percentages versus Absolute Numbers trap in statistical Critical Reasoning prompts. Suppose a newspaper warns that bicycle accidents among riders over fifty rose by forty percent last year and concludes cycling has become far more dangerous. If the total number of riders over fifty tripled during that same year, the accident rate per rider actually plummeted! Always ask whether the author is confusing a raw count with a rate or percentage.',
    'On Boldface questions, ignore intimidating jargon and map structural roles instead. Track pivot words like However, Yet, and Therefore to tag each bolded sentence as background evidence, an opposing position, an intermediate claim, or the author’s main conclusion. Eliminating choices that mislabel the first boldface immediately knocks out three options in seconds.'
  ],
  'vr-rc-mechanics': [
    'The biggest trap in Reading Comprehension is reading passively to memorize every date, name, and technical detail. Instead, practice Active Passage Mapping: read each paragraph for its structural role and summarize it in five crisp words—such as Old Theory, New Data Challenges It, or Practical Limitation. Save detail lookup strictly for when a specific detail question actually asks for it.',
    'Stay hyper-alert for contrast pivots like However, Yet, Nevertheless, and evaluative adjectives such as overstated or compelling. Roughly eighty percent of GMAT Main Idea, Primary Purpose, and Author Tone questions focus right after the primary pivot. Remember that GMAT authors almost always maintain a measured, analytical tone, so choices containing extreme wording like completely refute or universally harmful are almost always traps.',
    'Let us practice the two most dangerous Reading Comprehension trap types so you can spot them in two seconds. First is the Narrow Scope trap on Primary Purpose questions: a choice that accurately summarizes paragraph two, yet completely ignores paragraph one and paragraph three. Always check that your Primary Purpose answer covers the whole arc of the passage, not just one shiny example! Second is the Word-Salad trap on Detail questions, where test writers recycle exact technical words from the passage but quietly flip the relationship between cause and effect.',
    'On Function or In-Order-To questions—such as asking why the author mentions a specific nineteenth-century economist in paragraph two—do not just read the sentence containing the economist’s name! Read the sentence immediately BEFORE it, because the author usually announces the general claim first and introduces the specific example right afterward to illustrate, support, or qualify that claim.',
    'Finally, on Inference questions, resist making real-world leaps. On the GMAT, an inference must be strictly provable directly from the text—think of it as a watertight logical paraphrase rather than an educated guess. Always verify the exact sentence in the passage before locking in your answer, and enforce a steady pace of roughly two minutes to map a short passage and three minutes for a long passage.'
  ],
  'di-data-sufficiency': [
    'Data Sufficiency rewards disciplined process above raw calculation speed. Commit to the AD over BCE elimination grid on every single question. Evaluate Statement One completely on its own first: if sufficient, immediately cross off B, C, and E; if insufficient, eliminate A and D. Then mentally wipe Statement One clean before reading Statement Two so you never accidentally blend both statements and fall into the famous C-trap.',
    'On Yes or No Data Sufficiency questions, never confuse a definite No with insufficiency. A statement that proves the answer is ALWAYS No answers the question with one hundred percent certainty and is completely sufficient. Only a split outcome—sometimes Yes and sometimes No—is insufficient.',
    'Let us highlight another 705-plus Data Sufficiency superpower: rephrasing the question stem BEFORE touching Statement One or Statement Two. Suppose the stem asks, is x times y greater than x times z? Never jump straight to the statements! Move terms to one side and factor: x times the quantity y minus z is greater than zero. Instantly you realize you need to know the signs of BOTH x and y minus z. Spending ten seconds simplifying the stem turns brutal 705-level questions into crystal-clear yes-or-no checks.',
    'Before declaring any algebraic or inequality statement sufficient, run the FROZEN test checklist: Fractions like one-half, Repeats, One, Zero, Extremes, and Negatives. Unless the stem explicitly restricts variables to positive integers, testing those edge cases in ten seconds catches nearly every 705-plus Data Sufficiency trap.'
  ],
  'di-msr-ta-gi-tpa': [
    'The four non-DS Data Insights formats offer huge score gains once you apply structured workflows. In Table Analysis, never scan unsorted rows manually—immediately click the sort dropdown on the column referenced by each statement. Finding a median across fifteen rows takes five seconds once sorted: simply read row eight without touching the calculator, and verify all three Yes-No sub-statements carefully since there is no partial credit.',
    'For Multi-Source Reasoning, invest forty-five seconds upfront building a quick tab map: note which tab holds policy rules, which holds numerical tables, and which holds charts. Always scan the final lines of text tabs for caps, minimums, or unit caveats like thousands versus millions, because 705-plus MSR traps frequently hide right at the bottom of a memo.',
    'Remember that GMAT Focus Data Insights gives you an on-screen calculator—yet overusing it is one of the fastest ways to run out of time! Reserve the calculator strictly for messy multi-digit division or exact percentages, and rely on mental benchmarks like ten percent, twenty-five percent, and ratios for quick Table Analysis and Graphics Interpretation checks. Also remember your three-edit Question Review & Edit privilege at the end of the section: if a dense Two-Part Analysis question stalls past two minutes and thirty seconds, make your sharpest educated guess, bookmark it, and move forward to protect easy points waiting later in the section.',
    'In Graphics Interpretation, read axis titles, units, and legends before touching the data curve, and rely on clean estimation rather than overly exact arithmetic. In Two-Part Analysis, solve both columns together as a linked system, check whether the same value may be selected for both columns, and stay calm and methodical from start to finish.'
  ]
};

/**
 * Generates a full ~5–6.5 minute natural spoken audio briefing for any lesson
 * (~3,600–4,800 Thai chars or ~800–1,050 English words at 1x speed).
 */
export function buildFiveMinuteBriefing(
  lesson: Lesson,
  enrichment: LessonEnrichment | undefined,
  lang: 'th' | 'en'
): string {
  const parts: string[] = [];

  if (lang === 'th') {
    parts.push(
      `สวัสดีครับ ยินดีต้อนรับสู่เสียงสรุปบทเรียนเจาะลึกห้านาทีสำหรับเป้า GMAT Focus 675 ถึง 705 บวก วันนี้เราจะมาปูพื้นฐานและเจาะทางลัดเรื่อง ${lesson.title.th} หรือ ${lesson.title.en} กันแบบฟังจบแล้วเข้าใจแก่นและนำไปใช้ในห้องสอบได้ทันทีครับ`
    );
    parts.push(`ภาพรวมสำคัญของบทนี้ครับ: ${lesson.summary.th}`);

    if (enrichment?.intuition?.th) {
      parts.push(`กรอบความคิดระดับเจ็ดร้อยบวกที่อยากให้จำให้แม่นครับ: ${enrichment.intuition.th}`);
    }

    if (lesson.keyRules.length > 0) {
      parts.push('ทีนี้มาไล่ดูกฎทองสำคัญของบทนี้ทีละข้อครับ:');
      lesson.keyRules.forEach((rule, idx) => {
        parts.push(`กฎข้อที่ ${idx + 1}: ${rule.th}`);
      });
    }

    if (enrichment?.deepDiveSections?.length) {
      parts.push('ต่อไปเราจะเจาะลึกแนวคิดย่อยที่ข้อสอบ GMAT Focus ออกจริงบ่อยที่สุดครับ:');
      enrichment.deepDiveSections.forEach((sec) => {
        parts.push(`${sec.heading.th} — ${sec.body.th} จุดสรุปจำง่ายคือ ${sec.keyTakeaway.th}`);
      });
    }

    if (enrichment?.extraWorkedExamples?.length) {
      parts.push('ลองมาฝึกคิดตามโจทย์ตัวอย่างจริง เทียบวิธีเต็มกับทางลัดระดับเจ็ดร้อยบวกกันครับ:');
      enrichment.extraWorkedExamples.slice(0, 2).forEach((ex, idx) => {
        parts.push(
          `ตัวอย่างที่ ${idx + 1} ระดับ ${ex.level}: โจทย์คือ ${ex.problem} ถ้าทำแบบวิธีเต็มจะใช้เวลาประมาณ ${ex.formalTimeSec} วินาที โดย ${ex.formal.th} แต่ถ้าใช้ทางลัดระดับเจ็ดร้อยบวกจะเสร็จใน ${ex.shortcutTimeSec} วินาทีเท่านั้นครับ คือ ${ex.shortcut.th} และจุดที่ต้องระวังคือ ${ex.trapWarning.th}`
        );
      });
    }

    const extra = EXTRA_COACHING_TH[lesson.id] || [];
    extra.forEach((p) => parts.push(p));

    parts.push(`กับดักสำคัญที่สุดของบทนี้ที่ห้ามลืมเด็ดขาดครับ: ${lesson.thaiTrapCallout.th}`);
    parts.push(
      `จบเสียงสรุปบท ${lesson.title.th} เรียบร้อยครับ แนะนำให้กดไปลองทำโจทย์ฝึกหัดต่อทันทีสักสามถึงห้าข้อเพื่อให้เทคนิคทั้งหมดติดมือ สู้ๆ ครับ เป้า 705 บวกอยู่ไม่ไกลแน่นอน!`
    );
  } else {
    parts.push(
      `Welcome to your five-minute deep-dive audio briefing for GMAT Focus 675 to 705 plus. Today we are mastering ${lesson.title.en}, breaking down the core mental models, fast shortcuts, worked examples, and classic high-level traps.`
    );
    parts.push(`Here is the big picture: ${lesson.summary.en}`);

    if (enrichment?.intuition?.en) {
      parts.push(`Start with this 705-plus mental model: ${enrichment.intuition.en}`);
    }

    if (lesson.keyRules.length > 0) {
      parts.push('Let us walk through the core golden rules one by one.');
      lesson.keyRules.forEach((rule, idx) => {
        parts.push(`Rule ${idx + 1}: ${rule.en}`);
      });
    }

    if (enrichment?.deepDiveSections?.length) {
      parts.push('Now let us unpack the high-frequency concepts tested on the real exam.');
      enrichment.deepDiveSections.forEach((sec) => {
        parts.push(`${sec.heading.en}. ${sec.body.en} Key takeaway: ${sec.keyTakeaway.en}`);
      });
    }

    if (enrichment?.extraWorkedExamples?.length) {
      parts.push('Let us walk through real worked examples comparing the formal approach with the 705-plus shortcut.');
      enrichment.extraWorkedExamples.slice(0, 2).forEach((ex, idx) => {
        parts.push(
          `Example ${idx + 1}, ${ex.level} level. Problem: ${ex.problem}. The formal approach takes about ${ex.formalTimeSec} seconds: ${ex.formal.en}. Now compare the ${ex.shortcutTimeSec}-second shortcut: ${ex.shortcut.en}. Watch out for this trap: ${ex.trapWarning.en}`
        );
      });
    }

    const extra = EXTRA_COACHING_EN[lesson.id] || [];
    extra.forEach((p) => parts.push(p));

    parts.push(`One final high-frequency trap to lock into memory: ${lesson.thaiTrapCallout.en}`);
    parts.push(
      `That wraps up your five-minute briefing on ${lesson.title.en}. Jump straight into three to five adaptive practice questions now while every shortcut is fresh. You have got this!`
    );
  }

  return parts.join('\n\n');
}
