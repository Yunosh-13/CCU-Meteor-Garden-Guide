/* ==================================
   1. 語言與地圖模式設定
   zh = 中文；en = English
   mapMode: "attractions" | "history"
================================== */
let currentLanguage = "zh";
let currentMapMode = "attractions";

const translations = {};

function textFor(zh, en) {
  if (currentLanguage === "zh") return zh;
  return (translations[currentLanguage] || {})[en] || en;
}

function historyFor(building) {
  return currentLanguage === "zh" ? building.historyZh : building.historyEn;
}

function setMapMode(mode) {
  currentMapMode = mode;
  closePopup();
  updateCategoryButtons();
  renderMarkers();
}

function updateCategoryButtons() {
  const attrBtn = document.getElementById("catAttractions");
  const histBtn = document.getElementById("catHistory");
  if (attrBtn) attrBtn.classList.toggle("active", currentMapMode === "attractions");
  if (histBtn) histBtn.classList.toggle("active", currentMapMode === "history");
}

function setLanguage(language) {
  currentLanguage = language;
  applyLanguage();
  renderMarkers();
  renderHistory();
  renderTour();

  if (window.currentBuildingId &&
      document.getElementById("buildingPopup").classList.contains("show")) {
    if (window.currentPopupMode === "history") {
      const fromList = document.getElementById("popupBackButton").style.display !== "none";
      (fromList ? openHistoryCard : openHistoryPopup)(window.currentBuildingId);
    } else {
      openPopup(window.currentBuildingId);
    }
  }
}

function applyLanguage() {
  document.documentElement.lang = currentLanguage === "zh" ? "zh-Hant" : "en";
  document.title = textFor("CCU 流星花園導覽", "CCU Meteor Garden Attractions Guide");

  document.querySelectorAll("[data-zh][data-en]").forEach(element => {
    element.textContent = textFor(element.dataset.zh, element.dataset.en);
  });

  // 右上角固定顯示 Language，清單中以 ✓ 標示目前語言
  const select = document.getElementById("languageSelect");
  Array.from(select.options).slice(1).forEach(option => {
    option.textContent = option.textContent.replace("✓ ", "");
    if (option.value === currentLanguage) {
      option.textContent = "✓ " + option.textContent;
    }
  });
  select.selectedIndex = 0;

  document.getElementById("sceneSectionTitle").textContent =
    textFor("🎬 劇中取景位置", "🎬 Filming Locations");

  document.getElementById("facilitySectionTitle").textContent =
    textFor("🚻 附近可使用設施", "🚻 Nearby Facilities");

  document.getElementById("popupHistoryButton").textContent =
    textFor("查看建築歷史", "View Building History");

  document.getElementById("mapImage").alt =
    textFor("中正大學校園地圖", "National Chung Cheng University campus map");

  document.getElementById("historyPopupTitle").textContent =
    textFor("🏛️ 建築歷史與介紹", "🏛️ Building History & Overview");
}

