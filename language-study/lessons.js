/* Day 1 follows SONA's supplied learning conversation. Days 2–30 are authored extensions. */
window.LESSONS = [];
function addDay(topic, title, it, en, zh, pronunciation, rows) {
  const id = window.LESSONS.length + 1;
  window.LESSONS.push({ id, topic, title, it, en, zh, pronunciation, words: rows.map(row => {
    const [it,en,zh,ipa,kk,pos,note,hint] = row.split('|');
    return {it,en,zh,ipa,kk,pos,note,hint:hint||''};
  }) });
}
addDay('餐桌日常','先從一杯水開始',"Vorrei dell'acqua, per favore.",'I would like some water, please.','我想要一些水，麻煩你。','vor-RÈI del-LÀK-kwa per fa-VÓ-re',[
  'Vorrei|I would like|我想要|/vorˈrɛi/|/aɪ wʊd laɪk/|動詞・條件式|來自 volere（想要）的第一人稱單數條件式。提出請求時，用 Vorrei 讓語氣更有禮貌。|vor-RÈI（佛－雷伊）',
  "dell'|some|一些|/del/|/sʌm/|部分冠詞|在這句裡表示不特定的量。acqua 是母音開頭的陰性名詞，所以 della 省音成 dell'，和名詞連寫成 dell'acqua。|del（德爾，與 acqua 連讀）",
  'acqua|water|水|/ˈak.kwa/|/ˈwɔtɚ/|陰性名詞|acqua 是陰性名詞，這裡當不可數物質使用。dell’acqua 就是 some water；雙寫子音的地方稍微停留，再發出 kwa。|ÀK-kwa（阿克－瓜）',
  'per|for|為了、給|/per/|/fɔr/|介系詞|per 常用來表示目的或對象。今天先把它放在 per favore 裡理解，這是提出請求時的固定禮貌用語。|per（佩爾）',
  'favore|favor|幫忙、恩惠|/faˈvo.re/|/ˈfevɚ/|陽性名詞|per favore 整體表示 please（請、麻煩你），不要逐字翻成「為了恩惠」。晚上把整句連起來，練習一次自然、有禮貌的請求。|fa-VÓ-re（法－VO－雷）'
]);
addDay('餐桌日常','一杯不加糖的咖啡','Prendo un caffè senza zucchero.','I will have a coffee without sugar.','我要一杯不加糖的咖啡。','PRÈN-do un kaf-FÈ SÈN-tsa DZÙK-ke-ro',[
  'Prendo|I will have|我要、我點|/ˈprɛn.do/|/aɪ wɪl hæv/|動詞・現在式|prendere 的第一人稱單數。點餐時 prendo 很自然，表示「我點、我要」。',
  'un|a|一個、一杯|/un/|/ə/|陽性不定冠詞|un 放在陽性單數名詞前。這裡的「一杯」是依點咖啡的情境翻譯，原字是冠詞。',
  'caffè|coffee|咖啡|/kafˈfɛ/|/ˈkɔfɪ/|陽性名詞|caffè 的重音在最後，字尾的重音符號要保留。雙寫 ff 要稍作停留。',
  'senza|without|沒有、不加|/ˈsɛn.tsa/|/wɪˈðaʊt/|介系詞|senza 放在不想加入的東西前。senza zucchero 在點餐時就是「不加糖」。',
  'zucchero|sugar|糖|/ˈdzuk.ke.ro/|/ˈʃʊɡɚ/|陽性名詞|重音在第一音節。完整結構是 Prendo ＋ un caffè ＋ senza zucchero，晚上照這三段連讀。'
]);
addDay('餐桌日常','今天喝奶茶','Vorrei un tè con latte.','I would like a tea with milk.','我想要一杯加牛奶的茶。','vor-RÈI un TÈ kon LÀT-te',[
  'Vorrei|I would like|我想要|/vorˈrɛi/|/aɪ wʊd laɪk/|動詞・條件式|複習熟悉的禮貌開頭。這次請求的對象由水換成茶，動詞保持不變。',
  'un|a|一杯、一個|/un/|/ə/|陽性不定冠詞|tè 是陽性單數名詞，所以前面用 un。',
  'tè|tea|茶|/tɛ/|/ti/|陽性名詞|字尾有重音符號；義大利文 tè 與不帶重音的 te 是不同的字。',
  'con|with|和、加上|/kon/|/wɪð/|介系詞|con 表示伴隨或搭配。在飲料裡可以理解成「加上」。',
  'latte|milk|牛奶|/ˈlat.te/|/mɪlk/|陽性名詞|latte 是陽性名詞。雙寫 tt 稍微停留；con latte 是「加牛奶」。把今天這一句完整說一次。'
]);
addDay('餐桌日常','稱讚好吃的麵包','Questo pane è molto buono.','This bread is very good.','這個麵包非常好吃。','KWÈ-sto PÀ-ne È MÓL-to BWÒ-no',[
  'Questo|this|這個|/ˈkwes.to/|/ðɪs/|指示形容詞|questo 修飾陽性單數的 pane，意思是「這個」。',
  'pane|bread|麵包|/ˈpa.ne/|/brɛd/|陽性名詞|雖然以 e 結尾，pane 是陽性名詞。記單字時也一起記性別。',
  'è|is|是|/ɛ/|/ɪz/|動詞・現在式|essere 的第三人稱單數。帶重音的 è 是「是」，不帶重音的 e 是「和」。',
  'molto|very|非常|/ˈmol.to/|/ˈvɛrɪ/|副詞|在這裡修飾 buono，表示「非常」，不用跟著名詞改變性別。',
  'buono|good|好的、好吃的|/ˈbwɔ.no/|/ɡʊd/|形容詞・陽性單數|buono 形容陽性單數 pane。今天整句是「這個麵包＋是＋非常好吃」。'
]);
addDay('餐桌日常','禮貌地結帳','Posso avere il conto, per favore?','May I have the bill, please?','可以給我帳單嗎，麻煩你？','PÒS-so a-VÉ-re il KÓN-to per fa-VÓ-re',[
  'Posso|may I|我可以嗎|/ˈpɔs.so/|/me aɪ/|動詞・現在式|potere 的第一人稱單數。句尾加問號並配合語調，就能禮貌地詢問可不可以。',
  'avere|have|有、取得|/aˈve.re/|/hæv/|動詞・不定式|Posso 後面的動詞保留不定式，所以使用 avere。這裡指「取得、拿到」。',
  'il|the|這個、該|/il/|/ðə/|陽性定冠詞|il 放在 conto 前。中文通常省略冠詞，不必每次都翻出來。',
  'conto|bill|帳單|/ˈkon.to/|/bɪl/|陽性名詞|餐廳裡 il conto 指用餐帳單。重音在第一音節。',
  'per favore|please|請、麻煩你|/per faˈvo.re/|/pliz/|禮貌用語|今天將 per favore 當成完整詞組複習。Posso avere ＋ il conto ＋ per favore，一句就能完成請求。'
]);
addDay('餐桌日常','說出自己的喜歡','Mi piace questa pasta italiana.','I like this Italian pasta.','我喜歡這道義大利麵。','mi PIÀ-che KWÈ-sta PÀ-sta i-ta-LIÀ-na',[
  'Mi|to me|對我、我|/mi/|/tə mi/|間接受詞代名詞|mi 在這裡是「對我」。整個 mi piace 用自然中文翻成「我喜歡」。',
  'piace|is pleasing|令人喜歡|/ˈpja.tʃe/|/ɪz ˈplizɪŋ/|動詞・現在式|piacere 的第三人稱單數，這句真正的文法主詞是 pasta。mi piace 合起來理解比較自然。',
  'questa|this|這個、這道|/ˈkwes.ta/|/ðɪs/|指示形容詞|pasta 是陰性單數，這裡要用 questa。',
  'pasta|pasta|義大利麵、麵食|/ˈpas.ta/|/ˈpɑstə/|陰性名詞|在用餐情境裡 pasta 指義大利麵食。',
  'italiana|Italian|義大利的|/i.taˈlja.na/|/ɪˈtæljən/|形容詞・陰性單數|italiana 配合陰性 pasta；國籍形容詞在義大利文通常不用大寫。整句只練這一道菜的喜歡。'
]);
addDay('餐桌日常','兩個人的餐桌','Vorrei un tavolo per due.','I would like a table for two.','我想要一張兩人桌。','vor-RÈI un TÀ-vo-lo per DÙ-e',[
  'Vorrei|I would like|我想要|/vorˈrɛi/|/aɪ wʊd laɪk/|動詞・條件式|再次使用熟悉的禮貌請求。今天換成訂一張桌子。',
  'un|a|一張、一個|/un/|/ə/|陽性不定冠詞|tavolo 是陽性單數，所以前面用 un。',
  'tavolo|table|桌子|/ˈta.vo.lo/|/ˈtebəl/|陽性名詞|重音在第一音節。在餐廳裡指用餐的桌位。',
  'per|for|供、給|/per/|/fɔr/|介系詞|這次 per 表示「供幾個人使用」，和第 1 天固定片語的用法不同。',
  'due|two|二、兩位|/ˈdu.e/|/tu/|數詞|due 分成兩個音節 du-e。整句的 per due 是「供兩人使用」。'
]);
addDay('生活購物','去買新鮮麵包','Oggi compro il pane fresco.','Today I am buying fresh bread.','今天我要買新鮮麵包。','ÒD-dji KÓM-pro il PÀ-ne FRÈ-sko',[
  'Oggi|today|今天|/ˈɔd.dʒi/|/təˈde/|時間副詞|oggi 的重音在第一音節，ggi 發出較長的 dʒ 音。',
  'compro|I buy|我買|/ˈkom.pro/|/aɪ baɪ/|動詞・現在式|comprare 的第一人稱單數。義大利文常省略主詞 io，動詞本身就標示「我」。',
  'il|the|定冠詞|/il/|/ðə/|陽性定冠詞|pane 是陽性單數，前面使用 il。這句自然中文可以省略冠詞。',
  'pane|bread|麵包|/ˈpa.ne/|/brɛd/|陽性名詞|複習第 4 天的 pane，將它放到購物情境裡。',
  'fresco|fresh|新鮮的|/ˈfre.sko/|/frɛʃ/|形容詞・陽性單數|fresco 放在名詞後，配合陽性單數 pane。完整順序是時間＋動詞＋要買的東西。'
]);
addDay('生活購物','問問這個包的價格','Quanto costa questa borsa rossa?','How much does this red bag cost?','這個紅色包包多少錢？','KWÀN-to KÒ-sta KWÈ-sta BÓR-sa RÓS-sa',[
  'Quanto|how much|多少|/ˈkwan.to/|/haʊ mʌtʃ/|疑問副詞|quanto 在這裡詢問價格，和 costa 一起記成「多少錢」。',
  'costa|costs|售價是|/ˈkɔs.ta/|/kɔsts/|動詞・現在式|costare 的第三人稱單數，配合單數的 borsa。',
  'questa|this|這個|/ˈkwes.ta/|/ðɪs/|指示形容詞|borsa 是陰性單數，所以用 questa。',
  'borsa|bag|包包、袋子|/ˈbor.sa/|/bæɡ/|陰性名詞|borsa 可指手提包或袋子；依實際情境理解。',
  'rossa|red|紅色的|/ˈros.sa/|/rɛd/|形容詞・陰性單數|rossa 配合陰性 borsa。整句的中心是 Quanto costa，後面接你正在指的這個包。'
]);
addDay('生活購物','可以刷卡嗎','Posso pagare con la carta?','Can I pay by card?','我可以用卡付款嗎？','PÒS-so pa-GÀ-re kon la KÀR-ta',[
  'Posso|can I|我可以嗎|/ˈpɔs.so/|/kæn aɪ/|動詞・現在式|複習 potere 的第一人稱單數，用來詢問是否被允許。',
  'pagare|pay|付款|/paˈɡa.re/|/pe/|動詞・不定式|Posso 後面接不定式 pagare。重音在 ga。',
  'con|with|用、以|/kon/|/wɪð/|介系詞|con 在這裡表示付款使用的工具或方式。',
  'la|the|陰性定冠詞|/la/|/ðə/|陰性定冠詞|carta 是陰性單數，所以前面用 la。',
  'carta|card|卡片、支付卡|/ˈkar.ta/|/kɑrd/|陰性名詞|carta 也可指紙；在付款情境中 con la carta 是「用卡付款」。今天記住整句問法。'
]);
addDay('生活購物','找附近的藥局','Cerco una piccola farmacia qui vicino.','I am looking for a small pharmacy nearby.','我在找這附近的一間小藥局。','CHÈR-ko Ù-na PÌK-ko-la far-ma-CHÌ-a kwi vi-CHÌ-no',[
  'Cerco|I am looking for|我在找|/ˈtʃer.ko/|/aɪ æm ˈlʊkɪŋ fɔr/|動詞・現在式|cercare 的第一人稱單數。後面直接接要找的東西。',
  'una|a|一間、一個|/ˈu.na/|/ə/|陰性不定冠詞|farmacia 是陰性名詞，所以用 una。',
  'piccola|small|小的|/ˈpik.ko.la/|/smɔl/|形容詞・陰性單數|piccola 修飾 farmacia，性別和數都要配合。雙寫 cc 發較長的 k。',
  'farmacia|pharmacy|藥局|/far.maˈtʃi.a/|/ˈfɑrməsɪ/|陰性名詞|cia 在這裡發 tʃi-a，重音在 ci，最後的 i-a 分開發音。',
  'qui vicino|nearby|這附近|/kwi viˈtʃi.no/|/ˈnɪrˈbaɪ/|地點詞組|qui 是「這裡」，vicino 是「附近」。整個詞組補充你想尋找的位置。'
]);
addDay('生活購物','說出你需要的東西','Ho bisogno di una borsa.','I need a bag.','我需要一個袋子。','Ò bi-ZÓ-nyo di Ù-na BÓR-sa',[
  'Ho|I have|我有|/ɔ/|/aɪ hæv/|動詞・現在式|avere 的第一人稱單數。開頭的 h 不發音；ho 與 o（或者）的拼寫不同。',
  'bisogno|need|需要、需求|/biˈzoɲ.ɲo/|/nid/|陽性名詞|gn 發出連續的 ɲ 音，像較長的「尼」滑音，不讀成分開的 g 和 n。',
  'di|of|的、關於|/di/|/əv/|介系詞|avere bisogno di 是固定結構，整體表示「需要」。不要照字面逐字翻成中文。',
  'una|a|一個|/ˈu.na/|/ə/|陰性不定冠詞|borsa 是陰性名詞，這裡使用 una。',
  'borsa|bag|袋子、包包|/ˈbor.sa/|/bæɡ/|陰性名詞|複習前面學過的 borsa。把 Ho bisogno di 當成一個語意單位，後接 una borsa。'
]);
addDay('溝通日常','不懂的時候也能說','Non capisco questa parola italiana.','I do not understand this Italian word.','我不懂這個義大利文單字。','non ka-PÌ-sko KWÈ-sta pa-RÒ-la i-ta-LIÀ-na',[
  'Non|not|不|/non/|/nɑt/|否定副詞|non 放在動詞前，就能把這句變成否定。',
  'capisco|I understand|我理解|/kaˈpis.ko/|/aɪ ˌʌndɚˈstænd/|動詞・現在式|capire 的第一人稱單數是 capisco，有 isc 這一段，不是直接改成 capio。',
  'questa|this|這個|/ˈkwes.ta/|/ðɪs/|指示形容詞|parola 是陰性單數，所以使用 questa。',
  'parola|word|單字、字詞|/paˈrɔ.la/|/wɝd/|陰性名詞|重音在 ro。今天可以指著你不理解的字使用這一句。',
  'italiana|Italian|義大利的|/i.taˈlja.na/|/ɪˈtæljən/|形容詞・陰性單數|italiana 修飾 parola，兩個都是陰性單數。先讀 Non capisco，再接你不懂的這個字。'
]);
addDay('溝通日常','請對方慢慢說','Puoi parlare un po’ più lentamente?','Can you speak a little more slowly?','你可以說得再慢一點嗎？','pwòi par-LÀ-re un PÒ pyù len-ta-MÉN-te',[
  'Puoi|can you|你可以嗎|/pwɔi/|/kæn ju/|動詞・現在式|potere 的第二人稱單數，用在熟悉的人或非正式情境；對陌生人的正式稱呼會用 Può。',
  'parlare|speak|說話|/parˈla.re/|/spik/|動詞・不定式|Puoi 後接不定式 parlare。這句是請對方調整說話速度。',
  'un po’|a little|一點點|/un pɔ/|/ə ˈlɪtəl/|數量詞組|po’ 是 poco 的截短形式，末尾寫撇號。它和 un 一起表示「一點」。',
  'più|more|更、比較|/pju/|/mɔr/|比較副詞|più 的重音符號要保留。放在 lentamente 前，表示「更慢地」。',
  'lentamente|slowly|慢慢地|/len.taˈmen.te/|/ˈslolɪ/|副詞|以 mente 結尾的副詞用來修飾動作。整句中 un po’ più lentamente 就是「再慢一點」。'
]);
addDay('城市交通','找到洗手間','Dove si trova il bagno?','Where is the bathroom?','洗手間在哪裡？','DÓ-ve si TRÒ-va il BÀ-nyo',[
  'Dove|where|哪裡|/ˈdo.ve/|/wɛr/|疑問副詞|dove 放在句首，詢問位置。',
  'si|itself|自身（代名詞）|/si/|/ɪtˈsɛlf/|代名詞|si 是 trovarsi 這個代名動詞的一部分，這裡不用單獨翻譯成中文。',
  'trova|is located|位於|/ˈtrɔ.va/|/ɪz ˈloketɪd/|動詞・現在式|si trova 合起來表示「位於、在」。主詞是後面的 il bagno。',
  'il|the|陽性定冠詞|/il/|/ðə/|陽性定冠詞|bagno 是陽性單數，所以用 il。',
  'bagno|bathroom|洗手間、浴室|/ˈbaɲ.ɲo/|/ˈbæθˌrum/|陽性名詞|gn 發 ɲ 音，不分開讀 g 和 n。今天整句詢問的是洗手間的位置。'
]);
addDay('城市交通','車站就在附近','La stazione è molto vicina.','The station is very near.','車站就在很近的地方。','la stat-TSIÓ-ne È MÓL-to vi-CHÌ-na',[
  'La|the|陰性定冠詞|/la/|/ðə/|陰性定冠詞|stazione 是陰性單數，前面使用 la。',
  'stazione|station|車站|/statˈtsjo.ne/|/ˈsteʃən/|陰性名詞|zione 的部分連起來發 tsjo-ne，重音在 zio。',
  'è|is|是、在|/ɛ/|/ɪz/|動詞・現在式|è 連接主詞和形容詞，這裡是「車站是很近的」。',
  'molto|very|很、非常|/ˈmol.to/|/ˈvɛrɪ/|副詞|molto 在這裡是副詞，修飾 vicina，維持原形。',
  'vicina|near|近的|/viˈtʃi.na/|/nɪr/|形容詞・陰性單數|vicina 配合陰性單數 stazione。跟著聲音把整句連起來。'
]);
addDay('城市交通','一張前往佛羅倫斯的票','Vorrei un biglietto per Firenze.','I would like a ticket to Florence.','我想要一張去佛羅倫斯的票。','vor-RÈI un bi-LYÉT-to per fi-RÈN-tse',[
  'Vorrei|I would like|我想要|/vorˈrɛi/|/aɪ wʊd laɪk/|動詞・條件式|把第 1 天熟悉的句首帶到買票情境裡。',
  'un|a|一張、一個|/un/|/ə/|陽性不定冠詞|biglietto 是陽性單數，所以使用 un。',
  'biglietto|ticket|票|/biʎˈʎet.to/|/ˈtɪkɪt/|陽性名詞|gli 發 ʎ 的顎側音，不分開讀成 g-l-i；雙寫 tt 稍微停留。',
  'per|to|往、前往|/per/|/tu/|介系詞|per 在票券情境裡帶出目的地，英文自然譯為 to。',
  'Firenze|Florence|佛羅倫斯|/fiˈrɛn.tse/|/ˈflɔrəns/|城市專有名詞|城市名字首字母大寫。整句先說請求，再說票和目的地。'
]);
addDay('城市交通','問火車幾點出發','A che ora parte il treno?','At what time does the train leave?','火車幾點出發？','a ke Ó-ra PÀR-te il TRÈ-no',[
  'A che|at what|在什麼|/a ke/|/æt wʌt/|疑問詞組的一部分|A che 和 ora 合起來才是完整的「在幾點」。che 裡的 ch 在 e 前發 k。',
  'ora|time|時間、點鐘|/ˈo.ra/|/taɪm/|陰性名詞|A che ora 是詢問時間的固定問法，先一起記住。',
  'parte|leaves|出發|/ˈpar.te/|/livz/|動詞・現在式|partire 的第三人稱單數，配合 il treno。',
  'il|the|陽性定冠詞|/il/|/ðə/|陽性定冠詞|treno 是陽性單數，所以使用 il。',
  'treno|train|火車|/ˈtrɛ.no/|/tren/|陽性名詞|問句裡主詞 il treno 放在 parte 後。整體仍是「火車在幾點出發」。'
]);
addDay('城市交通','這班公車去市中心嗎','Questo autobus va in centro?','Does this bus go to the city center?','這班公車去市中心嗎？','KWÈ-sto ÀU-to-bus va in CHÈN-tro',[
  'Questo|this|這個、這班|/ˈkwes.to/|/ðɪs/|指示形容詞|autobus 是陽性單數，所以使用 questo。',
  'autobus|bus|公車、巴士|/ˈau.to.bus/|/bʌs/|陽性名詞|autobus 的單複數拼寫相同，要從冠詞和上下文判斷數量。',
  'va|goes|去|/va/|/ɡoz/|動詞・現在式|andare 的第三人稱單數是不規則的 va，主詞是這班公車。',
  'in|to|到、往|/in/|/tu/|介系詞|in centro 是慣用搭配，表示「去市中心、在市中心」，依動詞理解。',
  'centro|center|中心、市中心|/ˈtʃɛn.tro/|/ˈsɛntɚ/|陽性名詞|ce 發 tʃe 音。今天用問句語調詢問這班車的方向。'
]);
addDay('住宿旅途','告訴對方你有預約','Ho una prenotazione per stasera.','I have a reservation for this evening.','我有今晚的預約。','Ò Ù-na pre-no-tat-TSIÓ-ne per sta-SÉ-ra',[
  'Ho|I have|我有|/ɔ/|/aɪ hæv/|動詞・現在式|複習 ho；h 不發音，這裡直接表示「我有」。',
  'una|a|一個|/ˈu.na/|/ə/|陰性不定冠詞|prenotazione 是陰性單數，所以使用 una。',
  'prenotazione|reservation|預約、訂位|/pre.no.tatˈtsjo.ne/|/ˌrɛzɚˈveʃən/|陰性名詞|長單字可以慢慢分段 pre-no-ta-zio-ne，重音落在 zio。',
  'per|for|為、供|/per/|/fɔr/|介系詞|per 在這裡引出預約所對應的時間。',
  'stasera|this evening|今晚|/staˈse.ra/|/ðɪs ˈivnɪŋ/|時間副詞|stasera 是一個字，意指今天晚上。整句可用在餐廳或其他預約情境。'
]);
addDay('住宿旅途','安靜的房間','La mia camera è tranquilla.','My room is quiet.','我的房間很安靜。','la MÌ-a KÀ-me-ra È tran-KWÌL-la',[
  'La|the|陰性定冠詞|/la/|/ðə/|陰性定冠詞|義大利文一般名詞前的所有格常搭配定冠詞，所以這裡是 la mia camera。',
  'mia|my|我的|/ˈmi.a/|/maɪ/|所有格形容詞|mia 配合被擁有的東西 camera 的陰性單數，不是依說話者性別決定。',
  'camera|room|房間|/ˈka.me.ra/|/rum/|陰性名詞|義大利文 camera 在這裡是房間，不是英文 camera（相機）。',
  'è|is|是|/ɛ/|/ɪz/|動詞・現在式|è 連接主詞 la mia camera 與形容詞 tranquilla。',
  'tranquilla|quiet|安靜的|/traŋˈkwil.la/|/ˈkwaɪət/|形容詞・陰性單數|tranquilla 配合 camera。重音在 quil，雙寫 ll 要稍作停留。'
]);
addDay('藝術觀光','導覽要多久','Quanto dura la visita guidata?','How long does the guided tour last?','導覽行程持續多久？','KWÀN-to DÙ-ra la VÌ-zi-ta gwi-DÀ-ta',[
  'Quanto|how long|多久|/ˈkwan.to/|/haʊ lɔŋ/|疑問副詞|quanto 搭配 dura 詢問持續時間；這次不是問價格。',
  'dura|lasts|持續|/ˈdu.ra/|/læsts/|動詞・現在式|durare 的第三人稱單數，主詞是 la visita guidata。',
  'la|the|陰性定冠詞|/la/|/ðə/|陰性定冠詞|visita 是陰性單數，使用 la。',
  'visita|visit|參觀、拜訪|/ˈvi.zi.ta/|/ˈvɪzɪt/|陰性名詞|visita 在這裡表示參觀活動，重音在第一音節。',
  'guidata|guided|有導覽的|/ɡwiˈda.ta/|/ˈɡaɪdɪd/|形容詞・陰性單數|guidata 配合 visita。la visita guidata 作為完整名詞組，英文就是 the guided tour。'
]);
addDay('藝術觀光','把明天留給博物館','Vorrei visitare questo museo domani.','I would like to visit this museum tomorrow.','我想明天參觀這間博物館。','vor-RÈI vi-zi-TÀ-re KWÈ-sto mu-ZÈ-o do-MÀ-ni',[
  'Vorrei|I would like|我想要|/vorˈrɛi/|/aɪ wʊd laɪk/|動詞・條件式|Vorrei 後面除了名詞，也可以接動詞不定式，表達想做的事。',
  'visitare|visit|參觀、拜訪|/vi.ziˈta.re/|/ˈvɪzɪt/|動詞・不定式|visitare 保留不定式，接在 Vorrei 後面。',
  'questo|this|這個、這間|/ˈkwes.to/|/ðɪs/|指示形容詞|museo 是陽性單數，所以使用 questo。',
  'museo|museum|博物館|/muˈzɛ.o/|/mjuˈzɪəm/|陽性名詞|museo 的重音在 se，字尾 e-o 分開發音。',
  'domani|tomorrow|明天|/doˈma.ni/|/təˈmɑro/|時間副詞|domani 放在句末，補充想參觀的時間。今晚把請求、行動、地點與時間連起來。'
]);
addDay('藝術觀光','在畫作前停一停','Questo dipinto è molto bello.','This painting is very beautiful.','這幅畫非常美。','KWÈ-sto di-PÌN-to È MÓL-to BÈL-lo',[
  'Questo|this|這個、這幅|/ˈkwes.to/|/ðɪs/|指示形容詞|dipinto 是陽性單數，所以使用 questo。',
  'dipinto|painting|畫作、繪畫作品|/diˈpin.to/|/ˈpentɪŋ/|陽性名詞|dipinto 在這裡當名詞，指一幅畫作。',
  'è|is|是|/ɛ/|/ɪz/|動詞・現在式|用 è 連接畫作和你對它的感受。',
  'molto|very|非常|/ˈmol.to/|/ˈvɛrɪ/|副詞|molto 修飾形容詞 bello。回想第 4 天的 molto buono，句型是一樣的。',
  'bello|beautiful|美的、漂亮的|/ˈbɛl.lo/|/ˈbjutəfəl/|形容詞・陽性單數|bello 配合陽性單數 dipinto。形容詞在 è 後，今天使用完整的 bello。'
]);
addDay('藝術觀光','聊聊你對歷史的興趣','Mi interessa la storia italiana.','I am interested in Italian history.','我對義大利歷史感興趣。','mi in-te-RÈS-sa la STÒ-rya i-ta-LIÀ-na',[
  'Mi|to me|對我|/mi/|/tə mi/|間接受詞代名詞|這裡 mi 是「對我」。整個 mi interessa 自然翻成「我感興趣」。',
  'interessa|interests|使感興趣|/in.teˈrɛs.sa/|/ˈɪntrɪsts/|動詞・現在式|interessare 的第三人稱單數，真正的文法主詞是 la storia italiana。',
  'la|the|陰性定冠詞|/la/|/ðə/|陰性定冠詞|storia 是陰性單數，所以使用 la。',
  'storia|history|歷史、故事|/ˈstɔ.rja/|/ˈhɪstərɪ/|陰性名詞|storia 有歷史與故事兩種常見意思；在這句裡是歷史。',
  'italiana|Italian|義大利的|/i.taˈlja.na/|/ɪˈtæljən/|形容詞・陰性單數|italiana 配合陰性 storia。Mi interessa 的結構和之前的 Mi piace 類似，先整組理解。'
]);
addDay('藝術觀光','走進一座教堂','Oggi voglio vedere questa chiesa.','Today I want to see this church.','今天我想看看這座教堂。','ÒD-dji VÒ-lyo ve-DÉ-re KWÈ-sta KYÈ-za',[
  'Oggi|today|今天|/ˈɔd.dʒi/|/təˈde/|時間副詞|把今天放在句首，先交代時間。',
  'voglio|I want|我想要|/ˈvɔʎ.ʎo/|/aɪ wɑnt/|動詞・現在式|volere 的第一人稱單數現在式。比 Vorrei 直接；這裡是在陳述自己的計畫。',
  'vedere|see|看、看見|/veˈde.re/|/si/|動詞・不定式|voglio 後面的動詞保留不定式，所以使用 vedere。',
  'questa|this|這個、這座|/ˈkwes.ta/|/ðɪs/|指示形容詞|chiesa 是陰性單數，所以使用 questa。',
  'chiesa|church|教堂|/ˈkjɛ.za/|/tʃɝtʃ/|陰性名詞|ch 在 i 前保持 k 音，chie 連成 kjɛ，與英文 church 的起始音不同。'
]);
addDay('藝術觀光','請對方幫忙看地圖','Puoi aiutarmi con questa mappa?','Can you help me with this map?','你可以幫我看看這張地圖嗎？','pwòi a-yu-TÀR-mi kon KWÈ-sta MÀP-pa',[
  'Puoi|can you|你可以嗎|/pwɔi/|/kæn ju/|動詞・現在式|這是對熟悉對象的非正式 tu 問法。正式稱呼可使用 Può。',
  'aiutarmi|help me|幫助我|/a.juˈtar.mi/|/hɛlp mi/|不定式＋代名詞|aiutare 去掉末尾 e，再加 mi，成為 aiutarmi。mi 在這裡是「我」這個受詞。',
  'con|with|在……方面、用|/kon/|/wɪð/|介系詞|con 引出需要協助的事情或物品；這裡是地圖。',
  'questa|this|這個、這張|/ˈkwes.ta/|/ðɪs/|指示形容詞|mappa 是陰性單數，所以使用 questa。',
  'mappa|map|地圖|/ˈmap.pa/|/mæp/|陰性名詞|雙寫 pp 稍微停留。把 Puoi aiutarmi 當成一個請求，再接 con questa mappa。'
]);
addDay('藝術觀光','廣場一直開放著','La piazza è sempre aperta.','The square is always open.','廣場一直開放著。','la PIÀT-tsa È SÈM-pre a-PÈR-ta',[
  'La|the|陰性定冠詞|/la/|/ðə/|陰性定冠詞|piazza 是陰性單數，所以使用 la。',
  'piazza|square|廣場|/ˈpjat.tsa/|/skwɛr/|陰性名詞|雙寫 zz 發較長的 ts 音。不是英文 square 的發音。',
  'è|is|是|/ɛ/|/ɪz/|動詞・現在式|è 連接主詞和開放的狀態。',
  'sempre|always|總是、一直|/ˈsɛm.pre/|/ˈɔlwez/|頻率副詞|sempre 用來描述這個狀態一直持續，在這句裡放在 è 後面。',
  'aperta|open|開放的、開著的|/aˈpɛr.ta/|/ˈopən/|形容詞・陰性單數|aperta 配合陰性 piazza。本句作為語言練習；實際景點是否開放仍以現場資訊為準。'
]);
addDay('藝術觀光','明天搭火車去佛羅倫斯','Domani vado a Firenze in treno.','Tomorrow I am going to Florence by train.','明天我要搭火車去佛羅倫斯。','do-MÀ-ni VÀ-do a fi-RÈN-tse in TRÈ-no',[
  'Domani|tomorrow|明天|/doˈma.ni/|/təˈmɑro/|時間副詞|domani 說明未來時間；日常計畫也常搭配現在式來表達。',
  'vado|I go|我去|/ˈva.do/|/aɪ ɡo/|動詞・現在式|andare 的第一人稱單數是不規則的 vado。英文這裡自然譯成 I am going。',
  'a|to|到、往|/a/|/tu/|介系詞|表示前往城市時常用 a，這裡接城市 Firenze。',
  'Firenze|Florence|佛羅倫斯|/fiˈrɛn.tse/|/ˈflɔrəns/|城市專有名詞|再次複習城市的義大利文名稱與英文名稱。',
  'in treno|by train|搭火車|/in ˈtrɛ.no/|/baɪ tren/|交通方式詞組|in treno 是表達交通方式的搭配，中間不加冠詞。整句依序說時間、行動、目的地與交通方式。'
]);
addDay('藝術觀光','總有一天，再回到這裡','Vorrei tornare qui un giorno.','I would like to come back here one day.','我想有一天再回到這裡。','vor-RÈI tor-NÀ-re kwi un DJÓR-no',[
  'Vorrei|I would like|我想要|/vorˈrɛi/|/aɪ wʊd laɪk/|動詞・條件式|第 30 天回到一開始的 Vorrei，這次用它說出一個願望。',
  'tornare|come back|回來、返回|/torˈna.re/|/kʌm bæk/|動詞・不定式|tornare 保留不定式，接在 Vorrei 後面。',
  'qui|here|這裡|/kwi/|/hɪr/|地點副詞|qui 是一個音節，直接放在 tornare 後面，表示返回的地方。',
  'un|one|一個|/un/|/wʌn/|不定冠詞／數詞|在 un giorno 這個時間詞組裡，un 對應「某一個」。',
  'giorno|day|天、日子|/ˈdʒor.no/|/de/|陽性名詞|un giorno 可以表示未來的「有一天」。將整句慢慢說出來，為第一個月留下一個想再出發的願望。'
]);

