/* Thai by topic, for daily life. Needs sentences.js first (its WORDS are shared).
   Each topic: [id, name, note, lines]. One line per card:
     word|how it sounds|meaning     a new word
     word                           a word already in sentences.js or in an earlier topic
     ~word|how it sounds|meaning    a helper word, used in sentences but not a card of its own
     words split by spaces|English  a sentence. "word=meaning" changes a meaning for one line, "_" in it is a space
     <words|English                 a sentence you will mostly hear, not say
   To add a card, add a line. A new word must come before the sentence that uses it. */
window.THAITOPICS=(()=>{
const PARTS=[['First words',4],['Out and about',4],['Settling in',5],['Body and safety',4],['Free time and people',5],['Real conversations',4]];
const T=[
['greet','Greetings','Men end sentences with khráp, women with khâ. When in doubt, add it: it is what makes a sentence polite.',`
สวัสดี
ขอบคุณ
ขอโทษ
ค่ะ|khâ|polite word (woman)
โอเค|oo-khee|okay
อรุณสวัสดิ์|à-run-sà-wàt|good morning
ฝันดี|fǎn-dii|sweet dreams
เชิญ|choen|please, go ahead
ยินดีต้อนรับ|yin-dii-dtâwn-ráp|welcome
~นะ|ná|(softens)
~ยังไง|yang-ngai|how
~บ้าง|bâang|some
~เรื่อยๆ|rûeai-rûeai|as always
~เลย|loei|at all
~ก่อน|gàwn|first, before
~เดินทาง|doen-thaang|travel
~ปลอดภัย|bplàwt-phai|safe
~ทาง|thaang|way
~นั่ง|nâng|sit
เป็น ยังไง บ้าง ครับ|How's it going?
เรื่อยๆ ครับ|Same as usual.
<ไป ไหน มา=(and_back) ครับ|Where have you been?
ไม่ ได้ เจอ กัน นาน เลย ครับ|Long time no see!
ยินดี ครับ|My pleasure.
ขอ ทาง หน่อย ครับ|Excuse me, may I get past?
<เชิญ นั่ง ครับ|Please sit down.
ไป ก่อน นะ ครับ|I'm off now.
แล้ว=then เจอ กัน นะ ครับ|See you later.
เดินทาง ปลอดภัย นะ ครับ|Have a safe trip.`],
['me','About you','Thais ask your age and job early on. It is friendly, and it tells them how to address you.',`
ประเทศ|bprà-thêet|country
คน|khon|person
อายุ|aa-yú|age
ปี|bpii|year
อาชีพ|aa-chîip|occupation
วิศวกร|wít-sà-wá-gawn|engineer
ทำงาน|tham-ngaan|to work
โรงงาน|roong-ngaan|factory
โสด|sòot|single
แต่งงาน|dtàeng-ngaan|married, to marry
งานอดิเรก|ngaan-à-dì-rèek|hobby
~สามสิบ|sǎam-sìp|thirty
~เมืองไทย|mueang-thai|Thailand
~ครั้ง|khráng|time (occasion)
~แรก|râek|first
~หรือเปล่า|rǔue-bplào|or not?
~ของ|khǎwng|of
~กับ|gàp|with, and
~ออกกำลังกาย|àwk-gam-lang-gaai|exercise
~ก็ได้|gâw-dâai|is fine too
~วิก|wík|Vic
<คุณ มา จาก ประเทศ อะไร ครับ|What country are you from?
<คุณ อายุ เท่าไร ครับ|How old are you?
ผม อายุ สามสิบ ปี ครับ|I'm thirty years old. (Swap in your age.)
<คุณ ทำงาน อะไร ครับ|What do you do for work?
ผม เป็น วิศวกร ครับ|I'm an engineer.
ผม ทำงาน ที่=at โรงงาน ครับ|I work at a factory.
<มา เมืองไทย ครั้ง แรก หรือเปล่า ครับ|Is this your first time in Thailand?
ผม มา อยู่=stay เมืองไทย หก เดือน ครับ|I'm in Thailand for six months.
งานอดิเรก ของ คุณ คือ อะไร ครับ|What's your hobby?
ผม ชอบ เล่น กีตาร์ กับ ออกกำลังกาย ครับ|I like playing guitar and exercising.
เรียก ผม ว่า วิก ก็ได้ ครับ|You can call me Vic.`],
['num','Numbers','Learn 1 to 10 and you can build almost everything: 35 is “three ten five”. Only 11 (sìp-èt) and 20 (yîi-sìp) break the pattern, and a final 1 is always èt.',`
ศูนย์|sǔun|zero
หนึ่ง
สอง|sǎwng|two
สาม|sǎam|three
สี่|sìi|four
ห้า|hâa|five
หก
เจ็ด|jèt|seven
แปด|bpàet|eight
เก้า|gâao|nine
สิบ|sìp|ten
สิบเอ็ด|sìp-èt|eleven
ยี่สิบ|yîi-sìp|twenty
ร้อย|ráwy|hundred
พัน|phan|thousand
หมื่น|mùuen|ten thousand
แสน|sǎen|hundred thousand
ครึ่ง|khrûeng|half
บาท|bàat|baht
~ห้าสิบ|hâa-sìp|fifty
~ทั้งหมด|tháng-mòt|altogether
<กี่ คน ครับ|How many people?
สอง คน ครับ|Two people.
สอง ร้อย ห้าสิบ บาท|250 baht
หนึ่ง พัน ห้า ร้อย บาท|1,500 baht
หนึ่ง หมื่น สอง พัน บาท|12,000 baht
ทั้งหมด เท่าไร ครับ|How much is it altogether?`],
['eat','Eating out','Order with khǎw + dish + number + counting word. Thais eat with a spoon in the right hand; the fork only pushes.',`
ร้านอาหาร|ráan-aa-hǎan|restaurant
อาหาร|aa-hǎan|food
โต๊ะ|dtó|table
ช้อน|cháwn|spoon
ส้อม|sâwm|fork
ตะเกียบ|dtà-gìap|chopsticks
น้ำแข็ง|nám-khǎeng|ice
สั่ง|sàng|to order
แนะนำ|náe-nam|recommend
กลับบ้าน|glàp-bâan|takeaway, go home
เช็คบิล|chék-bin|the bill
~รับ|ráp|receive
~ดี|dii|good
~น้อย|náwy|little, less
มี โต๊ะ ว่าง ไหม ครับ|Do you have a free table?
<รับ อะไร ดี ครับ|What would you like?
สั่ง อาหาร หน่อย ครับ|I'd like to order, please.
มี อะไร แนะนำ ไหม ครับ|What do you recommend?
<กิน เผ็ด ได้ ไหม ครับ|Can you eat spicy food?
เผ็ด น้อย ครับ|Less spicy, please.
<กิน ที่นี่ หรือ กลับบ้าน ครับ|Eat here or take away?
กลับบ้าน ครับ|Takeaway, please.
ขอ ช้อน กับ ส้อม หน่อย ครับ|A spoon and fork, please.
ไม่ ใส่ น้ำแข็ง ครับ|No ice, please.
เช็คบิล ด้วย ครับ|The bill, please.`],
['taste','Food and flavours','Thai dishes balance sweet, sour, salty and spicy. Add náwy to turn any of them down: wǎan náwy is “less sweet”.',`
หมู|mǔu|pork
เนื้อ|núea|beef
ไก่
ปลา|bplaa|fish
กุ้ง|gûng|prawn
ไข่|khài|egg
ผัก|phàk|vegetables
ผลไม้|phǒn-lá-máai|fruit
มะม่วง|má-mûang|mango
ก๋วยเตี๋ยว|gǔai-dtǐao|noodle soup
ข้าวเหนียว|khâao-nǐao|sticky rice
เบียร์|bia|beer
หวาน|wǎan|sweet
เปรี้ยว|bprîao|sour
เค็ม|khem|salty
~ไข่ดาว|khài-daao|fried egg
~เย็นๆ|yen-yen|nice and cold
~ขวด|khùat|bottle
~เยอะๆ|yóe-yóe|lots
~ผงชูรส|phǒng-chuu-rót|MSG
<อร่อย ไหม ครับ|Does it taste good?
ผม ไม่ กิน หมู ครับ|I don't eat pork.
อัน นี้ มี กุ้ง ไหม ครับ|Is there prawn in this?
หวาน น้อย ครับ|Less sweet, please.
เค็ม ไป=too_much หน่อย ครับ|It's a bit too salty.
ขอ ไข่ดาว ด้วย ครับ|With a fried egg, please.
ใส่ ผัก เยอะๆ ครับ|Lots of vegetables, please.
ไม่ ใส่ ผงชูรส ครับ|No MSG, please.
ขอ ข้าวเหนียว มะม่วง หนึ่ง จาน ครับ|One mango sticky rice, please.
ขอ เบียร์ เย็นๆ หนึ่ง ขวด ครับ|One cold beer, please.`],
['go','Transport','rót means any vehicle, so many words start with it. For a taxi or motorbike, bpai + place is all you need.',`
รถไฟฟ้า|rót-fai-fáa|skytrain, metro
รถเมล์|rót-mee|bus
รถไฟ|rót-fai|train
แท็กซี่|tháek-sîi|taxi
มอเตอร์ไซค์|maw-dtoe-sai|motorbike
ตุ๊กตุ๊ก|dtúk-dtúk|tuk-tuk
เรือ|ruea|boat
เครื่องบิน|khrûeang-bin|plane
สถานี|sà-thǎa-nii|station
ป้ายรถเมล์|bpâai-rót-mee|bus stop
ตั๋ว|dtǔa|ticket
มิเตอร์|mí-dtôe|meter
หมวกกันน็อก|mùak-gan-náwk|helmet
รถติด|rót-dtìt|traffic jam
~สยาม|sà-yǎam|Siam
~ใบ|bai|(counts tickets)
~รถ|rót|vehicle
~คัน|khan|(counts vehicles)
~ออก|àwk|leave
~ลง|long|get off
~ถึง|thǔeng|arrive
~บอก|bàwk|tell
~ขับ|khàp|drive
~เช่า|châo|rent
ไป สยาม ไหม ครับ|Do you go to Siam?
เปิด=turn_on มิเตอร์ ด้วย ครับ|Please use the meter.
ไป สนามบิน เท่าไร ครับ|How much to the airport?
<วันนี้ รถติด มาก ครับ|Traffic is very bad today.
ขอ ตั๋ว สอง ใบ ครับ|Two tickets, please.
รถ คัน นี้ ไป ไหน ครับ|Where does this bus go?
รถไฟ ออก กี่ โมง ครับ|What time does the train leave?
ถึง แล้ว บอก ผม ด้วย นะ ครับ|Please tell me when we get there.
ลง ที่นี่ ครับ|I'm getting off here.
ขับ ช้าๆ หน่อย ครับ|Please drive slowly.
ขอ หมวกกันน็อก ด้วย ครับ|A helmet too, please.
เช่า มอเตอร์ไซค์ วัน ละ เท่าไร ครับ|How much is a motorbike per day?`],
['way','Directions','People guide you by landmarks more than street names. Listen for líao (turn), dtrong bpai (straight on) and khâang (side).',`
ถนน|thà-nǒn|road
ซอย|sawy|side street
สี่แยก|sìi-yâek|crossroads
ไฟแดง|fai-daeng|red light
สะพาน|sà-phaan|bridge
ตลาด|dtà-làat|market
ธนาคาร|thá-naa-khaan|bank
โรงแรม|roong-raem|hotel
แผนที่|phǎen-thîi|map
ทางออก|thaang-àwk|exit
ข้างหน้า|khâang-nâa|in front, ahead
ข้างหลัง|khâang-lǎng|behind
ข้างๆ|khâang-khâang|next to
ตรงข้าม|dtrong-khâam|opposite
กลับรถ|glàp-rót|make a U-turn
~ใน|nai|in
~นาที|naa-thii|minute
~ก็|gâw|then
ตลาด ไป ทาง ไหน=which ครับ|Which way is the market?
<ตรง ไป แล้ว=then เลี้ยว ซ้าย ครับ|Go straight, then turn left.
<เลี้ยว ขวา ที่=at ไฟแดง ครับ|Turn right at the lights.
<อยู่ ข้างๆ ธนาคาร ครับ|It's next to the bank.
<อยู่ ตรงข้าม โรงแรม ครับ|It's opposite the hotel.
<อีก ห้า นาที ก็ ถึง ครับ|Five more minutes and you're there.
กลับรถ ข้างหน้า ครับ|Make a U-turn up ahead.
อยู่ ใน ซอย นี้ ไหม ครับ|Is it in this side street?
ช่วย ดู แผนที่ หน่อย ครับ|Could you look at the map, please?
ทางออก อยู่ ที่ไหน ครับ|Where is the exit?`],
['time','Time and days','In speech the evening starts again from one: nùeng thûm is 7 pm, sǎwng thûm is 8 pm. Timetables use the 24-hour clock.',`
เช้า|cháao|morning
เที่ยง|thîang|noon
บ่าย|bàai|afternoon
ตอนเย็น|dtawn-yen|early evening
กลางคืน|glaang-khuuen|night
เมื่อวาน|mûea-waan|yesterday
วันนี้
พรุ่งนี้
อาทิตย์|aa-thít|week
ชั่วโมง|chûa-moong|hour
วันจันทร์|wan-jan|Monday
วันอังคาร|wan-ang-khaan|Tuesday
วันพุธ|wan-phút|Wednesday
วันพฤหัส|wan-phá-rúe-hàt|Thursday
วันศุกร์|wan-sùk|Friday
วันเสาร์|wan-sǎo|Saturday
วันอาทิตย์|wan-aa-thít|Sunday
~ทุ่ม|thûm|(evening hour)
~หน้า|nâa|next
~สาย|sǎai|late
~ต้อง|dtâwng|must
~รีบ|rîip|hurry
เก้า โมง เช้า ครับ|Nine in the morning.
บ่าย สอง โมง ครับ|Two in the afternoon.
สอง ทุ่ม ครับ|Eight in the evening.
เจอ กัน กี่ โมง ดี ครับ|What time shall we meet?
วันศุกร์ หน้า ว่าง ไหม ครับ|Are you free next Friday?
อาทิตย์ หน้า ผม ไม่ ว่าง ครับ|I'm not free next week.
อีก หนึ่ง ชั่วโมง ครับ|In one hour.
ขอโทษ ที่=for มา สาย ครับ|Sorry I'm late.
ไม่ ต้อง รีบ ครับ|No need to hurry.`],
['shop','Shopping','Describing words follow the noun: sûea sǐi-dam is “shirt black”. Add gwàa for “-er”: yài gwàa is “bigger”.',`
ซื้อ|súue|to buy
เสื้อ|sûea|shirt
กางเกง|gaang-geeng|trousers
รองเท้า|rawng-tháo|shoes
ไซส์|sái|size
สี|sǐi|colour
สีดำ|sǐi-dam|black
สีขาว|sǐi-khǎao|white
ใหญ่|yài|big
เล็ก|lék|small
ถูก|thùuk|cheap
แพง
ของฝาก|khǎwng-fàak|souvenir, gift
ร้านสะดวกซื้อ|ráan-sà-dùak-súue|convenience store
~เฉยๆ|chǒei-chǒei|just, only
~กว่า|gwàa|more than
~อื่น|ùuen|other
~ลอง|lawng|try
~พอดี|phaw-dii|fits well
~เปลี่ยน|bplìan|change
~ถุง|thǔng|bag
~แค่|khâe|only
ดู เฉยๆ ครับ|I'm just looking.
มี ไซส์ ใหญ่ กว่า นี้ ไหม ครับ|Do you have a bigger size?
มี สี อื่น ไหม ครับ|Do you have another colour?
ลอง ได้ ไหม ครับ|Can I try it on?
ไม่ พอดี ครับ|It doesn't fit.
เปลี่ยน ได้ ไหม ครับ|Can I exchange it?
<ซื้อ สอง อัน ลด ให้ ครับ|Buy two and I'll give you a discount.
ลด อีก หน่อย ได้ ไหม ครับ|Can you go a little lower?
<เอา อะไร อีก ไหม ครับ|Anything else?
แค่ นี้ ครับ|That's all.
ไม่ เอา ถุง ครับ|No bag, thanks.`],
['money','Money and bank','Many places take QR payments, but keep small notes for markets and motorbike taxis.',`
บัญชี|ban-chii|account
โอน|oon|to transfer
แลกเงิน|lâek-ngoen|exchange money
แบงก์|báeng|banknote
เหรียญ|rǐan|coin
เงินทอน|ngoen-thawn|change (money back)
ใบเสร็จ|bai-sèt|receipt
ค่าธรรมเนียม|khâa-tham-niam|fee
สแกน|sà-gaen|scan
ฟรี|frii|free of charge
พาสปอร์ต|pháat-sà-bpàwt|passport
~ย่อย|yâwy|small (money)
~ครบ|khróp|complete
~เรท|rêet|rate
สแกน จ่าย ได้ ไหม ครับ|Can I pay by QR code?
<มี แบงก์ ย่อย ไหม ครับ|Do you have smaller notes?
ขอ ใบเสร็จ ด้วย ครับ|A receipt too, please.
เงินทอน ไม่ ครบ ครับ|The change isn't right.
แลกเงิน ที่ไหน ดี ครับ|Where is a good place to change money?
วันนี้ เรท เท่าไร ครับ|What's the rate today?
ค่าธรรมเนียม เท่าไร ครับ|How much is the fee?
ผม อยาก เปิด บัญชี ครับ|I'd like to open an account.
ผม โอน เงิน แล้ว ครับ|I've transferred the money.
<ขอ ดู พาสปอร์ต หน่อย ครับ|May I see your passport?
ตู้ กิน บัตร ผม=my ครับ|The machine swallowed my card.`],
['home','Renting a home','Ask what electricity costs per unit before you sign: some landlords charge well above the official rate.',`
บ้าน|bâan|house, home
คอนโด|khawn-doo|condo
ห้องนอน|hâwng-nawn|bedroom
ห้องครัว|hâwng-khrua|kitchen
เตียง|dtiang|bed
เฟอร์นิเจอร์|foe-ní-jôe|furniture
ชั้น|chán|floor, storey
ลิฟต์|líp|lift
เจ้าของ|jâo-khǎwng|owner
ค่าเช่า|khâa-châo|rent
มัดจำ|mát-jam|deposit
สัญญา|sǎn-yaa|contract
ค่าน้ำ|khâa-náam|water bill
ค่าไฟ|khâa-fai|electricity bill
~หน่วย|nùai|unit
~รวม|ruam|include
~เข้าอยู่|khâo-yùu|move in
~เมื่อไร|mûea-rai|when
~แถว|thǎeo|area
~เงียบ|ngîap|quiet
ผม อยาก เช่า หก เดือน ครับ|I'd like to rent for six months.
ค่าเช่า เดือน ละ เท่าไร ครับ|How much is the rent per month?
ต้อง จ่าย มัดจำ กี่ เดือน ครับ|How many months' deposit must I pay?
ค่าไฟ หน่วย ละ เท่าไร ครับ|How much is electricity per unit?
รวม ค่าน้ำ ไหม ครับ|Is water included?
<อยู่ ชั้น ห้า ครับ|It's on the fifth floor.
แถว นี้ เงียบ ไหม ครับ|Is this area quiet?
ใกล้ รถไฟฟ้า ไหม ครับ|Is it near the skytrain?
ขอ ดู สัญญา ก่อน ครับ|Let me see the contract first.
เข้าอยู่ ได้ เมื่อไร ครับ|When can I move in?`],
['fix','House jobs and repairs','sǐa covers anything broken. Name the thing, add sǐa, and people will know what you need.',`
ซักผ้า|sák-phâa|do the laundry
รีดผ้า|rîit-phâa|to iron
ทำความสะอาด|tham-khwaam-sà-àat|to clean
แม่บ้าน|mâe-bâan|cleaner, housekeeper
ช่าง|châang|repair person
ซ่อม|sâwm|to repair
ผ้าเช็ดตัว|phâa-chét-dtua|towel
หมอน|mǎwn|pillow
พัดลม|phát-lom|fan
ขยะ|khà-yà|rubbish
ยุง|yung|mosquito
น้ำรั่ว|náam-rûa|water leak
ไฟดับ|fai-dàp|power cut
~กิโล|gì-loo|kilo
~เสร็จ|sèt|finished
~ไหล|lǎi|flow
~เพิ่ม|phôem|more, add
~ทิ้ง|thíng|throw away
~เยอะ|yóe|a lot
ซักผ้า กิโล ละ เท่าไร ครับ|How much is laundry per kilo?
เสร็จ เมื่อไร ครับ|When will it be ready?
ทำความสะอาด ห้อง ด้วย ครับ|Please clean the room.
ขอ ผ้าเช็ดตัว เพิ่ม ครับ|More towels, please.
พัดลม เสีย ครับ|The fan is broken.
น้ำ ไม่ ไหล ครับ|There's no running water.
ช่วย เรียก ช่าง หน่อย ครับ|Please call a repair person.
ซ่อม วันนี้ ได้ ไหม ครับ|Can you fix it today?
ทิ้ง ขยะ ที่ไหน ครับ|Where do I throw the rubbish?
ใน ห้อง มี ยุง เยอะ ครับ|There are a lot of mosquitoes in the room.`],
['phone','Phone and internet','Almost everyone in Thailand chats on LINE. Asking for someone’s LINE is more usual than asking for a number.',`
โทรศัพท์|thoo-rá-sàp|telephone
โทร|thoo|to call
เบอร์|boe|number
ซิม|sim|SIM card
เน็ต|nét|internet
ไลน์|lai|LINE app
ข้อความ|khâw-khwaam|message
รูป|rûup|picture
ส่ง|sòng|to send
แบตหมด|bàet-mòt|the battery is empty
สายชาร์จ|sǎai-cháat|charging cable
สัญญาณ|sǎn-yaan|signal
~ฮัลโหล|han-lǒo|hello (on the phone)
~จำกัด|jam-gàt|limited
~กลับ|glàp|back, return
~ช้า|cháa|slow
~ใคร|khrai|who
~ถือสาย|thǔue-sǎai|hold the line
~ชาร์จ|cháat|charge
~แบต|bàet|battery
ฮัลโหล ครับ|Hello? (on the phone)
<ใคร โทร มา ครับ|Who's calling?
<ถือสาย รอ สักครู่ ครับ|Please hold the line.
ผม จะ โทร กลับ ครับ|I'll call back.
ขอ ไลน์ ได้ ไหม ครับ|Can I have your LINE?
ขอ เบอร์ หน่อย ได้ ไหม ครับ|Can I have your number?
ขอ ซื้อ ซิม หน่อย ครับ|I'd like to buy a SIM card.
เน็ต ไม่ จำกัด เท่าไร ครับ|How much is unlimited internet?
เน็ต ช้า มาก ครับ|The internet is very slow.
ที่นี่ ไม่ มี สัญญาณ ครับ|There's no signal here.
ชาร์จ แบต ได้ ไหม ครับ|Can I charge my phone?
ส่ง รูป ให้ หน่อย ครับ|Please send me the picture.`],
['body','Health and pharmacy','Two kinds of pain: jèp is a sharp hurt or injury, bpùat is an ache from inside, as in bpùat-hǔa, headache.',`
หัว|hǔa|head
ท้อง|tháwng|stomach
แขน|khǎen|arm
ขา|khǎa|leg
เข่า|khào|knee
หลัง|lǎng|back
ฟัน|fan|tooth
เจ็บ|jèp|to hurt
ไข้|khâi|fever
ไอ|ai|to cough
หวัด|wàt|a cold
ท้องเสีย|tháwng-sǐa|diarrhoea
ยา|yaa|medicine
หมอ|mǎw|doctor
คลินิก|khlí-nìk|clinic
~ตรงนี้|dtrong-níi|right here
~ตรงไหน|dtrong-nǎi|where exactly
~หา|hǎa|look for, see
~ดีขึ้น|dii-khûen|better
<เจ็บ ตรงไหน ครับ|Where does it hurt?
เจ็บ ตรงนี้ ครับ|It hurts here.
ผม มี ไข้ ครับ|I have a fever.
ผม เป็น หวัด ครับ|I have a cold.
<เป็น มา กี่ วัน แล้ว ครับ|How many days have you had it?
ผม อยาก หา หมอ ครับ|I want to see a doctor.
มี หมอ ที่=who พูด ภาษาอังกฤษ ได้ ไหม ครับ|Is there a doctor who speaks English?
<แพ้ ยา อะไร ไหม ครับ|Are you allergic to any medicine?
ยา นี้ กิน ยังไง ครับ|How do I take this medicine?
<กิน หลัง=after อาหาร ครับ|Take it after meals.
ดีขึ้น แล้ว ครับ|I'm better now.`],
['help','Emergencies','Numbers in Thailand: 1669 ambulance, 191 police, 1155 tourist police, who speak English. Learn these sentences first if you travel soon.',`
ตำรวจ|dtam-rùat|police
รถพยาบาล|rót-phá-yaa-baan|ambulance
อุบัติเหตุ|ù-bàt-dtì-hèet|accident
ไฟไหม้|fai-mâi|fire
อันตราย|an-dtà-raai|danger
ระวัง|rá-wang|careful!
ขโมย|khà-mooi|thief, to steal
หาย|hǎai|lost, missing
กระเป๋า|grà-bpǎo|bag
ประกัน|bprà-gan|insurance
สถานทูต|sà-thǎan-thûut|embassy
ด่วน|dùan|urgent
~โดน|doon|get hit by (something bad)
~หมา|mǎa|dog
~กัด|gàt|bite
~เกิด|gòet|happen
~ขึ้น|khûen|up
~ติดต่อ|dtìt-dtàw|contact
เรียก รถพยาบาล ด้วย ครับ|Call an ambulance, please!
เรียก ตำรวจ ด้วย ครับ|Call the police, please!
มี คน เจ็บ ครับ|Someone is hurt.
<เกิด อะไร ขึ้น ครับ|What happened?
พาสปอร์ต ผม=my หาย ครับ|I've lost my passport.
กระเป๋า ผม=my โดน ขโมย ครับ|My bag was stolen.
ผม โดน หมา กัด ครับ|A dog bit me.
ผม มี ประกัน ครับ|I have insurance.
ช่วย ติดต่อ สถานทูต ให้ หน่อย ครับ|Please contact the embassy for me.
ผม ไม่ เป็น ไร ครับ|I'm all right.`],
['gym','Gym and Muay Thai','Call your trainer khruu (teacher) and greet with a wai before and after class. It is noticed.',`
มวยไทย|muai-thai|Muay Thai
ครู|khruu|teacher, trainer
ซ้อม|sáwm|to train
ต่อย|dtàwy|to punch
เตะ|dtè|to kick
ศอก|sàwk|elbow
มือ|muue|hand
นวม|nuam|boxing gloves
ผ้าพันมือ|phâa-phan-muue|hand wraps
กระสอบ|grà-sàwp|punching bag
แรง|raeng|hard, strong
เร็ว|reo|fast
พัก|phák|to rest
เหงื่อ|ngùea|sweat
~ค่าเรียน|khâa-rian|course fee
~เพิ่ง|phôeng|just now
~เริ่ม|rôem|start
~หายใจ|hǎai-jai|breathe
~ลึกๆ|lúek-lúek|deeply
~พัน|phan|wrap
~ยืม|yuuem|borrow
ผม เพิ่ง เริ่ม เรียน ครับ|I've only just started learning.
ค่าเรียน เดือน ละ เท่าไร ครับ|How much is training per month?
ซ้อม วัน ละ กี่ ชั่วโมง ครับ|How many hours a day is training?
ยืม นวม ได้ ไหม ครับ|Can I borrow gloves?
ช่วย พัน=wrap มือ หน่อย ครับ|Please help me wrap my hands.
<เตะ ซ้าย ครับ|Left kick!
<แรง อีก ครับ|Harder!
<หายใจ ลึกๆ ครับ|Breathe deeply.
ขอ พัก หน่อย ครับ|Let me rest a moment.
ผม เจ็บ เข่า ครับ|My knee hurts.
<พรุ่งนี้ มา อีก ไหม ครับ|Are you coming again tomorrow?`],
['sky','Weather','Three seasons, all built with nâa: hot (about March to May), rainy (about June to October) and cool (about November to February).',`
อากาศ|aa-gàat|weather, air
ร้อน
หนาว|nǎao|cold (weather)
แดด|dàet|sunshine
ลม|lom|wind
เมฆ|mêek|cloud
พายุ|phaa-yú|storm
น้ำท่วม|náam-thûam|flood
ฝุ่น|fùn|dust, smog
ร่ม|rôm|umbrella
หน้าร้อน|nâa-ráwn|hot season
หน้าฝน|nâa-fǒn|rainy season
หน้าหนาว|nâa-nǎao|cool season
~จัง|jang|so, really
~ลืม|luuem|forget
~หยุด|yùt|stop
วันนี้ อากาศ ดี มาก ครับ|The weather is very nice today.
ร้อน จัง ครับ|It's so hot!
แดด แรง มาก ครับ|The sun is very strong.
พรุ่งนี้ ฝน จะ ตก ไหม ครับ|Will it rain tomorrow?
ผม ลืม ร่ม ครับ|I forgot my umbrella.
ฝน หยุด แล้ว ครับ|The rain has stopped.
<ระวัง น้ำท่วม นะ ครับ|Watch out for flooding.
วันนี้ ฝุ่น เยอะ ครับ|The air is bad today.
เปิด=turn_on แอร์ หน่อย ครับ|Please turn on the air conditioner.
ยุโรป หนาว กว่า ที่นี่ ครับ|Europe is colder than here.`],
['trip','Holidays and beach','thîao is the key word: bpai thîao + place means going there for fun, whether for an evening or a month.',`
วันหยุด|wan-yùt|day off, holiday
ชายหาด|chaai-hàat|beach
เกาะ|gàw|island
ภูเขา|phuu-khǎo|mountain
น้ำตก|nám-dtòk|waterfall
ว่ายน้ำ|wâai-náam|to swim
ดำน้ำ|dam-náam|to dive
ครีมกันแดด|khriim-gan-dàet|sunscreen
ทัวร์|thua|tour
จอง|jawng|to book
คืน|khuuen|night
อาหารเช้า|aa-hǎan-cháao|breakfast
~ไว้|wái|(kept ready)
~เช็คเอาท์|chék-áo|check out
~ฝาก|fàak|leave with someone
<วันหยุด นี้ ไป ไหน ครับ|Where are you going this holiday?
ผม จอง ห้อง ไว้ แล้ว ครับ|I've booked a room.
ขอ ห้อง สอง คืน ครับ|A room for two nights, please.
รวม อาหารเช้า ไหม ครับ|Is breakfast included?
เช็คเอาท์ กี่ โมง ครับ|What time is check-out?
ฝาก กระเป๋า ได้ ไหม ครับ|Can I leave my bag here?
ไป เกาะ ยังไง ครับ|How do I get to the island?
เรือ ออก กี่ โมง ครับ|What time does the boat leave?
ว่ายน้ำ ที่นี่ ปลอดภัย ไหม ครับ|Is it safe to swim here?
ผม อยาก ไป ดำน้ำ ครับ|I want to go diving.
ช่วย ถ่ายรูป ให้ หน่อย ครับ|Could you take a photo for me?`],
['feel','Feelings','jai means heart, and many feelings are built on it: dii-jai (good heart) is glad, sǐa-jai (broken heart) is sad.',`
ดีใจ|dii-jai|glad
เสียใจ|sǐa-jai|sad, sorry
โกรธ|gròot|angry
กลัว|glua|afraid
เบื่อ|bùea|bored
ตื่นเต้น|dtùuen-dtên|excited
เครียด|khrîat|stressed
เหงา|ngǎo|lonely
ง่วง|ngûang|sleepy
รัก|rák|to love
คิดถึง|khít-thǔeng|to miss (someone)
ใจดี|jai-dii|kind
ใจร้อน|jai-ráwn|impatient
~รู้สึก|rúu-sùek|feel
~ใจเย็นๆ|jai-yen-yen|stay cool
~เรื่อง|rûeang|about
~งาน|ngaan|work
~ห่วง|hùang|worry
รู้สึก ยังไง ครับ|How do you feel?
ผม ดีใจ มาก ครับ|I'm very happy.
ใจเย็นๆ ครับ|Calm down. / Take it easy.
ไม่ ต้อง กลัว ครับ|Don't be afraid.
ไม่ ต้อง ห่วง ครับ|Don't worry.
ผม คิดถึง บ้าน ครับ|I miss home.
ผม เครียด เรื่อง งาน ครับ|I'm stressed about work.
ผม ง่วง แล้ว ครับ|I'm sleepy now.
เป็น อะไร หรือเปล่า ครับ|Are you all right?
คุณ ใจดี มาก ครับ|You're very kind.
เสียใจ ด้วย นะ ครับ|I'm sorry for your loss.`],
['people','Family and friends','Thais use family words with strangers: phîi for someone a bit older, náwng for someone younger. phîi khráp is how to call a waiter or driver.',`
ครอบครัว|khrâwp-khrua|family
พ่อ|phâw|father
แม่|mâe|mother
พี่|phîi|older brother or sister
น้อง|náwng|younger brother or sister
ลูก|lûuk|child (son, daughter)
เด็ก|dèk|child, kid
เพื่อน|phûean|friend
แฟน|faen|boyfriend, girlfriend
สามี|sǎa-mii|husband
ภรรยา|phan-rá-yaa|wife
ผู้ชาย|phûu-chaai|man
ผู้หญิง|phûu-yǐng|woman
แมว|maeo|cat
~เขา|kháo|he, him, she, her
~ขวบ|khùap|years old (child)
~เรา|rao|we, us
พี่ ครับ|Excuse me! (to someone a bit older)
<มี พี่ น้อง กี่ คน ครับ|How many brothers and sisters do you have?
ผม มี น้อง หนึ่ง คน ครับ|I have one younger sibling. (Swap in yours.)
ครอบครัว ผม=my อยู่ ที่=in ยุโรป ครับ|My family is in Europe.
<มี แฟน หรือ ยัง ครับ|Do you have a partner yet?
ยัง ไม่ มี ครับ|Not yet.
นี่ เพื่อน ผม=my ครับ|This is my friend.
เขา เป็น ใคร ครับ|Who is he? / Who is she?
เรา เป็น เพื่อน กัน ครับ|We're friends.
ลูก กี่ ขวบ แล้ว ครับ|How old is your child?`],
['out','Going out','To suggest something, add gan mái: bpai duu nǎng gan mái is “shall we go and see a film?”',`
หนัง|nǎng|film
ดนตรีสด|don-dtrii-sòt|live music
คอนเสิร์ต|khawn-sòet|concert
วงดนตรี|wong-don-dtrii|band
บาร์|baa|bar
ตลาดนัด|dtà-làat-nát|weekend or night market
ดื่ม|dùuem|to drink
เต้น|dtên|to dance
เมา|mao|drunk
ชนแก้ว|chon-gâeo|cheers!
นัด|nát|appointment, date
ชวน|chuan|to invite
น่ารัก|nâa-rák|cute, lovely
ตลก|dtà-lòk|funny
~คืนนี้|khuuen-níi|tonight
~ทำ|tham|do
~เลี้ยง|líang|treat, pay for
~เอง|eeng|myself
คืนนี้ ทำ อะไร ครับ|What are you doing tonight?
ไป ดู หนัง กัน ไหม ครับ|Shall we go and see a film?
ที่นี่ มี ดนตรีสด ไหม ครับ|Is there live music here?
วงดนตรี นี้ เล่น ดี มาก ครับ|This band plays very well.
ขอ เพลง นี้ ได้ ไหม ครับ|Can you play this song?
ผม ไม่ ดื่ม ครับ|I don't drink.
ผม เลี้ยง เอง ครับ|It's on me.
คุณ น่ารัก มาก ครับ|You're lovely.
วันนี้ สนุก มาก ครับ|I had a great time today.
ไว้=later ไป กัน อีก นะ ครับ|Let's go again sometime.`],
['work','Work','Use khun + first name for colleagues, managers included. Surnames are rarely used.',`
งาน
บริษัท|baw-rí-sàt|company
หัวหน้า|hǔa-nâa|boss
เพื่อนร่วมงาน|phûean-rûam-ngaan|colleague
ลูกค้า|lûuk-kháa|customer
ประชุม|bprà-chum|meeting
เอกสาร|èek-gà-sǎan|document
อีเมล|ii-meo|email
คุณภาพ|khun-ná-phâap|quality
เครื่องจักร|khrûeang-jàk|machine
เงินเดือน|ngoen-duean|salary
ประสบการณ์|bprà-sòp-gaan|experience
สมัครงาน|sà-màk-ngaan|apply for a job
~ลา|laa|take leave
~เลิก|lôek|finish, quit
~ยุ่ง|yûng|busy
~ถาม|thǎam|ask
ขอ ถาม หน่อย ครับ|May I ask something?
ประชุม กี่ โมง ครับ|What time is the meeting?
งาน ยุ่ง ไหม ครับ|Is work busy?
งาน เสร็จ แล้ว ครับ|The work is finished.
เครื่องจักร มี ปัญหา ครับ|The machine has a problem.
ช่วย ส่ง เอกสาร ให้ หน่อย ครับ|Please send me the document.
ผม จะ ส่ง อีเมล ให้ ครับ|I'll send you an email.
ผม อยาก สมัครงาน ครับ|I'd like to apply for a job.
ผม มี ประสบการณ์ ห้า ปี ครับ|I have five years of experience.
<เลิก งาน กี่ โมง ครับ|What time do you finish work?`],
['fest','Festivals and temples','Cover shoulders and knees at a temple, take your shoes off, and never point your feet at a Buddha image.',`
เทศกาล|thêet-sà-gaan|festival
สงกรานต์|sǒng-graan|Songkran (Thai New Year, April)
ลอยกระทง|lawy-grà-thong|Loy Krathong (November)
ปีใหม่|bpii-mài|New Year
วันเกิด|wan-gòet|birthday
งานแต่ง|ngaan-dtàeng|wedding
ของขวัญ|khǎwng-khwǎn|present
วัด|wát|temple
พระ|phrá|monk, Buddha image
ไหว้|wâai|to wai, pay respect
ทำบุญ|tham-bun|make merit
~สุขสันต์|sùk-sǎn|happy
~ถอด|thàwt|take off
~เข้า|khâo|enter
~ขาสั้น|khǎa-sân|short (legs)
~ห้าม|hâam|forbidden
~ความสุข|khwaam-sùk|happiness
สวัสดี ปีใหม่ ครับ|Happy New Year!
สุขสันต์ วันเกิด ครับ|Happy birthday!
สุขสันต์ วัน สงกรานต์ ครับ|Happy Songkran!
ขอ=wish ให้ มี ความสุข นะ ครับ|Wishing you happiness.
นี่ ของขวัญ ให้=for คุณ ครับ|This is a present for you.
ไป ไหว้ พระ กัน ไหม ครับ|Shall we go to the temple to pay respects?
ต้อง ถอด รองเท้า ไหม ครับ|Do I have to take off my shoes?
ใส่=wear กางเกง ขาสั้น ได้ ไหม ครับ|Can I wear shorts?
เข้า ไป ได้ ไหม ครับ|Can I go in?
<ห้าม ถ่ายรูป ครับ|No photos, please.`],
['visa','Visa and paperwork','Bring your passport, copies and a pen, and sign every copy. dtaw-maw is what everyone calls the immigration office.',`
วีซ่า|wii-sâa|visa
ต่อวีซ่า|dtàw-wii-sâa|extend a visa
ตม.|dtaw-maw|immigration office
เจ้าหน้าที่|jâo-nâa-thîi|officer
แบบฟอร์ม|bàep-fawm|form
สำเนา|sǎm-nao|copy
ลายเซ็น|laai-sen|signature
นามสกุล|naam-sà-gun|surname
ที่อยู่|thîi-yùu|address
คิว|khiu|queue
หมดอายุ|mòt-aa-yú|to expire
รายงานตัว|raai-ngaan-dtua|report in person (90 days)
~กรอก|gràwk|fill in
~เซ็น|sen|sign
~ถ่าย|thàai|copy, photograph
~บัตรคิว|bàt-khiu|queue ticket
<รับ บัตรคิว ก่อน ครับ|Take a queue ticket first.
ผม มา ต่อวีซ่า ครับ|I'm here to extend my visa.
ผม มา รายงานตัว ครับ|I'm here for my 90-day report.
ต้อง ใช้ เอกสาร อะไร บ้าง ครับ|Which documents do I need?
<กรอก แบบฟอร์ม นี้ ครับ|Fill in this form.
<เซ็น ตรงนี้ ครับ|Sign here.
<นามสกุล เขียน ยังไง ครับ|How do you spell your surname?
นี่ ที่อยู่ ของ ผม ครับ|This is my address.
ถ่าย เอกสาร ที่ไหน ครับ|Where can I make copies?
ต้อง รอ นาน ไหม ครับ|Do I have to wait long?
วีซ่า หมดอายุ เมื่อไร ครับ|When does the visa expire?`],
['talk','Opinions','khít-wâa (I think that) softens anything. A plain “no” can sound harsh, so Thais often say àat-jà, maybe.',`
คิดว่า|khít-wâa|think that
เห็นด้วย|hěn-dûai|agree
จริง|jing|true, real
แน่นอน|nâe-nawn|of course
อาจจะ|àat-jà|maybe
เพราะ|phráw|because
ทำไม|tham-mai|why
ดีกว่า|dii-gwàa|better
ที่สุด|thîi-sùt|the most
เหมือน|mǔean|the same, like
สำคัญ|sǎm-khan|important
ง่าย|ngâai|easy
แปลก|bplàek|strange
น่าสนใจ|nâa-sǒn-jai|interesting
~แบบนั้น|bàep-nán|like that
~มัน|man|it
~แล้วแต่|láeo-dtàe|up to
~แน่ใจ|nâe-jai|sure
คุณ คิดว่า ยังไง ครับ|What do you think?
ผม เห็นด้วย ครับ|I agree.
ผม ไม่ เห็นด้วย ครับ|I don't agree.
จริง หรือ=? ครับ|Really?
<ทำไม คิด=think แบบนั้น ครับ|Why do you think so?
เพราะ มัน สนุก ครับ|Because it's fun.
อัน นี้ ดีกว่า ครับ|This one is better.
อาหารไทย อร่อย ที่สุด ครับ|Thai food is the most delicious.
อาจจะ ใช่ ครับ|Maybe so.
ผม ไม่ แน่ใจ ครับ|I'm not sure.
แล้วแต่ คุณ ครับ|It's up to you.
เหมือน กัน ครับ|Same here.`],
['story','Telling a story','Thai verbs never change. Small words carry the time: khoei (have ever), láeo (already), gam-lang (right now), jà (will).',`
เคย|khoei|have ever, used to
เพิ่ง
กำลัง
จะ
เมื่อก่อน|mûea-gàwn|in the past
ตอนนั้น|dtawn-nán|at that time
ตอนแรก|dtawn-râek|at first
แล้วก็|láeo-gâw|and then
หลังจาก|lǎng-jàak|after
ถ้า|thâa|if
เพราะฉะนั้น|phráw-chà-nán|therefore
ทันที|than-thii|immediately
สุดท้าย|sùt-tháai|in the end
เล่า|lâo|to tell (a story)
~เชียงใหม่|chiang-mài|Chiang Mai
~ไทย|thai|Thai
~ฟัง|fang|listen
~อย่าง|yàang|thing, kind
คุณ เคย ไป เชียงใหม่ ไหม ครับ|Have you ever been to Chiang Mai?
ผม เคย ไป แล้ว ครับ|I've been there.
ผม ไม่ เคย กิน ครับ|I've never eaten it.
<เล่า ให้=for ฟัง หน่อย ครับ|Tell me about it.
เมื่อวาน ผม ไป ตลาด แล้วก็ กิน ก๋วยเตี๋ยว ครับ|Yesterday I went to the market and then had noodle soup.
หลังจาก กิน ข้าว _ เรา ไป ดู หนัง ครับ|After eating, we went to see a film.
ถ้า ฝน ตก _ ผม จะ อยู่ บ้าน ครับ|If it rains, I'll stay home.
ตอนแรก ผม พูด ไทย ไม่ ได้ ครับ|At first I couldn't speak Thai.
ตอนนี้ พูด ได้ แล้ว ครับ|Now I can speak it.
สุดท้าย ทุก อย่าง โอเค ครับ|In the end everything was okay.
ผม จะ กลับ มา อีก ครับ|I'll come back again.`]
];
/* Example sentences, shown only when a word is tapped (words.js). Not cards. Same format as above */
const MORE=`
~เดียว|diao|alone, single
~อย่า|yàa|don't
~บน|bon|on
~แป๊บ|bpáep|a moment
~หมด|mòt|used up
~แก้|gâe|fix, cure
~ตัว|dtua|(counts animals)
~คู่|khûu|(counts pairs)
~ราคา|raa-khaa|price
ใจเย็นๆ _ รถไฟ ยัง ไม่ มา ครับ|Easy, the train isn't here yet.
ผม ซ้อม มวยไทย มา เรื่อยๆ ครับ|I've been training Muay Thai steadily.
ผม ไม่ เข้าใจ เลย ครับ|I don't understand at all.
เชิญ เข้า มา ครับ|Please come in.
นั่ง ข้างๆ ผม ได้ ครับ|You can sit next to me.
ผม ชอบ เดินทาง คน เดียว ครับ|I like travelling alone.
ประเทศ นี้ สวย ที่สุด ครับ|This country is the most beautiful.
อีก สามสิบ นาที เจอ กัน ครับ|See you in thirty minutes.
หัวหน้า ผม=my เป็น วิศวกร ครับ|My boss is an engineer.
โรงงาน เปิด เก้า โมง เช้า ครับ|The factory opens at nine in the morning.
ผม เคย ไป เกาะ นี้ สอง ครั้ง ครับ|I've been to this island twice.
วัน แรก ผม หลงทาง ครับ|On the first day I got lost.
เล่น กีตาร์ เป็น งานอดิเรก ครับ|Playing guitar is a hobby.
ผม ออกกำลังกาย ทุก เช้า ครับ|I exercise every morning.
วิก อยู่ ไหน ครับ|Where is Vic?
วิกเตอร์ เป็น เพื่อน ผม=my ครับ|Victor is my friend.
พรุ่งนี้ ก็ได้ ครับ|Tomorrow is fine too.
ตั๋ว ใบ ละ ห้าสิบ บาท ครับ|Tickets are fifty baht each.
ค่าเช่า สอง หมื่น บาท ครับ|The rent is 20,000 baht.
เอา ทั้งหมด ครับ|I'll take all of it.
ขอ โต๊ะ ข้างหน้า ครับ|A table at the front, please.
ผม ยัง ไม่ ได้ สั่ง ครับ|I haven't ordered yet.
แนะนำ โรงแรม หน่อย ครับ|Please recommend a hotel.
ไม่ มี ช้อน ครับ|There's no spoon.
ขอ ส้อม อีก อัน ครับ|Another fork, please.
ใส่ น้ำแข็ง ไหม ครับ|Would you like ice in it?
ยัง ไม่ เช็คบิล ครับ|Not the bill yet.
ข้าวผัด หมู หนึ่ง จาน ครับ|One pork fried rice, please.
ผม แพ้ กุ้ง ครับ|I'm allergic to prawns.
มะม่วง หวาน มาก ครับ|The mango is very sweet.
ก๋วยเตี๋ยว เค็ม ไป=too_much ครับ|The noodle soup is too salty.
ไข่ดาว สอง อัน ครับ|Two fried eggs, please.
ผม ชอบ กิน ผัก ครับ|I like eating vegetables.
กิน เยอะๆ นะ ครับ|Eat a lot!
ใส่ ผงชูรส ไหม ครับ|Does it have MSG in it?
ข้าวเหนียว กับ ไก่ อร่อย มาก ครับ|Sticky rice with chicken is delicious.
เบียร์ ขวด ละ เท่าไร ครับ|How much is a bottle of beer?
ขอ น้ำ เย็นๆ หน่อย ครับ|Some nice cold water, please.
ลง ที่=at สยาม ครับ|I'm getting off at Siam.
มิเตอร์ เสีย ครับ|The meter is broken.
มา สาย เพราะ รถติด ครับ|I'm late because of traffic.
รถ คัน นี้ สวย ครับ|This car is beautiful.
อย่า บอก เขา นะ ครับ|Don't tell him.
ผม ขับ มอเตอร์ไซค์ ไม่ เป็น=know_how ครับ|I can't ride a motorbike.
ใส่=wear หมวกกันน็อก ด้วย นะ ครับ|Wear your helmet.
ไฟแดง _ ต้อง หยุด ครับ|Red light, you must stop.
ธนาคาร ปิด แล้ว ครับ|The bank is closed.
ยิม อยู่ ตรงข้าม ตลาด ครับ|The gym is opposite the market.
ถ้า รีบ _ ก็ ไป แท็กซี่ ครับ|If you're in a hurry, take a taxi.
กลับรถ ที่นี่ ไม่ ได้ ครับ|You can't make a U-turn here.
ซอย นี้ เงียบ มาก ครับ|This side street is very quiet.
แผนที่ อยู่ ใน กระเป๋า ครับ|The map is in the bag.
ทางออก อยู่ ข้างหลัง ครับ|The exit is behind you.
บ่าย นี้ ฝน จะ ตก ครับ|It's going to rain this afternoon.
ยิม ปิด สาม ทุ่ม ครับ|The gym closes at 9 pm.
วันศุกร์ นี้ มี คอนเสิร์ต ครับ|There's a concert this Friday.
ผม มา ที่นี่ ทุก อาทิตย์ ครับ|I come here every week.
อยู่ เฉยๆ ครับ|I'm just doing nothing.
ไซส์ นี้ พอดี ครับ|This size fits.
โรงแรม นี้ ใหญ่ มาก ครับ|This hotel is very big.
ชอบ สี อะไร ครับ|Which colour do you like?
วัน อื่น ได้ ไหม ครับ|Could it be another day?
ลอง กิน ดู=and_see ครับ|Try it and see.
ผม ขอ เปลี่ยน ห้อง ครับ|I'd like to change rooms.
อยู่ แค่ สอง วัน ครับ|I'm staying only two days.
ถุง นี้ ฟรี ไหม ครับ|Is this bag free?
สแกน ตรงนี้ ครับ|Scan here.
ผม มี แต่=only แบงก์ พัน=thousand ครับ|I only have thousand-baht notes.
ไม่ มี เงิน ย่อย ครับ|I have no small change.
ใบเสร็จ หาย ครับ|The receipt is lost.
นี่ เงินทอน ครับ|Here's your change.
คน ครบ แล้ว ครับ|Everyone is here.
แลกเงิน ที่=at ธนาคาร ได้ ไหม ครับ|Can I change money at the bank?
เรท นี้ ดี ไหม ครับ|Is this rate good?
ไม่ มี ค่าธรรมเนียม ครับ|There's no fee.
โอน เข้า=into บัญชี นี้ ครับ|Transfer it to this account.
มัดจำ แพง ไป=too_much ครับ|The deposit is too high.
ค่าไฟ แพง กว่า ค่าน้ำ ครับ|Electricity costs more than water.
หน่วย ละ แปด บาท ครับ|Eight baht per unit.
ห้อง ผม=my อยู่ ชั้น สิบ ครับ|My room is on the tenth floor.
แถว นี้ มี ร้านขายยา ไหม ครับ|Is there a pharmacy around here?
รถไฟฟ้า เร็ว กว่า รถเมล์ ครับ|The skytrain is faster than the bus.
เซ็น สัญญา แล้ว ครับ|I've signed the contract.
เข้าอยู่ วันจันทร์ ได้ ไหม ครับ|Can I move in on Monday?
ผม ซักผ้า ทุก วันอาทิตย์ ครับ|I do laundry every Sunday.
มะม่วง สอง กิโล ครับ|Two kilos of mangoes, please.
แม่บ้าน ทำความสะอาด วัน นี้ ครับ|The cleaner is cleaning today.
ผ้าเช็ดตัว อยู่ บน เตียง ครับ|The towel is on the bed.
เพิ่ม น้ำแข็ง หน่อย ครับ|A little more ice, please.
เปิด=turn_on พัดลม ได้ ไหม ครับ|Can I turn on the fan?
เหงื่อ ไหล เลย ครับ|I'm dripping with sweat.
ช่าง จะ มา กี่ โมง ครับ|What time will the repair person come?
ซ่อม แอร์ เท่าไร ครับ|How much to repair the air conditioner?
อย่า ทิ้ง นะ ครับ|Don't throw it away.
ขยะ เยอะ มาก ครับ|There's a lot of rubbish.
ผม โดน ยุง กัด ครับ|A mosquito bit me.
ฮัลโหล _ ใคร พูด ครับ|Hello, who's speaking?
ถือสาย แป๊บ=a_moment นะ ครับ|Hold on a second.
ส่ง ที่อยู่ ทาง=by ไลน์ ครับ|Send the address on LINE.
ผม เปลี่ยน เบอร์ แล้ว ครับ|I've changed my number.
ซิม นี้ ใช้ ได้ กี่ วัน ครับ|How many days does this SIM work?
เวลา จำกัด ครับ|Time is limited.
รถไฟ มา ช้า ครับ|The train is late.
สัญญาณ ไม่ ดี ครับ|The signal is bad.
ชาร์จ รถ ที่ไหน ครับ|Where can I charge the car?
แบต จะ หมด แล้ว ครับ|My battery is almost empty.
รูป นี้ สวย มาก ครับ|This picture is beautiful.
ลง=get_off ตรงไหน ดี ครับ|Where should I get off?
ลูก มี ไข้ ครับ|My child has a fever.
ยา แก้=for หวัด มี ไหม ครับ|Do you have medicine for a cold?
ผม หา กุญแจ ไม่ เจอ=find ครับ|I can't find my key.
ผม เจ็บ หลัง ครับ|My back hurts.
อากาศ ดีขึ้น แล้ว ครับ|The weather is better now.
รถพยาบาล มา แล้ว ครับ|The ambulance is here.
ผม จะ ไป หา ตำรวจ ครับ|I'll go to the police.
ผม เกิด=be_born ที่=in ยุโรป ครับ|I was born in Europe.
ขึ้น=get_on รถ ได้ แล้ว ครับ|You can get in the car now.
ระวัง ขโมย นะ ครับ|Watch out for thieves.
หมา ตัว=(counts_animals) นี้ น่ารัก ครับ|This dog is cute.
ประกัน จ่าย ไหม ครับ|Does the insurance pay?
ผม จะ ติดต่อ คุณ พรุ่งนี้ ครับ|I'll contact you tomorrow.
สถานทูต เปิด วัน ไหน=which ครับ|Which days is the embassy open?
ผม เพิ่ง มา ถึง ครับ|I've just arrived.
หนัง เริ่ม กี่ โมง ครับ|What time does the film start?
ค่าเรียน รวม นวม ไหม ครับ|Does the course fee include gloves?
ผม ยืม ร่ม หน่อย ได้ ไหม ครับ|Can I borrow an umbrella?
ผม เจ็บ มือ ครับ|My hand hurts.
เตะ แรง มาก ครับ|That's a very hard kick!
ผม หายใจ ไม่ ออก=out ครับ|I can't breathe.
น้ำ ลึกๆ อันตราย ครับ|Deep water is dangerous.
ศอก กับ เข่า แรง มาก ครับ|Elbows and knees are very powerful.
พัก กี่ คืน ครับ|How many nights are you staying?
สวย จัง ครับ|So beautiful!
แดด ร้อน มาก ครับ|The sun is very hot.
อย่า ลืม พาสปอร์ต นะ ครับ|Don't forget your passport.
น้ำท่วม ถนน ครับ|The road is flooded.
ฝุ่น ใน ห้อง เยอะ ครับ|There's a lot of dust in the room.
ผม ไม่ หนาว ครับ|I'm not cold.
พรุ่งนี้ เป็น วันหยุด ครับ|Tomorrow is a holiday.
จอง โต๊ะ ได้ ไหม ครับ|Can I book a table?
อาหารเช้า กี่ โมง ครับ|What time is breakfast?
พรุ่งนี้ ผม จะ เช็คเอาท์ ครับ|I'm checking out tomorrow.
ฝาก กุญแจ ไว้ ที่นี่ ครับ|I'll leave the key here.
ไป เกาะ ต้อง ไป เรือ ครับ|You have to take a boat to the island.
ผม ว่ายน้ำ ไม่ เป็น=know_how ครับ|I can't swim.
ดำน้ำ สนุก มาก ครับ|Diving is great fun.
ผม รู้สึก ดี ครับ|I feel good.
ดีใจ ที่ ได้=got_to เจอ คุณ ครับ|I'm glad to meet you.
ผม กลัว หมา ครับ|I'm afraid of dogs.
แม่ ห่วง ผม ครับ|My mother worries about me.
ผม คิดถึง คุณ ครับ|I miss you.
ทำไม เครียด ครับ|Why are you stressed?
พูด เรื่อง อะไร ครับ|What are you talking about?
ดื่ม กาแฟ เพราะ ง่วง ครับ|I'm drinking coffee because I'm sleepy.
คน ไทย ใจดี ครับ|Thai people are kind.
อย่า เสียใจ เลย ครับ|Don't be sad.
ครอบครัว คุณ มี กี่ คน ครับ|How many people are in your family?
แฟน ผม=my ชอบ แมว ครับ|My girlfriend likes cats.
น้อง ห้า ขวบ ครับ|The little one is five.
คืนนี้ ไป เที่ยว ไหม ครับ|Are you going out tonight?
ทำ ยังไง ครับ|How do you do it?
บาร์ นี้ มี ดนตรีสด ทุก คืน ครับ|This bar has live music every night.
คุณ ชอบ วงดนตรี อะไร ครับ|Which band do you like?
ดื่ม น้ำ เยอะๆ นะ ครับ|Drink plenty of water.
คืนนี้ หัวหน้า เลี้ยง ครับ|The boss is paying tonight.
ผม ทำ เอง ครับ|I made it myself.
ถาม ตำรวจ ก็ได้ ครับ|You can ask the police.
วันนี้ ผม ยุ่ง _ มี ประชุม ครับ|I'm busy today, I have a meeting.
เครื่องจักร นี้ ใหม่ ครับ|This machine is new.
ขอ อีเมล หน่อย ได้ ไหม ครับ|Can I have your email?
สมัครงาน ที่ไหน ดี ครับ|Where is a good place to apply for a job?
ไม่ มี ประสบการณ์ ก็ได้ ครับ|No experience is fine too.
หนัง เลิก กี่ โมง ครับ|What time does the film end?
ปีใหม่ นี้ ไป ไหน ครับ|Where are you going this New Year?
วันนี้ วันเกิด ผม=my ครับ|Today is my birthday.
สงกรานต์ สนุก มาก ครับ|Songkran is great fun.
ผม อยาก ซื้อ ของขวัญ ให้=for แม่ ครับ|I want to buy a present for my mother.
อยู่ ที่นี่ มี ความสุข ครับ|I'm happy living here.
คน ไทย ไหว้ ยังไง ครับ|How do Thais do the wai?
พระ อยู่ ใน วัด ครับ|The monk is in the temple.
ถอด หมวกกันน็อก ก่อน ครับ|Take off your helmet first.
รองเท้า คู่=(counts_pairs) นี้ เท่าไร ครับ|How much is this pair of shoes?
ที่=in วัด ห้าม ใส่=wear ขาสั้น ครับ|Shorts are not allowed in the temple.
ขอ ดู กางเกง สีดำ ครับ|May I see the black trousers?
บัตรคิว ผม=my หาย ครับ|I've lost my queue ticket.
ต่อวีซ่า ใช้ เวลา นาน ไหม ครับ|Does extending a visa take long?
รายงานตัว วัน ไหน=which ครับ|Which day do I report?
กรอก นามสกุล ตรงนี้ ครับ|Fill in your surname here.
ขอ แบบฟอร์ม หน่อย ครับ|A form, please.
ที่อยู่ นี้ ใช่ ไหม ครับ|Is this address right?
ถ่าย=photograph ให้ หน่อย ครับ|Take one for me, please.
พาสปอร์ต หมดอายุ แล้ว ครับ|The passport has expired.
ผม มี วีซ่า แล้ว ครับ|I already have a visa.
ผม คิดว่า ใช่ ครับ|I think so.
ร้อน จริง ครับ|It really is hot.
แบบนั้น ก็ได้ ครับ|That way is fine too.
มัน แพง ไป=too_much ครับ|It's too expensive.
ไป รถไฟฟ้า ดีกว่า ครับ|It's better to take the skytrain.
พรุ่งนี้ อาจจะ ฝน ตก ครับ|It might rain tomorrow.
แน่ใจ ไหม ครับ|Are you sure?
ราคา แล้วแต่ ไซส์ ครับ|The price depends on the size.
ผม ชอบ เหมือน กัน ครับ|I like it too.
เชียงใหม่ หนาว ไหม ครับ|Is Chiang Mai cold?
เขา ชอบ เล่า เรื่อง ตลก ครับ|He likes telling funny stories.
ผม ชอบ ฟัง เพลง ไทย ครับ|I like listening to Thai songs.
เมื่อวาน ร้อน มาก ครับ|It was very hot yesterday.
ผม กิน ข้าว แล้วก็ ไป ยิม ครับ|I ate and then went to the gym.
หลังจาก นี้ ไป ไหน ครับ|Where are you going after this?
ตอนแรก ผม ไม่ ชอบ เผ็ด ครับ|At first I didn't like spicy food.
สุดท้าย เรา ก็ แต่งงาน กัน ครับ|In the end we got married.
มี สอง อย่าง ครับ|There are two kinds.
โอเค ไหม ครับ|Is that okay?
คุณ รู้จัก เขา ไหม ครับ|Do you know him?
คุณ เข้าใจ ไหม ครับ|Do you understand?
ที่นี่ นักท่องเที่ยว เยอะ ครับ|There are a lot of tourists here.
ผม ขอ ไป ห้องน้ำ ครับ|I need to go to the toilet.
ข้าว เปล่า หนึ่ง จาน ครับ|One plain rice, please.
มี เมนู ภาษาอังกฤษ ไหม ครับ|Do you have an English menu?
หิว ไหม ครับ|Are you hungry?
ใส่ น้ำตาล นิดหน่อย ครับ|A little sugar, please.
น้ำ เย็น สอง แก้ว ครับ|Two glasses of cold water, please.
อิ่ม ไหม ครับ|Are you full?
จอด ข้างหน้า ครับ|Stop up ahead.
โรงพยาบาล ไกล มาก ครับ|The hospital is very far.
เรา เดิน ไป ทะเล กัน ครับ|Let's walk to the sea.
ผม ลืม รหัส ครับ|I forgot the password.
ไม่ ใส่ ผักชี ครับ|No coriander, please.
เหนื่อย ไหม ครับ|Are you tired?
เตียง นี้ สบาย มาก ครับ|This bed is very comfortable.
ผม ปวดหัว มา สอง วัน แล้ว ครับ|I've had a headache for two days.
ใน นี้ มี ถั่ว ไหม ครับ|Are there nuts in this?
ผม กำลัง ไป ครับ|I'm on my way.
คำ นี้ พูด ยังไง ครับ|How do you say this word?
อัน นี้ แปลว่า ไม่ ใช่ ไหม ครับ|This means “no”, right?
ไม่ ยาก แต่ ใช้ เวลา ครับ|It's not hard, but it takes time.
ลอง อีก ที ครับ|Try once more.
จ่าย เงินสด ได้ ไหม ครับ|Can I pay in cash?
เอทีเอ็ม เสีย ครับ|The ATM is broken.
สุดสัปดาห์ ผม ไป ตลาดนัด ครับ|At weekends I go to the market.
เรา เรียน ด้วยกัน ครับ|We study together.
ขอ ให้ โชคดี นะ ครับ|I wish you good luck.`;
/* Basic vocabulary (thai.html#words). [id, name, note, lines, verbs?]. Same line format as the topics: the words make
   the list and can be practised, the sentences are examples that show when a word is tapped */
const BASICS=[
['bpeople','I, you, he, they','These words never change: kháo is both “he” and “him”. Put khǎwng in front for “my, his”: khǎwng phǒm is “mine”.',`
ผม
ฉัน|chǎn|I, me (woman)
คุณ
เขา
เธอ|thoe|she, her
เรา
พวกเขา|phûak-kháo|they, them
มัน
ทุกคน|thúk-khon|everyone
ตัวเอง|dtua-eeng|oneself
ของ
~ดูแล|duu-lae|to take care of
~เห็น|hěn|to see
~คุย|khui|to talk, chat
~อาบน้ำ|àap-náam|to shower
ฉัน รัก คุณ ค่ะ|I love you. (a woman speaking)
เธอ สวย มาก ครับ|She is very beautiful.
ผม เห็น เขา ทุก วัน ครับ|I see him every day.
พวกเขา มา จาก ยุโรป ครับ|They come from Europe.
ผม เจอ พวกเขา เมื่อวาน ครับ|I met them yesterday.
เขา โทร หา ผม ครับ|He called me.
ทุกคน มา แล้ว ครับ|Everyone is here.
ดูแล ตัวเอง นะ ครับ|Take care of yourself.
รถ คัน นี้ ของ ผม ครับ|This car is mine.`],
['bask','Question words','Most question words go at the end, where the answer would be: “you go where?”',`
ใคร
อะไร
ที่ไหน
เมื่อไร
ทำไม
ยังไง
เท่าไร
กี่
อันไหน|an-nǎi|which one
ไหม
หรือเปล่า
เอา อันไหน ครับ|Which one would you like?
คุณ จะ มา เมื่อไร ครับ|When will you come?
ทำไม ไม่ ไป ครับ|Why aren't you going?`],
['bjoin','With, and, but, because','gàp joins people and things; láe is the “and” of writing and careful speech.',`
กับ
และ|láe|and
แต่
หรือ
เพราะ
ถ้า
เพื่อ|phûea|in order to, for
โดยไม่|dooi-mâi|without (doing)
ด้วย
เหมือน
ผม ไป กับ เพื่อน ครับ|I'm going with a friend.
มา กับ ผม ไหม ครับ|Are you coming with me?
ผม ชอบ อาหารไทย และ มวยไทย ครับ|I like Thai food and Muay Thai.
ผม เรียน ภาษาไทย เพื่อ คุย กับ คน ไทย ครับ|I'm learning Thai to talk with Thai people.
เขา ไป โดยไม่ บอก ผม ครับ|He left without telling me.`],
['bwhen','Before, after, when','Time words usually open the sentence. láeo at the end means it has already happened.',`
ก่อน
หลังจาก
ตอน|dtawn|when, at the time of
เมื่อ|mûea|when (in the past)
แล้ว
ยัง
ตอนนี้
วันนี้
พรุ่งนี้
เมื่อวาน
เดี๋ยว|dǐao|in a moment
ตั้งแต่|dtâng-dtàe|since, from
จนถึง|jon-thǔeng|until
เสมอ|sà-mǒe|always
บ่อย|bàwy|often
บางครั้ง|baang-khráng|sometimes
เคย
ผม กิน ข้าว ก่อน ไป ยิม ครับ|I eat before going to the gym.
หลังจาก ซ้อม ผม อาบน้ำ ครับ|After training I take a shower.
ตอน ผม มา ถึง _ ฝน ตก ครับ|It was raining when I arrived.
เมื่อ ผม เป็น เด็ก _ ผม ชอบ ว่ายน้ำ ครับ|When I was a child, I liked swimming.
เดี๋ยว มา ครับ|I'll be right back.
เปิด ตั้งแต่ เก้า โมง จนถึง สอง ทุ่ม ครับ|Open from nine until eight in the evening.
เขา มา สาย เสมอ ครับ|He always comes late.
ผม มา ที่นี่ บ่อย ครับ|I come here often.
บางครั้ง ผม กิน เผ็ด ครับ|Sometimes I eat spicy food.`],
['bplace','Here, there, in, on','The place word goes before the noun, as in English: nai hâwng is “in the room”.',`
ที่นี่
ที่นั่น|thîi-nân|there
นี้
นั้น|nán|that
ใน
บน
ใต้|dtâi|under
ข้างใน|khâang-nai|inside
ข้างนอก|khâang-nâwk|outside
ข้างหน้า
ข้างหลัง
ข้างๆ
ระหว่าง|rá-wàang|between
จาก
ถึง
ใกล้
ไกล
ห้องน้ำ อยู่ ที่นั่น ครับ|The toilet is over there.
เอา อัน นั้น ครับ|I'll take that one.
โทรศัพท์ อยู่ บน โต๊ะ ครับ|The phone is on the table.
กระเป๋า อยู่ ใต้ เตียง ครับ|The bag is under the bed.
ข้างใน มี แอร์ ครับ|There's air conditioning inside.
รอ ข้างนอก นะ ครับ|Wait outside, okay?
ธนาคาร อยู่ ระหว่าง โรงแรม กับ ตลาด ครับ|The bank is between the hotel and the market.
หมา อยู่ ข้างหลัง คุณ ครับ|The dog is behind you.`],
['blittle','Yes, no, very, only','There is no single word for “yes”: repeat the verb of the question, or say châi when something is correct.',`
ใช่
ไม่
ได้
มาก
น้อย
เกินไป|goen-bpai|too much
เท่านั้น|thâo-nán|only
แค่
อีก
ทุก
บ้าง
อาจจะ
จะ
กำลัง
อย่า
นะ
อัน นี้ แพง เกินไป ครับ|This one is too expensive.
ผม มี ห้า ร้อย บาท เท่านั้น ครับ|I only have five hundred baht.`],
['bwow','Wow, oops, oh','Small exclamations make you sound natural. Add khráp after them with people you do not know well.',`
โอ้โห|ôo-hǒo|wow
อุ๊ย|úi|oops, ouch
อ๋อ|ǎaw|oh, I see
เอ๊ะ|é|huh? (surprised)
จริงเหรอ|jing-rǒe|really?
โอเค
โอ้โห _ อร่อย มาก ครับ|Wow, this is delicious!
อุ๊ย _ ขอโทษ ครับ|Oops, sorry!
อ๋อ _ เข้าใจ แล้ว ครับ|Oh, now I understand.
เอ๊ะ _ กุญแจ อยู่ ไหน|Huh, where's the key?
จริงเหรอ ครับ _ ดีใจ ด้วย นะ ครับ|Really? I'm happy for you!`],
['hhouse','The house','To ask if a place has something, say mii … mái: mii rá-biang mái, “is there a balcony?”',`
บ้าน
ประตู|bprà-dtuu|door
หน้าต่าง|nâa-dtàang|window
ห้อง
ห้องนอน
ห้องครัว
ห้องนั่งเล่น|hâwng-nâng-lên|living room
ห้องน้ำ
ผนัง|phà-nǎng|wall
พื้น|phúuen|floor
เพดาน|phee-daan|ceiling
หลังคา|lǎng-khaa|roof
บันได|ban-dai|stairs, ladder
ระเบียง|rá-biang|balcony
สวน|sǔan|garden
รั้ว|rúa|fence
ที่จอดรถ|thîi-jàwt-rót|parking space
กุญแจ
~ล็อก|láwk|to lock
~เปียก|bpìak|wet
~สูง|sǔung|high, tall
~สีแดง|sǐi-daeng|red
ตอนนี้ ผม อยู่ บ้าน ครับ|I'm at home now.
ปิด ประตู ด้วย ครับ|Please close the door.
ล็อก ประตู หรือ ยัง ครับ|Have you locked the door yet?
ขอ เปิด หน้าต่าง หน่อย ครับ|May I open the window?
ห้องครัว อยู่ ข้างๆ ห้องนั่งเล่น ครับ|The kitchen is next to the living room.
ผนัง สีขาว สวย ดี ครับ|White walls look nice.
ระวัง พื้น เปียก ครับ|Careful, the floor is wet.
เพดาน สูง มาก ครับ|The ceiling is very high.
หลังคา บ้าน สีแดง ครับ|The roof of the house is red.
บันได อยู่ ทาง ซ้าย ครับ|The stairs are on the left.
ห้อง มี ระเบียง ไหม ครับ|Does the room have a balcony?
สวน ของ บ้าน นี้ สวย ครับ|The garden of this house is beautiful.
หมา อยู่ หลัง=behind รั้ว ครับ|The dog is behind the fence.
มี ที่จอดรถ ไหม ครับ|Is there a parking space?`],
['hfurn','Furniture and bedroom','Tables and chairs are counted with dtua, the same word as for animals: gâo-îi sǎwng dtua, “two chairs”.',`
เตียง
ที่นอน|thîi-nawn|mattress
หมอน
ผ้าห่ม|phâa-hòm|blanket
ผ้าปูที่นอน|phâa-bpuu-thîi-nawn|bed sheet
โต๊ะ
เก้าอี้|gâo-îi|chair
โซฟา|soo-faa|sofa
ตู้เสื้อผ้า|dtûu-sûea-phâa|wardrobe
ลิ้นชัก|lín-chák|drawer
ชั้นวางของ|chán-waang-khǎwng|shelf
กระจก|grà-jòk|mirror
โคมไฟ|khoom-fai|lamp
ผ้าม่าน|phâa-mâan|curtain
พรม|phrom|carpet
นาฬิกา|naa-lí-gaa|clock, watch
พัดลม
แอร์
~นุ่ม|nûm|soft
~นอน|nawn|to sleep, lie down
~แข็ง|khǎeng|hard
~ผืน|phǔuen|(counts cloths)
เตียง นี้ นุ่ม มาก ครับ|This bed is very soft.
ที่นอน แข็ง ไป=too ครับ|The mattress is too hard.
ขอ หมอน อีก ใบ=(counts_pillows) ครับ|One more pillow, please.
ขอ ผ้าห่ม อีก ผืน ครับ|One more blanket, please.
ช่วย เปลี่ยน ผ้าปูที่นอน หน่อย ครับ|Please change the bed sheets.
โต๊ะ ตัว=(counts_furniture) นี้ เท่าไร ครับ|How much is this table?
เก้าอี้ ตัว=(counts_furniture) นี้ ว่าง ไหม ครับ|Is this chair free?
เขา นอน บน โซฟา ครับ|He is lying on the sofa.
เสื้อ อยู่ ใน ตู้เสื้อผ้า ครับ|The shirt is in the wardrobe.
กุญแจ อยู่ ใน ลิ้นชัก ครับ|The key is in the drawer.
แก้ว อยู่ บน ชั้นวางของ ครับ|The glass is on the shelf.
ห้องน้ำ ไม่ มี กระจก ครับ|The bathroom has no mirror.
ช่วย เปิด=turn_on โคมไฟ หน่อย ครับ|Please turn on the lamp.
ผม ปิด ผ้าม่าน ก่อน นอน ครับ|I close the curtains before going to bed.
พรม สีแดง สวย มาก ครับ|The red carpet is very beautiful.
นาฬิกา เสีย ครับ|The clock is broken.
ห้อง นี้ มี พัดลม ครับ|This room has a fan.`],
['hkitch','Kitchen and utensils','Thais eat with a spoon in the right hand and a fork in the left. Chopsticks are mostly for noodles.',`
ช้อน
ส้อม
มีด|mîit|knife
ตะเกียบ
จาน
ชาม|chaam|bowl
ถ้วย|thûai|cup
แก้ว
ขวด
หม้อ|mâw|pot
กระทะ|grà-thá|pan, wok
กาน้ำ|gaa-náam|kettle
เขียง|khǐang|chopping board
ที่เปิดขวด|thîi-bpòet-khùat|bottle opener
เตา|dtao|stove
ตู้เย็น|dtûu-yen|fridge
หม้อหุงข้าว|mâw-hǔng-khâao|rice cooker
ไมโครเวฟ|mai-khroo-wêep|microwave
~คม|khom|sharp
~แตก|dtàek|broken (glass, plates)
~หั่น|hàn|to slice
~ล้าง|láang|to wash
มีด นี้ คม มาก ครับ|This knife is very sharp.
ขอ ชาม อีก ใบ=(counts_bowls) ครับ|One more bowl, please.
ขอ กาแฟ หนึ่ง ถ้วย ครับ|One cup of coffee, please.
จาน แตก แล้ว ครับ|The plate is broken.
หม้อ ร้อน มาก ครับ|The pot is very hot.
ช่วย ล้าง กระทะ ด้วย ครับ|Please wash the pan too.
กาน้ำ อยู่ ที่ไหน ครับ|Where is the kettle?
ผม หั่น ผัก บน เขียง ครับ|I slice the vegetables on the chopping board.
มี ที่เปิดขวด ไหม ครับ|Do you have a bottle opener?
ปิด=turn_off เตา หรือ ยัง ครับ|Have you turned off the stove yet?
เบียร์ อยู่ ใน ตู้เย็น ครับ|The beer is in the fridge.
หม้อหุงข้าว นี้ ใช้ ยังไง ครับ|How do you use this rice cooker?
ใส่ ใน ไมโครเวฟ สอง นาที ครับ|Put it in the microwave for two minutes.`],
['hbath','Bathroom and cleaning','If something runs out, name it and add mòt láeo: sà-bùu mòt láeo, “the soap has run out”.',`
สบู่|sà-bùu|soap
แชมพู|chaem-phuu|shampoo
แปรงสีฟัน|bpraeng-sǐi-fan|toothbrush
ยาสีฟัน|yaa-sǐi-fan|toothpaste
ผ้าเช็ดตัว
ทิชชู่|thít-chûu|tissue, toilet paper
หวี|wǐi|comb
ฝักบัว|fàk-bua|shower head
ก๊อกน้ำ|gáwk-náam|tap
ไม้กวาด|máai-gwàat|broom
ถังขยะ|thǎng-khà-yà|bin
เครื่องซักผ้า|khrûeang-sák-phâa|washing machine
~สะอาด|sà-àat|clean
สบู่ หมด แล้ว ครับ|The soap has run out.
ผม อยาก ซื้อ แชมพู ครับ|I'd like to buy shampoo.
ผม ลืม แปรงสีฟัน ครับ|I forgot my toothbrush.
ยาสีฟัน อยู่ ที่ไหน ครับ|Where is the toothpaste?
ขอ ผ้าเช็ดตัว สะอาด ครับ|A clean towel, please.
ขอ ทิชชู่ หน่อย ครับ|Some tissue, please.
หวี นี้ ของ ใคร ครับ|Whose comb is this?
ฝักบัว ไม่ มี น้ำ ร้อน ครับ|The shower has no hot water.
ช่วย ปิด=turn_off ก๊อกน้ำ ด้วย ครับ|Please turn off the tap too.
ไม้กวาด อยู่ หลัง=behind ประตู ครับ|The broom is behind the door.
ทิ้ง ขยะ ใน ถังขยะ ครับ|Throw the rubbish in the bin.
เครื่องซักผ้า เสีย ครับ|The washing machine is broken.`],
['hthings','Things you use every day','No plural: nǎng-sǔue is “book” and “books”. To count, add the number and a counting word: nǎng-sǔue sǎwng lêm, “two books”.',`
โทรศัพท์
มือถือ|muue-thǔue|mobile phone
สายชาร์จ
คอมพิวเตอร์|khawm-phíu-dtôe|computer
ทีวี|thii-wii|TV
รีโมต|rii-mòot|remote control
ปลั๊กไฟ|bplák-fai|socket, plug
ไฟ|fai|light, fire
กระเป๋า
กระเป๋าสตางค์|grà-bpǎo-sà-dtaang|wallet
ถุง
กล่อง|glàwng|box
ร่ม
แว่นตา|wâen-dtaa|glasses
หนังสือ|nǎng-sǔue|book
ปากกา|bpàak-gaa|pen
กระดาษ|grà-dàat|paper
กรรไกร|gan-grai|scissors
~เล่ม|lêm|(counts books)
~แผ่น|phàen|sheet
มือถือ ของ ผม แบต หมด ครับ|My phone's battery is dead.
คอมพิวเตอร์ ของ ผม เสีย ครับ|My computer is broken.
เขา ดู ทีวี ทุก วัน ครับ|He watches TV every day.
รีโมต อยู่ ใต้ โซฟา ครับ|The remote control is under the sofa.
ปลั๊กไฟ อยู่ ตรงไหน ครับ|Where is the socket?
ช่วย ปิด=turn_off ไฟ ด้วย ครับ|Please turn off the light.
กระเป๋าสตางค์ ของ ผม หาย ครับ|My wallet is missing.
ใส่ ใน กล่อง นี้ ครับ|Put it in this box.
อย่า ลืม ร่ม นะ ครับ|Don't forget the umbrella.
แว่นตา อยู่ บน โต๊ะ ครับ|The glasses are on the table.
หนังสือ เล่ม นี้ สนุก ครับ|This book is fun.
ขอ ยืม ปากกา หน่อย ครับ|May I borrow a pen?
ขอ กระดาษ หนึ่ง แผ่น ครับ|One sheet of paper, please.
มี กรรไกร ไหม ครับ|Do you have scissors?`],
['hstreet','Car, street and town','In everyday speech rót alone means “car”. Cars, motorbikes and bicycles are all counted with khan.',`
รถ
รถยนต์|rót-yon|car
มอเตอร์ไซค์
จักรยาน|jàk-grà-yaan|bicycle
รถเมล์
รถบรรทุก|rót-ban-thúk|truck
ยางรถ|yaang-rót|tyre
ถนน
ป้าย|bpâai|sign
ไฟแดง
ปั๊มน้ำมัน|bpám-nám-man|petrol station
ตึก|dtùek|building
ร้าน|ráan|shop
ต้นไม้|dtôn-máai|tree
~ขี่|khìi|to ride
~แบน|baen|flat
รถยนต์ คัน นี้ ใหม่ ครับ|This car is new.
ผม ขี่ จักรยาน ไป ทำงาน ครับ|I ride a bicycle to work.
ระวัง รถบรรทุก ครับ|Watch out for the truck.
ยางรถ แบน ครับ|The tyre is flat.
ป้าย นี้ แปลว่า อะไร ครับ|What does this sign mean?
ปั๊มน้ำมัน อยู่ ไกล ไหม ครับ|Is the petrol station far?
ตึก นี้ มี ลิฟต์ ไหม ครับ|Does this building have a lift?
ร้าน เปิด กี่ โมง ครับ|What time does the shop open?
จอด ใต้ ต้นไม้ ได้ ไหม ครับ|Can I park under the tree?`],
['vbe','Verbs: be, have, go, do','Thai verbs never change: bpai is go, goes, went and gone. Time words do the rest.',`
เป็น
อยู่
มี
ทำ
ไป
มา
กลับ
ให้
เอา
ใช้
ต้อง
อยาก
ได้รับ|dâai-ráp|to get, receive
ผม ได้รับ ข้อความ แล้ว ครับ|I got the message.
ผม ต้อง ไป แล้ว ครับ|I have to go now.`,1],
['vsee','Verbs: see, hear, say, think','duu is to look on purpose, hěn is to see. The same pair for ears: fang is listen, dâi-yin is hear.',`
เห็น|hěn|to see
ดู
ฟัง
ได้ยิน|dâi-yin|to hear
อ่าน|àan|to read
เขียน
พูด
คุย|khui|to talk, chat
บอก
ถาม
ตอบ|dtàwp|to answer
แปล|bplae|to translate
รู้|rúu|to know (a fact)
รู้จัก
เข้าใจ
คิด
จำ|jam|to remember
ลืม
เชื่อ|chûea|to believe
หวัง|wǎng|to hope
ตัดสินใจ|dtàt-sǐn-jai|to decide
ชอบ
รัก
คุณ เห็น กุญแจ ผม=my ไหม ครับ|Do you see my key?
ผม ไม่ ได้ยิน ครับ|I can't hear.
ผม ฟัง เพลง ตอนเย็น ครับ|I listen to music in the evening.
ผม อ่าน ภาษาไทย ไม่ ได้ ครับ|I can't read Thai.
เรา คุย กัน ทุก วัน ครับ|We talk every day.
เขา ไม่ ตอบ ครับ|He doesn't answer.
แปล ให้ หน่อย ได้ ไหม ครับ|Can you translate for me?
ผม ไม่ รู้ ครับ|I don't know.
ผม จำ ชื่อ เขา ไม่ ได้ ครับ|I can't remember his name.
ผม เชื่อ คุณ ครับ|I believe you.
ผม หวัง ว่า=that จะ เจอ คุณ อีก ครับ|I hope to see you again.
ผม ยัง ไม่ ได้ ตัดสินใจ ครับ|I haven't decided yet.`,1],
['vday','Verbs: eat, sleep, daily life','Verbs can stand in a row with nothing between them: bpai gin khâao, “go eat rice”.',`
กิน
ดื่ม
ทำอาหาร|tham-aa-hǎan|to cook
นอน|nawn|to sleep, lie down
ตื่น|dtùuen|to wake up
อาบน้ำ|àap-náam|to shower
ล้าง|láang|to wash
ใส่
ถอด
นั่ง
ยืน|yuuen|to stand
เดิน
วิ่ง|wîng|to run
ขับ
เข้า
ออก
ขึ้น
ลง
เปิด
ปิด
ยิ้ม|yím|to smile
หัวเราะ|hǔa-ráw|to laugh
ร้องไห้|ráwng-hâi|to cry
ร้องเพลง|ráwng-phleeng|to sing
ผม ทำอาหาร เอง ครับ|I cook for myself.
เมื่อวาน ผม นอน น้อย ครับ|I didn't sleep much yesterday.
ผม ตื่น หก โมง เช้า ครับ|I wake up at six in the morning.
ผม อาบน้ำ ก่อน นอน ครับ|I shower before going to bed.
ล้าง มือ ก่อน กิน ข้าว ครับ|Wash your hands before eating.
ยืน ตรงนี้ ครับ|Stand here.
ผม วิ่ง ทุก เช้า ครับ|I run every morning.
คน ไทย ยิ้ม บ่อย ครับ|Thai people smile a lot.
เขา หัวเราะ เสมอ ครับ|He is always laughing.
อย่า ร้องไห้ นะ ครับ|Don't cry.
เธอ ร้องเพลง เพราะ=beautifully มาก ครับ|She sings very beautifully.`,1],
['vdo','Verbs: meet, buy, help, start','To ask for any of these politely: chûai + verb + nàwy, “please …”.',`
เจอ
พบ|phóp|to meet (formal)
หา
รอ
ช่วย
ดูแล
พา|phaa|to take (someone)
ซื้อ
ขาย|khǎai|to sell
จ่าย
ยืม
ส่ง
รับ
เลือก|lûeak|to choose
ถือ|thǔue|to hold, carry
วาง|waang|to put down
ตัด|dtàt|to cut
เริ่ม
หยุด
เรียน
สอน|sǎwn|to teach
ฝึก|fùek|to practise
ทำงาน
เล่น
ลอง
เปลี่ยน
วางแผน|waang-phǎen|to plan
ชนะ|chá-ná|to win
ตาย|dtaai|to die
ยินดี ที่ ได้=got_to พบ คุณ ครับ|Pleased to meet you.
พรุ่งนี้ เรา เจอ กัน ที่ไหน ครับ|Where shall we meet tomorrow?
พา ผม ไป โรงพยาบาล หน่อย ครับ|Please take me to the hospital.
เขา ขาย ผลไม้ ที่=at ตลาด ครับ|He sells fruit at the market.
เลือก ได้ เลย ครับ|Go ahead and choose.
ช่วย ถือ กระเป๋า หน่อย ครับ|Please hold the bag.
วาง ตรงนี้ ครับ|Put it down here.
ผม อยาก ตัด ผม=hair ครับ|I'd like a haircut.
ครู สอน ดี มาก ครับ|The teacher teaches very well.
ผม ฝึก พูด ทุก วัน ครับ|I practise speaking every day.
เรา วางแผน ไป เที่ยว ครับ|We're planning a trip.
วันนี้ เรา ชนะ ครับ|We won today.
หมา ของ เขา ตาย แล้ว ครับ|His dog has died.`,1]
];
/* Course words that are verbs too, for the "Verbs" filter of the search */
const MORE2=`
~สู่|sùu|to, towards
~ทั้ง|tháng|whole, all
~ปวด|bpùat|to ache
~ยาว|yaao|long
~เสาร์|sǎo|Saturday (short)
อรุณสวัสดิ์ ทุกคน ครับ|Good morning, everyone.
ฝันดี นะ ครับ|Sweet dreams.
ยินดีต้อนรับ สู่=to เมืองไทย ครับ|Welcome to Thailand.
อาชีพ ของ คุณ คือ อะไร ครับ|What is your occupation?
คุณ โสด หรือเปล่า ครับ|Are you single?
อัน ละ ยี่สิบ บาท ครับ|Twenty baht each.
ห้อง เจ็ด สี่ ศูนย์ ครับ|Room seven four zero.
สิบเอ็ด โมง ครึ่ง ครับ|Half past eleven.
รถ คัน นี้ สอง แสน บาท ครับ|This car is 200,000 baht.
ร้านอาหาร นี้ อร่อย มาก ครับ|This restaurant is very good.
ขอ ตะเกียบ หน่อย ครับ|Chopsticks, please.
คุณ กิน เนื้อ หรือ ปลา ครับ|Do you eat beef or fish?
ใส่ ไข่ ด้วย ครับ|With egg too, please.
เปรี้ยว ไป=too_much ครับ|It's too sour.
ไป ตุ๊กตุ๊ก สนุก ดี ครับ|Going by tuk-tuk is fun.
เครื่องบิน ออก กี่ โมง ครับ|What time does the plane leave?
สถานี รถไฟ อยู่ ที่ไหน ครับ|Where is the train station?
ป้ายรถเมล์ อยู่ ใกล้ สะพาน ครับ|The bus stop is near the bridge.
เลี้ยว ขวา ที่=at สี่แยก ครับ|Turn right at the crossroads.
เจอ กัน ตอน เที่ยง ครับ|See you at noon.
กลางคืน เงียบ มาก ครับ|It's very quiet at night.
ผม ซ้อม วันอังคาร กับ วันพฤหัส ครับ|I train on Tuesday and Thursday.
วันพุธ ผม ไม่ ว่าง ครับ|I'm not free on Wednesday.
วันเสาร์ ไป ทะเล กัน ไหม ครับ|Shall we go to the sea on Saturday?
ผม อยาก ซื้อ เสื้อ สีขาว ครับ|I want to buy a white shirt.
ตัว=(counts_clothes) นี้ เล็ก ไป=too_much ครับ|This one is too small.
ที่ ตลาด ถูก กว่า ครับ|It's cheaper at the market.
ผม ซื้อ ของฝาก ให้=for แม่ ครับ|I bought a souvenir for my mother.
ใกล้ นี้ มี ร้านสะดวกซื้อ ไหม ครับ|Is there a convenience store nearby?
ผม มี แต่=only เหรียญ ครับ|I only have coins.
คอนโด นี้ มี ลิฟต์ ไหม ครับ|Does this condo have a lift?
มี ห้องนอน กี่ ห้อง ครับ|How many bedrooms are there?
ห้องครัว เล็ก มาก ครับ|The kitchen is very small.
รวม เฟอร์นิเจอร์ ไหม ครับ|Is furniture included?
เจ้าของ ห้อง ใจดี ครับ|The owner of the room is kind.
รีดผ้า ให้ หน่อย ได้ ไหม ครับ|Can you iron this for me?
ขอ หมอน อีก อัน ครับ|Another pillow, please.
น้ำรั่ว ใน ห้อง ครับ|Water is leaking in the room.
ไฟดับ ทั้ง=whole ซอย ครับ|The power is out in the whole street.
แบตหมด แล้ว ครับ|The battery is empty.
ยืม สายชาร์จ ได้ ไหม ครับ|Can I borrow a charging cable?
ผม เจ็บ หัว ครับ|I hurt my head.
ผม ปวด ท้อง ครับ|I have a stomach ache.
ผม ปวด ฟัน ครับ|I have a toothache.
ผม เจ็บ แขน กับ ขา ครับ|My arm and leg hurt.
ผม ไอ มา สาม วัน แล้ว ครับ|I've been coughing for three days.
ผม ท้องเสีย ครับ|I have diarrhoea.
คลินิก เปิด กี่ โมง ครับ|What time does the clinic open?
มี อุบัติเหตุ ครับ|There's been an accident.
ไฟไหม้ ครับ _ รีบ ออก ครับ|Fire! Get out quickly!
เรื่อง นี้ ด่วน มาก ครับ|This is very urgent.
ต่อย กระสอบ อีก สาม นาที ครับ|Punch the bag for three more minutes.
ผม ลืม ผ้าพันมือ ครับ|I forgot my hand wraps.
วันนี้ ลม แรง มาก ครับ|The wind is very strong today.
เมฆ เยอะ _ ฝน จะ ตก ครับ|Lots of clouds, it's going to rain.
พายุ กำลัง มา ครับ|A storm is coming.
หน้าร้อน ร้อน กว่า หน้าฝน ครับ|The hot season is hotter than the rainy season.
หน้าหนาว อากาศ ดี มาก ครับ|The weather is lovely in the cool season.
ชายหาด นี้ สวย มาก ครับ|This beach is very beautiful.
ผม ชอบ ภูเขา กับ น้ำตก ครับ|I like mountains and waterfalls.
อย่า ลืม ครีมกันแดด นะ ครับ|Don't forget the sunscreen.
ทัวร์ นี้ เท่าไร ครับ|How much is this tour?
คุณ โกรธ ผม ไหม ครับ|Are you angry with me?
ผม เบื่อ แล้ว ครับ|I'm bored.
ผม ตื่นเต้น มาก ครับ|I'm very excited.
อยู่ คน เดียว เหงา ไหม ครับ|Is it lonely living alone?
เขา ใจร้อน มาก ครับ|He's very impatient.
พ่อ ผม=my ทำงาน ที่=at บริษัท ใหญ่ ครับ|My father works at a big company.
เขา เป็น สามี ภรรยา กัน ครับ|They are husband and wife.
ผู้ชาย คน นั้น เป็น ใคร ครับ|Who is that man?
ผู้หญิง คน นี้ เป็น เพื่อน ผม=my ครับ|This woman is my friend.
ผม เต้น ไม่ เป็น=know_how ครับ|I can't dance.
ผม เมา แล้ว ครับ|I'm drunk.
ชนแก้ว ครับ ทุกคน|Cheers, everyone!
ผม มี นัด บ่าย นี้ ครับ|I have an appointment this afternoon.
เพื่อน ชวน ผม ไป คอนเสิร์ต ครับ|A friend invited me to a concert.
เพื่อนร่วมงาน ผม=my ใจดี ครับ|My colleagues are kind.
ลูกค้า ถาม เรื่อง คุณภาพ ครับ|The customer is asking about quality.
เงินเดือน เท่าไร ครับ|How much is the salary?
พรุ่งนี้ ผม ขอ ลา ครับ|I'd like to take tomorrow off.
ลอยกระทง เป็น เทศกาล ที่ สวย มาก ครับ|Loy Krathong is a very beautiful festival.
เสาร์=Saturday นี้ มี งานแต่ง เพื่อน ครับ|A friend's wedding is this Saturday.
แม่ ไป ทำบุญ ที่=at วัด ครับ|Mother went to the temple to make merit.
ตม. _ เปิด กี่ โมง ครับ|What time does immigration open?
ถาม เจ้าหน้าที่ ได้ เลย ครับ|Just ask the officer.
ขอ สำเนา พาสปอร์ต ด้วย ครับ|A copy of the passport too, please.
ลายเซ็น อยู่ ตรงไหน ครับ|Where does the signature go?
คิว ยาว มาก ครับ|The queue is very long.
แน่นอน ครับ _ ไม่ มี ปัญหา|Of course, no problem.
เรื่อง นี้ สำคัญ มาก ครับ|This is very important.
คำ นี้ ง่าย ครับ|This word is easy.
แปลก แต่ น่าสนใจ ครับ|Strange but interesting.
เมื่อก่อน ผม ไม่ กิน เผ็ด ครับ|I didn't use to eat spicy food.
ตอนนั้น ผม อยู่ ยุโรป ครับ|At that time I was in Europe.
ฝน ตก _ เพราะฉะนั้น ผม ไม่ ไป ครับ|It's raining, so I'm not going.
เขา มา ทันที ครับ|He came immediately.`;
const VERBS='เชิญ แต่งงาน สั่ง แนะนำ กลับบ้าน กลับรถ โอน แลกเงิน สแกน ซักผ้า รีดผ้า ทำความสะอาด ซ่อม โทร เจ็บ ไอ ระวัง ขโมย หาย ซ้อม ต่อย เตะ พัก ว่ายน้ำ ดำน้ำ จอง กลัว คิดถึง เต้น ชวน สมัครงาน ไหว้ ทำบุญ ต่อวีซ่า หมดอายุ รายงานตัว คิดว่า เห็นด้วย เล่า เดินทาง ออกกำลังกาย รีบ เช่า รวม เข้าอยู่ ไหล เพิ่ม ทิ้ง ชาร์จ กัด เกิด ติดต่อ หายใจ พัน เช็คเอาท์ ฝาก รู้สึก ห่วง เลี้ยง ลา เลิก กรอก เซ็น ถ่าย ถ่ายรูป เที่ยว จอด เลี้ยว ลด เสีย ปวดหัว แพ้ แปลว่า เรียก เข้าใจ ขอ ตก แก้ ปวด'.split(' ');
/* More English words that should find a Thai word in the search */
const ALSO={'รถ':'car cars','ก๊อกน้ำ':'faucet','ถังขยะ':'trash garbage dustbin','ตู้เย็น':'refrigerator','รถบรรทุก':'lorry','มือถือ':'cell cellphone smartphone','เตียง':'beds','แว่นตา':'spectacles','ปั๊มน้ำมัน':'gas fuel','ทิชชู่':'napkin','เตา':'cooker','รถยนต์':'cars','ปลั๊กไฟ':'outlet','บันได':'steps','โซฟา':'couch','ผ้าม่าน':'curtains','ยางรถ':'tire','จักรยาน':'bike','ดู':'see','เจอ':'see','เห็น':'look watch','พูด':'say talk tell','บอก':'say','คุย':'speak','เอา':'get bring','ได้':'get may could able','หา':'search find visit','อยู่':'live stay is am are located','เป็น':'is am are was were become','มี':'has own exist','ทำ':'make','กลับ':'come go','ซ้อม':'practise practice','ฝึก':'practice train','เรียน':'learn','โทร':'phone ring','นอน':'bed','ถึง':'reach until to','ใส่':'wear add','เที่ยว':'visit trip','เริ่ม':'begin','หยุด':'quit','ปิด':'shut','ส่ง':'mail','จ่าย':'spend','เลือก':'pick','ถือ':'carry','วาง':'place','แต่งงาน':'marry','พา':'bring lead','ขอ':'ask request','ต้อง':'have need should','อยาก':'would','ใช้':'need','ของ':'my mine your his her their our belong','กับ':'together','ด้วย':'also','แล้ว':'then','ก่อน':'until ago','ตอน':'while','มัน':'its','รับ':'get pick accept','กิน':'have','ออก':'exit out go','ขึ้น':'get on up','ลง':'get off down','พัก':'relax stay break','ช่วย':'please','จำ':'forget','เสีย':'break','แก้':'repair','ซ่อม':'fix','เจ็บ':'pain','ห่วง':'care','ดูแล':'care','ยังไง':'what way','ทุกคน':'everybody all','พวกเขา':'their','เธอ':'hers','เขา':'his hers'};
const D={...window.THAI.WORDS},missing=[];
const build=([id,name,note,src])=>{
  const words=[],lines=[];
  for(let l of src.trim().split('\n')){
    const help=l[0]==='~',hear=l[0]==='<';if(help||hear)l=l.slice(1);
    const f=l.split('|');
    if(f.length===3)D[f[0]]=[f[1],f[2]];
    if(help)continue;
    if(f.length!==2){const e=D[f[0]];if(!e)missing.push(f[0]);else words.push({id:f[0],th:f[0],say:e[0],en:e[1],topic:id});continue}
    const ws=[];let th='';
    for(const t of f[0].split(' ')){if(t==='_'){th+=' ';continue}
      const[k,g]=t.split('=');const e=D[k];if(!e)missing.push(k);th+=k;ws.push({th:k,say:e?e[0]:'',en:g?g.replace(/_/g,' '):e?e[1]:''})}
    lines.push({id:th,th,en:f[1],hear,words:ws,say:ws.map(x=>x.say).join(' '),topic:id});
  }
  return{id,name,note,words,lines,cards:[...words,...lines]}};
const topics=T.map(build),more=build(['more','','',MORE]).lines;
const basics=BASICS.map(b=>({...build(b),verbs:!!b[4]}));for(const b of basics)more.push(...b.lines);more.push(...build(['more','','',MORE2]).lines);
/* the A1 goals from a1.js */
const a1=(window.THAIA1||[]).map(([id,name,goal,note,src])=>({...build([id,name,note,src]),goal}));for(const u of a1)more.push(...u.lines);
/* parts of the plan */
let at=0;const parts=PARTS.map(([name,n],i)=>({name,no:i+1,topics:topics.slice(at,at+=n)}));
/* one card per Thai text, in course order; words and sentences of a topic are mixed so each day has both */
const seen=new Set(),all=[];
for(const t of topics){const w=[...t.words],l=[...t.lines],n=w.length+l.length;let i=0,j=0;
  while(i+j<n){const c=j>=l.length||(i<w.length&&i/w.length<=j/l.length)?w[i++]:l[j++];if(!seen.has(c.id)){seen.add(c.id);all.push(c)}}}
/* everything that can be practised: the course, and basic words that are not in it. Those only come back for review once
   practised, so the seven new cards a day stay with the course */
const deck=[...all];for(const b of basics)for(const w of b.words)if(!seen.has(w.id)){seen.add(w.id);deck.push(w)}
for(const u of a1)for(const w of u.cards)if(!seen.has(w.id)){seen.add(w.id);deck.push(w)}
/* the dictionary for the search: every word on the Thai pages */
const syn=window.THAISYN||{};
const verbs=new Set([...VERBS,...basics.filter(b=>b.verbs).flatMap(b=>b.words.map(w=>w.th))]);
const plain=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const dict=Object.entries(D).map(([th,[say,en]])=>({th,say,en,verb:verbs.has(th),
  g:en.split(',').map(x=>plain(x).replace(/\(.*?\)/g,'').replace(/[!?]/g,'').trim().replace(/^to /,'')).filter(Boolean),k:plain(en).split(/[^a-z0-9']+/).filter(x=>x&&x!=='to'),also:(ALSO[th]||'').split(' ').filter(Boolean),s:plain(say).replace(/[^a-z]/g,''),
  y:(syn[th]||[]).map(x=>({th:x.th,s:plain(x.say).replace(/[^a-z]/g,'')}))}));
/* past forms and the like -> the plain verb, since Thai has only one form */
const FORM={};for(const l of 'go went gone goes|eat ate eaten|see saw seen|meet met|hear heard|say said|tell told|speak spoke spoken|think thought|know knew known|buy bought|sell sold|sleep slept|wake woke woken|run ran|stand stood|sit sat|drink drank drunk|drive drove driven|take took taken|give gave given|get got gotten|come came|do did done does|have had has|be is am are was were been|make made|write wrote written|teach taught|choose chose chosen|hold held|cut cutting|put putting|begin began begun|forget forgot forgotten|find found|send sent|pay paid|sing sang sung|win won|leave left|wear wore worn|feel felt|understand understood|swim swam swum|break broke broken|lose lost|lie lying|die dying died|bite bit bitten|steal stole stolen'.split('|')){const[a,...r]=l.split(' ');for(const x of r)(FORM[x]=FORM[x]||[]).push(a)}
const forms=q=>{const o=[q,...(FORM[q]||[])];
  for(const[e,a]of[['ing',['','e']],['ied',['y']],['ed',['','e']],['ies',['y']],['es',['']],['s',['']]])if(q.length>e.length+1&&q.endsWith(e)){const b=q.slice(0,-e.length);for(const x of a)o.push(b+x);if(/(.)\1$/.test(b))o.push(b.slice(0,-1))}
  return[...new Set(o)]};
function find(text,onlyVerbs){
  const raw=text.trim(),q=plain(raw).replace(/^to\s+/,'').trim();if(!q)return[];
  const f=forms(q),many=q.split(/\s+/),r=q.replace(/[^a-z]/g,''),out=[];
  for(const d of dict){if(onlyVerbs&&!d.verb)continue;
    let s=9;
    if(/[\u0E00-\u0E7F]/.test(raw)){if(d.th===raw)s=0;else if(d.y.some(x=>x.th===raw))s=1;else if(d.th.startsWith(raw))s=2;else if(d.th.includes(raw))s=4}
    else if(d.g.some(x=>f.includes(x)))s=0;
    else if(d.also.some(x=>f.includes(x)))s=.7;
    else if(d.k.some(x=>f.includes(x)))s=1;
    else if(many.length>1&&many.every(m=>d.k.some(x=>x.startsWith(m))))s=1;
    else if(r&&d.s===r)s=2;
    else if(r&&d.y.some(x=>x.s===r))s=2;
    else if(q.length>1&&d.k.some(x=>x.startsWith(q)))s=3;
    else if(r.length>1&&d.s.startsWith(r))s=4;
    else if(r.length>2&&d.s.includes(r))s=5;
    if(s<9)out.push([s-(d.verb?.2:0),d])}
  /* with a full English match, leave out words that only sound like it */
  const best=Math.min(...out.map(o=>o[0]));
  return out.filter(o=>best>2||o[0]<=(q.length<4?2:3)).sort((a,b)=>a[0]-b[0]||a[1].en.length-b[1].en.length).map(o=>o[1])}
/* the exercise: is a typed answer right? English may be any listed meaning in any verb form. Thai may be script or sound,
   without tones; another Thai word with the same meaning, or a synonym, is right too */
const tidy=s=>plain(s).replace(/[’']/g,'').replace(/[^a-z0-9 ]/g,' ').trim().replace(/\s+/g,' ').replace(/^(to|the|a|an) /,'').replace(/ to$/,'');
const sound=s=>plain(s).replace(/[^a-z]/g,'').replace(/bp/g,'p').replace(/dt/g,'t').replace(/([aeiou])\1+/g,'$1');
const byTh=new Map(dict.map(d=>[d.th,d]));
/* the meanings on the card itself: a word such as phan has another meaning elsewhere in the dictionary */
const gloss=en=>en.replace(/\(.*?\)/g,'').split(',').map(tidy).filter(Boolean);
const asks=c=>gloss(c.en).length>0; /* false for words like (softens), which have no English word to give */
function check(c,text,toThai){
  const d=byTh.get(c.th);
  if(!toThai){const a=tidy(text.replace(/\(.*?\)/g,'')),g=gloss(c.en);return!!a&&(g.includes(a)||forms(a).some(x=>g.includes(x))||g.join(' ')===a)}
  const raw=text.trim(),a=sound(raw),same=[d.th,...(syn[d.th]||[]).map(x=>x.th),...dict.filter(x=>gloss(x.en).some(m=>gloss(c.en).includes(m))).map(x=>x.th)];
  if(/[\u0E00-\u0E7F]/.test(raw))return same.includes(raw.replace(/\s/g,''));
  return!!a&&[d.say,...(syn[d.th]||[]).map(x=>x.say),...same.map(t=>byTh.get(t)).filter(Boolean).map(x=>x.say)].some(x=>sound(x)===a)}
/* practice: a phrase typed in Latin letters. Tones, spaces and hyphens never matter. Each word becomes a pattern of the spellings
   people use for its sounds: k for g or kh, p for bp or ph, o for aw, eu for ue, dee for dii. It keeps apart what changes the word:
   gai (chicken) is not khai (egg). khrap may be left out, so may a first "I", and chan and kha are fine.
   Gives {ok, exact, words:[{say, ok}]} so the page can show which words were missing */
const SP=[['iao','(?:i+a+o|i+[eo]?w|ie?ow|eaw)'],['a+eo','(?:a+e+[ow]w?|e+[ow]w?)'],['aeo','(?:a+e+[ow]w?|e+[ow]w?)'],['eo','e+o?w?'],['a+o','a+[ou]w?'],['a+i','(?:a+[iy]+|e?i)'],['a+w','(?:a+w|o+r?|a+u)'],
  ['u+e','(?:u+e*|e+u+)'],['ae','(?:a+e+|e+)'],['oe','(?:o+e*r?|e+[ru]?|u+r)'],['a+','a+'],['i+','(?:i+|e{2,}|y)'],['e+','(?:e+|a+y)'],['u+','(?:u+|o{2,})'],['o+','(?:o+h?|o+w)'],
  ['bp','(?:bp|p|b)'],['ph','ph?'],['dt','(?:dt|t|td)'],['th','th?'],['kh','kh?'],['ng','ng'],['ch','(?:ch?|sh)'],['g','[gk]'],['j','(?:j|dj)'],['p','[pb]'],['t','[td]'],['k','[kg]'],['y','[yi]'],['w','[wvuo]'],['r','r'],['[a-z]','']].map(([k,v])=>[new RegExp('^'+k),v]);
const latin=x=>plain(x).replace(/[^a-z]/g,''),pats=new Map();
const pat=say=>{if(!pats.has(say)){let r=latin(say),o='';while(r)for(const[k,v]of SP){const m=r.match(k);if(m){o+=v||m[0];r=r.slice(m[0].length);break}}pats.set(say,o)}return pats.get(say)};
const polite=w=>w.th==='ครับ'||w.th==='ค่ะ',wordPat=(w,many)=>many&&polite(w)?'(?:kh?r?[au]+[pb]|kh?a+)?':many&&w.th==='ผม'&&w.say==='phǒm'&&w.en!=='hair'?'(?:'+pat(w.say)+'|(?:di)?ch[ao]+n)':pat(w.say);
function compare(c,text){
  const raw=text.trim(),W=c.words&&c.words.length>1?c.words:[{th:c.th,say:c.say}],many=W.length>1,need=many?W.filter(w=>!polite(w)):W;
  if(/[\u0E00-\u0E7F]/.test(raw)){const t=s=>s.replace(/\s|ครับ|ค่ะ/g,''),ok=many?t(raw)===t(c.th):check(c,raw,true);return{ok,exact:ok,words:need.map(w=>({say:w.say,ok:raw.includes(w.th)}))}}
  if(!many&&check(c,raw,true))return{ok:true,exact:true,words:[{say:c.say,ok:true}]};
  const u=latin(raw).slice(0,200),P=W.map(w=>wordPat(w,many)),j=need.map(w=>w.say).join('');
  const exact=sound(u)===sound(j)||sound(u)===sound(W.map(w=>w.say).join(''));
  const ok=exact||!!u&&new RegExp('^'+P.map((p,i)=>many&&i===0&&W[0].th==='ผม'&&need.length>1?'(?:'+p+')?':p).join('')+'$').test(u);
  if(ok)return{ok,exact,words:need.map(w=>({say:w.say,ok}))};
  /* which words are there, in order: the longest run of matches */
  const R=need.map(w=>new RegExp(wordPat(w,many),'y')),memo=new Map();
  const f=(i,p)=>{if(i===R.length)return[0,[]];const k=i*999+p;if(memo.has(k))return memo.get(k);const a=f(i+1,p);let r=[a[0],[false,...a[1]]];
    for(let q=p;q<u.length;q++){R[i].lastIndex=q;const m=R[i].exec(u);if(m&&m[0]){const b=f(i+1,q+m[0].length),v=b[0]+m[0].length;if(v>r[0])r=[v,[true,...b[1]]]}}memo.set(k,r);return r};
  const hit=f(0,0)[1];return{ok,exact,words:need.map((w,i)=>({say:w.say,ok:hit[i]}))}}
/* spaced repetition, kept on this device: id -> [step, day it is due] */
const STEP=[1,3,7,16,35,80],NEW=7,KEY='thai.cards';
const dayNo=()=>{const d=new Date();return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const read=()=>{try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.c)return s}catch(e){}return{c:{},n:{}}};
let S=read();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const inCourse=new Set(all.map(c=>c.id));
const srs={
  NEW,reload(){S=read()},
  seen:c=>!!S.c[c.id],
  known:c=>!!S.c[c.id]&&S.c[c.id][0]>=2, /* remembered on at least two different days */
  due(){const t=dayNo();return deck.filter(c=>S.c[c.id]&&S.c[c.id][1]<=t).sort((a,b)=>S.c[a.id][1]-S.c[b.id][1])},
  fresh(){const left=Math.max(0,NEW-(S.n[dayNo()]||0));return all.filter(c=>!S.c[c.id]).slice(0,left)},
  today(){return[...srs.due(),...srs.fresh()]},
  /* ok: remembered at first try. Early practice never moves a card further away */
  mark(c,ok){const t=dayNo(),o=S.c[c.id];
    if(!o&&!inCourse.has(c.id))S.c[c.id]=[ok?1:0,t+1];
    else if(!o){S.n={[t]:(S.n[t]||0)+1};S.c[c.id]=[ok?1:0,t+1]}
    else if(!ok)S.c[c.id]=[0,t+1];
    else if(o[1]<=t){const s=Math.min(o[0]+1,STEP.length);S.c[c.id]=[s,t+STEP[s-1]]}
    save()},
  count:()=>all.filter(srs.known).length
};
return{topics,parts,all,more,basics,a1,dict,syn,find,check,compare,asks,srs,missing};
})();