/* ==================================
   2. 景點與全校建築資料
================================== */
const buildings = [
  // --- 景點介紹與導覽路線 ---
  {
    id: "activity-center",
    nameZh: "活動中心",
    nameEn: "Activity Center",
    isAttraction: true,
    showInHistory: false,
    x: 45.31, y: 20.10,
    filmingLocations: [
      {
        id: "activity-scene-main",
        nameZh: "活動中心",
        nameEn: "Activity Center",
        dramaImage: "images/activity-drama-1.jpg",
        realImage: "images/activity-real-1.jpg",
        descriptionZh: "活動中心周邊串聯了《流星花園》中多場充滿青春張力與日常溫度的經典橋段。劇中青和初次登場、與杉菜熱情相見的場景便是在此拍攝；而象徵英德學園氣勢的 F4，也曾一同現身於此，並肩眺望寧靜湖的方向，展現角色在校園中的指標性身影。除了作為舉辦校園活動的重要舞台，這裡更見證了兩人患難與共的深厚情誼——青和曾在此遭到道明寺派人霸凌，面對突如其來的欺壓，他與杉菜並肩站出來、毫不退縮地一同對抗霸凌者。",
        descriptionEn: "The area around the Activity Center connects several classic Meteor Garden scenes filled with youthful energy and everyday warmth. Qinghe's first appearance, when he warmly greets Shan Cai, was filmed here. F4, the symbol of Yingde University's prestige, also appeared here together, standing side by side and looking toward Quiet Lake in one of the series' signature campus moments. Beyond serving as an important venue for campus events, this space witnessed the bond between Qinghe and Shan Cai as they faced adversity: after Qinghe was bullied here by people sent by Dao Ming Si, he and Shan Cai stood together and refused to back down."
      },
      {
        id: "activity-scene-second",
        nameZh: "活動中心周邊",
        nameEn: "Around the Activity Center",
        dramaImage: "images/activity-drama-2.jpg",
        realImage: "images/activity-real-2.jpg",
        descriptionZh: "",
        descriptionEn: ""
      }
    ],
    facilityCarousel: [
      {
        image: "images/activity-toilet.jpg",
        labelZh: "🚻 廁所",
        labelEn: "🚻 Restroom",
        hintFirstZh: "← 往左滑看販賣機",
        hintFirstEn: "← Swipe left for vending machine",
        labelSecondZh: "🥤 販賣機",
        labelSecondEn: "🥤 Vending Machine",
        hintSecondZh: "往右滑回廁所 →",
        hintSecondEn: "Swipe right for restroom →"
      },
      {
        image: "images/activity-vending.jpg"
      }
    ],
    facilities: [],
    historyZh: "活動中心周邊串聯了《流星花園》中青和與杉菜相見及共同面對困境等經典場景。",
    historyEn: "The Activity Center area connects classic Meteor Garden scenes featuring Qinghe and Shan Cai meeting and facing adversity together."
  },
  {
    id: "quiet-lake",
    nameZh: "寧靜湖",
    nameEn: "Quiet Lake",
    isAttraction: true,
    showInHistory: false,
    x: 48.22, y: 12.13,
    dramaImage: "images/quiet-lake-drama.jpg",
    realImage: "images/quiet-lake-real.jpg",
    filmingLocations: [
      {
        id: "quiet-lake-scene-main",
        nameZh: "寧靜湖",
        nameEn: "Quiet Lake",
        dramaImage: "images/quiet-lake-drama.jpg",
        realImage: "images/quiet-lake-real.jpg",
        descriptionZh: "在風波之外，兩人曾坐在活動中心面向寧靜湖的石椅上，一邊看著湖面波光、一邊交換便當，在充滿壓力的貴族校園裡，勾勒出最純粹而動人的友情風景。",
        descriptionEn: "Away from the turmoil, the two once sat on the stone benches by the Activity Center, facing Quiet Lake. They watched the sunlight shimmer across the water as they shared their lunchboxes. Amid the pressures of the elite campus, this moment captured a pure and touching friendship."
      }
    ],
    facilities: [],
    historyZh: "寧靜湖是校園景觀地點，也是劇中 F4 曾一同眺望湖面的場景。",
    historyEn: "Quiet Lake is a scenic spot on campus and the setting for a scene in which F4 look out across the lake."
  },
  {
    id: "central-fountain",
    nameZh: "中央噴泉",
    nameEn: "Central Fountain",
    isAttraction: true,
    showInHistory: false,
    x: 51.78, y: 45.98,
    filmingLocations: [
      {
        id: "fountain-scene-1",
        nameZh: "噴水池",
        nameEn: "Central Fountain",
        dramaImage: "images/central-fountain-drama.jpg",
        realImage: "images/central-fountain-real.jpg",
        descriptionZh: "氣勢開闊的中央噴水池不僅是校園裡最具代表性的地標，更串聯起《流星花園》兩季之間最動人的青春記憶。在第一季中，F4 前往活動中心時的經典身影便曾行經此處，成為劇中展現角色氣場的指標性畫面；而到了《流星花園 2》第一集，主角們迎接畢業典禮的盛大舞台同樣選在中央噴水池周邊舉行。從日常並肩走過的校園風景，到象徵青春告一段落的畢業時刻，這座噴水池靜靜見證了他們一路走來的笑淚與成長，承載著滿滿的校園回憶。",
        descriptionEn: "The expansive Central Fountain is not only the campus's most iconic landmark, but also a thread connecting the most moving memories of youth across both seasons of Meteor Garden. In Season 1, F4's classic walk on their way to the Activity Center passed right through here, creating a signature shot that captured their commanding presence. By Episode 1 of Meteor Garden II, the grand setting for the characters' graduation ceremony was likewise held around the Central Fountain. From everyday walks side by side across campus to the graduation moment marking the close of their youth, the fountain quietly witnessed their laughter, tears, and growth—carrying a wealth of campus memories."
      }
    ],
    facilities: [],
    historyZh: "中央噴泉為校園中央地標。",
    historyEn: "The Central Fountain is a landmark at the center of campus."
  },
  {
    id: "library",
    nameZh: "圖資大樓",
    nameEn: "Library and Information Building",
    isAttraction: true,
    showInHistory: false,
    x: 41.44, y: 45.61,
    filmingLocations: [
      {
        id: "library-scene-lockers",
        nameZh: "圖書館地下室置物櫃",
        nameEn: "Library and Information Building Basement Lockers",
        dramaImage: "images/library-drama-1.jpg",
        realImage: "images/library-real-1.jpg",
        descriptionZh: "位於圖資大樓地下室的置物櫃區，是《流星花園》第一集正式揭開校園生活序幕的指標性場景。女主角杉菜開場時與好友在此拿取書本、聊著校園日常的經典畫面便取景於此；然而，這排看似平凡的置物櫃，同時也是英德學園裡最令人聞風喪膽的權力象徵——凡是被 F4 盯上的學生，都會在自己的置物櫃裡發現宣告惡夢開始的「紅字條」，劇中青和在剛入學時便曾在此收到紅字條，隨即遭到道明寺手下肆無忌憚的欺負。這處隱身於地下室的空間，完美見證了全劇在平凡青春與階級霸凌之間強烈反差的戲劇張力。",
        descriptionEn: "Located in the basement of the Library and Information Building, the locker area is an iconic setting that opens campus life in Episode 1 of Meteor Garden. The classic opening scene where Shan Cai grabs her books and chats about everyday campus life with her friend was filmed here. Yet this seemingly ordinary row of lockers also serves as the most feared symbol of power at Yingde University: any student targeted by F4 finds a \"red card\" inside their locker signaling the start of a nightmare. Qinghe received one here right after enrolling and was immediately bullied relentlessly by Dao Ming Si's lackeys. Tucked away in the basement, this space captures the sharp dramatic contrast between ordinary youth and class-driven bullying throughout the series."
      },
      {
        id: "library-scene-pantry",
        nameZh: "圖書館地下室餐飲室",
        nameEn: "Library and Information Building Basement Pantry",
        dramaImage: "images/library-drama-2.jpg",
        realImage: "images/library-real-2.jpg",
        descriptionZh: "這處位於校園內的餐飲室，是《流星花園》中 F4 平日聚會用餐的專屬休憩角落，更見證了劇中關鍵的情感轉折。當學姐藤堂靜回到校園時，便曾在此與 F4 一同用餐敘舊；席間，學姐將岩石院院長的兒子正式介紹給 F4 認識並加入對話，一行人看似輕鬆的交談，卻在無形中牽動了在場每個人微妙的關係。向來內斂安靜的花澤類，也在這場對話中受到觸動、產生了深刻的心境變化，進而牽動了後續的情感走向與劇情發展，讓這間小巧的空間成為全劇角色關係推進的重要舞台。",
        descriptionEn: "Located on campus, this pantry serves as F4's go-to spot for casual meals and hangouts in Meteor Garden, and also witnesses a pivotal emotional turning point in the series. When senior Jing Tengtang returned to campus, she gathered here with F4 to share a meal and catch up. During the meal, she formally introduced the son of the dean of Yanshi College to F4 and brought him into the conversation; what looked like a relaxed chat quietly shifted the delicate dynamics among everyone at the table. Reserved and quiet by nature, Hua Ze Lei was deeply stirred by the exchange and underwent a profound change of heart, shaping the emotional trajectory and plot that followed and turning this compact space into a vital stage for the characters' evolving relationships."
      }
    ],
    facilities: [
      {
        icon: "🗄️",
        nameZh: "置物櫃",
        nameEn: "Lockers",
        videoUrl: "https://youtu.be/zDzgIjM4-Ds?si=itJJwYCvgkhS8fDK"
      },
      {
        icon: "🥤",
        nameZh: "販賣機以及飲水機",
        nameEn: "Vending Machine & Water Dispenser",
        videoUrl: "https://youtu.be/DpdFWWbByy8?si=NWiy_Q_S2H9xQ5lJ"
      },
      {
        icon: "🚻",
        nameZh: "廁所",
        nameEn: "Restroom",
        videoUrl: "https://youtu.be/5rWtuZmnRbM?si=t0aTtaQ9LKVl4A8K"
      }
    ],
    historyZh: "圖書資訊大樓由潘冀與王秋華建築師共同設計，是中正大學校園核心建築。",
    historyEn: "Co-designed by Pan Shii and Wang Chiu-Hwa, the Library and Information Building is a core landmark of CCU."
  },
  {
    id: "classroom-building",
    nameZh: "共同教室大樓",
    nameEn: "General Classroom Building",
    isAttraction: true,
    showInHistory: false,
    x: 56.50, y: 51.39,
    filmingLocations: [
      {
        id: "classroom-scene-main",
        nameZh: "共同教室",
        nameEn: "Common Class Building",
        dramaImage: "images/classroom-drama-1.jpg",
        realImage: "images/classroom-real-1.jpg",
        descriptionZh: "作為《流星花園》中角色們主要的日常上課空間，共同教室不僅展現了英德學園的學術氛圍，更承載了劇中幾場極具轉折意義的關鍵戲碼。性格安靜憂鬱的花澤類曾在此拉奏小提琴，在悠揚的琴聲中接收到學姐即將歸國的消息，並於此與杉菜不期而遇，開啟了兩人之間微妙而溫暖的情感連結；與此同時，這座充滿書卷氣息的建築也見證了全劇最具爆發力的衝突場面——面對道明寺等人的霸凌行徑，杉菜忍無可忍地當眾賞了道明寺一記響亮的巴掌，完美詮釋了她不畏強權的「雜草精神」，成為《流星花園》最令人難忘的經典名場面之一。",
        descriptionEn: "As the main setting for everyday classes in Meteor Garden, the Common Class Building not only captures the academic atmosphere of Yingde University, but also holds several pivotal scenes that shift the story forward. Quiet and melancholic Hua Ze Lei once played the violin here, receiving news of his senior's upcoming return amid the lingering melody before running into Shan Cai by chance—sparking a subtle, warm connection between the two. At the same time, this scholarly building witnessed one of the series' most explosive confrontations: pushed past her limit by bullying from Dao Ming Si and his crowd, Shan Cai delivered a resounding slap across Dao Ming Si's face in front of everyone, embodying her fearless \"weed spirit\" in one of Meteor Garden's most unforgettable moments."
      }
    ],
    facilities: [
      {
        icon: "🚹",
        nameZh: "男廁",
        nameEn: "Men's Restroom",
        videoUrl: "https://youtu.be/qpggE_nh7vg?si=A_C3Kafh1ZwdfsC3"
      },
      {
        icon: "🚺",
        nameZh: "女廁",
        nameEn: "Women's Restroom",
        videoUrl: "https://youtu.be/rfkBZkKRbOk?si=ZyIOnS6URh0QEjxT"
      },
      {
        icon: "🚺",
        nameZh: "女廁2",
        nameEn: "Women's Restroom 2",
        videoUrl: "https://youtu.be/n5s7SrA3ZPE?si=NLeHLuFd4CHt8NTA"
      },
      {
        icon: "💧",
        nameZh: "飲水機",
        nameEn: "Water Dispenser",
        videoUrl: "https://youtu.be/kQ5HMyG93Lg?si=pfSwKU0jUqrk2kL9"
      },
      {
        icon: "💧",
        nameZh: "飲水機2",
        nameEn: "Water Dispenser 2",
        videoUrl: "https://youtu.be/MUXwy38jB4o?si=MqF-E6zm9eRPpx7P"
      }
    ],
    historyZh: "共同教室大樓為劇中日常上課與重要衝突戲碼取景地點。",
    historyEn: "The Common Class Building hosts key classroom and dramatic confrontation scenes in Meteor Garden."
  },
  {
    id: "grand-auditorium",
    nameZh: "大禮堂",
    nameEn: "Grand Auditorium",
    isAttraction: true,
    showInHistory: false,
    x: 66.24, y: 46.35,
    filmingLocations: [
      {
        id: "auditorium-scene-main",
        nameZh: "大禮堂",
        nameEn: "Grand Auditorium",
        dramaImage: "images/auditorium-drama-1.jpg",
        realImage: "images/auditorium-real-1.jpg",
        descriptionZh: "大禮堂前開闊的廣場見證了《流星花園》中角色關係首度正面撕裂的關鍵衝突。靜學姊回到校園後，F4 一同陪著她在校內散步導覽，恰好在此與正遭受霸凌的青和及杉菜迎面碰上。面對眼前失控的欺壓場面，向來冷靜內斂的花澤類選擇打破沉默、挺身出面制止霸凌者，也因此與道明寺爆發了兩人之間第一次的正面衝突；他甚至當著靜學姊的面毫不猶豫地袒護青和與杉菜，讓這座莊重氣派的校園地標成為全劇友情裂痕與情感轉折的重要舞台。",
        descriptionEn: "The open plaza in front of the Grand Auditorium witnessed the pivotal confrontation where relationships in Meteor Garden fractured head-on for the first time. After senior Jing Tengtang returned to campus, F4 walked her around the grounds and crossed paths right here with Qinghe and Shan Cai, who were in the middle of being bullied. Confronted with the escalating harassment, the usually calm and reserved Hua Ze Lei broke his silence to step in and stop the bullies, sparking his very first direct clash with Dao Ming Si. Even in front of Jing Tengtang, he stood up for Qinghe and Shan Cai without hesitation, turning this stately campus landmark into a defining stage for both the rift in F4's friendship and a major emotional turning point."
      }
    ],
    facilities: [],
    historyZh: "大禮堂前廣場為劇中花澤類與道明寺首度正面衝突的重要場景。",
    historyEn: "The plaza in front of the Grand Auditorium is a pivotal scene where Hua Ze Lei and Dao Ming Si first clash head-on."
  },
  {
    id: "tree-lined-avenue",
    nameZh: "林蔭大道",
    nameEn: "Tree-Lined Avenue",
    isAttraction: true,
    showInHistory: false,
    x: 50.7, y: 66,
    filmingLocations: [
      {
        id: "avenue-scene-main",
        nameZh: "林蔭大道（修德路）",
        nameEn: "Tree-Lined Avenue (Xiude Road)",
        dramaImage: "images/tree-lined-avenue-drama.jpg",
        realImage: "images/tree-lined-avenue-real.jpg",
        descriptionZh: "林蔭大道位於校園內的修德路，是《流星花園》中杉菜騎腳踏車或步行上學的必經之路。道路兩旁樹木成排，陽光穿過枝葉灑下斑駁光影，為劇中的上學日常增添了清新的青春氣息。相較於英德學園的華麗氣派，這條綠意盎然的道路更貼近杉菜平凡而堅韌的生活節奏。來訪時不妨沿著這條路散步，感受劇中的校園氛圍。",
        descriptionEn: "The Tree-Lined Avenue runs along Xiude Road on campus, the route Shan Cai takes to school by bicycle or on foot in Meteor Garden. Rows of trees line both sides, and sunlight filtering through the leaves adds a fresh, youthful feel to these everyday scenes. In contrast to the grandeur of Yingde University, this leafy road reflects Shan Cai's ordinary yet resilient life. Take a stroll along this road to experience the atmosphere of the series."
      }
    ],
    facilities: [],
    historyZh: "林蔭大道為校園景觀動線。",
    historyEn: "Tree-Lined Avenue is a scenic pedestrian walkway across campus."
  },
  {
    id: "gym-outside",
    nameZh: "體育館外面",
    nameEn: "Outside the Gymnasium",
    isAttraction: true,
    showInHistory: false,
    x: 25.29, y: 57.97,
    filmingLocations: [
      {
        id: "gym-scene-main",
        nameZh: "體育館",
        nameEn: "Gymnasium",
        dramaImage: "images/gym-drama-1.jpg",
        realImage: "images/gym-real-1.jpg",
        descriptionZh: "體育館外牆鮮明搶眼的紅色建築量體，是《流星花園》塑造英德學園奢華氣派時最具辨識度的視覺地標。在第一集開頭，劇組便以這座醒目的紅色建築作為開場視角，鏡頭帶出兩名女配角在此高調炫耀優渥財力與身上奢華裝飾品的橋段，瞬間立下貴族校園講究排場與階級的基調；此後每當劇情由校外切換回校園時，體育館周邊也常作為率先映入眼簾的過場景色，為觀眾建立起鮮明而一致的空間印象。",
        descriptionEn: "The striking red exterior of the Gymnasium is one of the most recognizable visual landmarks used in Meteor Garden to craft Yingde University's lavish grandeur. At the very start of Episode 1, the production opens on this bold red structure, cutting to two supporting female characters loudly flaunting their family wealth and extravagant accessories—instantly setting the tone for an elite campus obsessed with status and spectacle. Throughout the series, whenever the story transitions from off-campus back to school, the area around the Gymnasium frequently appears first as an establishing shot, anchoring viewers with a vivid and consistent sense of place."
      }
    ],
    facilities: [],
    historyZh: "體育館外部為劇中開場與校園轉場的重要視覺地標。",
    historyEn: "The exterior of the Gymnasium serves as an iconic opening and establishing visual landmark in the series."
  },

  // --- 全校建築歷史（共 17 棟完整建築介紹） ---
  {
    id: "hist-library-info",
    nameZh: "圖書資訊大樓",
    nameEn: "Library and Information Building",
    isAttraction: false,
    showInHistory: true,
    x: 41.44, y: 45.61,
    facilities: [],
    historyZh: "羽光之丘上的流星花園\n國立中正大學圖書資訊大樓坐落於校園核心地帶，由潘冀與王秋華兩位建築師共同設計，於1990年4月9日開工，1992年9月20日竣工，總工程造價約新臺幣7.87億元。建築採鋼筋混凝土柱樑系統，地上八層、地下一層，由中央圖書館及兩側的電算中心、視聽中心共同組成，後兩者分別為今日的資訊處與語言中心。\n\n圖資大樓採左右對稱的建築布局，外牆以土紅色還原磚搭配深灰色二丁掛磁磚，並利用淺灰色立體磚區隔樓層，使龐大的建築量體呈現豐富的視覺層次。由於基地具有東南高、西北低的地形特徵，主要入口實際位於二樓，建築師順應自然地勢配置停車場、入口廣場及公共空間，巧妙化解地形高低差所帶來的限制。\n\n被譽為臺灣「圖書館之母」的王秋華建築師，重視以人為本的設計理念，從建築本體、室內空間到家具與景觀皆採整體規劃。館內書架集中於各樓層中央，閱讀座位則沿著外側窗戶配置，使讀者能在自然光線與校園景色的陪伴下閱讀。入口處呈「之」字形的迎賓樓梯，以及館內大型旋轉樓梯，皆展現現代建築富有變化的線條美感。\n\n五樓中庭花園與露臺將自然景觀引入建築，上釉窯燒花格磚則融入中國傳統藝術元素，透明玻璃磚進一步改善室內採光。館內大面積鋪設地毯，以降低腳步聲並提升閱讀環境的舒適度，當年地毯鋪設工程費用合計超過新臺幣3,348萬元，足見校方對閱讀品質的重視。\n\n圖資大樓不僅是中正大學知識與資訊的核心，也是建築美學、人文精神與自然環境相互交融的代表性作品，承載著不同世代學生的學習歷程與校園記憶。",
    historyEn: "Meteor Garden on the Hill of Winged Light\nThe National Chung Cheng University Library and Information Building stands at the heart of campus. It was jointly designed by architects Pan Shii and Wang Chiu-Hwa. Construction began on April 9, 1990 and was completed on September 20, 1992, at a total cost of about NT$787 million. The reinforced-concrete column-and-beam structure has eight floors above ground and one basement level. It comprises the central library, flanked by the computer center and the audiovisual center, which are today the Office of Information Technology and the Language Center.\n\nThe building has a symmetrical layout. Its facade combines earthy red brick-toned tiles with dark grey facing tiles, while light grey raised bricks mark off the floors, giving the massive volume rich visual layers. Because the site is higher in the southeast and lower in the northwest, the main entrance is actually on the second floor. The architects followed the natural terrain to arrange the parking area, entrance plaza and public spaces, skillfully overcoming the constraints of the height difference.\n\nWang Chiu-Hwa, known as the \"Mother of Libraries\" in Taiwan, emphasized people-centered design and planned the architecture, interiors, furniture and landscape as a whole. Bookshelves are concentrated in the middle of each floor, and reading seats line the outer windows, so readers can study with natural light and campus views. The zigzag welcoming stairway at the entrance and the large spiral staircase inside both show the dynamic lines of modern architecture.\n\nThe garden courtyard and terrace on the fifth floor bring natural scenery into the building, glazed kiln-fired lattice bricks add elements of traditional Chinese art, and clear glass blocks further improve daylighting. Large areas are carpeted to soften footsteps and make reading more comfortable. The carpeting alone cost more than NT$33.48 million at the time, showing how much the university valued the quality of the reading environment.\n\nThe building is not only the center of knowledge and information at CCU, but also a representative work in which architectural aesthetics, humanistic spirit and the natural environment come together, carrying the learning journeys and campus memories of generations of students."
  },
  {
    id: "hist-gymnasium",
    nameZh: "體育館",
    nameEn: "Gymnasium",
    isAttraction: false,
    showInHistory: true,
    x: 28.74, y: 54.68,
    facilities: [],
    historyZh: "來自深淵的殷紅巨爪\n國立中正大學體育館位於校園西北側斜坡，鄰近梅山斷層，由喻肇川建築師規劃設計，基地面積約4.5公頃，主要由主館、副館及游泳館三棟獨立建築組成。各館舍透過大型圓柱迴廊相互連接，形成兼具運動訓練、休閒活動與公共交流功能的建築群。\n\n體育館最具辨識度的特色，是建築外側宛如巨大爪牙般的殷紅色鋼桁架。由於基地鄰近斷層帶，建築師採用筏式基礎，使建築荷重能夠較均勻地傳遞至地基，並配置剪力牆、大型鋼筋混凝土圓柱及鋼桁架，以提升整體結構的穩定性。大型鋼桁架除了具有結構支撐功能，也有助於創造寬敞、少受柱體阻隔的室內運動空間。\n\n大型圓柱、外露鋼桁架及藍綠色玻璃帷幕，共同塑造體育館雄偉而富有張力的外觀。圓柱柱頭融入中國傳統建築的雀替意象，將原本屬於木構建築的構件形式轉化為現代鋼筋混凝土建築的裝飾語彙，呈現喻肇川建築師融合傳統與現代的設計特色。\n\n根據官方校史建築資料，體育館主館地下層早期設有四座壁球室及一座具有十條球道的保齡球場，其中保齡球場後來改建為健身房。主館一樓設有桌球室，三樓配置籃球及排球場地，四樓則利用挑高空間設置環繞主球場的室內合成橡膠跑道。\n\n副館原設有羽球、體操及攀岩等運動空間，部分設施後續因應使用需求進行調整。三棟館舍中央的圓形鏤空廣場與迴廊，過去亦曾作為學生歌唱比賽等校園活動的場地。\n\n體育館不僅是師生運動與休閒的重要場所，更是中正大學因應特殊地質環境，將結構工程、耐震需求、運動機能與建築美學相互結合的代表性作品。",
    historyEn: "Crimson Claws from the Abyss\nThe National Chung Cheng University Gymnasium sits on a slope in the northwest of campus, near the Meishan Fault. Designed by architect Yu Chao-Chuan, it occupies a site of about 4.5 hectares and consists mainly of three separate buildings: the main hall, the annex and the natatorium. They are linked by corridors with large round columns, forming a complex for sports training, recreation and public interaction.\n\nIts most recognizable feature is the crimson steel trusswork on the exterior, resembling giant claws. Because the site is close to a fault zone, the architect used a mat foundation so that the building load is spread more evenly to the ground, together with shear walls, large reinforced-concrete round columns and steel trusses to improve overall structural stability. Besides providing support, the large trusses help create spacious indoor sports areas with few obstructing columns.\n\nThe massive columns, exposed steel trusses and blue-green glass curtain walls give the Gymnasium a majestic and dynamic appearance. The column capitals incorporate the image of the que-ti, a decorative bracket in traditional Chinese architecture, turning a component of timber construction into a decorative element of modern reinforced concrete and reflecting Yu Chao-Chuan's blend of tradition and modernity.\n\nAccording to official university building records, the basement of the main hall originally had four squash courts and a ten-lane bowling alley, which was later converted into a fitness room. The first floor has a table tennis room, the third floor has basketball and volleyball courts, and the fourth floor uses the high ceiling space for an indoor synthetic rubber running track circling the main court.\n\nThe annex originally housed badminton, gymnastics and climbing areas, some of which were later adjusted to meet changing needs. The circular open plaza and corridors at the center of the three buildings were also once used for campus events such as student singing contests.\n\nThe Gymnasium is not only an important place for sports and recreation, but also a representative work in which CCU responded to special geological conditions by combining structural engineering, seismic requirements, athletic functions and architectural aesthetics."
  },
  {
    id: "hist-outdoor-pool",
    nameZh: "室外游泳池",
    nameEn: "Outdoor Swimming Pool",
    isAttraction: false,
    showInHistory: true,
    x: 24.98, y: 49.78,
    facilities: [],
    historyZh: "融合耐震科技與南島風情的水上空間\n國立中正大學室外游泳池由喻肇川建築師設計，於1993年4月10日開工，1994年完成工程，由信欣營造股份有限公司承建，工程造價約新臺幣5,250萬元。游泳池鄰近體育館及室內游泳館，池體長50公尺、寬25公尺，水深介於1.5至2公尺之間，除池深外，其餘條件依官方校史紀錄皆符合當時國際游泳總會（FINA）的相關標準。\n\n由於室外游泳池位於鄰近斷層帶的山坡地，建築師特別重視池體結構的耐震能力與防漏水性能。傳統鋼筋混凝土游泳池可能因地震造成池體裂縫、磁磚脫落及漏水等問題，因此校方引進日本於1989年開發的複合式不鏽鋼貼磁磚技術，採用304不鏽鋼製作池體，再利用特殊黏著劑鋪設游泳池專用磁磚。\n\n根據官方校史建築資料，中正大學室外游泳池為臺灣第一座採用此類複合式不鏽鋼貼磁磚技術的游泳池，兼具防漏水、耐震及耐久等特色。歷經1999年九二一大地震後，池體仍未出現漏水或結構受損的情形，展現其特殊建造工法的優點。\n\n室外游泳池的整體平面配置近似水滴形，西南側設有由14根大型圓柱構成的弧形柱廊，使方正的泳池與柔和的建築曲線形成鮮明對比。池體兩側原規劃鋪設人工草皮，西側與南側則種植15棵大王椰子樹，高聳的熱帶植物與湛藍池水相互映襯，營造出富有南島風情的戶外休閒景觀。\n\n早期室外游泳池與體育館之間設有圍籬，後續隨體育館工程完成而拆除，使兩處運動空間得以相互連通。室外游泳池除了承擔水上運動與體育教學功能，也見證中正大學創校初期對新式建築技術、地質安全及校園景觀品質的重視。",
    historyEn: "An Aquatic Space Blending Seismic Engineering and Island Charm\nThe National Chung Cheng University Outdoor Swimming Pool was designed by architect Yu Chao-Chuan. Construction began on April 10, 1993 and was completed in 1994 by Hsin Hsin Construction, at a cost of about NT$52.5 million. Located near the Gymnasium and the indoor pool, it is 50 meters long, 25 meters wide and 1.5 to 2 meters deep. According to official university records, apart from the depth, it met the relevant standards of the International Swimming Federation (FINA) at the time.\n\nBecause the pool is on a hillside near a fault zone, the architect paid special attention to the earthquake resistance and waterproofing of the pool structure. Conventional reinforced-concrete pools can suffer cracks, falling tiles and leaks after earthquakes, so the university introduced a composite stainless-steel tiling technology developed in Japan in 1989. The pool shell is made of 304 stainless steel, with swimming pool tiles laid on it using a special adhesive.\n\nAccording to official university building records, this was the first swimming pool in Taiwan to use this composite stainless-steel tiling technology, offering leak prevention, earthquake resistance and durability. Even after the 1999 Chi-Chi (921) Earthquake, the pool showed no leakage or structural damage, demonstrating the strengths of this special construction method.\n\nThe overall layout of the pool area is shaped roughly like a water drop. On the southwest side is a curved colonnade of 14 large round columns, creating a vivid contrast between the rectangular pool and the soft architectural curves. Artificial turf was originally planned on both sides of the pool, and 15 royal palms were planted on the west and south sides. The tall tropical plants set against the deep blue water create an outdoor leisure landscape with a South Seas island feel.\n\nA fence once separated the outdoor pool from the Gymnasium. It was removed after the Gymnasium was completed, connecting the two sports areas. Besides serving water sports and physical education, the pool reflects the importance CCU placed on new building technology, geological safety and campus landscape quality in its early years."
  },
  {
    id: "hist-undergrad-dorm",
    nameZh: "大學部宿舍",
    nameEn: "Undergraduate Student Dormitory",
    isAttraction: false,
    showInHistory: true,
    x: 22.87, y: 8.33,
    facilities: [],
    historyZh: "卷雲、層雲、積雨雲，不會下雨的雲\n國立中正大學大學部宿舍位於校園西側，鄰近三興村，由李祖原建築師事務所負責設計與監造。創校初期，沈祖海建築師在進行校園整體規劃時，考量學生住宿、日常生活及地方社群交流等需求，將宿舍安排於鄰近村落的區域，希望透過校園與周邊聚落的空間連結，促進雙方共同發展。\n\n由於中正大學先設立研究所，後增設大學部，因此大學部宿舍較部分創校建築晚興建。第一期工程於1991年展開，1993年完成A、B兩棟宿舍；隨著學生人數增加，第二期工程陸續興建C、D、E三棟宿舍及周邊庭園設施。五棟宿舍原規劃採四人套房，可容納2,524名學生，各樓層設有交誼廳，十樓則規劃為開放式閱讀空間。\n\n大學部宿舍最具辨識度的建築元素，是分布於陽台、走廊、屋簷及屋頂的各式雲形構件。在中國傳統文化中，祥雲具有吉祥、如意及風調雨順等意涵。李祖原將這些文化意象融入現代集合式住宅，使原本規律排列的陽台與窗戶呈現豐富的視覺變化。雲形構件除了具有裝飾功能，也兼具遮陽、防雨等實際用途，部分構件甚至延伸成為陽台的休憩座椅。\n\n宿舍內部設有貫穿十層樓的天井，以改善各樓層的自然採光及通風。天井內的弧形屋簷呈現近似竹節的造型，令人聯想到「節節高升」的傳統文化意象，為學生住宿空間增添人文色彩。\n\n宿舍區亦融入中國傳統園林的設計手法，利用迴廊串聯各棟建築，並配置空窗、圓形洞門及中央庭園，透過框景與空間轉折營造虛實交錯的景觀層次。中庭兩側的大王椰子樹，則使中式庭園增添亞熱帶島嶼風情。\n\n大學部宿舍不僅是學生住宿、休憩與交流的場所，更是李祖原將中國傳統藝術、現代住宅機能及自然景觀相互結合的校園建築作品，承載著歷屆學生共同的生活經驗與青春記憶。",
    historyEn: "Cirrus, Stratus, Cumulonimbus: Clouds That Never Rain\nThe National Chung Cheng University Undergraduate Dormitories are on the west side of campus, next to Sanxing Village. They were designed and supervised by C.Y. Lee's architectural firm. In the early days of the university, when architect Shen Tsu-Hai prepared the campus master plan, he considered student housing, daily life and interaction with the local community, and placed the dormitories near the village in the hope that this spatial link between campus and neighborhood would help both develop together.\n\nBecause CCU established graduate institutes first and added undergraduate programs later, these dormitories were built later than some of the founding buildings. The first phase began in 1991, and Buildings A and B were completed in 1993. As enrollment grew, the second phase added Buildings C, D and E along with the surrounding courtyard facilities. The five buildings were planned with four-person suites for 2,524 students, with a lounge on each floor and the tenth floor designed as an open reading space.\n\nThe most recognizable architectural elements are the cloud-shaped components on balconies, corridors, eaves and roofs. In traditional Chinese culture, auspicious clouds symbolize good fortune, wishes fulfilled and favorable weather. C.Y. Lee incorporated this imagery into modern collective housing, giving rich visual variety to the otherwise regular rows of balconies and windows. Beyond decoration, the cloud shapes provide shade and rain protection, and some extend into seats on the balconies.\n\nInside, a light well runs through all ten floors to improve natural lighting and ventilation. The curved eaves within it resemble bamboo joints, evoking the traditional idea of \"rising higher with each joint\" and adding cultural character to the living space.\n\nThe dormitory area also borrows from traditional Chinese garden design. Covered walkways connect the buildings, and open windows, moon gates and central courtyards use framed views and spatial turns to create layered scenery. Royal palms on both sides of the courtyard add a subtropical island flavor to the Chinese garden.\n\nMore than places for students to live, rest and socialize, the dormitories are a campus work in which C.Y. Lee combined traditional Chinese art, the functions of modern housing and the natural landscape, carrying the shared experiences and youthful memories of successive classes of students."
  },
  {
    id: "hist-humanities",
    nameZh: "文學院",
    nameEn: "College of Humanities",
    isAttraction: false,
    showInHistory: true,
    x: 46.70, y: 29.75,
    facilities: [],
    historyZh: "人文花下——盛開於校園中的花朵\n國立中正大學文學院坐落於紫荊大道一側，由李祖原建築師設計，是中正大學創校初期的重要教學建築之一。文學院與對面的社會科學院具有相近的建築風格，兩者皆以粉紅色外牆、水泥色弧形屋頂及富有層次的曲線造型聞名，宛如校園中的一對雙胞胎。文學院雖較社會科學院早開始興建，卻因工程範圍及建築體積較大而較晚竣工。\n\n文學院的建築構想融入中國古典園林的空間精神，透過不同建築量體、庭院與廊道的相互連接，使自然光線、空氣及景觀得以進入建築內部。建築師大量運用柔和的弧形線條，使屋頂、樑柱及牆面呈現如花瓣般層層舒展的視覺效果，讓大型教學建築展現不同於傳統方正格局的流動感。\n\n文學院地上五層、地下一層，主要包含教室、研究室及行政辦公空間，屋頂突出物高度達15.3公尺，整體建築高度約39.3公尺。從建築西北側眺望，可以看見具有宏偉尺度的階梯入口，該側亦為原始建築設計中的正立面。\n\n院內多處採用半開放式走廊，結合自然採光、曲面牆體及富有變化的空間配置，使建築隨著日照角度與時間變化，呈現不同的光影層次。庭院中的荷花池、柳樹與周圍建築相互映襯，延續中國傳統園林借景、框景及自然造景的精神，營造富有詩意的人文氛圍。\n\n作為中文、外文、歷史及哲學等人文學科的教學與研究基地，文學院不僅承載知識傳承與學術探索，也透過建築本身展現自然、藝術與文化之間的關係。漫步於院內，既能感受人文學術的沉靜氣息，也能欣賞李祖原將傳統園林精神轉化為現代大學建築的設計巧思。",
    historyEn: "Beneath Humanities Blossoms: Flowers Blooming Across Campus\nThe College of Humanities at National Chung Cheng University stands on one side of Bauhinia Boulevard. Designed by architect C.Y. Lee, it is one of the important teaching buildings from the university's founding period. It shares a similar style with the College of Social Sciences across the road: both are known for pink exterior walls, cement-colored curved roofs and layered curving forms, like a pair of twins on campus. Although construction of the Humanities building started earlier, its larger scope and volume meant it was completed later.\n\nThe design draws on the spatial spirit of classical Chinese gardens. Different building volumes, courtyards and corridors are linked so that natural light, air and scenery can enter the interior. The architect used soft curves extensively, so that roofs, beams, columns and walls unfold in layers like petals, giving this large teaching building a sense of flow unlike conventional rectangular layouts.\n\nThe building has five floors above ground and one basement level, mainly containing classrooms, research offices and administrative offices. Its rooftop structure reaches 15.3 meters, and the overall building height is about 39.3 meters. Viewed from the northwest, one can see a grand stepped entrance, which was the front elevation in the original design.\n\nMany parts of the building use semi-open corridors. With natural light, curved walls and varied spatial arrangements, the building presents different layers of light and shadow as the angle of the sun changes through the day. The lotus pond and willows in the courtyard complement the surrounding architecture, continuing the traditional Chinese garden practices of borrowed scenery, framed views and naturalistic landscaping, and creating a poetic, scholarly atmosphere.\n\nAs the teaching and research base for Chinese literature, foreign languages, history, philosophy and other humanities disciplines, the college not only carries on knowledge and academic inquiry but also expresses the relationship between nature, art and culture through its architecture. Walking through it, visitors can feel the quiet of humanistic scholarship and appreciate how C.Y. Lee translated the spirit of the traditional garden into a modern university building."
  },
  {
    id: "hist-social-sciences",
    nameZh: "社會科學院",
    nameEn: "College of Social Sciences",
    isAttraction: false,
    showInHistory: true,
    x: 56.32, y: 28.29,
    facilities: [],
    historyZh: "閒雲微光——弧線與光影的華爾滋\n國立中正大學社會科學院與文學院分別坐落於紫荊大道兩側，皆由李祖原建築師設計。社會科學院於1990年3月6日開工，1991年8月完工，由致業營造有限公司承建，工程造價約新臺幣2.229億元。建築採鋼筋混凝土柱樑系統，地上五層，總樓地板面積約18,637平方公尺，是中正大學創校初期的重要學院建築。\n\n社會科學院與文學院皆以粉紅色外牆及水泥色弧形屋頂為主要特色。李祖原透過花朵般的曲線與層疊造型，使大型教學建築呈現柔和而富有流動感的視覺效果。從遠處眺望，屋頂與牆面宛如一層又一層舒展的花瓣，與周圍植栽共同構成富有人文氣息的校園景觀。\n\n社會科學院屋頂設有由鋁框及玻璃構成的金字塔形採光罩，配置於錐形建築量體之上。周圍層層起伏的弧形牆面與中央採光罩相互搭配，宛如一朵含苞待放的花朵。這項設計除了豐富建築外觀，也能將自然光線引入內部，改善公共空間的採光條件。\n\n走進院內，可以發現許多走廊採半開放式設計，使自然光線與空氣得以流通。不同角度的弧形牆面、樑柱及開口，隨著日照方向變化形成豐富的光影層次，使原本單純的通行空間轉化為具有藝術美感與自然氣息的公共場所。\n\n社會科學院於1991年正式成立，其發展可追溯至1989年創校時設立的社會福利研究所，後續逐步發展心理、政治、傳播及勞工關係等學科，形成多元的社會科學教學與研究體系。\n\n社會科學院的建築與學術發展共同見證中正大學的成長歷程。柔和的建築曲線、自然光影及開放式公共空間，使其不僅是探索社會現象與人類行為的學術基地，也是校園中兼具知識、人文與藝術特色的重要景點。",
    historyEn: "Drifting Clouds and Soft Light: A Waltz of Curves and Shadows\nAt National Chung Cheng University, the College of Social Sciences and the College of Humanities stand on opposite sides of Bauhinia Boulevard, both designed by architect C.Y. Lee. Construction of the Social Sciences building began on March 6, 1990 and finished in August 1991. It was built by Chih Yeh Construction at a cost of about NT$222.9 million. The reinforced-concrete column-and-beam building has five floors above ground and a total floor area of about 18,637 square meters, and is an important college building from the university's founding period.\n\nBoth colleges are characterized by pink exterior walls and cement-colored curved roofs. Through flower-like curves and stacked forms, C.Y. Lee gave these large teaching buildings a soft and flowing appearance. Seen from a distance, the roofs and walls resemble layer upon layer of unfolding petals, which together with the surrounding planting form a campus landscape rich in humanistic character.\n\nOn the roof, a pyramid-shaped skylight of aluminum frames and glass sits atop a tapered building volume. Together with the undulating curved walls around it, it looks like a flower about to bloom. Besides enriching the exterior, this design brings natural light inside and improves daylighting in the public spaces.\n\nInside, many corridors are semi-open, allowing light and air to flow through. Curved walls, beams, columns and openings at various angles create rich layers of light and shadow as the direction of the sun changes, turning simple passageways into public spaces with artistic beauty and a sense of nature.\n\nThe College of Social Sciences was formally established in 1991. Its development can be traced to the Graduate Institute of Social Welfare set up when the university was founded in 1989, later expanding into psychology, political science, communication and labor relations to form a diverse system of teaching and research in the social sciences.\n\nThe building and the college's academic development together reflect the growth of CCU. Its gentle curves, natural light and shadow, and open public spaces make it both an academic base for exploring social phenomena and human behavior and an important campus landmark combining knowledge, humanity and art."
  },
  {
    id: "hist-science",
    nameZh: "理學院",
    nameEn: "College of Science",
    isAttraction: false,
    showInHistory: true,
    points: [
      { x: 45.92, y: 59.94, labelZh: "一", labelEn: "I" },
      { x: 37.93, y: 62.35, labelZh: "二", labelEn: "II" }
    ],
    facilities: [],
    historyZh: "山坡上的積木盒——理性與自然的結合\n國立中正大學理學院位於校園東北角、紫荊大道尾端，其中理學院一館由藍之光與仲澤還兩位建築師共同設計。根據1989年校園整體規劃，為減少大型機械設備及研究材料運輸對校園主要動線造成的影響，理學院與工學院被安排於校園較後方的位置，以兼顧科學研究需求及校園交通機能。\n\n理學院一館於1990年2月1日開工，工程造價約新臺幣2.66億元，並於1991年完成主要工程。隨著科學教育與研究領域持續發展，校方後續興建理學院二館，於2007年3月23日落成，新增化學館及生物館，即今日的化生館與生醫館，使理學院形成更完整的教學與研究建築群。\n\n理學院一館以深紅色狹長矩形量體為主，採鋼筋混凝土構造，地上五層，建築高度約20公尺。方正的外觀、筆直的線條、平坦屋頂及簡潔的磚紅色立面，呈現西方現代主義建築重視理性、機能與秩序的特色，與科學研究強調邏輯、實證及理性探索的精神相互呼應。\n\n由於理學院基地具有明顯坡度，建築師順應自然地形安排不同館舍的樓層及出入口。從主要入口進入時，數學及行政館的相應樓層為二樓，而兩側地震館與物理館的相應位置則為三樓。各棟建築透過天橋、長廊及階梯相互連接，形成富有立體層次的空間配置。\n\n理學院亦因應中正大學鄰近梅山斷層的地理條件，規劃地震紀錄室、地震繪圖室及相關研究空間。地震館內具有特色的正三角形環形階梯，更結合地震博物館的展示功能，使參觀者能沿著樓梯探索地球科學及地震相關知識。\n\n理學院看似由簡潔方正的積木盒組合而成，實際上蘊藏順應地形、自然採光及專業研究需求的設計巧思，展現科學理性、建築機能與自然環境之間的緊密關係。",
    historyEn: "Building Blocks on the Hillside: Where Reason Meets Nature\nThe College of Science at National Chung Cheng University is in the northeast corner of campus, at the end of Bauhinia Boulevard. Science Building I was jointly designed by architects Lan Chih-Kuang and Chung Tse-Huan. Under the 1989 campus master plan, the colleges of Science and Engineering were placed toward the rear of campus to reduce the impact of transporting large machinery and research materials on the main campus routes, balancing the needs of scientific research and campus traffic.\n\nConstruction of Science Building I began on February 1, 1990, at a cost of about NT$266 million, and the main works were completed in 1991. As science education and research continued to grow, the university later built Science Building II, inaugurated on March 23, 2007, adding the chemistry and biology halls (today's Chemistry and Biochemistry building and Biomedical Sciences building) and forming a more complete cluster for teaching and research.\n\nScience Building I consists mainly of long, narrow rectangular volumes in deep red. It is a reinforced-concrete structure of five floors, about 20 meters high. Its squared form, straight lines, flat roofs and simple brick-red facades express the Western modernist emphasis on reason, function and order, echoing the logic, evidence and rational inquiry of scientific research.\n\nBecause the site slopes noticeably, the architects arranged floors and entrances to follow the natural terrain. Entering from the main entrance, you arrive on the second floor of the Mathematics and Administration buildings, while the corresponding level of the Seismology and Physics buildings on either side is the third floor. The buildings are connected by footbridges, long corridors and stairways, creating a layered three-dimensional arrangement.\n\nIn response to the university's location near the Meishan Fault, the college also planned an earthquake recording room, a seismic mapping room and related research spaces. The distinctive equilateral-triangle spiral staircase in the Seismology building also serves as an exhibit of the earthquake museum, letting visitors explore earth science and seismology as they climb.\n\nThe College of Science may look like an assembly of simple, square building blocks, but it contains thoughtful design responding to terrain, natural light and specialized research needs, showing the close relationship between scientific reason, architectural function and the natural environment."
  },
  {
    id: "hist-faculty-housing",
    nameZh: "學人宿舍",
    nameEn: "Faculty Housing",
    isAttraction: false,
    showInHistory: true,
    facilities: [],
    historyZh: "校園中的住宅聚落——學術與生活的延伸\n國立中正大學學人宿舍是創校初期整體校園生活機能規劃的重要組成部分。相較於提供大量學生集中住宿的大學部宿舍，學人宿舍更著重家庭生活、居住品質及私人空間，透過不同住宅形式，滿足教職員及其家庭的多元居住需求。\n\n根據官方校史建築工程資料，學人宿舍分為甲、乙、丙、丁、戊五種建築形式，各類型具有不同的樓地板面積、住宅配置及使用機能，反映創校初期對於不同家庭規模與居住需求的考量。\n\n其中，甲式與乙式宿舍皆採雙併式住宅設計。甲式宿舍共有五棟、十戶，每戶樓地板面積約189平方公尺；乙式宿舍則共有二十七棟、五十四戶，每戶樓地板面積約156平方公尺。兩種住宅皆規劃三間臥房、三間衛浴，以及更衣室、客廳與餐廳等生活空間，在維持完整住宅機能的同時，透過不同的建築面積提供多樣化的居住選擇。\n\n丙式宿舍共有三棟、十二戶，每戶樓地板面積約147平方公尺；丁式宿舍則採一棟一戶的住宅形式，樓地板面積約373平方公尺。不同住宅類型共同構成學人宿舍區的空間特色，使校園住宅不侷限於單一格局，而能因應不同家庭的生活需求。\n\n從校園發展的角度而言，學人宿舍不只是提供教職員住宿的住宅設施，更是中正大學建立完整學術社群的重要基礎。透過將教學、研究與居住空間納入整體校園規劃，使大學不再只是上課及工作的場所，也成為具有日常生活機能的社群環境。\n\n學人宿舍反映中正大學創校初期的大學城構想，見證學校從基礎建築工程逐步發展為完整學術生活環境的歷程。相較於具有鮮明造型的學院建築，學人宿舍以住宅空間呈現校園歷史的另一個面向，是理解中正大學空間發展、教職員生活及學術社群形成的重要建築群。",
    historyEn: "A Residential Village on Campus: Where Scholarship Meets Daily Life\nFaculty Housing at National Chung Cheng University was an important part of the campus living functions planned in the university's founding period. Compared with the undergraduate dormitories, which house large numbers of students, faculty housing places more emphasis on family life, living quality and private space, using different housing types to meet the varied needs of faculty, staff and their families.\n\nAccording to official university building records, faculty housing comes in five types, A, B, C, D and E, each with different floor areas, layouts and functions, reflecting the consideration given in the early days to families of different sizes and needs.\n\nTypes A and B are both semi-detached designs. Type A has five buildings with ten units of about 189 square meters each, and Type B has twenty-seven buildings with fifty-four units of about 156 square meters each. Both include three bedrooms, three bathrooms, a dressing room, a living room and a dining room, offering different choices of size while keeping complete residential functions.\n\nType C has three buildings with twelve units of about 147 square meters each, while Type D consists of single-household houses of about 373 square meters. Together, these types give the faculty housing area its spatial character, so that campus housing is not limited to a single layout and can meet the needs of different families.\n\nIn terms of campus development, faculty housing is more than accommodation for staff; it is an important foundation for building a complete academic community at CCU. By including teaching, research and living spaces in one master plan, the university became not just a place for classes and work, but a community where daily life takes place.\n\nFaculty housing reflects the university town concept of CCU's founding period and records the school's progress from basic construction to a complete environment for academic life. Compared with the distinctive college buildings, it presents another side of campus history through residential space, and is an important building group for understanding CCU's spatial development, faculty life and the formation of its academic community."
  },
  {
    id: "hist-management",
    nameZh: "管理學院",
    nameEn: "College of Management",
    isAttraction: false,
    showInHistory: true,
    x: 66.85, y: 38.16,
    facilities: [],
    historyZh: "最對「稱」筆「直」的建築\n國立中正大學管理學院位於校園東南側，由喻肇川建築師設計，於1990年3月3日開工，1991年9月11日完工，由信欣營造股份有限公司承建，工程造價約新臺幣2.86億元。管理學院是中正大學創校時最初設立的五個學院之一，其建築以磚紅色外牆、方正樑柱及左右對稱的空間配置聞名，呈現穩重而富有秩序的建築美感。\n\n管理學院採鋼筋混凝土柱樑系統，以二丁掛磁磚、斬石子、水泥輕板及仿觀音石磚為主要建材。建築師將中國傳統建築的中軸線與庭院式空間理念融入現代教學大樓，透過前庭、中庭及後院的配置，使空間呈現層層遞進的效果，令人聯想到傳統建築「前朝後寢」的空間秩序。\n\n管理學院正門面向行政大樓，入口處設有排列整齊的方形柱廊，柱頭融入中國傳統建築的雀替及卡榫造型，將傳統木構建築元素轉化為現代建築的裝飾語彙。進入大廳後，四座造型厚實的千斤頂式基柱格外醒目，展現結構力量與裝飾美學的結合。\n\n建築中央設有七層樓高的挑空中庭，頂部覆蓋大型玻璃遮雨棚，使自然光線得以灑落室內，在維持遮風避雨功能的同時，提供各系師生聚集與交流的公共空間。中庭後方的牆面則具有中國傳統照壁的意象，兼具視線遮蔽及空間區隔功能。\n\n院內多處圓形框窗將外部景色引入建築，透過中國傳統園林的框景手法，使停車場、大禮堂及周圍景觀宛如一幅幅自然畫作。後院則保留露天天井、植栽及石桌石椅，為師生提供遠離主要教學動線的休憩場所。\n\n管理學院透過方正結構、對稱格局、中軸線及中式庭院設計，將中國傳統建築精神轉化為現代學術空間。其嚴謹而富有秩序的建築形式，亦與管理學科重視組織、規劃及理性決策的特質相互呼應，成為中正大學校園中極具文化特色的代表性建築。",
    historyEn: "The Most Symmetrical and Straight-Lined Building\nThe College of Management at National Chung Cheng University is in the southeast of campus. Designed by architect Yu Chao-Chuan, it was begun on March 3, 1990 and completed on September 11, 1991 by Hsin Hsin Construction, at a cost of about NT$286 million. It is one of the five colleges established when the university was founded. The building is known for its brick-red walls, square beams and columns and symmetrical layout, presenting a steady and orderly beauty.\n\nIt uses a reinforced-concrete column-and-beam system, with facing tiles, washed granite finishes, lightweight cement panels and imitation Guanyin stone bricks as the main materials. The architect brought the central axis and courtyard concepts of traditional Chinese architecture into a modern teaching building. A front courtyard, central courtyard and rear yard create a progression of layered spaces, recalling the traditional order of \"court in front, private quarters behind.\"\n\nThe main entrance faces the Administration Building. It has a neatly arranged colonnade of square columns, whose capitals incorporate the que-ti bracket and mortise-and-tenon forms of traditional Chinese architecture, turning elements of timber construction into a modern decorative language. Inside the lobby, four sturdy jack-shaped column bases stand out, combining structural strength with decorative beauty.\n\nAt the center of the building is a seven-story atrium topped by a large glass canopy. It lets daylight into the interior while keeping out wind and rain, and provides a public space where students and faculty from different departments gather and interact. The wall behind the atrium evokes the traditional Chinese screen wall, blocking sightlines and dividing space.\n\nCircular framed windows throughout the building draw in outside views. Using the framed-scenery technique of Chinese gardens, they turn the parking lot, the Grand Auditorium and the surroundings into natural paintings. The rear yard keeps an open-air courtyard with plants and stone tables and stools, offering a resting place away from the main teaching routes.\n\nThrough its square structure, symmetry, central axis and Chinese courtyard design, the College of Management transforms the spirit of traditional Chinese architecture into a modern academic space. Its rigorous and orderly form also echoes management's emphasis on organization, planning and rational decision-making, making it a representative building of strong cultural character on campus."
  },
  {
    id: "hist-track-stadium",
    nameZh: "田徑場與司令台",
    nameEn: "Track and Field Stadium",
    isAttraction: false,
    showInHistory: true,
    x: 30.13, y: 33.63,
    facilities: [],
    historyZh: "地質安全與運動教育的空間實踐\n國立中正大學田徑場位於校園西北側，其空間配置與創校初期的地質調查及梅山斷層問題密切相關。1906年3月17日，嘉義地區發生梅山大地震，造成嚴重災情。中正大學籌備期間，校方於1988年至1989年間委託工業技術研究院能源與礦業研究所進行地質調查。儘管未取得斷層直接通過校園的明確證據，校方仍基於安全考量，將可能受到斷層影響的部分土地規劃為運動場地及綠地，並參考美國加州大學柏克萊分校的校園規劃經驗。\n\n田徑場採半圓式國際標準規格設計，原規劃設有400公尺九線跑道及天然草皮田賽場地，提供標槍、鉛球、跳遠等運動項目的使用空間。跑道及周邊場地依不同用途採用不同等級的聚氨酯（PU）材料，工程對材料品質、鋪設技術及施工廠商資格皆訂有嚴格要求，展現創校初期對運動設施品質的重視。\n\n位於田徑場西側的司令台為地下一層、地上三層的長形建築，採鋼筋混凝土構造，外牆搭配斬假石及二丁掛磁磚，兩側斜屋頂鋪設S型瓦，中央則採挑高斜頂設計，使建築具有鮮明的立面特色。\n\n司令台除了提供觀賽及典禮活動所需的空間，內部原規劃設有器材室、淋浴間、醫務室、重量訓練室、柔道訓練室及射箭室等設施，兼具運動訓練與行政服務功能。\n\n田徑場與司令台不僅承載歷屆學生的運動競賽、體育課程及校園活動，也見證中正大學如何在地質安全、土地利用與運動教育之間取得平衡，將自然環境的限制轉化為校園空間規劃的特色。",
    historyEn: "Geological Safety and Physical Education Put into Practice\nThe National Chung Cheng University Track and Field Stadium is in the northwest of campus. Its location is closely tied to the geological surveys of the founding period and to the Meishan Fault. On March 17, 1906, the great Meishan Earthquake struck the Chiayi area, causing severe damage. While preparing to establish CCU, the university commissioned the Energy and Mining Research Laboratories of the Industrial Technology Research Institute to conduct geological surveys in 1988 and 1989. Although no clear evidence was found that the fault runs directly through campus, for safety the university set aside part of the potentially affected land for sports fields and green space, drawing on the campus planning experience of the University of California, Berkeley.\n\nThe stadium follows a semicircular international standard design. It was planned with a 400-meter, nine-lane track and natural turf field areas for events such as javelin, shot put and long jump. Different grades of polyurethane (PU) were used for the track and surrounding areas according to their purpose, with strict requirements for material quality, laying techniques and contractor qualifications, showing the importance placed on sports facilities in the early days.\n\nThe reviewing stand on the west side is a long building with one basement level and three floors above ground. It is a reinforced-concrete structure with washed stone finishes and facing tiles. The sloped roofs on both sides are covered in S-shaped tiles, while the center has a raised pitched roof, giving the facade a distinctive character.\n\nIn addition to space for spectators and ceremonies, the building was planned with an equipment room, showers, a medical room, a weight training room, a judo room, an archery room and other facilities, serving both athletic training and administration.\n\nThe stadium and reviewing stand have hosted generations of students' competitions, physical education classes and campus events. They also show how CCU struck a balance between geological safety, land use and physical education, turning the limits of the natural environment into a feature of campus planning."
  },
  {
    id: "hist-outdoor-courts",
    nameZh: "室外球場",
    nameEn: "Outdoor Sports Courts",
    isAttraction: false,
    showInHistory: true,
    points: [
      { x: 17.30, y: 29.24, labelZh: "網球場", labelEn: "Tennis Courts" },
      { x: 18.81, y: 37.21, labelZh: "排球場", labelEn: "Volleyball Courts" },
      { x: 14.28, y: 39.40, labelZh: "籃球場", labelEn: "Basketball Courts" },
      { x: 16.70, y: 52.85, labelZh: "高爾夫球場", labelEn: "Golf Course" },
      { x: 16.70, y: 60.67, labelZh: "足壘球場", labelEn: "Kickball Field" },
      { x: 6.35, y: 37.06, labelZh: "棒球場", labelEn: "Baseball Field" }
    ],
    facilities: [],
    historyZh: "綠意與青春交織的運動空間\n國立中正大學室外球場是校園運動設施的重要組成部分，其規劃與創校初期的地質環境及整體校園配置密切相關。由於校園西北側鄰近梅山斷層的推定位置，校方將部分土地規劃為開放式運動場地及綠地，在降低大型建築開發風險的同時，也滿足學生體育教育、休閒活動與日常生活的需求。\n\n根據官方校史建築資料，早期室外運動設施原規劃包含十面網球場、八面PU籃球場及六面PU排球場。其中網球場分別採用六面PU場地、兩面人工草皮場地及兩面紅土場地，透過不同鋪面材質，提供多元的運動體驗。網球場周圍設有高約3.5公尺的鍍鋅鐵絲網，並於各平台配置出入口，以維持運動安全與場地使用秩序。\n\n籃球場與排球場之間利用火頭磚收邊的卵石步道作為空間分界，使各運動區域彼此獨立，又能透過步行動線相互連接。室外球場與田徑場主要採正南北向配置，以減少東西向陽光直射對運動者視線造成的影響，展現校園規劃對自然環境與使用需求的細緻考量。\n\n校園西北側另設有棒球場，場內主要種植百慕達草，投手板、本壘板、打擊區及壘包周圍則鋪設紅土，並透過植栽與防護網維護周邊環境及交通安全。早期工程亦規劃汽機車停車空間，以完善運動設施的交通機能。\n\n室外球場除了提供體育課程及競技訓練所需的場地，也是學生進行系隊活動、運動競賽及人際交流的重要場所。從白天的球場競技到夜晚的練習活動，這片開放空間承載著不同世代中正學生的青春記憶，呈現校園生活充滿活力的一面。",
    historyEn: "Sports Spaces Where Greenery and Youth Meet\nThe outdoor courts are an important part of the sports facilities at National Chung Cheng University. Their planning is closely related to the geological conditions of the founding period and the overall campus layout. Because the northwest of campus lies near the presumed position of the Meishan Fault, the university planned part of the land as open sports fields and green space, reducing the risk of developing large buildings there while meeting students' needs for physical education, recreation and daily life.\n\nAccording to official university building records, the early plan for outdoor sports facilities included ten tennis courts, eight PU basketball courts and six PU volleyball courts. The tennis courts comprised six PU courts, two artificial turf courts and two clay courts, offering a variety of playing surfaces. They were enclosed by galvanized wire fencing about 3.5 meters high, with entrances on each terrace to maintain safety and orderly use.\n\nCobblestone walkways edged with fire bricks separate the basketball and volleyball courts, keeping each area independent while connecting them by footpaths. The courts and the track are mainly oriented north to south to reduce the effect of east-west sunlight on players' vision, showing careful attention to both the natural environment and users' needs.\n\nThere is also a baseball field in the northwest of campus, planted mainly with Bermuda grass, with red clay around the pitcher's mound, home plate, batter's boxes and bases. Planting and protective netting safeguard the surroundings and traffic. The early works also planned parking for cars and motorcycles to support access to the sports facilities.\n\nBesides providing space for physical education classes and competitive training, the outdoor courts are important places for department team activities, matches and social interaction. From daytime games to evening practice, this open area carries the youthful memories of different generations of CCU students and shows the vibrant side of campus life."
  },
  {
    id: "hist-landscape-garden",
    nameZh: "景觀花園",
    nameEn: "Landscape Garden",
    isAttraction: false,
    showInHistory: true,
    x: 6.35, y: 50.73,
    facilities: [],
    historyZh: "紀念軸末端的古典庭園\n國立中正大學景觀花園位於校園「紀念軸」的末端，是創校初期整體景觀規劃的重要節點。紀念軸串聯大禮堂、中央噴水池、圖書資訊大樓及景觀花園等設施，使校園主要公共建築與自然景觀形成連續的空間序列。景觀花園除了提供師生休憩與散步的場所，也具有延續校園中軸線及收束視覺景觀的作用。\n\n從空中俯瞰，景觀花園的整體輪廓近似鑰匙孔，由比例約3：2的長方形區域及半圓形區域組成，兩處空間分別設有花圃。根據早期景觀工程規劃，花園外圍原配置62棵鳳凰木，內圈則種植42棵大王椰子樹，兩種喬木之間鋪設高壓混凝土地磚，形成供行人漫步的環形步道。\n\n高聳的大王椰子樹構成具有秩序感的景觀邊界，而鳳凰木盛開時的紅色花朵，則為庭園增添鮮明的季節性色彩，使整體空間兼具幾何美感與自然生命力。\n\n進入花園的階梯由洗石子及火頭磚構成，中央方形花圃周圍設有三層階梯，地面使用不同色彩的石材排列成方格，形成富有層次的幾何圖案。中央花圃原規劃種植韓國草，半圓形區域則配置五棵蘇鐵，使兩處庭園呈現不同的植栽特色。\n\n半圓形區域沿弧線設置中式迴廊，柱面採用二丁掛磁磚，柱頭、斜屋頂及屋脊以斬石子構成，屋頂鋪設中國瓦，柱間另設磨石子座椅，提供遮蔭與休憩功能。\n\n景觀花園將中國傳統園林、幾何式空間布局與亞熱帶植栽相互結合，在校園紀念軸的末端形成一處兼具秩序與自然美感的公共空間，也是理解中正大學創校初期整體景觀規劃的重要景點。",
    historyEn: "A Classical Garden at the End of the Memorial Axis\nThe Landscape Garden of National Chung Cheng University lies at the end of the campus \"Memorial Axis\" and was an important node in the overall landscape plan of the founding period. The axis links the Grand Auditorium, the Central Fountain, the Library and Information Building and the Landscape Garden, forming a continuous spatial sequence of major public buildings and natural scenery. Besides offering a place to rest and stroll, the garden continues the central axis of campus and provides a visual conclusion to it.\n\nSeen from above, the garden is shaped roughly like a keyhole, made up of a rectangular area with a ratio of about 3:2 and a semicircular area, each with its own flower beds. According to the early landscape plan, 62 flame trees were planted around the outside and 42 royal palms in the inner ring, with high-pressure concrete paving between them forming a circular walkway.\n\nThe tall royal palms form an orderly boundary, while the red blossoms of the flame trees add vivid seasonal color, giving the space both geometric beauty and natural vitality.\n\nThe steps into the garden are built of washed pebble finish and fire bricks. The central square flower bed is surrounded by three tiers of steps, and stones of different colors are laid in a grid to create layered geometric patterns. The central bed was planned for Korean lawn grass, and the semicircular area was planted with five sago palms, giving the two parts different planting characters.\n\nA Chinese-style covered walkway follows the curve of the semicircular area. Its columns are clad in facing tiles, its capitals, sloped roof and ridge are finished in washed stone, and the roof is covered with Chinese tiles. Terrazzo seats between the columns provide shade and rest.\n\nThe garden combines the traditional Chinese garden, geometric layout and subtropical planting, forming a public space of order and natural beauty at the end of the Memorial Axis. It is also an important site for understanding the overall landscape planning of CCU's founding period."
  },
  {
    id: "hist-law",
    nameZh: "法學院",
    nameEn: "College of Law",
    isAttraction: false,
    showInHistory: true,
    x: 56.50, y: 62.50,
    facilities: [],
    historyZh: "法治精神與校園學術空間的拓展\n國立中正大學法學院由潘冀與王秋華兩位建築師共同設計，於1994年3月1日開工，1997年10月16日完工，由中華工程股份有限公司承包興建。法學院與教育學院一館屬於同一工程計畫，合計工程造價為新臺幣4億3,900萬元，建築採用鋼筋混凝土柱樑系統。\n\n中正大學創校初期以文學院、理學院、社會科學院、工學院及管理學院等五個學院為主要學術架構，隨著學校規模逐漸擴大，法律教育亦成為校園發展的重要方向。法學院於1998年正式成立，象徵中正大學的學術領域進一步延伸至法律專業教育與法學研究。\n\n在建築設計方面，法學院與教育學院一館透過不同高度及尺度的矩形量體組合，形成富有層次的建築群。建築立面的轉折與不同樓層高度，使大型教研空間不侷限於單一方正量體，而能呈現具有變化的空間輪廓。\n\n兩位設計建築師潘冀與王秋華亦曾共同參與中正大學圖書資訊大樓的設計。透過不同建築作品，可以觀察創校時期建築師如何因應圖書館、教學研究及行政等不同使用需求，安排建築量體與空間機能。\n\n法學院作為法律專業人才培育的重要場所，承擔法律知識傳授、學術研究及公共議題討論等功能。法律教育所關注的社會秩序、人權保障與公平正義，也使法學院成為校園中連結學術研究與社會實務的重要空間。\n\n從校園發展史而言，法學院的興建見證中正大學由創校初期的基礎建設，逐步走向學術領域多元化與教育體系完善的歷程，具有重要的歷史意義。",
    historyEn: "The Rule of Law and the Expansion of Academic Space\nThe College of Law at National Chung Cheng University was jointly designed by architects Pan Shii and Wang Chiu-Hwa. Construction began on March 1, 1994 and was completed on October 16, 1997 by BES Engineering Corporation. The College of Law and Education Building I belonged to the same project, with a combined cost of NT$439 million, and use a reinforced-concrete column-and-beam system.\n\nIn its founding period, CCU's academic structure rested mainly on five colleges: Humanities, Science, Social Sciences, Engineering and Management. As the university grew, legal education also became an important direction of development. The College of Law was formally established in 1998, marking the extension of CCU's academic fields into professional legal education and legal research.\n\nArchitecturally, the College of Law and Education Building I combine rectangular volumes of different heights and scales into a layered building group. The turns in the facades and the varying floor heights mean that these large teaching and research spaces are not confined to a single square block, but present a varied outline.\n\nThe two architects, Pan Shii and Wang Chiu-Hwa, also worked together on the university's Library and Information Building. Comparing these works shows how architects of the founding period arranged building volumes and spatial functions for the differing needs of libraries, teaching, research and administration.\n\nAs an important place for training legal professionals, the College of Law serves to pass on legal knowledge, conduct academic research and discuss public issues. Legal education's concern with social order, the protection of human rights and fairness and justice also makes the college an important space on campus linking academic research with social practice.\n\nIn the history of campus development, its construction reflects CCU's progress from the basic construction of its founding period toward diverse academic fields and a more complete educational system, and holds important historical significance."
  },
  {
    id: "hist-education-1",
    nameZh: "教育學院一館",
    nameEn: "College of Education Building I",
    isAttraction: false,
    showInHistory: true,
    x: 54.51, y: 56.36,
    facilities: [],
    historyZh: "教育研究與人才培育的起點\n國立中正大學教育學院一館由潘冀與王秋華兩位建築師共同設計，與法學院於1994年3月1日同步開工，並於1998年11月17日完工。工程由中華工程股份有限公司承包，採用鋼筋混凝土柱樑系統，與法學院合計工程造價為新臺幣4億3,900萬元。\n\n教育學院一館的興建反映中正大學創校後逐步擴充學術研究領域的歷程。隨著教育相關研究與教學需求增加，校方開始規劃更完整的教育專業空間，並於1999年正式成立教育學院，使教育研究、專業人才培育及相關學術活動獲得更完善的組織架構。\n\n在建築規劃方面，教育學院一館與法學院具有共同的工程背景，透過不同尺度的矩形建築量體與樓層高度，形成具有空間層次的教研建築群。兩館的共同設計與興建，也反映中正大學在擴充校園設施時，對整體空間配置及工程整合的考量。\n\n教育學院所關注的領域涵蓋教育理論、課程與教學、成人教育及教育制度等不同面向，其建築空間除了提供一般教學與研究功能，也承載師生討論教育議題、進行學術交流及培養教育專業能力的日常活動。\n\n隨著教育學院持續發展，原有教研空間逐漸擴充，校方後續興建教育學院二館，使兩棟建築共同構成教育學院的教學與研究基地。\n\n教育學院一館不僅是教育專業知識傳承的場所，也見證中正大學從研究型大學的創校構想，逐步發展出更多元的教育研究與人才培育體系。其興建歷程亦是理解校園學術組織與實體空間如何共同發展的重要案例。",
    historyEn: "The Starting Point of Education Research and Talent Development\nEducation Building I of National Chung Cheng University was jointly designed by architects Pan Shii and Wang Chiu-Hwa. Construction began on March 1, 1994, at the same time as the College of Law, and was completed on November 17, 1998. It was built by BES Engineering Corporation using a reinforced-concrete column-and-beam system, with a combined cost with the College of Law of NT$439 million.\n\nIts construction reflects how CCU gradually expanded its fields of academic research after its founding. As the needs of education-related research and teaching grew, the university began planning more complete professional space for education, and formally established the College of Education in 1999, giving education research, professional training and related academic activities a better organizational framework.\n\nIn terms of planning, Education Building I shares its engineering background with the College of Law. Rectangular volumes of different scales and floor heights form a teaching and research complex with spatial depth. The joint design and construction of the two buildings also reflects the university's consideration of overall layout and engineering integration when expanding its facilities.\n\nThe College of Education covers educational theory, curriculum and instruction, adult education, educational systems and other areas. Besides general teaching and research, its spaces host the daily activities of teachers and students discussing educational issues, exchanging ideas and developing professional abilities.\n\nAs the college continued to grow, the original teaching and research space was gradually expanded. The university later built Education Building II, and the two buildings together form the teaching and research base of the College of Education.\n\nEducation Building I is not only a place for passing on professional knowledge in education; it also shows how CCU moved from its founding vision as a research university toward a more diverse system of education research and talent development. Its construction is an important example for understanding how academic organization and physical space develop together on campus."
  },
  {
    id: "hist-education-2",
    nameZh: "教育學院二館",
    nameEn: "College of Education Building II",
    isAttraction: false,
    showInHistory: true,
    x: 57.83, y: 56.36,
    facilities: [],
    historyZh: "延續建築脈絡的教育新空間\n國立中正大學教育學院二館由潘冀與王秋華兩位建築師共同設計，於2006年11月3日開工，2008年11月18日完工，由興亞營造工程股份有限公司承包興建，工程造價為新臺幣1億2,488萬元，建築採用鋼筋混凝土柱樑系統。\n\n相較於1990年代創校初期陸續興建的各學院建築，教育學院二館屬於中正大學較晚期的校園建設，距離教育學院一館完工約十年。其興建背景反映教育學院成立後，隨著學術組織、教學活動與研究需求持續發展，原有空間逐漸需要進一步擴充。\n\n值得注意的是，教育學院一館與二館皆由潘冀與王秋華共同設計。相同建築師參與不同時期的校園建設，使兩館具有共同的設計背景，也提供觀察中正大學建築發展延續性的重要線索。從創校初期的圖書資訊大樓，到1990年代的法學院與教育學院一館，再到2000年代的教育學院二館，可以看出兩位建築師長期參與中正大學校園空間的建設歷程。\n\n教育學院二館的主要歷史意義，在於進一步完善教育領域的教學與研究環境，使教育學院能夠因應不同時期的學術發展需求。兩棟館舍共同承擔課程教學、學術研究及師生交流等功能，形成較完整的教育專業空間。\n\n從整體校園發展而言，教育學院二館代表中正大學由創校初期的大規模基礎建設，逐步轉向既有學院空間的擴充與完善。這座建築不僅是教育學院成長的實體見證，也反映大學建築必須隨著知識發展、教育需求及學術組織變遷而持續調整的特性。",
    historyEn: "A New Space for Education That Continues the Architectural Thread\nEducation Building II of National Chung Cheng University was jointly designed by architects Pan Shii and Wang Chiu-Hwa. Construction began on November 3, 2006 and was completed on November 18, 2008 by Hsing Ya Construction, at a cost of NT$124.88 million. It uses a reinforced-concrete column-and-beam system.\n\nCompared with the college buildings erected during the founding period of the 1990s, Education Building II is a later addition to campus, built about ten years after Education Building I was completed. Its construction reflects the fact that, after the College of Education was established, continuing growth in its organization, teaching and research gradually made further expansion of the original space necessary.\n\nNotably, both Education Building I and Education Building II were designed by Pan Shii and Wang Chiu-Hwa. The participation of the same architects in campus construction at different times gives the two buildings a shared design background and offers an important clue to the continuity of CCU's architectural development. From the Library and Information Building of the founding period, to the College of Law and Education Building I in the 1990s, to Education Building II in the 2000s, one can see the two architects' long involvement in shaping the campus.\n\nThe main historical significance of Education Building II lies in further improving the teaching and research environment in the field of education, enabling the college to meet the needs of academic development at different stages. The two buildings together support courses, academic research and interaction between teachers and students, forming a more complete professional space for education.\n\nIn terms of overall campus development, Education Building II represents CCU's shift from large-scale basic construction in its founding period toward expanding and improving existing college spaces. It is not only physical evidence of the College of Education's growth, but also reflects how university architecture must keep adapting to changes in knowledge, educational needs and academic organization."
  },
  {
    id: "hist-zhiyuan",
    nameZh: "致遠樓",
    nameEn: "Zhiyuan Building",
    isAttraction: false,
    showInHistory: true,
    x: 36.12, y: 6.94,
    facilities: [],
    historyZh: "寧靜致遠——見證創校歲月的早期建築\n國立中正大學致遠樓由藍之光與仲澤還兩位建築師共同設計，於1989年5月27日開工，1991年7月9日完工，由互利營造股份有限公司承包興建，工程造價為新臺幣6,588萬元，建築採用鋼筋混凝土柱樑系統。\n\n致遠樓的開工時間與中正大學正式創立的年代相近，是校園早期建設的重要組成部分。1980年代末期，中正大學正處於籌備與正式設校的關鍵階段，各項校園工程陸續展開，致遠樓的興建亦見證學校從規劃構想逐漸轉化為實體校園的歷程。\n\n建築師藍之光與仲澤還亦曾參與理學院一館及學生活動中心等校園建築的設計。透過這些不同性質的建築，可以觀察中正大學創校初期如何由不同建築師分工，逐步完成教學、研究、行政及學生生活所需的各項設施。\n\n「致遠」一詞具有深遠的中國文化意涵，令人聯想到諸葛亮《誡子書》中的「非淡泊無以明志，非寧靜無以致遠」。這樣的名稱與大學追求知識、培養人才及重視長遠發展的精神相互呼應，也為校園建築增添人文色彩。不過，此一文化聯想並不等同於已確認的官方命名由來。\n\n相較於後續興建的各學院教研大樓，致遠樓更直接地反映中正大學創校初期的工程建設背景。其價值除了建築本身的使用機能，也在於保存了學校早期發展的歷史脈絡。\n\n漫步於中正大學校園時，致遠樓提醒人們今日完整的校園景觀並非一蹴而就，而是經過長期規劃、工程建設與不同世代共同努力所形成的成果。",
    historyEn: "Tranquility Reaches Far: An Early Building That Witnessed the Founding Years\nZhiyuan Building at National Chung Cheng University was jointly designed by architects Lan Chih-Kuang and Chung Tse-Huan. Construction began on May 27, 1989 and was completed on July 9, 1991 by Hu Li Construction, at a cost of NT$65.88 million. It uses a reinforced-concrete column-and-beam system.\n\nConstruction began around the time the university was formally founded, making it an important part of the early campus. In the late 1980s, CCU was at the critical stage of preparation and official establishment, with campus works getting under way one after another. The building of Zhiyuan Building witnessed the school's transformation from a plan on paper into a physical campus.\n\nArchitects Lan Chih-Kuang and Chung Tse-Huan also took part in the design of Science Building I, the Student Activity Center and other campus buildings. These buildings of different kinds show how different architects shared the work in CCU's founding period, gradually completing the facilities needed for teaching, research, administration and student life.\n\nThe name \"Zhiyuan\" carries profound meaning in Chinese culture. It recalls a line from Zhuge Liang's \"Letter of Admonition to My Son\": \"Without simplicity one cannot clarify one's aspirations; without tranquility one cannot reach far.\" The name echoes a university's pursuit of knowledge, cultivation of talent and long-term outlook, and adds cultural character to the building. This cultural association, however, is not the same as a confirmed official explanation of the name.\n\nCompared with the college teaching and research buildings built later, Zhiyuan Building more directly reflects the construction background of CCU's founding period. Its value lies not only in its practical functions, but also in preserving the historical thread of the university's early development.\n\nWalking through the campus, Zhiyuan Building reminds people that today's complete campus landscape did not appear overnight. It is the result of long-term planning, construction and the combined efforts of different generations."
  },
  {
    id: "hist-activity-center",
    nameZh: "學生活動中心",
    nameEn: "Student Activity Center",
    isAttraction: false,
    showInHistory: true,
    x: 45.31, y: 20.10,
    facilities: [],
    historyZh: "青春匯聚之所——校園文化與公共生活的舞臺\n國立中正大學學生活動中心由藍之光與仲澤還兩位建築師共同設計，於1992年1月11日開工，1994年4月25日完工，由行政院國軍退除役官兵輔導委員會榮民工程事業管理處承包興建，建築採用鋼筋混凝土柱樑系統。其工程造價與大禮堂及第一期大學部宿舍合併列計，總額為新臺幣13億9,972萬元。\n\n學生活動中心的興建反映中正大學創校初期除了重視教學與學術研究之外，也積極規劃學生自治、社團活動、藝文展演及公共交流所需的生活空間，使校園不僅是知識傳授的場所，更能成為培養多元能力與建立人際關係的生活環境。\n\n在建築設計方面，學生活動中心以中央建築量體搭配兩側延伸的翼狀構造，形成向前方開展的空間布局，並與前方廣場、公共走廊及周邊景觀相互連結。不同尺度的室內與室外空間，使建築能夠容納集會、排練、表演及學生交流等多樣化活動。\n\n學生活動中心最具特色的地方，在於建築的使用方式隨著學生世代不斷改變。從社團博覽會、迎新活動、成果發表、音樂演出到各類藝文展演，學生透過不同形式的活動賦予建築新的生命力。中庭及公共空間也成為學生聚集、交流與展現創意的重要舞臺。\n\n相較於以專業教學與研究為主要功能的學院建築，學生活動中心更著重跨領域的人際互動及校園公共生活。來自不同科系與背景的學生，得以透過共同興趣、社團組織及活動籌備建立連結，形成獨特的大學文化。\n\n學生活動中心不僅是一座校園公共建築，更是承載歷屆學生青春記憶、社團文化與創造力的場所，見證中正大學校園生活持續發展與傳承的歷程。",
    historyEn: "Where Youth Gathers: A Stage for Campus Culture and Public Life\nThe Student Activity Center of National Chung Cheng University was jointly designed by architects Lan Chih-Kuang and Chung Tse-Huan. Construction began on January 11, 1992 and was completed on April 25, 1994 by the RSEA Engineering Corporation of the Executive Yuan's Vocational Assistance Commission for Retired Servicemen. It uses a reinforced-concrete column-and-beam system. Its cost was listed together with the Grand Auditorium and the first phase of the undergraduate dormitories, for a total of NT$1,399.72 million.\n\nIts construction reflects that, in the founding period, CCU valued not only teaching and research but also actively planned living space for student self-government, club activities, arts performances and public interaction, so that the campus would be not only a place for imparting knowledge but also an environment for developing diverse abilities and building relationships.\n\nArchitecturally, a central volume is paired with wing structures extending on both sides, forming a layout that opens toward the front and connects with the front plaza, public corridors and surrounding landscape. Indoor and outdoor spaces of different scales allow the building to accommodate assemblies, rehearsals, performances and student interaction.\n\nThe most distinctive thing about the Activity Center is that the way it is used keeps changing with each generation of students. From club fairs, freshman welcome events and showcases to concerts and all kinds of arts performances, students give the building new life through different activities. The atrium and public spaces also serve as important stages where students gather, interact and display their creativity.\n\nCompared with college buildings mainly devoted to specialized teaching and research, the Student Activity Center focuses more on interaction across disciplines and on campus public life. Students from different departments and backgrounds form connections through shared interests, clubs and event planning, creating a distinctive university culture.\n\nThe Student Activity Center is not only a public building on campus, but also a place that carries the youthful memories, club culture and creativity of successive classes of students, witnessing the continuing development and passing on of campus life at CCU."
  },
  {
    id: "hist-administration",
    nameZh: "行政大樓",
    nameEn: "Administration Building",
    isAttraction: false,
    showInHistory: true,
    x: 56.50, y: 40.35,
    facilities: [],
    historyZh: "校園精神地標——傳統文化與現代建築的結合\n\n根據官方校史紀錄，創校初期校方希望行政大樓成為校園中具有高度與象徵性的建築，藉此彰顯行政支援的重要性，凝聚校園意象及師生的歸屬感。李祖原以重新詮釋中國傳統文化作為設計理念，透過現代建築技術塑造具有東方文化特色的大學建築。屋頂採四面向上收束的金字塔形設計，運用「攻頂」的建築手法，使遠眺的行政大樓宛如一座高聳的山峰，展現力量與向上發展的意象。外牆細部則融入象徵雲朵的波浪形刻塑，透過柔和的自然曲線與厚實的建築量體形成對比，呈現剛柔並濟的建築美感。\n\n行政大樓依照不同使用機能劃分為前後兩大建築主體，並透過兩側通廊相互連接。通廊同時界定中央廣場的空間範圍，使建築與校園公共活動區域形成連續的空間布局。中央另設下沉式圓形露天廣場，提供學生聚集、交流及舉辦活動的場所，使行政建築除了具有校務管理功能，也能融入師生的日常生活。\n\n建築後側的鐘樓與鼓樓，更是行政大樓極具文化意涵的設計。兩座塔樓呼應中國傳統文化中的「暮鼓晨鐘」，象徵時間流轉、精神傳承與校園生活生生不息的意象。高低錯落的建築量體、層層遞進的空間配置，以及鐘鼓雙塔相互呼應的造型，共同構成富有紀念性與文化特色的校園景觀。\n\n行政大樓不僅是中正大學校務運作與行政服務的核心，更是李祖原將中國傳統文化、現代建築美學與大學精神相互結合的代表性作品，見證中正大學自創校以來的發展歷程，成為校園最具辨識度的精神地標之一。",
    historyEn: 'A Campus Landmark — The Integration of Traditional Culture and Modern Architecture\n\nAccording to the university\'s official history, during the early years of the university, the Administration Building was envisioned as a tall and symbolic structure that would highlight the importance of administrative support while strengthening the campus identity and the sense of belonging among faculty, staff and students. Architect C.Y. Lee reinterpreted traditional Chinese culture through modern architectural techniques to create a university building with a distinctive Eastern character. The roof rises and converges on all four sides in a pyramid-like form. Through this upward-reaching design, the building resembles a tall mountain when viewed from a distance, expressing strength and the aspiration to move forward. The exterior also incorporates wave-shaped reliefs symbolizing clouds. Their soft, natural curves contrast with the solid mass of the building, creating an architectural balance between strength and grace.\n\nThe Administration Building is divided according to its functions into two main sections at the front and rear, connected by corridors on both sides. These corridors also define the central plaza, creating a continuous spatial relationship between the building and the campus\'s public activity areas. At the center is a sunken, circular open-air plaza where students can gather, interact and hold activities. In this way, the building serves not only university administration but also the everyday life of the campus community.\n\nThe bell tower and drum tower behind the building are among its most culturally meaningful features. The two towers echo the traditional Chinese expression "evening drums and morning bells," symbolizing the passage of time, the continuation of spirit and the vitality of campus life. The varied heights of the building volumes, the layered spatial arrangement and the paired forms of the bell and drum towers together create a memorable campus landscape with distinctive cultural character.\n\nThe Administration Building is not only the center of university operations and administrative services at National Chung Cheng University. It is also a representative work in which C.Y. Lee brought together traditional Chinese culture, modern architectural aesthetics and the spirit of higher education. It has witnessed the university\'s development since its founding and remains one of the campus\'s most recognizable symbolic landmarks.',
    historyTl: 'Isang Palatandaang Pangkampus — Pagsasanib ng Tradisyonal na Kultura at Makabagong Arkitektura\n\nAyon sa opisyal na kasaysayan ng unibersidad, noong mga unang taon nito, nilayon na maging mataas at makasagisag na gusali ang Administration Building upang ipakita ang kahalagahan ng mga serbisyong administratibo, patatagin ang pagkakakilanlan ng kampus, at palakasin ang pakiramdam ng pagiging kabilang ng mga guro, kawani at mag-aaral. Muling binigyang-kahulugan ng arkitektong si C.Y. Lee ang tradisyonal na kulturang Tsino sa pamamagitan ng makabagong mga pamamaraan sa arkitektura upang lumikha ng gusaling may natatanging katangiang Silanganin. Ang bubong ay pataas na nagtatagpo sa apat na panig na parang piramide. Dahil sa disenyong ito, mula sa malayo ay kahawig ng mataas na bundok ang gusali, na sumasagisag sa lakas at patuloy na pagsulong. Mayroon ding mga alon-alon na ukit sa panlabas na dingding na sumasagisag sa mga ulap. Ang malalambot na kurba nito ay kabaligtaran ng matibay at mabigat na anyo ng gusali, kaya nagkakaroon ito ng balanseng ganda.\n\nHinati ang Administration Building sa dalawang pangunahing bahagi sa harap at likod ayon sa gamit ng mga ito, at pinag-uugnay ang mga ito ng mga pasilyo sa magkabilang panig. Itinatakda rin ng mga pasilyong ito ang hangganan ng gitnang liwasan at pinagdurugtong ang gusali at mga pampublikong lugar ng kampus. Sa gitna ay may pabilog at palubog na bukas na liwasan kung saan maaaring magtipon, mag-usap at magsagawa ng mga aktibidad ang mga mag-aaral. Kaya hindi lamang para sa pamamahala ng unibersidad ang gusali; bahagi rin ito ng pang-araw-araw na buhay sa kampus.\n\nKabilang sa pinakamahalagang bahaging pangkultura ng gusali ang tore ng kampana at tore ng tambol sa likuran nito. Ipinapaalala ng dalawang tore ang tradisyonal na pariralang Tsino na "mga tambol sa gabi at mga kampana sa umaga," na sumasagisag sa paglipas ng panahon, pagpapatuloy ng diwa at masiglang buhay sa kampus. Ang magkakaibang taas ng mga bahagi ng gusali, ang patung-patong na ayos ng mga espasyo, at ang magkaparis na anyo ng dalawang tore ay bumubuo ng isang natatangi at madaling tandaan na tanawin sa kampus.\n\nHindi lamang sentro ng operasyon at serbisyong administratibo ng National Chung Cheng University ang Administration Building. Isa rin itong mahalagang likha ni C.Y. Lee na pinagsasama ang tradisyonal na kulturang Tsino, makabagong estetika ng arkitektura at diwa ng edukasyong pang-unibersidad. Saksi ito sa pag-unlad ng unibersidad mula nang itatag ito at nananatiling isa sa mga pinakakilalang sagisag ng kampus.',
    historyFr: 'Un Repère Emblématique du Campus — L’union de la culture traditionnelle et de l’architecture moderne\n\nSelon l’histoire officielle de l’université, au début de sa fondation, le bâtiment administratif devait être une construction élevée et symbolique, soulignant l’importance des services administratifs tout en renforçant l’identité du campus et le sentiment d’appartenance des enseignants, du personnel et des étudiants. L’architecte C.Y. Lee a réinterprété la culture traditionnelle chinoise au moyen de techniques architecturales modernes afin de créer un bâtiment universitaire au caractère oriental distinctif. Le toit se resserre vers le haut sur ses quatre côtés, formant une silhouette pyramidale. Vu de loin, le bâtiment évoque ainsi une haute montagne, image de force et d’élan vers l’avenir. Les détails de la façade comprennent également des reliefs ondulés évoquant les nuages. Leurs courbes douces contrastent avec la masse imposante du bâtiment et créent un équilibre entre force et délicatesse.\n\nSelon leurs fonctions, les espaces du bâtiment sont répartis en deux grands volumes, à l’avant et à l’arrière, reliés par des galeries latérales. Ces galeries délimitent également la place centrale et assurent une continuité entre le bâtiment et les espaces publics du campus. Au centre se trouve une place circulaire extérieure en contrebas, où les étudiants peuvent se réunir, échanger et organiser des activités. Le bâtiment participe ainsi non seulement à l’administration de l’université, mais aussi à la vie quotidienne de la communauté universitaire.\n\nLe clocher et la tour du tambour situés à l’arrière comptent parmi les éléments les plus riches de sens culturel. Ils évoquent l’expression chinoise traditionnelle « les tambours du soir et les cloches du matin », symbole du passage du temps, de la transmission de l’esprit et de la vitalité continue de la vie sur le campus. Les volumes de hauteurs différentes, l’organisation spatiale en plusieurs niveaux et les formes complémentaires des deux tours composent ensemble un paysage universitaire mémorable et culturellement singulier.\n\nLe bâtiment administratif est non seulement le centre des opérations et des services administratifs de la National Chung Cheng University, mais aussi une œuvre représentative dans laquelle C.Y. Lee associe la culture traditionnelle chinoise, l’esthétique architecturale moderne et l’esprit universitaire. Témoin du développement de l’établissement depuis sa fondation, il demeure l’un des repères symboliques les plus reconnaissables du campus.'
  }
];

