/* Synonyms for the vocabulary in thai.html. Load before topics.js.
   One line per word: word|synonym,how it sounds,when to use it|next synonym...
   The word must exist in sentences.js or topics.js. Words with no natural synonym are left out. */
window.THAISYN=Object.fromEntries(`
ผม|กระผม,grà-phǒm,very formal
ฉัน|ดิฉัน,dì-chǎn,formal|หนู,nǔu,to someone older
คุณ|ท่าน,thâan,very respectful|เธอ,thoe,to a close friend
เขา|ท่าน,thâan,respectful|แก,gae,casual
เธอ|เขา,kháo,more usual in speech
เรา|พวกเรา,phûak-rao,clearly several people
พวกเขา|เขา,kháo,enough on its own in speech
ทุกคน|ทุกท่าน,thúk-thâan,polite, to an audience
ตัวเอง|ตนเอง,dton-eeng,formal, written
ของ|แห่ง,hàeng,formal, in official names
ใคร|ผู้ใด,phûu-dai,formal, written
อะไร|ไร,rai,short, casual|สิ่งใด,sìng-dai,formal, written
ที่ไหน|ไหน,nǎi,short, after go|ตรงไหน,dtrong-nǎi,which exact spot
เมื่อไร|เมื่อไหร่,mûea-rài,everyday form|ตอนไหน,dtawn-nǎi,casual
ทำไม|เพราะอะไร,phráw-à-rai,because of what|เหตุใด,hèet-dai,formal, written
ยังไง|อย่างไร,yàang-rai,formal, written
เท่าไร|เท่าไหร่,thâo-rài,everyday form|กี่บาท,gìi-bàat,how many baht
อันไหน|ตัวไหน,dtua-nǎi,for clothes and animals
ไหม|มั้ย,mái,in chat messages|หรือเปล่า,rǔue-bplào,or not?
หรือเปล่า|ไหม,mái,shorter, more neutral|หรือไม่,rǔue-mâi,formal
กับ|และ,láe,and, in writing
และ|กับ,gàp,between nouns, in speech|แล้วก็,láeo-gâw,and then
แต่|แต่ว่า,dtàe-wâa,in speech|อย่างไรก็ตาม,yàang-rai-gâw-dtaam,however, formal
หรือ|หรือว่า,rǔue-wâa,in speech
เพราะ|เพราะว่า,phráw-wâa,same, a little fuller|เนื่องจาก,nûeang-jàak,due to, formal
ถ้า|ถ้าหาก,thâa-hàak,a little more careful|หาก,hàak,formal, written
เพื่อ|สำหรับ,sǎm-ràp,for someone or something
โดยไม่|โดยปราศจาก,dooi-bpràat-sà-jàak,formal, before a noun
ด้วย|เหมือนกัน,mǔean-gan,also, me too
เหมือน|คล้าย,khláai,similar to|เช่นเดียวกับ,chên-diao-gàp,same as, formal
ก่อน|ก่อนหน้า,gàwn-nâa,previously, prior to
หลังจาก|หลัง,lǎng,shorter
ตอน|เวลา,wee-laa,whenever|ขณะ,khà-nà,while, in writing
เมื่อ|ตอนที่,dtawn-thîi,in speech
แล้ว|เรียบร้อยแล้ว,rîap-ráwy-láeo,all done
ยัง|ยังคง,yang-khong,still, in writing
ตอนนี้|เดี๋ยวนี้,dǐao-níi,right now, these days|ขณะนี้,khà-nà-níi,formal, in the news
พรุ่งนี้|วันพรุ่งนี้,wan-phrûng-níi,longer form
เมื่อวาน|เมื่อวานนี้,mûea-waan-níi,longer form
เดี๋ยว|สักครู่,sàk-khrûu,polite|แป๊บเดียว,bpáep-diao,just a sec, casual
ตั้งแต่|นับตั้งแต่,náp-dtâng-dtàe,formal
จนถึง|จน,jon,shorter|ถึง,thǔeng,shorter, for times
เสมอ|ตลอด,dtà-làwt,all the time|เป็นประจำ,bpen-bprà-jam,regularly
บ่อย|บ่อยๆ,bàwy-bàwy,in speech
บางครั้ง|บางที,baang-thii,sometimes, maybe
ที่นี่|ตรงนี้,dtrong-níi,this exact spot
ที่นั่น|ตรงนั้น,dtrong-nán,that exact spot
ใน|ข้างใน,khâang-nai,inside|ภายใน,phaai-nai,formal, within
บน|ข้างบน,khâang-bon,on top, upstairs
ใต้|ข้างล่าง,khâang-lâang,below, downstairs
ข้างใน|ด้านใน,dâan-nai,the inner side|ภายใน,phaai-nai,formal
ข้างนอก|ด้านนอก,dâan-nâwk,the outer side|ภายนอก,phaai-nâwk,formal
ข้างหน้า|ด้านหน้า,dâan-nâa,the front side
ข้างหลัง|ด้านหลัง,dâan-lǎng,the back side
ข้างๆ|ติดกับ,dtìt-gàp,right up against
จาก|ตั้งแต่,dtâng-dtàe,from a time
ถึง|มาถึง,maa-thǔeng,arrive here|ไปถึง,bpai-thǔeng,arrive there
ใกล้|ใกล้ๆ,glâi-glâi,in speech
ไกล|ห่าง,hàang,distant, apart
ใช่|ถูกต้อง,thùuk-dtâwng,that is correct
ไม่|เปล่า,bplào,no, as an answer
ได้|สามารถ,sǎa-mâat,formal, before the verb
มาก|เยอะ,yóe,a lot, casual|จัง,jang,so, with feeling
น้อย|นิดหน่อย,nít-nàwy,a little bit
เกินไป|ไป,bpai,short, after a describing word
เท่านั้น|แค่,khâe,goes before the amount
แค่|เพียง,phiang,formal|เท่านั้น,thâo-nán,goes after the amount
อีก|เพิ่ม,phôem,more of something
ทุก|แต่ละ,dtàe-lá,each one
อาจจะ|อาจ,àat,shorter|บางที,baang-thii,maybe, starts the sentence
จะ|กำลังจะ,gam-lang-jà,about to
กำลัง|อยู่,yùu,same idea, after the verb
อย่า|ห้าม,hâam,forbidden, on signs
โอ้โห|ว้าว,wáao,from English
อุ๊ย|โอ๊ย,óoi,ouch, when it hurts|ว้าย,wáai,a shriek
จริงเหรอ|จริงหรือ,jing-rǔue,careful, written|จริงดิ,jing-dì,slang, with friends
โอเค|ตกลง,dtòk-long,agreed|ได้,dâai,can do
เป็น|คือ,khuue,to say what something is
อยู่|อาศัย,aa-sǎi,to reside, formal|พัก,phák,to stay for a while
ไป|เดินทาง,doen-thaang,to travel
กลับ|กลับมา,glàp-maa,to come back|กลับไป,glàp-bpai,to go back
ให้|มอบ,mâwp,to present, formal
เอา|รับ,ráp,polite, when ordering
ต้อง|จำเป็นต้อง,jam-bpen-dtâwng,really need to
อยาก|ต้องการ,dtâwng-gaan,more formal
ได้รับ|ได้,dâai,shorter|รับ,ráp,to accept, pick up
เห็น|มองเห็น,mawng-hěn,to be able to see
ดู|มอง,mawng,to look at|ชม,chom,to watch, polite
ฟัง|รับฟัง,ráp-fang,to hear someone out
เขียน|จด,jòt,to note down
พูด|กล่าว,glàao,to state, formal
คุย|พูดคุย,phûut-khui,same, a little fuller|สนทนา,sǒn-thá-naa,to converse, formal
บอก|แจ้ง,jâeng,to inform, formal
ถาม|สอบถาม,sàwp-thǎam,to enquire, polite
ตอบ|ตอบกลับ,dtàwp-glàp,to reply to a message
รู้|ทราบ,sâap,polite
รู้จัก|คุ้นเคย,khún-khoei,to be familiar with
เข้าใจ|เก็ท,gét,slang, from “get”
คิด|นึก,núek,to think of, recall
จำ|จดจำ,jòt-jam,to memorise
ลืม|หลงลืม,lǒng-luuem,to be forgetful
เชื่อ|ไว้ใจ,wái-jai,to trust someone|เชื่อถือ,chûea-thǔue,to find reliable
หวัง|คาดหวัง,khâat-wǎng,to expect
ตัดสินใจ|ตกลงใจ,dtòk-long-jai,to make up your mind
ชอบ|ถูกใจ,thùuk-jai,to be just to your taste
รัก|หลงรัก,lǒng-rák,to fall in love
กิน|ทาน,thaan,polite|รับประทาน,ráp-bprà-thaan,formal
ดื่ม|กิน,gin,casual, for drinks too
ทำอาหาร|ทำกับข้าว,tham-gàp-khâao,home cooking
นอน|หลับ,làp,to be asleep
ตื่น|ตื่นนอน,dtùuen-nawn,to get up
ล้าง|ซัก,sák,for clothes|สระ,sà,for hair
ใส่|สวม,sǔam,to wear, formal
เดิน|เดินเล่น,doen-lên,to stroll
วิ่ง|จ็อกกิ้ง,jáwk-gîng,to jog
ขับ|ขี่,khìi,to ride a motorbike or bicycle
ยิ้ม|ยิ้มแย้ม,yím-yáem,to be all smiles
หัวเราะ|ขำ,khǎm,to find something funny
ร้องไห้|สะอื้น,sà-ûuen,to sob
ร้องเพลง|ร้อง,ráwng,shorter
เจอ|พบ,phóp,formal
พบ|เจอ,joe,everyday
หา|ค้นหา,khón-hǎa,to search
รอ|คอย,khawy,same meaning
ช่วย|ช่วยเหลือ,chûai-lǔea,to assist
ดูแล|เอาใจใส่,ao-jai-sài,to give attentive care
พา|นำ,nam,to lead, formal
ซื้อ|ช้อปปิ้ง,cháwp-bpîng,to go shopping
ขาย|จำหน่าย,jam-nàai,formal, on signs
จ่าย|ชำระ,cham-rá,to settle a bill, formal
ยืม|กู้,gûu,to take out a loan
ส่ง|จัดส่ง,jàt-sòng,to deliver a parcel
รับ|ได้รับ,dâai-ráp,to have received
เลือก|คัดเลือก,khát-lûeak,to select, formal
ถือ|หิ้ว,hîu,to carry by the handle
วาง|ตั้ง,dtâng,to stand something up
ตัด|หั่น,hàn,to slice food
เริ่ม|เริ่มต้น,rôem-dtôn,same, a little fuller
หยุด|เลิก,lôek,to quit for good
เรียน|ศึกษา,sùek-sǎa,to study, formal
สอน|อบรม,òp-rom,to train a group
ฝึก|ซ้อม,sáwm,to train, for sport or music
ลอง|ทดลอง,thót-lawng,to test
เปลี่ยน|แลก,lâek,to swap
ตาย|เสียชีวิต,sǐa-chii-wít,to pass away, polite|เสีย,sǐa,softer, in speech
ผนัง|กำแพง,gam-phaeng,a wall outside, around a garden
ห้องนั่งเล่น|ห้องรับแขก,hâwng-ráp-khàek,for receiving guests
ที่นอน|ฟูก,fûuk,a thin one, on the floor
รถยนต์|รถ,rót,the usual word in speech
ทีวี|โทรทัศน์,thoo-rá-thát,formal, written
คอมพิวเตอร์|คอม,khawm,short, casual
แว่นตา|แว่น,wâen,short, casual
ร้าน|ร้านค้า,ráan-kháa,a shop that sells goods
ตึก|อาคาร,aa-khaan,formal, on signs
`.trim().split('\n').map(l=>{const[w,...r]=l.split('|');return[w,r.map(x=>{const[th,say,...n]=x.split(',');return{th,say,note:n.join(',').trim()}})]}));