// Prepared travel lessons beyond the first month.
window.LESSONS.push(...[
  {
    "id": 31,
    "topic": "旅遊交通",
    "title": "搭公車前先買票",
    "it": "Prima compro un biglietto.",
    "en": "First I buy a ticket.",
    "zh": "我先買一張票。",
    "pronunciation": "Prima compro un biglietto.",
    "words": [
      {
        "it": "Prima",
        "en": "first",
        "zh": "首先",
        "ipa": "/ˈpri.ma/",
        "kk": "/fɝst/",
        "pos": "副詞",
        "note": "prima 放在句首，先說明動作順序。",
        "hint": ""
      },
      {
        "it": "compro",
        "en": "I buy",
        "zh": "我買",
        "ipa": "/ˈkom.pro/",
        "kk": "/aɪ baɪ/",
        "pos": "動詞",
        "note": "comprare 的第一人稱單數現在式。",
        "hint": ""
      },
      {
        "it": "un",
        "en": "a",
        "zh": "一張",
        "ipa": "/un/",
        "kk": "/ə/",
        "pos": "不定冠詞",
        "note": "biglietto 是陽性單數，搭配 un。",
        "hint": ""
      },
      {
        "it": "biglietto",
        "en": "ticket",
        "zh": "票",
        "ipa": "/biʎˈʎet.to/",
        "kk": "/ˈtɪkɪt/",
        "pos": "名詞",
        "note": "雙寫 tt 的音稍微停留。",
        "hint": ""
      },
      {
        "it": "comprare",
        "en": "to buy",
        "zh": "購買",
        "ipa": "/komˈpra.re/",
        "kk": "/tə baɪ/",
        "pos": "不定式",
        "note": "用 compro 描述自己的動作。",
        "hint": ""
      }
    ]
  },
  {
    "id": 32,
    "topic": "旅遊交通",
    "title": "詢問公車停靠站",
    "it": "Questo autobus ferma qui?",
    "en": "Does this bus stop here?",
    "zh": "這班公車在這裡停嗎？",
    "pronunciation": "Questo autobus ferma qui?",
    "words": [
      {
        "it": "Questo",
        "en": "this",
        "zh": "這個",
        "ipa": "/ˈkwes.to/",
        "kk": "/ðɪs/",
        "pos": "指示形容詞",
        "note": "autobus 是陽性單數，用 questo。",
        "hint": ""
      },
      {
        "it": "autobus",
        "en": "bus",
        "zh": "公車",
        "ipa": "/ˈau.to.bus/",
        "kk": "/bʌs/",
        "pos": "名詞",
        "note": "autobus 的單複數形式相同。",
        "hint": ""
      },
      {
        "it": "ferma",
        "en": "stops",
        "zh": "停靠",
        "ipa": "/ˈfer.ma/",
        "kk": "/stɑps/",
        "pos": "動詞",
        "note": "fermare 的第三人稱單數，這裡表示停靠。",
        "hint": ""
      },
      {
        "it": "qui",
        "en": "here",
        "zh": "這裡",
        "ipa": "/kwi/",
        "kk": "/hɪr/",
        "pos": "副詞",
        "note": "詢問目前這個位置。",
        "hint": ""
      },
      {
        "it": "fermata",
        "en": "bus stop",
        "zh": "公車站",
        "ipa": "/ferˈma.ta/",
        "kk": "/bʌs stɑp/",
        "pos": "名詞",
        "note": "la fermata 表示停靠站。",
        "hint": ""
      }
    ]
  },
  {
    "id": 33,
    "topic": "旅遊交通",
    "title": "走路去市中心",
    "it": "Vado in centro a piedi.",
    "en": "I am walking to the city centre.",
    "zh": "我要走路去市中心。",
    "pronunciation": "Vado in centro a piedi.",
    "words": [
      {
        "it": "Vado",
        "en": "I go",
        "zh": "我去",
        "ipa": "/ˈva.do/",
        "kk": "/aɪ ɡo/",
        "pos": "動詞",
        "note": "andare 的第一人稱單數。",
        "hint": ""
      },
      {
        "it": "in centro",
        "en": "to the city centre",
        "zh": "往市中心",
        "ipa": "/in ˈtʃɛn.tro/",
        "kk": "/tə ðə ˈsɪtɪ ˈsɛntɚ/",
        "pos": "地點詞組",
        "note": "in centro 是常見搭配，表示去市中心或在市中心。",
        "hint": ""
      },
      {
        "it": "a piedi",
        "en": "on foot",
        "zh": "步行",
        "ipa": "/a ˈpjɛ.di/",
        "kk": "/ɑn fʊt/",
        "pos": "方式詞組",
        "note": "固定用法，表示走路。",
        "hint": ""
      },
      {
        "it": "strada",
        "en": "street",
        "zh": "街道",
        "ipa": "/ˈstra.da/",
        "kk": "/strit/",
        "pos": "名詞",
        "note": "la strada 也可表示道路。",
        "hint": ""
      },
      {
        "it": "vicino",
        "en": "near",
        "zh": "附近的",
        "ipa": "/viˈtʃi.no/",
        "kk": "/nɪr/",
        "pos": "形容詞或副詞",
        "note": "vicino a 加地點，表示靠近某處。",
        "hint": ""
      }
    ]
  },
  {
    "id": 34,
    "topic": "旅遊交通",
    "title": "詢問回程班次",
    "it": "Quando parte il prossimo treno?",
    "en": "When does the next train leave?",
    "zh": "下一班火車什麼時候出發？",
    "pronunciation": "Quando parte il prossimo treno?",
    "words": [
      {
        "it": "Quando",
        "en": "when",
        "zh": "何時",
        "ipa": "/ˈkwan.do/",
        "kk": "/wɛn/",
        "pos": "疑問副詞",
        "note": "quando 用來詢問時間。",
        "hint": ""
      },
      {
        "it": "parte",
        "en": "leaves",
        "zh": "出發",
        "ipa": "/ˈpar.te/",
        "kk": "/livz/",
        "pos": "動詞",
        "note": "partire 的第三人稱單數。",
        "hint": ""
      },
      {
        "it": "il",
        "en": "the",
        "zh": "陽性定冠詞",
        "ipa": "/il/",
        "kk": "/ðə/",
        "pos": "定冠詞",
        "note": "對應陽性單數 treno。",
        "hint": ""
      },
      {
        "it": "prossimo",
        "en": "next",
        "zh": "下一個",
        "ipa": "/ˈprɔs.si.mo/",
        "kk": "/nɛkst/",
        "pos": "形容詞",
        "note": "prossimo 配合陽性單數 treno。",
        "hint": ""
      },
      {
        "it": "treno",
        "en": "train",
        "zh": "火車",
        "ipa": "/ˈtrɛ.no/",
        "kk": "/tren/",
        "pos": "名詞",
        "note": "il prossimo treno 指下一班火車。",
        "hint": ""
      }
    ]
  }
]);