function getAttractionStops() {
  return buildings.filter(b => b.isAttraction);
}

function getHistoryBuildings() {
  return buildings.filter(b => b.showInHistory !== false);
}

/* ==================================
   3. 產生地圖標記（桌機與手機精準對齊）
================================== */
function renderMarkers() {
  const mapStage = document.getElementById("mapStage");

  // 先清除舊標記與名稱，避免重複顯示
  mapStage.querySelectorAll(".marker, .marker-label, .marker-name, .marker-group")
    .forEach(el => el.remove());

  const targetList = currentMapMode === "history"
    ? getHistoryBuildings()
    : getAttractionStops();

  const pinIcon = currentMapMode === "history" ? "🏛️" : "📍";

  // 座標以地圖左下角為 (0, 0)，x 向右、y 向上，範圍 0–100（單位：%）
  targetList.forEach(building => {
    const points = building.points ||
      (building.x === undefined ? [] : [building]);

    points.forEach(point => {
      let name = textFor(building.nameZh, building.nameEn);
      if (point.labelZh) {
        name += " " + textFor(point.labelZh, point.labelEn);
      }

      // 統一以 .marker-group 錨定座標，確保電腦版與手機版圖標、名稱、START 徽章完全對齊
      const group = document.createElement("div");
      group.className = "marker-group";
      group.style.left = point.x + "%";
      group.style.top = (100 - point.y) + "%";

      // 活動中心上方標示導覽起點 START
      if (currentMapMode === "attractions" && building.id === "activity-center") {
        const badge = document.createElement("span");
        badge.className = "marker-label start-badge";
        badge.textContent = "START";
        group.appendChild(badge);
      }

      // 建立景點圖釘
      const marker = document.createElement("button");
      marker.type = "button";
      marker.className = "marker";
      marker.textContent = pinIcon;
      marker.title = name;
      marker.setAttribute(
        "aria-label",
        textFor("查看", "View") + " " + name
      );

      marker.onclick = (event) => {
        event.stopPropagation();
        if (currentMapMode === "history") {
          openHistoryPopup(building.id);
        } else {
          openPopup(building.id);
        }
      };

      // 建立顯示在圖釘下方的景點名稱
      const nameLabel = document.createElement("span");
      nameLabel.className = "marker-name";
      nameLabel.textContent = name;

      group.appendChild(marker);
      group.appendChild(nameLabel);
      mapStage.appendChild(group);
    });
  });
}

/* 建築歷史圖片：檔案請放在 images 資料夾（支援單張字串或多張陣列） */
const historyImages = {
  "hist-library-info": "images/history-library-info.jpg",
  "hist-gymnasium": "images/history-gymnasium.jpg",
  "hist-outdoor-pool": "images/history-outdoor-pool.jpg",
  "hist-undergrad-dorm": "images/history-undergrad-dorm.jpg",
  "hist-humanities": "images/history-humanities.jpg",
  "hist-social-sciences": "images/history-social-sciences.jpg",
  "hist-science": "images/history-science.jpg",
  "hist-faculty-housing": "images/history-faculty-housing.jpg",
  "hist-management": "images/history-management.jpg",
  "hist-track-stadium": "images/history-track-stadium.jpg",
  "hist-outdoor-courts": [
    "images/history-outdoor-courts.jpg",
    "images/history-outdoor-courts-2.jpg",
    "images/history-outdoor-courts-3.jpg",
    "images/history-outdoor-courts-4.jpg",
    "images/history-outdoor-courts-5.jpg"
  ],
  "hist-landscape-garden": "images/history-landscape-garden.jpg",
  "hist-law": "images/history-law.jpg",
  "hist-education-1": "images/history-education-1.jpg",
  "hist-education-2": "images/history-education-2.jpg",
  "hist-zhiyuan": "images/history-zhiyuan.jpg",
  "hist-activity-center": "images/history-activity-center.jpg",
  "hist-administration": "images/history-administration.jpg"
};