window.LESSONS.push({
  "id": 35,
  "topic": "旅遊日常",
  "title": "確認商店的營業時間",
  "it": "A che ora apre il negozio?",
  "en": "What time does the shop open?",
  "zh": "商店幾點開門？",
  "pronunciation": "/a ke ˈɔ.ra ˈa.pre il neˈɡɔt.tsjo/",
  "words": [
    {
      "it": "A che ora",
      "en": "what time",
      "zh": "幾點",
      "ipa": "/a ke ˈɔ.ra/",
      "kk": "/wɑt taɪm/",
      "pos": "疑問詞組",
      "note": "a che ora 用來詢問具體時刻。",
      "hint": ""
    },
    {
      "it": "apre",
      "en": "opens",
      "zh": "開門、開始營業",
      "ipa": "/ˈa.pre/",
      "kk": "/ˈopənz/",
      "pos": "動詞・現在式",
      "note": "aprire 的第三人稱單數現在式。",
      "hint": ""
    },
    {
      "it": "il",
      "en": "the",
      "zh": "陽性定冠詞",
      "ipa": "/il/",
      "kk": "/ðə/",
      "pos": "定冠詞",
      "note": "negozio 是陽性單數名詞，前面用 il。",
      "hint": ""
    },
    {
      "it": "negozio",
      "en": "shop",
      "zh": "商店",
      "ipa": "/neˈɡɔt.tsjo/",
      "kk": "/ʃɑp/",
      "pos": "陽性名詞",
      "note": "il negozio 是單數，i negozi 是複數。",
      "hint": ""
    },
    {
      "it": "orario",
      "en": "opening hours",
      "zh": "營業時間、時間表",
      "ipa": "/oˈra.rjo/",
      "kk": "/ˈopənɪŋ aʊɚz/",
      "pos": "陽性名詞",
      "note": "orario di apertura 指開放或營業時間。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 36,
  "topic": "旅遊日常",
  "title": "商店關門前回來",
  "it": "Torno prima che il negozio chiuda.",
  "en": "I will come back before the shop closes.",
  "zh": "我會在商店關門前回來。",
  "pronunciation": "/ˈtor.no ˈpri.ma ke il neˈɡɔt.tsjo ˈkju.da/",
  "words": [
    {
      "it": "Torno",
      "en": "I come back",
      "zh": "我回來",
      "ipa": "/ˈtor.no/",
      "kk": "/aɪ kʌm bæk/",
      "pos": "動詞・現在式",
      "note": "tornare 的第一人稱單數，這裡用現在式表達接下來的打算。",
      "hint": ""
    },
    {
      "it": "prima che",
      "en": "before",
      "zh": "在……之前",
      "ipa": "/ˈpri.ma ke/",
      "kk": "/bɪˈfɔr/",
      "pos": "連接詞組",
      "note": "prima che 引導尚未發生的事情，後面常用虛擬式。",
      "hint": ""
    },
    {
      "it": "il negozio",
      "en": "the shop",
      "zh": "商店",
      "ipa": "/il neˈɡɔt.tsjo/",
      "kk": "/ðə ʃɑp/",
      "pos": "名詞詞組",
      "note": "il 搭配陽性單數 negozio。",
      "hint": ""
    },
    {
      "it": "chiuda",
      "en": "closes",
      "zh": "關門",
      "ipa": "/ˈkju.da/",
      "kk": "/ˈklozɪz/",
      "pos": "動詞・現在虛擬式",
      "note": "chiudere 的現在虛擬式，用在 prima che 之後。",
      "hint": ""
    },
    {
      "it": "chiudere",
      "en": "to close",
      "zh": "關閉",
      "ipa": "/ˈkju.de.re/",
      "kk": "/tə kloz/",
      "pos": "動詞・不定式",
      "note": "chiudere 是原形，關門的現在式是 chiude，虛擬式是 chiuda。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 37,
  "topic": "旅遊日常",
  "title": "請店員再說一次",
  "it": "Può ripetere il prezzo, per favore?",
  "en": "Could you repeat the price, please?",
  "zh": "可以請您再說一次價格嗎？",
  "pronunciation": "/pwɔ riˈpɛ.te.re il ˈprɛt.tso per faˈvo.re/",
  "words": [
    {
      "it": "Può",
      "en": "could you",
      "zh": "您可以嗎",
      "ipa": "/pwɔ/",
      "kk": "/kʊd ju/",
      "pos": "動詞・現在式",
      "note": "使用正式稱呼 Lei，對店員禮貌地提出請求。",
      "hint": ""
    },
    {
      "it": "ripetere",
      "en": "to repeat",
      "zh": "重複、再說一次",
      "ipa": "/riˈpɛ.te.re/",
      "kk": "/tə rɪˈpit/",
      "pos": "動詞・不定式",
      "note": "跟在 Può 後面使用原形。",
      "hint": ""
    },
    {
      "it": "il",
      "en": "the",
      "zh": "陽性定冠詞",
      "ipa": "/il/",
      "kk": "/ðə/",
      "pos": "定冠詞",
      "note": "對應陽性單數 prezzo。",
      "hint": ""
    },
    {
      "it": "prezzo",
      "en": "price",
      "zh": "價格",
      "ipa": "/ˈprɛt.tso/",
      "kk": "/praɪs/",
      "pos": "陽性名詞",
      "note": "il prezzo 表示一個價格，複數是 i prezzi。",
      "hint": ""
    },
    {
      "it": "per favore",
      "en": "please",
      "zh": "請、麻煩您",
      "ipa": "/per faˈvo.re/",
      "kk": "/pliz/",
      "pos": "禮貌詞組",
      "note": "可放在請求句末，讓語氣更有禮貌。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 38,
  "topic": "旅遊交通",
  "title": "先寄放行李",
  "it": "Dove posso lasciare la valigia?",
  "en": "Where can I leave my suitcase?",
  "zh": "我可以把行李箱放在哪裡？",
  "pronunciation": "/ˈdo.ve ˈpɔs.so laʃˈʃa.re la vaˈli.dʒa/",
  "words": [
    {
      "it": "Dove",
      "en": "where",
      "zh": "哪裡",
      "ipa": "/ˈdo.ve/",
      "kk": "/wɛr/",
      "pos": "疑問副詞",
      "note": "放在句首詢問地點。",
      "hint": ""
    },
    {
      "it": "posso",
      "en": "can I",
      "zh": "我可以嗎",
      "ipa": "/ˈpɔs.so/",
      "kk": "/kæn aɪ/",
      "pos": "動詞・現在式",
      "note": "potere 的第一人稱單數，後接不定式。",
      "hint": ""
    },
    {
      "it": "lasciare",
      "en": "to leave",
      "zh": "留下、寄放",
      "ipa": "/laʃˈʃa.re/",
      "kk": "/tə liv/",
      "pos": "動詞・不定式",
      "note": "此處是把物品暫時放在某處，不是離開的意思。",
      "hint": ""
    },
    {
      "it": "la",
      "en": "the",
      "zh": "陰性定冠詞",
      "ipa": "/la/",
      "kk": "/ðə/",
      "pos": "定冠詞",
      "note": "valigia 是陰性單數，搭配 la。",
      "hint": ""
    },
    {
      "it": "valigia",
      "en": "suitcase",
      "zh": "行李箱",
      "ipa": "/vaˈli.dʒa/",
      "kk": "/ˈsutˌkes/",
      "pos": "陰性名詞",
      "note": "la valigia 是一個行李箱，複數為 le valigie。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 39,
  "topic": "藝術觀光",
  "title": "確認票券包含展覽",
  "it": "Il biglietto include la mostra?",
  "en": "Does the ticket include the exhibition?",
  "zh": "這張票包含展覽嗎？",
  "pronunciation": "/il biʎˈʎet.to inˈklu.de la ˈmɔ.stra/",
  "words": [
    {
      "it": "Il",
      "en": "the",
      "zh": "陽性定冠詞",
      "ipa": "/il/",
      "kk": "/ðə/",
      "pos": "定冠詞",
      "note": "對應陽性單數 biglietto。",
      "hint": ""
    },
    {
      "it": "biglietto",
      "en": "ticket",
      "zh": "票券",
      "ipa": "/biʎˈʎet.to/",
      "kk": "/ˈtɪkɪt/",
      "pos": "陽性名詞",
      "note": "這裡指手上的門票。",
      "hint": ""
    },
    {
      "it": "include",
      "en": "includes",
      "zh": "包含",
      "ipa": "/inˈklu.de/",
      "kk": "/ɪnˈkludz/",
      "pos": "動詞・現在式",
      "note": "includere 的第三人稱單數，主詞是 il biglietto。",
      "hint": ""
    },
    {
      "it": "la",
      "en": "the",
      "zh": "陰性定冠詞",
      "ipa": "/la/",
      "kk": "/ðə/",
      "pos": "定冠詞",
      "note": "對應陰性單數 mostra。",
      "hint": ""
    },
    {
      "it": "mostra",
      "en": "exhibition",
      "zh": "展覽",
      "ipa": "/ˈmɔ.stra/",
      "kk": "/ˌɛksəˈbɪʃən/",
      "pos": "陰性名詞",
      "note": "la mostra 可指特展；詢問是否包含在票價中。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 40,
  "topic": "藝術觀光",
  "title": "詢問是否需要預約",
  "it": "È possibile entrare senza prenotazione?",
  "en": "Is it possible to enter without a reservation?",
  "zh": "沒有預約可以入場嗎？",
  "pronunciation": "/ɛ posˈsi.bi.le enˈtra.re ˈsɛn.tsa pre.no.tatˈtsjo.ne/",
  "words": [
    {
      "it": "È",
      "en": "is",
      "zh": "是",
      "ipa": "/ɛ/",
      "kk": "/ɪz/",
      "pos": "動詞・現在式",
      "note": "essere 的第三人稱單數，重音符號不可省略。",
      "hint": ""
    },
    {
      "it": "possibile",
      "en": "possible",
      "zh": "可能的、可行的",
      "ipa": "/posˈsi.bi.le/",
      "kk": "/ˈpɑsəbəl/",
      "pos": "形容詞",
      "note": "È possibile 加不定式，可詢問某事是否可行。",
      "hint": ""
    },
    {
      "it": "entrare",
      "en": "to enter",
      "zh": "進入、入場",
      "ipa": "/enˈtra.re/",
      "kk": "/tə ˈɛntɚ/",
      "pos": "動詞・不定式",
      "note": "在此詢問能否進入展場或景點。",
      "hint": ""
    },
    {
      "it": "senza",
      "en": "without",
      "zh": "沒有",
      "ipa": "/ˈsɛn.tsa/",
      "kk": "/wɪˈðaʊt/",
      "pos": "介系詞",
      "note": "後面直接接名詞。",
      "hint": ""
    },
    {
      "it": "prenotazione",
      "en": "reservation",
      "zh": "預約",
      "ipa": "/pre.no.tatˈtsjo.ne/",
      "kk": "/ˌrɛzɚˈveʃən/",
      "pos": "陰性名詞",
      "note": "senza prenotazione 表示沒有事先預約。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 41,
  "topic": "旅遊交通",
  "title": "找到買票的地方",
  "it": "Scusi, dove si compra il biglietto?",
  "en": "Excuse me, where can I buy the ticket?",
  "zh": "不好意思，請問在哪裡買票？",
  "pronunciation": "/ˈsku.zi ˈdo.ve si ˈkom.pra il biʎˈʎet.to/",
  "words": [
    {
      "it": "Scusi",
      "en": "excuse me",
      "zh": "不好意思、請問",
      "ipa": "/ˈsku.zi/",
      "kk": "/ɪkˈskjuz mi/",
      "pos": "禮貌用語",
      "note": "對不熟識的人，用正式稱呼 Lei 的 scusi 開口。",
      "hint": ""
    },
    {
      "it": "dove",
      "en": "where",
      "zh": "哪裡",
      "ipa": "/ˈdo.ve/",
      "kk": "/wɛr/",
      "pos": "疑問副詞",
      "note": "詢問購票地點。",
      "hint": ""
    },
    {
      "it": "si compra",
      "en": "one buys",
      "zh": "可以買、一般人買",
      "ipa": "/si ˈkom.pra/",
      "kk": "/wʌn baɪz/",
      "pos": "動詞詞組",
      "note": "這裡用 si 的一般人稱用法，詢問一般要到哪裡買票。",
      "hint": ""
    },
    {
      "it": "il",
      "en": "the",
      "zh": "陽性定冠詞",
      "ipa": "/il/",
      "kk": "/ðə/",
      "pos": "定冠詞",
      "note": "對應陽性單數 biglietto。",
      "hint": ""
    },
    {
      "it": "biglietto",
      "en": "ticket",
      "zh": "票",
      "ipa": "/biʎˈʎet.to/",
      "kk": "/ˈtɪkɪt/",
      "pos": "陽性名詞",
      "note": "依現場情境，可指車票或門票。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 42,
  "topic": "住宿日常",
  "title": "預訂兩張床的房間",
  "it": "Vorrei una camera con due letti.",
  "en": "I would like a room with two beds.",
  "zh": "我想要一間有兩張床的房間。",
  "pronunciation": "/vorˈrɛi ˈu.na ˈka.me.ra kon ˈdu.e ˈlɛt.ti/",
  "words": [
    {
      "it": "Vorrei",
      "en": "I would like",
      "zh": "我想要",
      "ipa": "/vorˈrɛi/",
      "kk": "/aɪ wʊd laɪk/",
      "pos": "動詞・條件式",
      "note": "用於禮貌地表達住宿需求。",
      "hint": ""
    },
    {
      "it": "una camera",
      "en": "a room",
      "zh": "一間房間",
      "ipa": "/ˈu.na ˈka.me.ra/",
      "kk": "/ə rum/",
      "pos": "名詞詞組",
      "note": "camera 是陰性名詞，搭配 una。",
      "hint": ""
    },
    {
      "it": "con",
      "en": "with",
      "zh": "有、附有",
      "ipa": "/kon/",
      "kk": "/wɪð/",
      "pos": "介系詞",
      "note": "在房間描述中，表示房間配有什麼。",
      "hint": ""
    },
    {
      "it": "due",
      "en": "two",
      "zh": "二、兩個",
      "ipa": "/ˈdu.e/",
      "kk": "/tu/",
      "pos": "數詞",
      "note": "due 的詞形不隨名詞性別改變。",
      "hint": ""
    },
    {
      "it": "letti",
      "en": "beds",
      "zh": "床（複數）",
      "ipa": "/ˈlɛt.ti/",
      "kk": "/bɛdz/",
      "pos": "陽性複數名詞",
      "note": "letto 的複數是 letti；due letti 表示兩張床。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 43,
  "topic": "住宿日常",
  "title": "確認房價包含早餐",
  "it": "La colazione è inclusa nel prezzo.",
  "en": "Breakfast is included in the price.",
  "zh": "早餐包含在價格裡。",
  "pronunciation": "/la ko.latˈtsjo.ne ɛ inˈklu.za nel ˈprɛt.tso/",
  "words": [
    {
      "it": "La colazione",
      "en": "breakfast",
      "zh": "早餐",
      "ipa": "/la ko.latˈtsjo.ne/",
      "kk": "/ˈbrɛkfəst/",
      "pos": "陰性名詞詞組",
      "note": "colazione 是陰性單數名詞，這裡搭配定冠詞 la。",
      "hint": ""
    },
    {
      "it": "è",
      "en": "is",
      "zh": "是",
      "ipa": "/ɛ/",
      "kk": "/ɪz/",
      "pos": "動詞・第三人稱單數",
      "note": "essere 的第三人稱單數形式，重音符號不可省略。",
      "hint": ""
    },
    {
      "it": "inclusa",
      "en": "included",
      "zh": "包含的",
      "ipa": "/inˈklu.za/",
      "kk": "/ɪnˈkludɪd/",
      "pos": "過去分詞・陰性單數",
      "note": "inclusa 與陰性名詞 colazione 呼應；è inclusa 表示已包含。",
      "hint": ""
    },
    {
      "it": "nel",
      "en": "in the",
      "zh": "在……裡",
      "ipa": "/nel/",
      "kk": "/ɪn ðə/",
      "pos": "冠詞化介系詞",
      "note": "in 加陽性單數定冠詞 il 合成 nel。",
      "hint": ""
    },
    {
      "it": "prezzo",
      "en": "price",
      "zh": "價格",
      "ipa": "/ˈprɛt.tso/",
      "kk": "/praɪs/",
      "pos": "陽性名詞",
      "note": "nel prezzo 指包含在房價或所報價格之內。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 44,
  "topic": "住宿日常",
  "title": "請多給一條毛巾",
  "it": "Posso avere un altro asciugamano?",
  "en": "May I have another towel?",
  "zh": "可以再給我一條毛巾嗎？",
  "pronunciation": "/ˈpɔs.so aˈve.re un ˈal.tro aʃ.ʃu.ɡaˈma.no/",
  "words": [
    {
      "it": "Posso",
      "en": "may I",
      "zh": "我可以嗎",
      "ipa": "/ˈpɔs.so/",
      "kk": "/me aɪ/",
      "pos": "動詞・第一人稱單數",
      "note": "potere 的第一人稱單數，句首搭配疑問語調可提出請求。",
      "hint": ""
    },
    {
      "it": "avere",
      "en": "have",
      "zh": "有、取得",
      "ipa": "/aˈve.re/",
      "kk": "/hæv/",
      "pos": "動詞・不定詞",
      "note": "Posso 後面的動詞使用不定詞 avere。",
      "hint": ""
    },
    {
      "it": "un",
      "en": "a",
      "zh": "一個、一條",
      "ipa": "/un/",
      "kk": "/ə/",
      "pos": "不定冠詞",
      "note": "asciugamano 是陽性名詞，使用 un。",
      "hint": ""
    },
    {
      "it": "altro",
      "en": "another",
      "zh": "另一個、再一個",
      "ipa": "/ˈal.tro/",
      "kk": "/əˈnʌðɚ/",
      "pos": "形容詞・陽性單數",
      "note": "un altro 表示再一個，陽性形式不加撇號。",
      "hint": ""
    },
    {
      "it": "asciugamano",
      "en": "towel",
      "zh": "毛巾",
      "ipa": "/aʃ.ʃu.ɡaˈma.no/",
      "kk": "/ˈtaʊəl/",
      "pos": "陽性名詞",
      "note": "可向住宿人員提出再拿一條毛巾的需求。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 45,
  "topic": "住宿日常",
  "title": "詢問退房時間",
  "it": "A che ora devo lasciare la camera?",
  "en": "What time must I leave the room?",
  "zh": "我必須在幾點離開房間？",
  "pronunciation": "/a ke ˈo.ra ˈdɛ.vo laʃˈʃa.re la ˈka.me.ra/",
  "words": [
    {
      "it": "A che ora",
      "en": "what time",
      "zh": "幾點",
      "ipa": "/a ke ˈo.ra/",
      "kk": "/wɑt taɪm/",
      "pos": "疑問詞組",
      "note": "用於詢問確切時間；住宿情境中可詢問退房時間。",
      "hint": ""
    },
    {
      "it": "devo",
      "en": "I must",
      "zh": "我必須",
      "ipa": "/ˈdɛ.vo/",
      "kk": "/aɪ mʌst/",
      "pos": "動詞・第一人稱單數",
      "note": "dovere 的第一人稱單數，後接不定詞。",
      "hint": ""
    },
    {
      "it": "lasciare",
      "en": "leave",
      "zh": "離開、留下",
      "ipa": "/laʃˈʃa.re/",
      "kk": "/liv/",
      "pos": "動詞・不定詞",
      "note": "這裡指離開並交還住宿房間。",
      "hint": ""
    },
    {
      "it": "la",
      "en": "the",
      "zh": "陰性定冠詞",
      "ipa": "/la/",
      "kk": "/ðə/",
      "pos": "定冠詞",
      "note": "與陰性單數名詞 camera 搭配。",
      "hint": ""
    },
    {
      "it": "camera",
      "en": "room",
      "zh": "房間",
      "ipa": "/ˈka.me.ra/",
      "kk": "/rum/",
      "pos": "陰性名詞",
      "note": "住宿情境的 camera 指客房，不是照相機。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 46,
  "topic": "餐廳日常",
  "title": "預訂明天的餐桌",
  "it": "Posso prenotare un tavolo per domani?",
  "en": "May I book a table for tomorrow?",
  "zh": "我可以預訂明天的餐桌嗎？",
  "pronunciation": "/ˈpɔs.so pre.noˈta.re un ˈta.vo.lo per doˈma.ni/",
  "words": [
    {
      "it": "Posso",
      "en": "may I",
      "zh": "我可以嗎",
      "ipa": "/ˈpɔs.so/",
      "kk": "/me aɪ/",
      "pos": "動詞・第一人稱單數",
      "note": "句首用 Posso 加不定詞，禮貌地提出請求。",
      "hint": ""
    },
    {
      "it": "prenotare",
      "en": "book",
      "zh": "預訂",
      "ipa": "/pre.noˈta.re/",
      "kk": "/bʊk/",
      "pos": "動詞・不定詞",
      "note": "可用於預訂餐桌、房間或門票；這裡 book 是動詞，不是書本。",
      "hint": ""
    },
    {
      "it": "un tavolo",
      "en": "a table",
      "zh": "一張餐桌",
      "ipa": "/un ˈta.vo.lo/",
      "kk": "/ə ˈtebəl/",
      "pos": "陽性名詞詞組",
      "note": "在餐廳預約情境中，un tavolo 指一桌座位。",
      "hint": ""
    },
    {
      "it": "per",
      "en": "for",
      "zh": "為、預定於",
      "ipa": "/per/",
      "kk": "/fɔr/",
      "pos": "介系詞",
      "note": "per domani 指安排在明天。",
      "hint": ""
    },
    {
      "it": "domani",
      "en": "tomorrow",
      "zh": "明天",
      "ipa": "/doˈma.ni/",
      "kk": "/təˈmɑro/",
      "pos": "時間副詞",
      "note": "可用於說明預約或行程的日期。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 47,
  "topic": "藝術觀光",
  "title": "看懂每週休館的說法",
  "it": "Il museo è chiuso il lunedì.",
  "en": "The museum is closed on Mondays.",
  "zh": "博物館每逢週一休館。",
  "pronunciation": "/il muˈzɛ.o ɛ ˈkju.zo il lu.neˈdi/",
  "words": [
    {
      "it": "Il museo",
      "en": "the museum",
      "zh": "博物館",
      "ipa": "/il muˈzɛ.o/",
      "kk": "/ðə mjuˈziəm/",
      "pos": "陽性名詞詞組",
      "note": "museo 是陽性單數名詞，搭配 il。",
      "hint": ""
    },
    {
      "it": "è",
      "en": "is",
      "zh": "是、處於",
      "ipa": "/ɛ/",
      "kk": "/ɪz/",
      "pos": "動詞・第三人稱單數",
      "note": "è chiuso 用來描述關閉的狀態。",
      "hint": ""
    },
    {
      "it": "chiuso",
      "en": "closed",
      "zh": "關閉的、休館的",
      "ipa": "/ˈkju.zo/",
      "kk": "/klozd/",
      "pos": "形容詞・陽性單數",
      "note": "chiuso 與陽性單數 museo 呼應；句子是練習休館說法的例句。",
      "hint": ""
    },
    {
      "it": "il",
      "en": "the",
      "zh": "陽性定冠詞",
      "ipa": "/il/",
      "kk": "/ðə/",
      "pos": "定冠詞",
      "note": "星期前加 il，表示每週該日固定發生的事。",
      "hint": ""
    },
    {
      "it": "lunedì",
      "en": "Monday",
      "zh": "星期一",
      "ipa": "/lu.neˈdi/",
      "kk": "/ˈmʌnde/",
      "pos": "星期名詞",
      "note": "單獨 lunedì 可指某個星期一；il lunedì 表示每週一。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 48,
  "topic": "購物生活",
  "title": "詢問附近的超級市場",
  "it": "C'è un supermercato qui vicino?",
  "en": "Is there a supermarket nearby?",
  "zh": "這附近有超級市場嗎？",
  "pronunciation": "/tʃɛ un su.per.merˈka.to kwi viˈtʃi.no/",
  "words": [
    {
      "it": "C'è",
      "en": "is there",
      "zh": "有……嗎",
      "ipa": "/tʃɛ/",
      "kk": "/ɪz ðɛr/",
      "pos": "存在句・第三人稱單數",
      "note": "c’è 是 ci è 的省音形式。以疑問語調朗讀，就能詢問某個地方有沒有一樣東西。",
      "hint": ""
    },
    {
      "it": "un",
      "en": "a",
      "zh": "一個",
      "ipa": "/un/",
      "kk": "/ə/",
      "pos": "陽性不定冠詞",
      "note": "supermercato 是陽性單數名詞，前面用 un。",
      "hint": ""
    },
    {
      "it": "supermercato",
      "en": "supermarket",
      "zh": "超級市場",
      "ipa": "/su.per.merˈka.to/",
      "kk": "/ˈsupɚˌmɑrkɪt/",
      "pos": "陽性名詞",
      "note": "重音在 ca；可用來詢問購買日用品或食物的地方。",
      "hint": ""
    },
    {
      "it": "qui",
      "en": "here",
      "zh": "這裡",
      "ipa": "/kwi/",
      "kk": "/hɪr/",
      "pos": "地方副詞",
      "note": "qui 指說話者所在的這裡。qui vicino 可連在一起理解為「這附近」。",
      "hint": ""
    },
    {
      "it": "vicino",
      "en": "nearby",
      "zh": "附近、靠近",
      "ipa": "/viˈtʃi.no/",
      "kk": "/ˈnɪrˌbaɪ/",
      "pos": "地方副詞",
      "note": "這句的 vicino 表示地點接近；完整詢問是 C’è un supermercato qui vicino?。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 49,
  "topic": "購物生活",
  "title": "詢問能否使用手機付款",
  "it": "Posso pagare con il telefono?",
  "en": "Can I pay with my phone?",
  "zh": "我可以用手機付款嗎？",
  "pronunciation": "/ˈpɔs.so paˈɡa.re kon il teˈlɛ.fo.no/",
  "words": [
    {
      "it": "Posso",
      "en": "can I",
      "zh": "我可以嗎",
      "ipa": "/ˈpɔs.so/",
      "kk": "/kæn aɪ/",
      "pos": "動詞・現在式第一人稱單數",
      "note": "posso 是 potere 的第一人稱單數，後接原形動詞；句尾上揚可用來詢問是否允許。",
      "hint": ""
    },
    {
      "it": "pagare",
      "en": "pay",
      "zh": "付款",
      "ipa": "/paˈɡa.re/",
      "kk": "/pe/",
      "pos": "動詞原形",
      "note": "放在 posso 後面時維持原形：posso pagare。",
      "hint": ""
    },
    {
      "it": "con",
      "en": "with",
      "zh": "使用、用",
      "ipa": "/kon/",
      "kk": "/wɪð/",
      "pos": "介系詞",
      "note": "con 可以引出使用的工具；con il telefono 是用手機。",
      "hint": ""
    },
    {
      "it": "il",
      "en": "the",
      "zh": "陽性定冠詞",
      "ipa": "/il/",
      "kk": "/ðə/",
      "pos": "定冠詞",
      "note": "telefono 是陽性單數名詞，前面搭配 il。",
      "hint": ""
    },
    {
      "it": "telefono",
      "en": "phone",
      "zh": "電話、手機",
      "ipa": "/teˈlɛ.fo.no/",
      "kk": "/fon/",
      "pos": "陽性名詞",
      "note": "這個付款情境中的 il telefono 指手機；義大利文常在語境清楚時使用定冠詞，英文自然說 my phone。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 50,
  "topic": "旅行生活",
  "title": "詢問哪裡能替手機充電",
  "it": "Dove posso ricaricare il telefono?",
  "en": "Where can I charge my phone?",
  "zh": "我可以在哪裡替手機充電？",
  "pronunciation": "/ˈdo.ve ˈpɔs.so ri.ka.riˈka.re il teˈlɛ.fo.no/",
  "words": [
    {
      "it": "Dove",
      "en": "where",
      "zh": "哪裡",
      "ipa": "/ˈdo.ve/",
      "kk": "/wɛr/",
      "pos": "疑問副詞",
      "note": "dove 放在句首，詢問地點。這句用 Dove posso…? 詢問自己可以在哪裡做某件事。",
      "hint": ""
    },
    {
      "it": "posso",
      "en": "can I",
      "zh": "我可以",
      "ipa": "/ˈpɔs.so/",
      "kk": "/kæn aɪ/",
      "pos": "動詞・現在式第一人稱單數",
      "note": "potere 的第一人稱單數，後接動詞原形 ricaricare；主詞 io 通常省略。",
      "hint": ""
    },
    {
      "it": "ricaricare",
      "en": "charge",
      "zh": "充電、重新充電",
      "ipa": "/ri.ka.riˈka.re/",
      "kk": "/tʃɑrdʒ/",
      "pos": "動詞原形",
      "note": "ricaricare il telefono 是替手機充電。這裡不是購買通話額度；語境不同時，ricaricare 也可指儲值。",
      "hint": ""
    },
    {
      "it": "il",
      "en": "the",
      "zh": "陽性定冠詞",
      "ipa": "/il/",
      "kk": "/ðə/",
      "pos": "定冠詞",
      "note": "telefono 是陽性單數，前面用 il；英文在此情境自然說 my phone。",
      "hint": ""
    },
    {
      "it": "telefono",
      "en": "phone",
      "zh": "電話、手機",
      "ipa": "/teˈlɛ.fo.no/",
      "kk": "/fon/",
      "pos": "陽性名詞",
      "note": "重音在 le。手機電量不足時，可以用這句詢問可充電的地點。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 51,
  "topic": "住宿生活",
  "title": "詢問房間無線網路是否免費",
  "it": "Il Wi-Fi è gratuito in camera?",
  "en": "Is Wi-Fi free in the room?",
  "zh": "房間裡的無線網路免費嗎？",
  "pronunciation": "/il ˈwai fai ɛ ɡraˈtu.i.to iŋ ˈka.me.ra/",
  "words": [
    {
      "it": "Il",
      "en": "the",
      "zh": "陽性定冠詞",
      "ipa": "/il/",
      "kk": "/ðə/",
      "pos": "定冠詞",
      "note": "Wi-Fi 在這裡作陽性單數名詞，前面用 il。",
      "hint": ""
    },
    {
      "it": "Wi-Fi",
      "en": "Wi-Fi",
      "zh": "無線網路",
      "ipa": "/ˈwai fai/",
      "kk": "/ˈwaɪˌfaɪ/",
      "pos": "陽性名詞",
      "note": "義大利文常沿用 Wi-Fi。詢問連線或密碼時可直接使用。",
      "hint": ""
    },
    {
      "it": "è",
      "en": "is",
      "zh": "是",
      "ipa": "/ɛ/",
      "kk": "/ɪz/",
      "pos": "動詞・現在式第三人稱單數",
      "note": "essere 的現在式。è 的重音符號不可省略；不帶符號的 e 是「和」。",
      "hint": ""
    },
    {
      "it": "gratuito",
      "en": "free",
      "zh": "免費的",
      "ipa": "/ɡraˈtu.i.to/",
      "kk": "/fri/",
      "pos": "形容詞・陽性單數",
      "note": "與陽性單數 Wi-Fi 配合，用 gratuito。這裡 free 表示不收費。",
      "hint": ""
    },
    {
      "it": "in camera",
      "en": "in the room",
      "zh": "在房間裡",
      "ipa": "/iŋ ˈka.me.ra/",
      "kk": "/ɪn ðə rum/",
      "pos": "介詞片語",
      "note": "旅館情境中 camera 指客房；in camera 表示在房間裡。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 52,
  "topic": "住宿生活",
  "title": "向櫃檯詢問無線網路密碼",
  "it": "Posso avere la password del Wi-Fi?",
  "en": "May I have the Wi-Fi password?",
  "zh": "可以給我無線網路的密碼嗎？",
  "pronunciation": "/ˈpɔs.so aˈve.re la ˈpas.word del ˈwai fai/",
  "words": [
    {
      "it": "Posso",
      "en": "may I",
      "zh": "我可以",
      "ipa": "/ˈpɔs.so/",
      "kk": "/me aɪ/",
      "pos": "動詞・現在式第一人稱單數",
      "note": "Posso avere…? 是禮貌索取東西或資訊的常用句型。",
      "hint": ""
    },
    {
      "it": "avere",
      "en": "have",
      "zh": "取得、擁有",
      "ipa": "/aˈve.re/",
      "kk": "/hæv/",
      "pos": "動詞原形",
      "note": "接在 posso 後面用原形 avere，不能再變化為 ho。",
      "hint": ""
    },
    {
      "it": "la password",
      "en": "the password",
      "zh": "密碼",
      "ipa": "/la ˈpas.word/",
      "kk": "/ðə ˈpæsˌwɝd/",
      "pos": "陰性名詞片語",
      "note": "password 是外來字，這裡作陰性名詞，所以搭配 la。",
      "hint": ""
    },
    {
      "it": "del",
      "en": "of the",
      "zh": "……的",
      "ipa": "/del/",
      "kk": "/əv ðə/",
      "pos": "介詞與冠詞縮合",
      "note": "del 是 di＋il 的縮合。la password del Wi-Fi 表示無線網路的密碼。",
      "hint": ""
    },
    {
      "it": "Wi-Fi",
      "en": "Wi-Fi",
      "zh": "無線網路",
      "ipa": "/ˈwai fai/",
      "kk": "/ˈwaɪˌfaɪ/",
      "pos": "陽性名詞",
      "note": "在飯店櫃檯詢問。這句只學習如何索取密碼，不填入任何實際密碼。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 53,
  "topic": "住宿生活",
  "title": "說明插座運作不正常",
  "it": "Questa presa non funziona bene.",
  "en": "This socket does not work properly.",
  "zh": "這個插座運作不正常。",
  "pronunciation": "/ˈkwɛs.ta ˈprɛ.za non funˈtsjo.na ˈbɛ.ne/",
  "words": [
    {
      "it": "Questa",
      "en": "this",
      "zh": "這個",
      "ipa": "/ˈkwɛs.ta/",
      "kk": "/ðɪs/",
      "pos": "指示形容詞・陰性單數",
      "note": "presa 是陰性單數，這個要用 questa，不能用 questo。",
      "hint": ""
    },
    {
      "it": "presa",
      "en": "socket",
      "zh": "插座",
      "ipa": "/ˈprɛ.za/",
      "kk": "/ˈsɑkɪt/",
      "pos": "陰性名詞",
      "note": "在用電情境中 presa 指插座；這裡採英式常用的 socket。",
      "hint": ""
    },
    {
      "it": "non",
      "en": "not",
      "zh": "不",
      "ipa": "/non/",
      "kk": "/nɑt/",
      "pos": "否定副詞",
      "note": "放在動詞前面：non funziona。英文則用 does not work。",
      "hint": ""
    },
    {
      "it": "funziona",
      "en": "works",
      "zh": "運作、發揮作用",
      "ipa": "/funˈtsjo.na/",
      "kk": "/wɝks/",
      "pos": "動詞・現在式第三人稱單數",
      "note": "原形 funzionare。主詞 questa presa 是單數，使用 funziona。",
      "hint": ""
    },
    {
      "it": "bene",
      "en": "properly",
      "zh": "良好地、正常地",
      "ipa": "/ˈbɛ.ne/",
      "kk": "/ˈprɑpɚlɪ/",
      "pos": "副詞",
      "note": "non funziona bene 表示運作不佳，不一定代表完全不能使用。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 54,
  "topic": "旅行生活",
  "title": "詢問旅館附近的洗衣店",
  "it": "C'è una lavanderia vicino all'albergo?",
  "en": "Is there a laundry near the hotel?",
  "zh": "旅館附近有洗衣店嗎？",
  "pronunciation": "/tʃɛ ˈu.na la.van.deˈri.a viˈtʃi.no al.lalˈbɛr.ɡo/",
  "words": [
    {
      "it": "C'è",
      "en": "is there",
      "zh": "有……嗎",
      "ipa": "/tʃɛ/",
      "kk": "/ɪz ðɛr/",
      "pos": "存在句型",
      "note": "c’è 表示「有」。加上疑問語調與問號，就能詢問某處是否有一個地方。",
      "hint": ""
    },
    {
      "it": "una",
      "en": "a",
      "zh": "一間",
      "ipa": "/ˈu.na/",
      "kk": "/ə/",
      "pos": "不定冠詞・陰性單數",
      "note": "lavanderia 是陰性單數名詞，搭配 una。",
      "hint": ""
    },
    {
      "it": "lavanderia",
      "en": "laundry",
      "zh": "洗衣店",
      "ipa": "/la.van.deˈri.a/",
      "kk": "/ˈlɔndrɪ/",
      "pos": "陰性名詞",
      "note": "可指洗衣店。是否為自助洗衣店、營業時間與服務項目需另行詢問。",
      "hint": ""
    },
    {
      "it": "vicino",
      "en": "near",
      "zh": "在……附近",
      "ipa": "/viˈtʃi.no/",
      "kk": "/nɪr/",
      "pos": "副詞・位置片語的一部分",
      "note": "vicino a 表示靠近某處；後接定冠詞時，a 與冠詞會縮合。",
      "hint": ""
    },
    {
      "it": "all'albergo",
      "en": "the hotel",
      "zh": "旅館（接在 vicino 後）",
      "ipa": "/al.lalˈbɛr.ɡo/",
      "kk": "/ðə hoˈtɛl/",
      "pos": "介詞與冠詞縮合＋名詞",
      "note": "albergo 是以母音開頭的陽性名詞；a＋l’albergo 變成 all’albergo。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 55,
  "topic": "旅行生活",
  "title": "詢問洗襯衫的費用",
  "it": "Quanto costa lavare questa camicia?",
  "en": "How much does it cost to wash this shirt?",
  "zh": "洗這件襯衫要多少錢？",
  "pronunciation": "/ˈkwan.to ˈkɔs.ta laˈva.re ˈkwɛs.ta kaˈmi.tʃa/",
  "words": [
    {
      "it": "Quanto",
      "en": "how much",
      "zh": "多少錢",
      "ipa": "/ˈkwan.to/",
      "kk": "/haʊ mʌtʃ/",
      "pos": "疑問副詞",
      "note": "Quanto costa…? 是詢問費用的常用句型；這裡詢問洗衣服務的價格。",
      "hint": ""
    },
    {
      "it": "costa",
      "en": "costs",
      "zh": "花費、價格是",
      "ipa": "/ˈkɔs.ta/",
      "kk": "/kɔsts/",
      "pos": "動詞・現在式第三人稱單數",
      "note": "原形 costare。後接動詞原形時，可詢問做某件事情要花多少錢。",
      "hint": ""
    },
    {
      "it": "lavare",
      "en": "wash",
      "zh": "清洗",
      "ipa": "/laˈva.re/",
      "kk": "/wɑʃ/",
      "pos": "動詞原形",
      "note": "lavare questa camicia 表示清洗這件襯衫；整個動詞片語是這句所詢問的服務。",
      "hint": ""
    },
    {
      "it": "questa",
      "en": "this",
      "zh": "這件",
      "ipa": "/ˈkwɛs.ta/",
      "kk": "/ðɪs/",
      "pos": "指示形容詞・陰性單數",
      "note": "camicia 是陰性單數，所以用 questa；說一件 T 恤時通常使用 maglietta。",
      "hint": ""
    },
    {
      "it": "camicia",
      "en": "shirt",
      "zh": "襯衫",
      "ipa": "/kaˈmi.tʃa/",
      "kk": "/ʃɝt/",
      "pos": "陰性名詞",
      "note": "重音在 mi；cia 讀作 /tʃa/。可在洗衣店交衣物前，先詢問這項服務的費用。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 56,
  "topic": "旅行生活",
  "title": "請協助叫計程車",
  "it": "Può chiamare un taxi per favore?",
  "en": "Could you call a taxi, please?",
  "zh": "可以請您幫忙叫一輛計程車嗎？",
  "pronunciation": "/pwɔ kjaˈma.re un ˈtak.si per faˈvo.re/",
  "words": [
    {
      "it": "Può",
      "en": "could you",
      "zh": "您可以",
      "ipa": "/pwɔ/",
      "kk": "/kʊd ju/",
      "pos": "動詞・禮貌請求",
      "note": "potere 的第三人稱單數，對不熟悉的人使用禮貌稱呼 Lei。",
      "hint": ""
    },
    {
      "it": "chiamare",
      "en": "call",
      "zh": "叫、打電話",
      "ipa": "/kjaˈma.re/",
      "kk": "/kɔl/",
      "pos": "動詞原形",
      "note": "接在 può 後維持原形；chiamare un taxi 是叫計程車。",
      "hint": ""
    },
    {
      "it": "un taxi",
      "en": "a taxi",
      "zh": "一輛計程車",
      "ipa": "/un ˈtak.si/",
      "kk": "/ə ˈtæksɪ/",
      "pos": "名詞片語",
      "note": "taxi 是陽性名詞，單複數字形相同。",
      "hint": ""
    },
    {
      "it": "per",
      "en": "for",
      "zh": "為了",
      "ipa": "/per/",
      "kk": "/fɔr/",
      "pos": "介系詞",
      "note": "與 favore 合用成 per favore，整體表示請。",
      "hint": ""
    },
    {
      "it": "favore",
      "en": "favour",
      "zh": "幫忙、好意",
      "ipa": "/faˈvo.re/",
      "kk": "/ˈfevɚ/",
      "pos": "陽性名詞",
      "note": "per favore 是完整禮貌用語，不逐字翻成為了好意。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 57,
  "topic": "旅行生活",
  "title": "購買當地SIM卡",
  "it": "Vorrei comprare una scheda SIM locale.",
  "en": "I would like to buy a local SIM card.",
  "zh": "我想買一張當地的SIM卡。",
  "pronunciation": "/vorˈrɛi komˈpra.re ˈu.na ˈskɛ.da sim loˈka.le/",
  "words": [
    {
      "it": "Vorrei",
      "en": "I would like",
      "zh": "我想要",
      "ipa": "/vorˈrɛi/",
      "kk": "/aɪ wʊd laɪk/",
      "pos": "動詞・條件式",
      "note": "volere 的第一人稱單數條件式，用來禮貌表達需求。",
      "hint": ""
    },
    {
      "it": "comprare",
      "en": "buy",
      "zh": "購買",
      "ipa": "/komˈpra.re/",
      "kk": "/baɪ/",
      "pos": "動詞原形",
      "note": "接在 vorrei 後面使用動詞原形。",
      "hint": ""
    },
    {
      "it": "una scheda",
      "en": "a card",
      "zh": "一張卡",
      "ipa": "/ˈu.na ˈskɛ.da/",
      "kk": "/ə kɑrd/",
      "pos": "陰性名詞片語",
      "note": "scheda 是陰性，因此搭配 una。",
      "hint": ""
    },
    {
      "it": "SIM",
      "en": "SIM",
      "zh": "用戶識別卡",
      "ipa": "/sim/",
      "kk": "/sɪm/",
      "pos": "縮寫",
      "note": "scheda SIM 是手機使用的 SIM 卡；確認裝置是否支援實體卡。",
      "hint": ""
    },
    {
      "it": "locale",
      "en": "local",
      "zh": "當地的",
      "ipa": "/loˈka.le/",
      "kk": "/ˈlokəl/",
      "pos": "形容詞",
      "note": "在這裡修飾 scheda SIM；單數陰陽性皆用 locale。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 58,
  "topic": "旅行生活",
  "title": "遺失錢包",
  "it": "Ho perso il mio portafoglio.",
  "en": "I have lost my wallet.",
  "zh": "我的錢包不見了。",
  "pronunciation": "/ɔ ˈpɛr.so il ˈmi.o por.taˈfɔʎ.ʎo/",
  "words": [
    {
      "it": "Ho",
      "en": "I have",
      "zh": "我有",
      "ipa": "/ɔ/",
      "kk": "/aɪ hæv/",
      "pos": "助動詞",
      "note": "avere 的第一人稱單數，在這裡幫助構成近過去時。",
      "hint": ""
    },
    {
      "it": "perso",
      "en": "lost",
      "zh": "弄丟了",
      "ipa": "/ˈpɛr.so/",
      "kk": "/lɔst/",
      "pos": "過去分詞",
      "note": "perdere 的過去分詞；ho perso 表示我弄丟了。",
      "hint": ""
    },
    {
      "it": "il",
      "en": "the",
      "zh": "陽性定冠詞",
      "ipa": "/il/",
      "kk": "/ðə/",
      "pos": "定冠詞",
      "note": "義大利文一般會在所有格 mio 前保留定冠詞。",
      "hint": ""
    },
    {
      "it": "mio",
      "en": "my",
      "zh": "我的",
      "ipa": "/ˈmi.o/",
      "kk": "/maɪ/",
      "pos": "所有格形容詞",
      "note": "配合陽性單數 portafoglio 使用 mio。",
      "hint": ""
    },
    {
      "it": "portafoglio",
      "en": "wallet",
      "zh": "錢包",
      "ipa": "/por.taˈfɔʎ.ʎo/",
      "kk": "/ˈwɑlɪt/",
      "pos": "陽性名詞",
      "note": "重音在 fo；gli 的發音不同於英文字母 g。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 59,
  "topic": "旅行生活",
  "title": "尋找最近的藥局",
  "it": "Dove si trova la farmacia più vicina?",
  "en": "Where is the nearest pharmacy?",
  "zh": "最近的藥局在哪裡？",
  "pronunciation": "/ˈdo.ve si ˈtrɔ.va la far.maˈtʃi.a pju vviˈtʃi.na/",
  "words": [
    {
      "it": "Dove",
      "en": "where",
      "zh": "哪裡",
      "ipa": "/ˈdo.ve/",
      "kk": "/wɛr/",
      "pos": "疑問副詞",
      "note": "詢問位置時放在句首。",
      "hint": ""
    },
    {
      "it": "si trova",
      "en": "is located",
      "zh": "位於",
      "ipa": "/si ˈtrɔ.va/",
      "kk": "/ɪz ˈloketɪd/",
      "pos": "動詞片語",
      "note": "trovarsi 的第三人稱單數，詢問地點在哪裡。",
      "hint": ""
    },
    {
      "it": "la farmacia",
      "en": "the pharmacy",
      "zh": "藥局",
      "ipa": "/la far.maˈtʃi.a/",
      "kk": "/ðə ˈfɑrməsɪ/",
      "pos": "陰性名詞片語",
      "note": "farmacia 的重音在 ci；cia 在這裡分讀 /tʃi.a/。",
      "hint": ""
    },
    {
      "it": "più",
      "en": "more",
      "zh": "更",
      "ipa": "/pju/",
      "kk": "/mɔr/",
      "pos": "副詞",
      "note": "與定冠詞及 vicina 合用，形成最近的意思。",
      "hint": ""
    },
    {
      "it": "vicina",
      "en": "near",
      "zh": "近的",
      "ipa": "/viˈtʃi.na/",
      "kk": "/nɪr/",
      "pos": "形容詞・陰性單數",
      "note": "配合陰性單數 farmacia；陽性單數是 vicino。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 60,
  "topic": "旅行生活",
  "title": "緊急需要醫師",
  "it": "Ho bisogno di un medico subito.",
  "en": "I need a doctor immediately.",
  "zh": "我現在立刻需要一位醫師。",
  "pronunciation": "/ɔ biˈzoɲ.ɲo di un ˈmɛ.di.ko ˈsu.bi.to/",
  "words": [
    {
      "it": "Ho bisogno",
      "en": "I need",
      "zh": "我需要",
      "ipa": "/ɔ biˈzoɲ.ɲo/",
      "kk": "/aɪ nid/",
      "pos": "動詞片語",
      "note": "avere bisogno di 是需要某人或某物的固定搭配。",
      "hint": ""
    },
    {
      "it": "di",
      "en": "of",
      "zh": "介系詞di",
      "ipa": "/di/",
      "kk": "/əv/",
      "pos": "介系詞",
      "note": "bisogno 後用 di 連接需要的人或事物；英語 need 後不加 of。",
      "hint": ""
    },
    {
      "it": "un",
      "en": "a",
      "zh": "一位",
      "ipa": "/un/",
      "kk": "/ə/",
      "pos": "不定冠詞",
      "note": "放在陽性單數名詞 medico 前。",
      "hint": ""
    },
    {
      "it": "medico",
      "en": "doctor",
      "zh": "醫師",
      "ipa": "/ˈmɛ.di.ko/",
      "kk": "/ˈdɑktɚ/",
      "pos": "陽性名詞",
      "note": "指醫師；也可以用醫師的姓名加上禮貌稱呼。",
      "hint": ""
    },
    {
      "it": "subito",
      "en": "immediately",
      "zh": "立刻",
      "ipa": "/ˈsu.bi.to/",
      "kk": "/ɪˈmidɪətlɪ/",
      "pos": "副詞",
      "note": "重音在第一音節；用來強調需要即時協助。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 61,
  "topic": "旅行生活",
  "title": "詢問隔天雨勢",
  "it": "Domani ci sarà molta pioggia?",
  "en": "Will there be a lot of rain tomorrow?",
  "zh": "明天會下很多雨嗎？",
  "pronunciation": "/doˈma.ni tʃi saˈra ˈmol.ta ˈpjɔd.dʒa/",
  "words": [
    {
      "it": "Domani",
      "en": "tomorrow",
      "zh": "明天",
      "ipa": "/doˈma.ni/",
      "kk": "/təˈmɑro/",
      "pos": "時間副詞",
      "note": "可放句首或句尾，表示事情發生的時間。",
      "hint": ""
    },
    {
      "it": "ci",
      "en": "there",
      "zh": "那裡、存在用語ci",
      "ipa": "/tʃi/",
      "kk": "/ðɛr/",
      "pos": "存在句小詞",
      "note": "與 essere 搭配形成存在句，不宜單獨逐字翻譯。",
      "hint": ""
    },
    {
      "it": "sarà",
      "en": "will be",
      "zh": "將會是、將會有",
      "ipa": "/saˈra/",
      "kk": "/wɪl bi/",
      "pos": "動詞・未來式",
      "note": "essere 的第三人稱單數未來式；ci sarà 表示將會有。",
      "hint": ""
    },
    {
      "it": "molta",
      "en": "a lot of",
      "zh": "很多",
      "ipa": "/ˈmol.ta/",
      "kk": "/ə lɑt əv/",
      "pos": "數量形容詞・陰性單數",
      "note": "pioggia 在這裡作不可數概念，使用陰性單數 molta。",
      "hint": ""
    },
    {
      "it": "pioggia",
      "en": "rain",
      "zh": "雨",
      "ipa": "/ˈpjɔd.dʒa/",
      "kk": "/ren/",
      "pos": "陰性名詞",
      "note": "重音在第一音節；gg 讀成較長的 /dʒ/。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 62,
  "topic": "旅行生活",
  "title": "請對方寫下地址",
  "it": "Può scrivere questo indirizzo qui?",
  "en": "Could you write this address here?",
  "zh": "可以請您把這個地址寫在這裡嗎？",
  "pronunciation": "/pwɔ ˈskri.ve.re ˈkwɛs.to in.diˈrit.tso kwi/",
  "words": [
    {
      "it": "Può",
      "en": "could you",
      "zh": "您可以",
      "ipa": "/pwɔ/",
      "kk": "/kʊd ju/",
      "pos": "動詞・禮貌請求",
      "note": "用 Lei 的動詞形式禮貌請對方協助。",
      "hint": ""
    },
    {
      "it": "scrivere",
      "en": "write",
      "zh": "書寫",
      "ipa": "/ˈskri.ve.re/",
      "kk": "/raɪt/",
      "pos": "動詞原形",
      "note": "在 può 後使用動詞原形，重音在 scri。",
      "hint": ""
    },
    {
      "it": "questo",
      "en": "this",
      "zh": "這個",
      "ipa": "/ˈkwɛs.to/",
      "kk": "/ðɪs/",
      "pos": "指示形容詞・陽性單數",
      "note": "修飾陽性單數 indirizzo。",
      "hint": ""
    },
    {
      "it": "indirizzo",
      "en": "address",
      "zh": "地址",
      "ipa": "/in.diˈrit.tso/",
      "kk": "/əˈdrɛs/",
      "pos": "陽性名詞",
      "note": "在這裡指街道地址，也可用於電子郵件地址。",
      "hint": ""
    },
    {
      "it": "qui",
      "en": "here",
      "zh": "這裡",
      "ipa": "/kwi/",
      "kk": "/hɪr/",
      "pos": "地點副詞",
      "note": "可配合指著紙張，請對方在指定位置寫下。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 63,
  "topic": "購物試穿",
  "title": "試穿鞋子",
  "it": "Posso provare queste scarpe, per favore?",
  "en": "Could I try these shoes on, please?",
  "zh": "請問我可以試穿這雙鞋嗎？",
  "pronunciation": "PÒS-so pro-VÀ-re QUÈ-ste SCÀR-pe per fa-VÓ-re",
  "words": [
    {
      "it": "Posso",
      "en": "could I",
      "zh": "我可以嗎",
      "ipa": "/ˈpɔs.so/",
      "kk": "/kʊd aɪ/",
      "pos": "動詞 potere 第一人稱單數",
      "note": "禮貌請求時英文常用 Could I。",
      "hint": ""
    },
    {
      "it": "provare",
      "en": "try on",
      "zh": "試穿",
      "ipa": "/proˈva.re/",
      "kk": "/traɪ ɑn/",
      "pos": "動詞原形",
      "note": "在衣物情境指試穿；英文 try on。",
      "hint": ""
    },
    {
      "it": "queste",
      "en": "these",
      "zh": "這些",
      "ipa": "/ˈkwɛs.te/",
      "kk": "/ðiz/",
      "pos": "指示形容詞・陰性複數",
      "note": "配合陰性複數 scarpe。",
      "hint": ""
    },
    {
      "it": "scarpe",
      "en": "shoes",
      "zh": "鞋子",
      "ipa": "/ˈskar.pe/",
      "kk": "/ʃuz/",
      "pos": "陰性複數名詞",
      "note": "單數是 scarpa。",
      "hint": ""
    },
    {
      "it": "per favore",
      "en": "please",
      "zh": "請",
      "ipa": "/per faˈvo.re/",
      "kk": "/pliz/",
      "pos": "禮貌用語",
      "note": "可放在請求句末。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 64,
  "topic": "購物尺寸",
  "title": "詢問其他尺寸",
  "it": "Avete queste scarpe in un'altra misura?",
  "en": "Do you have these shoes in another size?",
  "zh": "這雙鞋有其他尺寸嗎？",
  "pronunciation": "a-VÉ-te QUÈ-ste SCÀR-pe in u-NÀL-tra mi-ZÙ-ra",
  "words": [
    {
      "it": "Avete",
      "en": "do you have",
      "zh": "你們有嗎",
      "ipa": "/aˈve.te/",
      "kk": "/du jʊ hæv/",
      "pos": "動詞 avere 第二人稱複數",
      "note": "向店家詢問庫存時使用。",
      "hint": ""
    },
    {
      "it": "queste",
      "en": "these",
      "zh": "這些",
      "ipa": "/ˈkwɛs.te/",
      "kk": "/ðiz/",
      "pos": "指示形容詞・陰性複數",
      "note": "修飾 scarpe。",
      "hint": ""
    },
    {
      "it": "scarpe",
      "en": "shoes",
      "zh": "鞋子",
      "ipa": "/ˈskar.pe/",
      "kk": "/ʃuz/",
      "pos": "陰性複數名詞",
      "note": "一雙鞋常用複數。",
      "hint": ""
    },
    {
      "it": "in",
      "en": "in",
      "zh": "以／在某種尺寸",
      "ipa": "/in/",
      "kk": "/ɪn/",
      "pos": "介系詞",
      "note": "in un’altra misura 表示另一尺寸。",
      "hint": ""
    },
    {
      "it": "un'altra misura",
      "en": "another size",
      "zh": "另一個尺寸",
      "ipa": "/uˈnal.tra miˈzu.ra/",
      "kk": "/əˈnʌðɚ saɪz/",
      "pos": "名詞片語",
      "note": "una altra 縮合為 un’altra。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 65,
  "topic": "購物付款",
  "title": "選擇刷卡",
  "it": "Preferisco pagare con la carta.",
  "en": "I prefer to pay by card.",
  "zh": "我比較想刷卡付款。",
  "pronunciation": "pre-fe-RÌ-sco pa-GÀ-re con la CÀR-ta",
  "words": [
    {
      "it": "Preferisco",
      "en": "I prefer",
      "zh": "我比較喜歡",
      "ipa": "/pre.feˈri.sko/",
      "kk": "/aɪ prɪˈfɝ/",
      "pos": "動詞 preferire 第一人稱單數",
      "note": "後接動詞原形表達偏好。",
      "hint": ""
    },
    {
      "it": "pagare",
      "en": "pay",
      "zh": "付款",
      "ipa": "/paˈɡa.re/",
      "kk": "/pe/",
      "pos": "動詞原形",
      "note": "pagare con la carta 是刷卡付款。",
      "hint": ""
    },
    {
      "it": "con",
      "en": "with",
      "zh": "使用／以",
      "ipa": "/kon/",
      "kk": "/wɪð/",
      "pos": "介系詞",
      "note": "義文用 con；英文固定搭配 pay by card。",
      "hint": ""
    },
    {
      "it": "la",
      "en": "the",
      "zh": "這個／該",
      "ipa": "/la/",
      "kk": "/ðə/",
      "pos": "陰性單數定冠詞",
      "note": "配合 carta。",
      "hint": ""
    },
    {
      "it": "carta",
      "en": "card",
      "zh": "卡片",
      "ipa": "/ˈkar.ta/",
      "kk": "/kɑrd/",
      "pos": "陰性名詞",
      "note": "付款情境指銀行卡或信用卡。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 66,
  "topic": "購物收據",
  "title": "請店員開收據",
  "it": "Potrebbe farmi una ricevuta, per favore?",
  "en": "Could you give me a receipt, please?",
  "zh": "可以請你給我一張收據嗎？",
  "pronunciation": "po-TRÈB-be FÀR-mi Ù-na ri-tche-VÙ-ta per fa-VÓ-re",
  "words": [
    {
      "it": "Potrebbe",
      "en": "could you",
      "zh": "可以請您嗎",
      "ipa": "/poˈtrɛb.be/",
      "kk": "/kʊd jʊ/",
      "pos": "動詞 potere 條件式敬稱",
      "note": "用於禮貌地向一位店員提出請求。",
      "hint": ""
    },
    {
      "it": "farmi",
      "en": "make for me",
      "zh": "為我開立／製作",
      "ipa": "/ˈfar.mi/",
      "kk": "/mek fɚ mi/",
      "pos": "fare 加代名詞 mi",
      "note": "字面為替我做；收據情境英文可自然說 give me。",
      "hint": ""
    },
    {
      "it": "una",
      "en": "a",
      "zh": "一個",
      "ipa": "/ˈu.na/",
      "kk": "/ə/",
      "pos": "陰性單數不定冠詞",
      "note": "配合 ricevuta。",
      "hint": ""
    },
    {
      "it": "ricevuta",
      "en": "receipt",
      "zh": "收據",
      "ipa": "/ri.tʃeˈvu.ta/",
      "kk": "/rɪˈsit/",
      "pos": "陰性名詞",
      "note": "英文 receipt 的 p 不發音。",
      "hint": ""
    },
    {
      "it": "per favore",
      "en": "please",
      "zh": "請",
      "ipa": "/per faˈvo.re/",
      "kk": "/pliz/",
      "pos": "禮貌用語",
      "note": "請求句末補上更客氣。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 67,
  "topic": "購物換貨",
  "title": "今天想換一件衣服",
  "it": "Vorrei cambiare questa maglietta oggi.",
  "en": "I'd like to exchange this T-shirt today.",
  "zh": "我今天想換這件 T 恤。",
  "pronunciation": "vor-RÈI cam-BIÀ-re QUÈ-sta ma-LIÈT-ta ÒD-dji",
  "words": [
    {
      "it": "Vorrei",
      "en": "I would like",
      "zh": "我想要",
      "ipa": "/vorˈrɛi/",
      "kk": "/aɪ wʊd laɪk/",
      "pos": "動詞 volere 條件式",
      "note": "比 voglio 更適合禮貌請求。",
      "hint": ""
    },
    {
      "it": "cambiare",
      "en": "exchange",
      "zh": "更換／換貨",
      "ipa": "/kamˈbja.re/",
      "kk": "/ɪksˈtʃendʒ/",
      "pos": "動詞原形",
      "note": "此處是商品換貨，不是貨幣兌換。",
      "hint": ""
    },
    {
      "it": "questa",
      "en": "this",
      "zh": "這個",
      "ipa": "/ˈkwɛs.ta/",
      "kk": "/ðɪs/",
      "pos": "指示形容詞・陰性單數",
      "note": "配合 maglietta。",
      "hint": ""
    },
    {
      "it": "maglietta",
      "en": "T-shirt",
      "zh": "T 恤",
      "ipa": "/maʎˈʎet.ta/",
      "kk": "/ˈtiˌʃɝt/",
      "pos": "陰性名詞",
      "note": "gli 為義大利文特殊子音組合。",
      "hint": ""
    },
    {
      "it": "oggi",
      "en": "today",
      "zh": "今天",
      "ipa": "/ˈɔd.dʒi/",
      "kk": "/təˈde/",
      "pos": "時間副詞",
      "note": "句尾補充換貨時間。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 68,
  "topic": "生活購物",
  "title": "找地方買雨傘",
  "it": "Dove posso comprare un ombrello?",
  "en": "Where can I buy an umbrella?",
  "zh": "我可以在哪裡買雨傘？",
  "pronunciation": "DÓ-ve PÒS-so com-PRÀ-re un om-BRÈL-lo",
  "words": [
    {
      "it": "Dove",
      "en": "where",
      "zh": "哪裡",
      "ipa": "/ˈdo.ve/",
      "kk": "/wɛr/",
      "pos": "疑問副詞",
      "note": "詢問地點。",
      "hint": ""
    },
    {
      "it": "posso",
      "en": "can I",
      "zh": "我可以",
      "ipa": "/ˈpɔs.so/",
      "kk": "/kæn aɪ/",
      "pos": "動詞 potere 第一人稱單數",
      "note": "後接動詞原形 comprare。",
      "hint": ""
    },
    {
      "it": "comprare",
      "en": "buy",
      "zh": "購買",
      "ipa": "/komˈpra.re/",
      "kk": "/baɪ/",
      "pos": "動詞原形",
      "note": "常用日常購物動詞。",
      "hint": ""
    },
    {
      "it": "un",
      "en": "an",
      "zh": "一個",
      "ipa": "/un/",
      "kk": "/ən/",
      "pos": "陽性單數不定冠詞",
      "note": "英文 umbrella 以母音音素開頭，用 an。",
      "hint": ""
    },
    {
      "it": "ombrello",
      "en": "umbrella",
      "zh": "雨傘",
      "ipa": "/omˈbrɛl.lo/",
      "kk": "/ʌmˈbrɛlə/",
      "pos": "陽性名詞",
      "note": "複數 ombrelli。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 69,
  "topic": "購物價格",
  "title": "覺得雨傘太貴",
  "it": "Questo ombrello è troppo caro.",
  "en": "This umbrella is too expensive.",
  "zh": "這把雨傘太貴了。",
  "pronunciation": "QUÈ-sto om-BRÈL-lo È TRÒP-po CÀ-ro",
  "words": [
    {
      "it": "Questo",
      "en": "this",
      "zh": "這個",
      "ipa": "/ˈkwɛs.to/",
      "kk": "/ðɪs/",
      "pos": "指示形容詞・陽性單數",
      "note": "配合 ombrello。",
      "hint": ""
    },
    {
      "it": "ombrello",
      "en": "umbrella",
      "zh": "雨傘",
      "ipa": "/omˈbrɛl.lo/",
      "kk": "/ʌmˈbrɛlə/",
      "pos": "陽性名詞",
      "note": "前方可接 questo 或 un。",
      "hint": ""
    },
    {
      "it": "è",
      "en": "is",
      "zh": "是／很",
      "ipa": "/ɛ/",
      "kk": "/ɪz/",
      "pos": "動詞 essere 第三人稱單數",
      "note": "有重音符號，與 e（和）不同。",
      "hint": ""
    },
    {
      "it": "troppo",
      "en": "too",
      "zh": "太／過於",
      "ipa": "/ˈtrɔp.po/",
      "kk": "/tu/",
      "pos": "程度副詞",
      "note": "置於形容詞之前，表達超出可接受程度。",
      "hint": ""
    },
    {
      "it": "caro",
      "en": "expensive",
      "zh": "昂貴的",
      "ipa": "/ˈka.ro/",
      "kk": "/ɪkˈspɛnsɪv/",
      "pos": "形容詞・陽性單數",
      "note": "此處談價格；親愛的也是 caro 的其他意思。",
      "hint": ""
    }
  ]
});

window.LESSONS.push({
  "id": 70,
  "topic": "生活購物",
  "title": "尋找附近營業中的店",
  "it": "C'è un negozio aperto qui vicino?",
  "en": "Is there an open shop nearby?",
  "zh": "這附近有還在營業的店嗎？",
  "pronunciation": "TCHÈ un ne-GÒ-tsio a-PÈR-to qui vi-TCHÌ-no",
  "words": [
    {
      "it": "C'è",
      "en": "is there",
      "zh": "有嗎",
      "ipa": "/tʃɛ/",
      "kk": "/ɪz ðɛr/",
      "pos": "存在句",
      "note": "ci 與 è 的縮合形式；問單數物品或地點。",
      "hint": ""
    },
    {
      "it": "un",
      "en": "an",
      "zh": "一個",
      "ipa": "/un/",
      "kk": "/ən/",
      "pos": "陽性單數不定冠詞",
      "note": "英文 open shop 前因 open 母音音素用 an。",
      "hint": ""
    },
    {
      "it": "negozio",
      "en": "shop",
      "zh": "商店",
      "ipa": "/neˈɡɔt.tsjo/",
      "kk": "/ʃɑp/",
      "pos": "陽性名詞",
      "note": "複數 negozi。",
      "hint": ""
    },
    {
      "it": "aperto",
      "en": "open",
      "zh": "營業中／開著的",
      "ipa": "/aˈpɛr.to/",
      "kk": "/ˈopən/",
      "pos": "形容詞・陽性單數",
      "note": "修飾 negozio，詢問是否仍有營業。",
      "hint": ""
    },
    {
      "it": "qui vicino",
      "en": "nearby",
      "zh": "這附近",
      "ipa": "/kwi viˈtʃi.no/",
      "kk": "/ˌnɪrˈbaɪ/",
      "pos": "地點片語",
      "note": "可以整組記憶。",
      "hint": ""
    }
  ]
});