function getHistoryImageList(buildingId) {
  const entry = historyImages[buildingId];
  if (!entry) return [];
  return Array.isArray(entry) ? entry : [entry];
}

function renderHistoryGallery(container, images, altText) {
  container.innerHTML = "";
  if (!images.length) return;

  if (images.length === 1) {
    const img = document.createElement("img");
    img.src = images[0];
    img.alt = altText;
    img.className = "history-main-image";
    img.onerror = function () { this.style.display = "none"; };
    container.appendChild(img);
    return;
  }

  const wrapper = document.createElement("div");
  wrapper.className = "carousel-shell";

  const viewport = document.createElement("div");
  viewport.className = "carousel-viewport";

  const carousel = document.createElement("div");
  carousel.className = "photo-carousel";

  images.forEach((src, idx) => {
    const slide = document.createElement("div");
    slide.className = "photo-slide";
    slide.appendChild(createPhoto(src, `${altText} (${idx + 1}/${images.length})`));
    carousel.appendChild(slide);
  });

  viewport.appendChild(carousel);
  addCarouselControls(viewport, carousel);

  const footer = document.createElement("div");
  footer.className = "slide-footer";

  const label = document.createElement("span");
  label.textContent = textFor(`📷 建築照片 (1/${images.length})`, `📷 Photos (1/${images.length})`);

  const hint = document.createElement("span");
  hint.className = "slide-hint";
  hint.textContent = textFor("← 左右滑動或按箭頭切換 →", "← Swipe or use arrows →");

  carousel.addEventListener("scroll", () => {
    const width = carousel.clientWidth || 1;
    const idx = Math.min(images.length - 1, Math.max(0, Math.round(carousel.scrollLeft / width)));
    label.textContent = textFor(`📷 建築照片 (${idx + 1}/${images.length})`, `📷 Photos (${idx + 1}/${images.length})`);
  });

  footer.appendChild(label);
  footer.appendChild(hint);

  wrapper.appendChild(viewport);
  wrapper.appendChild(footer);
  container.appendChild(wrapper);
}

/* ==================================
   4. 開啟景點 Popup / 歷史 Popup
================================== */
function openPopup(buildingId) {
  const building = buildings.find(item => item.id === buildingId);
  if (!building) return;

  const name = textFor(building.nameZh, building.nameEn);
  document.getElementById("popupBuildingName").textContent = name;

  const attrContent = document.getElementById("attractionPopupContent");
  const histContent = document.getElementById("historyPopupContent");
  attrContent.style.display = "block";
  histContent.style.display = "none";

  renderScenes(building);
  renderFacilities(building);
  renderNextStop(building);
  document.getElementById("popupHistoryButton").style.display =
    historyLinks[buildingId] ? "" : "none";

  document.getElementById("popupBackButton").style.display = "none";
  document.querySelector("#buildingPopup .close-btn").style.display = "";
  const popup = document.getElementById("buildingPopup");
  popup.classList.add("show");
  popup.scrollTop = 0;
  window.currentBuildingId = buildingId;
  window.currentPopupMode = "attraction";
}

function openHistoryPopup(buildingId) {
  const building = buildings.find(item => item.id === buildingId);
  if (!building) return;

  const name = textFor(building.nameZh, building.nameEn);
  document.getElementById("popupBuildingName").textContent = name;

  document.getElementById("attractionPopupContent").style.display = "none";
  document.getElementById("historyPopupContent").style.display = "block";

  const historyImage = document.getElementById("historyPopupImage");
  const imageList = getHistoryImageList(buildingId);

  let gallery = document.getElementById("historyPopupGallery");
  if (!gallery) {
    gallery = document.createElement("div");
    gallery.id = "historyPopupGallery";
    gallery.style.marginBottom = "12px";
    historyImage.parentNode.insertBefore(gallery, historyImage);
  }

  if (imageList.length > 1) {
    historyImage.style.display = "none";
    historyImage.removeAttribute("src");
    gallery.style.display = "block";
    renderHistoryGallery(gallery, imageList, name);
  } else {
    gallery.style.display = "none";
    gallery.innerHTML = "";
    const imagePath = imageList[0];
    historyImage.onerror = function () {
      this.style.display = "none";
    };
    if (imagePath) {
      historyImage.src = imagePath;
      historyImage.alt = name;
      historyImage.style.display = "block";
    } else {
      historyImage.removeAttribute("src");
      historyImage.style.display = "none";
    }
  }

  document.getElementById("historyPopupText").textContent =
    historyFor(building);

  document.getElementById("popupBackButton").style.display = "none";
  document.querySelector("#buildingPopup .close-btn").style.display = "";
  const popup = document.getElementById("buildingPopup");
  popup.classList.add("show");
  popup.scrollTop = 0;
  window.currentBuildingId = buildingId;
  window.currentPopupMode = "history";
}

/* 下一個景點：直接前往，或跳過下一個 */
function renderNextStop(building) {
  const box = document.getElementById("nextStop");
  box.innerHTML = "";

  const stops = getAttractionStops();
  const index = stops.indexOf(building);
  if (index === -1) return;

  const next = stops[index + 1];
  const afterNext = stops[index + 2];

  const addButton = (className, label, target) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.textContent = label + (textFor(target.nameZh, target.nameEn));
    button.onclick = () => openPopup(target.id);
    box.appendChild(button);
  };

  if (next) {
    addButton("action-btn", textFor("前往下一個景點：", "Next stop: "), next);
  } else {
    addButton("action-btn", textFor("導覽完成，回到第一站：", "Tour complete. Back to: "), stops[0]);
  }

  if (afterNext) {
    addButton("secondary-btn", textFor("跳過下一站，前往：", "Skip next, go to: "), afterNext);
  }
}

/* ==================================
   5. 建立大圖片左右滑動（第1張：劇中畫面，往左滑：現在照片）
================================== */
function addCarouselControls(viewport, carousel) {
  const makeButton = (direction) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "carousel-arrow " + direction;
    button.textContent = direction === "prev" ? "‹" : "›";
    button.setAttribute(
      "aria-label",
      direction === "prev"
        ? textFor("上一張圖片", "Previous image")
        : textFor("下一張圖片", "Next image")
    );

    button.addEventListener("click", () => {
      const width = carousel.clientWidth;
      if (!width) return;

      const currentIndex = Math.round(carousel.scrollLeft / width);
      const totalSlides = carousel.children.length;
      if (!totalSlides) return;

      const nextIndex = direction === "next"
        ? (currentIndex + 1) % totalSlides
        : (currentIndex - 1 + totalSlides) % totalSlides;

      carousel.scrollTo({
        left: nextIndex * width,
        behavior: "smooth"
      });
    });

    return button;
  };

  viewport.appendChild(makeButton("prev"));
  viewport.appendChild(makeButton("next"));
}

function createPhotoSlider(dramaSrc, realSrc) {
  const wrapper = document.createElement("div");
  wrapper.className = "carousel-shell";

  const viewport = document.createElement("div");
  viewport.className = "carousel-viewport";

  const carousel = document.createElement("div");
  carousel.className = "photo-carousel";

  // 第 1 張：劇中畫面
  const slide1 = document.createElement("div");
  slide1.className = "photo-slide";
  slide1.appendChild(createPhoto(dramaSrc, textFor("劇中畫面", "Drama Still")));

  // 第 2 張：現在照片
  const slide2 = document.createElement("div");
  slide2.className = "photo-slide";
  slide2.appendChild(createPhoto(realSrc, textFor("現在照片", "Current Photo")));

  carousel.appendChild(slide1);
  carousel.appendChild(slide2);

  viewport.appendChild(carousel);
  addCarouselControls(viewport, carousel);

  // 底部標籤與滑動提示（置於 viewport 外，避免與箭頭重疊）
  const footer = document.createElement("div");
  footer.className = "slide-footer";

  const label = document.createElement("span");
  label.textContent = textFor("🎬 劇中畫面 (1/2)", "🎬 Drama Still (1/2)");

  const hint = document.createElement("span");
  hint.className = "slide-hint";
  hint.textContent = textFor("← 往左滑看現在照片", "← Swipe left for current photo");

  carousel.addEventListener("scroll", () => {
    const isSecond = carousel.scrollLeft > carousel.clientWidth * 0.4;
    if (isSecond) {
      label.textContent = textFor("📷 現在照片 (2/2)", "📷 Current Photo (2/2)");
      hint.textContent = textFor("往右滑回劇中畫面 →", "Swipe right for drama still →");
    } else {
      label.textContent = textFor("🎬 劇中畫面 (1/2)", "🎬 Drama Still (1/2)");
      hint.textContent = textFor("← 往左滑看現在照片", "← Swipe left for current photo");
    }
  });

  footer.appendChild(label);
  footer.appendChild(hint);

  wrapper.appendChild(viewport);
  wrapper.appendChild(footer);
  return wrapper;
}

function renderScenes(building) {
  const sceneList = document.getElementById("sceneList");
  sceneList.innerHTML = "";

  const sceneHeading = document.getElementById("sceneSectionTitle");
  const hasScenes = building.filmingLocations && building.filmingLocations.length > 0;
  sceneHeading.style.display = "block";

  if (!hasScenes) {
    const card = document.createElement("div");
    card.className = "scene-card";
    card.appendChild(createPhotoSlider(building.dramaImage, building.realImage));
    sceneList.appendChild(card);
    return;
  }

  building.filmingLocations.forEach((scene, index) => {
    const card = document.createElement("div");
    card.className = "scene-card";

    if (building.filmingLocations.length > 1) {
      const title = document.createElement("h3");
      title.textContent = (index + 1) + ". " +
        (textFor(scene.nameZh, scene.nameEn));
      card.appendChild(title);
    }

    card.appendChild(createPhotoSlider(scene.dramaImage, scene.realImage));

    const sceneDescription = document.createElement("p");
    sceneDescription.className = "scene-description";
    sceneDescription.textContent =
      textFor(scene.descriptionZh, scene.descriptionEn);

    card.appendChild(sceneDescription);
    sceneList.appendChild(card);
  });
}

/* ==================================
   6. 建立照片
================================== */
function createPhoto(src, label) {
  const img = document.createElement("img");
  img.src = src;
  img.alt = label;

  img.onerror = function () {
    const placeholder = document.createElement("div");
    placeholder.className = "photo-placeholder";
    placeholder.textContent = src;
    this.replaceWith(placeholder);
  };

  return img;
}

/* ==================================
   7. 附近設施（沒有設施的景點直接隱藏此區塊）
================================== */
function renderFacilities(building) {
  const section = document.getElementById("facilitySection");
  const list = document.getElementById("facilityList");
  list.innerHTML = "";

  if (building.facilityCarousel && building.facilityCarousel.length >= 2) {
    const first = building.facilityCarousel[0];
    const second = building.facilityCarousel[1];

    section.style.display = "block";

    const card = document.createElement("div");
    card.className = "facility-card";

    const carouselShell = document.createElement("div");
    carouselShell.className = "carousel-shell";

    const viewport = document.createElement("div");
    viewport.className = "carousel-viewport";

    const carousel = document.createElement("div");
    carousel.className = "photo-carousel";

    const slide1 = document.createElement("div");
    slide1.className = "photo-slide";
    slide1.appendChild(createPhoto(first.image, textFor(first.labelZh, first.labelEn)));

    const slide2 = document.createElement("div");
    slide2.className = "photo-slide";
    slide2.appendChild(createPhoto(second.image, textFor(second.labelSecondZh, second.labelSecondEn)));

    carousel.appendChild(slide1);
    carousel.appendChild(slide2);

    viewport.appendChild(carousel);
    addCarouselControls(viewport, carousel);

    const footer = document.createElement("div");
    footer.className = "slide-footer";

    const label = document.createElement("span");
    label.textContent = textFor(first.labelZh, first.labelEn) + " (1/2)";

    const hint = document.createElement("span");
    hint.className = "slide-hint";
    hint.textContent = textFor(first.hintFirstZh, first.hintFirstEn);

    carousel.addEventListener("scroll", () => {
      const isSecond = carousel.scrollLeft > carousel.clientWidth * 0.4;
      if (isSecond) {
        label.textContent = textFor(first.labelSecondZh, first.labelSecondEn) + " (2/2)";
        hint.textContent = textFor(first.hintSecondZh, first.hintSecondEn);
      } else {
        label.textContent = textFor(first.labelZh, first.labelEn) + " (1/2)";
        hint.textContent = textFor(first.hintFirstZh, first.hintFirstEn);
      }
    });

    footer.appendChild(label);
    footer.appendChild(hint);

    carouselShell.appendChild(viewport);
    carouselShell.appendChild(footer);
    card.appendChild(carouselShell);
    list.appendChild(card);
    return;
  }

  const facilities = building.facilities || [];
  if (facilities.length === 0) {
    section.style.display = "none";
    return;
  }

  section.style.display = "block";
  facilities.forEach(facility => {
    const item = document.createElement("div");
    item.className = "facility-card";

    const title = document.createElement("div");
    title.className = "facility-title";
    title.textContent = facility.icon + " " +
      (textFor(facility.nameZh, facility.nameEn));
    item.appendChild(title);

    if (facility.videoUrl) {
      const link = document.createElement("a");
      link.className = "facility-link";
      link.href = facility.videoUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = facility.videoUrl;
      item.appendChild(link);
    }

    list.appendChild(item);
  });
}

/* ==================================
   8. 關閉 Popup、切換頁面
================================== */
function closePopup() {
  document.getElementById("buildingPopup").classList.remove("show");
}

function showPage(pageId, button) {
  closePopup();
  document.querySelectorAll(".page").forEach(page => page.classList.remove("active"));
  document.getElementById(pageId).classList.add("active");
  document.querySelectorAll("nav button").forEach(btn => btn.classList.remove("active"));
  button.classList.add("active");
  document.getElementById("historyBackButton").style.display = "none";
  if (onlyHistoryId) {
    onlyHistoryId = null;
    renderHistory();
  }
}

/* ==================================
   9. History：建築歷史列表，按按鈕展開
================================== */
function renderHistory() {
  const historyList = document.getElementById("historyList");
  historyList.innerHTML = "";

  getHistoryBuildings().forEach(building => {
    const card = document.createElement("div");
    card.className = "history-row";
    card.id = "history-" + building.id;

    // 每棟歷史建築都有獨立照片框；尚未放入照片時顯示提示，不會破圖。
    const imageFrame = document.createElement("div");
    imageFrame.className = "history-row-image-frame";
    const historyImage = document.createElement("img");
    historyImage.className = "history-row-image";
    historyImage.alt = textFor(building.nameZh, building.nameEn);
    const imagePlaceholder = document.createElement("span");
    imagePlaceholder.className = "history-row-image-placeholder";
    imagePlaceholder.textContent = textFor("請將此建築照片放入 images 資料夾", "Add this building photo to the images folder");

    const imageList = getHistoryImageList(building.id);
    const imagePath = imageList[0];
    if (imagePath) {
      historyImage.onload = () => { imagePlaceholder.style.display = "none"; };
      historyImage.onerror = () => { historyImage.style.display = "none"; };
      historyImage.src = imagePath;
      imageFrame.appendChild(historyImage);
    }
    if (imageList.length > 1) {
      const countBadge = document.createElement("span");
      countBadge.className = "history-photo-count";
      countBadge.textContent = "+" + (imageList.length - 1);
      imageFrame.appendChild(countBadge);
    }
    imageFrame.appendChild(imagePlaceholder);
    card.appendChild(imageFrame);

    const header = document.createElement("div");
    header.className = "history-row-header";

    const title = document.createElement("h3");
    title.textContent = textFor(building.nameZh, building.nameEn);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "history-detail-btn";
    button.textContent = textFor("詳細說明 ›", "Details ›");

    const detail = document.createElement("div");
    detail.className = "history-detail";

    const paragraph = document.createElement("p");
    paragraph.textContent = historyFor(building);
    detail.appendChild(paragraph);

    header.onclick = () => openHistoryCard(building.id);

    header.appendChild(title);
    header.appendChild(button);
    card.appendChild(header);
    card.appendChild(detail);
    historyList.appendChild(card);
  });

  showOnlyHistory();
}

// 從景點進來時只顯示該建築（並展開）；null 代表顯示全部
let onlyHistoryId = null;

function showOnlyHistory() {
  document.querySelectorAll("#historyList .history-row").forEach(card => {
    const isTarget = card.id === "history-" + onlyHistoryId;
    card.style.display = !onlyHistoryId || isTarget ? "" : "none";

    // 只看單一建築時說明已直接顯示，不需要按鈕
    card.querySelector(".history-detail-btn").style.display = isTarget ? "none" : "";

    card.querySelector(".history-detail").classList.toggle("open", isTarget);
  });
}

// 景點 id → 建築歷史 id（沒列在這裡的景點不會顯示「查看建築歷史」）
const historyLinks = {
  "activity-center": "hist-activity-center",
  "library": "hist-library-info",
  "gym-outside": "hist-gymnasium"
};

let returnBuildingId = null;

function backToAttraction() {
  currentMapMode = "attractions";
  updateCategoryButtons();
  renderMarkers();
  showPage("mapPage", document.querySelectorAll("nav button")[0]);
  openPopup(returnBuildingId);
}

// 從歷史清單點建築：跳出說明框，上方是「返回建築歷史」
function openHistoryCard(buildingId) {
  if (onlyHistoryId) return;
  openHistoryPopup(buildingId);
  document.getElementById("popupBackButton").style.display = "";
  document.querySelector("#buildingPopup .close-btn").style.display = "none";
}

function openHistoryFromPopup() {
  const historyId = historyLinks[window.currentBuildingId];
  if (!historyId) return;

  returnBuildingId = window.currentBuildingId;
  showPage("historyPage", document.querySelectorAll("nav button")[2]);
  document.getElementById("historyBackButton").style.display = "";

  onlyHistoryId = historyId;
  showOnlyHistory();
  document.getElementById("historyPage").scrollTop = 0;
}

/* ==================================
   10. Tour：導覽景點順序
================================== */
function renderTour() {
  const tourList = document.getElementById("tourList");
  tourList.innerHTML = "";

  const stops = getAttractionStops();
  stops.forEach((building, index) => {
    const card = document.createElement("div");
    card.className = "info-card";

    const title = document.createElement("h3");
    title.textContent = (index + 1) + ". " +
      (textFor(building.nameZh, building.nameEn));

    const button = document.createElement("button");
    button.type = "button";
    button.className = "action-btn";
    button.textContent = textFor("查看景點", "View Location");

    button.onclick = () => {
      currentMapMode = "attractions";
      updateCategoryButtons();
      renderMarkers();
      const mapButton = document.querySelectorAll("nav button")[0];
      showPage("mapPage", mapButton);
      openPopup(building.id);
    };

    card.appendChild(title);
    card.appendChild(button);
    tourList.appendChild(card);
  });
}

/* ==================================
   地圖縮放：雙擊、雙指撐開 / 合起
   放大後用手指上下左右滑動查看
================================== */
const DOUBLE_TAP_ZOOM = 1.6;
const MAX_ZOOM = 3;

function setupMapZoom() {
  const area = document.querySelector(".map-area");
  const stage = document.getElementById("mapStage");
  let scale = 1;
  let pinch = null;
  let lastTime = 0;
  let lastX = 0;
  let lastY = 0;

  function ratioAt(x, y) {
    const box = stage.getBoundingClientRect();
    return { x: (x - box.left) / box.width, y: (y - box.top) / box.height };
  }

  function setZoom(newScale, ratio, x, y) {
    scale = Math.min(MAX_ZOOM, Math.max(1, newScale));

    if (scale === 1) {
      stage.style.width = "";
      stage.style.maxWidth = "";
      area.scrollTo(0, 0);
      return;
    }

    const style = getComputedStyle(area);
    const inner = area.clientWidth -
      parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    stage.style.maxWidth = "none";
    stage.style.width = Math.min(inner, 440) * scale + "px";

    const box = stage.getBoundingClientRect();
    area.scrollLeft += box.left + ratio.x * box.width - x;
    area.scrollTop += box.top + ratio.y * box.height - y;
  }

  function measure(touches) {
    const [a, b] = touches;
    return {
      x: (a.clientX + b.clientX) / 2,
      y: (a.clientY + b.clientY) / 2,
      distance: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)
    };
  }

  area.addEventListener("touchstart", event => {
    if (event.touches.length !== 2) return;
    event.preventDefault();
    const m = measure(event.touches);
    pinch = { distance: m.distance, scale: scale, ratio: ratioAt(m.x, m.y) };
    lastTime = 0;
  }, { passive: false });

  area.addEventListener("touchmove", event => {
    if (!pinch || event.touches.length !== 2) return;
    event.preventDefault();
    const m = measure(event.touches);
    setZoom(pinch.scale * m.distance / pinch.distance, pinch.ratio, m.x, m.y);
  }, { passive: false });

  const endPinch = event => {
    if (event.touches.length < 2) pinch = null;
  };
  area.addEventListener("touchend", endPinch);
  area.addEventListener("touchcancel", endPinch);
  area.addEventListener("gesturestart", event => event.preventDefault());

  area.addEventListener("click", event => {
    if (event.target.closest(".marker")) return;

    const now = Date.now();
    const isDoubleTap = now - lastTime < 350 &&
      Math.hypot(event.clientX - lastX, event.clientY - lastY) < 40;

    lastTime = isDoubleTap ? 0 : now;
    lastX = event.clientX;
    lastY = event.clientY;
    if (!isDoubleTap) return;

    const view = area.getBoundingClientRect();
    setZoom(
      scale > 1 ? 1 : DOUBLE_TAP_ZOOM,
      ratioAt(event.clientX, event.clientY),
      view.left + view.width / 2,
      view.top + view.height / 2
    );
  });
}

/* ==================================
   11. 啟動網站
================================== */
applyLanguage();
updateCategoryButtons();
renderMarkers();
renderHistory();
renderTour();
setupMapZoom();
