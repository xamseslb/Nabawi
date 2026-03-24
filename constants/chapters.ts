// Chapter data for Nabawī App

export interface Page {
  id: string;
  pageNumber: number;
  text: string;
  image: any;
  source?: string;
  sourceLink?: string;
  arabicQuote?: string; // Optional Arabic text
}

export interface Chapter {
  id: string;
  chapterNumber: number;
  title: string;
  titleEn?: string;
  titleAr?: string;
  description: string;
  descriptionEn?: string;
  estimatedMinutes?: number;
  hijriYear?: string;
  gregorianYear?: string;
  coverColor: string; // Background accent for cover
  pages?: Page[];
  source: string;
}

// ============================================================
// ALL 30 CHAPTERS — Metadata
// ============================================================

export const chapters: Chapter[] = [
  {
    id: 'ch1-why',
    chapterNumber: 1,
    title: 'The Purpose of Seerah',
    titleEn: 'Why We Learn the Seerah',
    titleAr: 'أهمية السيرة',
    description: 'Et inspirerende dypdykk i hvorfor det er helt essensielt å studere livet til Profeten (ﷺ).',
    descriptionEn: 'An inspiring deep dive into why studying the life of the Prophet (ﷺ) is absolutely essential.',
    estimatedMinutes: 5,
    hijriYear: 'Tidløs',
    gregorianYear: 'Tidløs',
    coverColor: '#b8860b',
    source: 'Introduction',
    pages: [
      {
        id: 'p1',
        pageNumber: 1,
        text: 'While the Quran serves as the ultimate, divine message of Allah, Prophet Muhammad (ﷺ) was the living, walking embodiment of that very message. To study his life—the Seerah—is to witness the profound depth, mercy, and wisdom of Islam unfolding in real time. It is not merely a collection of historical dates; it is the breathtaking narrative of divine guidance applied to the complexities of the human experience.',
        image: require('../assets/chapters/anime/anime_seerah_intro_book_1773848895373.png'),
        source: 'The Importance of Seerah',
      },
      {
        id: 'p2',
        pageNumber: 2,
        text: 'It is an undeniable truth of the human heart: we cannot truly love someone we do not deeply know. As we uncover the Prophet\'s immense struggles, his boundless mercy, and the tears he shed for his Ummah, our faith transforms from a rigid set of rules into a profound, personal relationship. Knowing his story is the key to unlocking the deepest level of faith—loving him (ﷺ) more than we love ourselves.',
        image: require('../assets/chapters/anime/anime_seerah_love_1773847223742.png'),
        source: 'The Condition of Love',
      },
      {
        id: 'p3',
        pageNumber: 3,
        text: 'In an era where humanity desperately searches for true heroes, the Seerah offers the ultimate, timeless role model for every conceivable phase of life. He was the fiercely honest merchant, the profoundly supportive husband, the brilliant battlefield commander, the merciful victor, and the patient, grieving orphan. No matter the trials you face in your own life, you will invariably find a perfect, luminous example in him.',
        image: require('../assets/chapters/anime/anime_seerah_rolemodel_1773847240786.png'),
        source: 'The Ultimate Role Model',
      },
      {
        id: 'p4',
        pageNumber: 4,
        text: 'When overwhelming trials and anxiety inevitably strike our lives, the Seerah stands as a powerful reminder that the best of all creation endured unimaginable hardship. He suffered the heartbreaking loss of his children, the physical agony of starvation, the pain of exile from his beloved home, and the sting of brutal slander. Yet, his unbreakable trust in Allah never wavered, making his life an unmatched beacon of comfort and spiritual strength for every believer.',
        image: require('../assets/chapters/anime/anime_seerah_hardship_1773847256815.png'),
        source: 'Comfort in Hardship',
      }
    ]
  },
  {
    id: 'ch2-tribes',
    chapterNumber: 2,
    title: 'Arabia & The Tribes',
    titleEn: 'The Arabian Peninsula & The Tribes',
    titleAr: 'شبه الجزيرة العربية',
    description: 'Et blikk på geografien og stammene før Islam (Qahtan og Adnan).',
    descriptionEn: 'A look at the geography and tribes before Islam (Qahtan and Adnan).',
    estimatedMinutes: 5,
    hijriYear: 'Tidløs',
    gregorianYear: 'Tidløs',
    coverColor: '#d2691e',
    source: 'The Sealed Nectar - Location of Arabs',
    pages: [
      {
        id: 'p1',
        pageNumber: 1,
        text: 'The word \'Arab\' translates to deserts and barren, desolate lands—a fitting name for the people of the Arabian Peninsula. Enclosed by the Red Sea, the Arabian Gulf, and the Arabian Sea, its unforgiving inland terrain of sweeping, waterless dunes rendered it an impenetrable fortress against foreign invaders. While massive neighboring empires like the Romans and Persians fiercely vied for global dominance, the harsh geography of Arabia shielded its people, granting them absolute, fiercely guarded independence throughout the ages.',
        image: require('../assets/chapters/anime/anime_arabia_map_1773849373619.png'),
        source: 'The Sealed Nectar - Chapter: Location & Nature of Arab Tribes',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p2',
        pageNumber: 2,
        text: 'Yet, while the unforgiving interior protected them, Arabia\'s extensive coastlines connected them to the rest of humanity. Positioned perfectly on the map, the Peninsula functioned as the beating heart of the old world. Its borders became thriving, cosmopolitan hubs for global trade, culture, and art. In this dynamic environment, mastering commerce and forging powerful, unbreakable tribal alliances became the very essence of Arabian survival and daily life.',
        image: require('../assets/chapters/anime/anime_arabia_trade_1773849387861.png'),
        source: 'The Sealed Nectar - Chapter: Location & Nature of Arab Tribes',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p3',
        pageNumber: 3,
        text: 'The fascinating tapestry of Arabian lineage is woven from three distinct historical threads. First were the \'Perishing Arabs\'—ancient, powerful civilizations like \'Ad and Thamud whose true histories are now lost to the shifting sands of time. Next came the \'Pure Arabs\' (Qahtan), emerging from the lush lands of Yemen and dividing into the great houses of Himyar and Kahlan. Finally, there were the \'Arabized Arabs\' (Adnan), who proudly traced their glorious, enduring ancestry directly back to Prophets Abraham and Ishmael (peace be upon them).',
        image: require('../assets/chapters/anime/anime_arabia_tribes_1773849401444.png'),
        source: 'The Sealed Nectar - Chapter: Location & Nature of Arab Tribes',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p4',
        pageNumber: 4,
        text: 'The destiny of the Pure Arabs changed forever when crushing Roman control over regional trade routes slowly suffocated Yemen\'s economy. This slow collapse culminated in physical disaster: the catastrophic flooding of the ancient Ma\'rib Dam (Sail Al-\'Arim). Forced to abandon their ancestral home, immense tribes like Azd, Lakhm, and Banu Tai\' spilled outwards, migrating across the Peninsula. Like seeds scattered by the wind, they settled in new lands, unknowingly laying the foundation for Arabia\'s future.',
        image: require('../assets/chapters/anime/anime_marib_dam_1773849417164.png'),
        source: 'The Sealed Nectar - Chapter: Location & Nature of Arab Tribes',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p5',
        pageNumber: 5,
        text: 'The epic origin of the Arabized Arabs traces back to Prophet Abraham (peace be upon him). His lifelong journey of faith took him from \'Ar\' in Iraq to Palestine, and eventually into Egypt. There, a tyrannical Pharaoh, captivated by the renowned beauty of Abraham\'s wife Sarah, wickedly attempted to seize her. But divine protection is absolute; as the King reached for her, Allah miraculously paralyzed his hand. Terrified by this undeniable sign, the Pharaoh released her and offered a noble servant named Hagar, whom Sarah later graciously presented to Abraham as a wife. [Bukhari 1/474]',
        image: require('../assets/chapters/anime/anime_ancient_desert_path_1773873240940.png'),
        source: 'The Sealed Nectar - Chapter: Location & Nature of Arab Tribes',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p6',
        pageNumber: 6,
        text: 'From this union, Hagar gave birth to a son, Ishmael (peace be upon him). However, rising tensions with Sarah led to a monumental divine decree: Allah commanded Abraham to take Hagar and her infant deep into the desolate, lifeless valley of Makkah. Left with only a meager supply of dates and water, a terrified Hagar chased after her husband, asking if Allah had commanded this separation. When Abraham solemnly answered \'Yes\', her profound faith instantly conquered her fear. \'Then He will not neglect us,\' she declared, placing absolute trust in her Creator as Abraham walked away. [Bukhari 1/475]',
        image: require('../assets/chapters/anime/anime_barren_makkah_valley_1773873257095.png'),
        source: 'The Sealed Nectar - Chapter: Location & Nature of Arab Tribes | [Bukhari 1/475]',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p7',
        pageNumber: 7,
        text: 'The unforgiving desert quickly claimed their tiny provisions. As infant Ishmael (peace be upon him) grew dangerously thirsty, crying out under the scorching sun, Hagar\'s maternal desperation peaked. She frantically sprinted back and forth between the rocky hills of As-Safa and Al-Marwah seven times, searching the empty horizon for any sign of a passing caravan. This monumental expression of a mother\'s agonizing love and profound reliance on Allah is immortalized to this day, walked by millions of pilgrims in the ritual of Sa\'i.',
        image: require('../assets/chapters/anime/anime_safa_marwa_empty_1773873271117.png'),
        source: 'The Sealed Nectar - Chapter: Location & Nature of Arab Tribes',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p8',
        pageNumber: 8,
        text: 'Witnessing her desperate struggle, Allah answered Hagar\'s prayers in a breathtaking display of mercy. He dispatched the Angel Jibril (Gabriel), who struck the dry, cracked earth with his wing. Instantly, the cool, pure waters of Zamzam miraculously gushed forth from the sand! The Angel comforted Hagar, revealing that her husband and son would one day build the holy House of Allah on that very spot. Drawn by the sudden blessing of water, the migrating Yemeni tribe of Jurhum soon discovered the spring and humbly asked her permission to settle, turning the barren valley into a home.',
        image: require('../assets/chapters/anime/anime_zamzam_spring_1773849987151.png'),
        source: 'The Sealed Nectar - Chapter: Location & Nature of Arab Tribes | [Bukhari 1/475]',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p9',
        pageNumber: 9,
        text: 'Years later, during a heartfelt reunion, Prophet Abraham (peace be upon him) faced the ultimate spiritual trial: a divine dream commanding him to sacrifice his deeply beloved son, Ishmael. Demonstrating unparalleled submission, both father and son prepared to obey without hesitation. Yet, in His boundless mercy, Allah stopped the blade, ransoming Ishmael with a magnificent sacrifice. Reunited by their triumphant faith, father and son later labored together to build the holy Kaaba, raising its stone pillars side-by-side to honor the One True God. [Qur\'an 37:104-107]',
        image: require('../assets/chapters/anime/anime_building_kaaba_empty_1773873288007.png'),
        source: 'The Sealed Nectar - Chapter: Location & Nature of Arab Tribes | [Qur\'an 37:104-107]',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p10',
        pageNumber: 10,
        text: 'In time, Ishmael (peace be upon him) was blessed with twelve sons, who grew to form twelve mighty tribes. His son Nabet became the father of the Nabateans, a brilliant northern civilization famous for carving the astonishing, rose-red city of Petra directly into the mountain cliffs. Meanwhile, the descendants of another son, Qidar, remained in Makkah, their numbers swelling over generations of harsh desert life. From the lineage of Qidar eventually emerged ‘Adnan, the glorious forefather of the \'Adnanian Arabs.',
        image: require('../assets/chapters/anime/anime_ishmael_descendants_1773853870017.png'),
        source: 'The Sealed Nectar - Chapter: Location & Nature of Arab Tribes',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p11',
        pageNumber: 11,
        text: 'In the magnificent, unbroken chain of Prophetic ancestry, ‘Adnan stands proudly as the twenty-first grandfather. It is beautifully recorded that Prophet Muhammad (peace be upon him) would trace his own noble lineage backwards, but would intentionally halt at ‘Adnan. "Genealogists tell lies," he would caution, refusing to validate unverified historical claims beyond that point. Nevertheless, highly regarded scholars estimated that exactly forty fathers bridged the generational gap between the era of ‘Adnan and Prophet Abraham (peace be upon him).',
        image: require('../assets/chapters/anime/anime_adnan_lineage_1773853883498.png'),
        source: 'The Sealed Nectar - Chapter: Location & Nature of Arab Tribes',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p12',
        pageNumber: 12,
        text: 'The bloodline of ‘Adnan flowed forward, producing Nizar, whose descendants fractured into the legendary tribes of Rabi‘a and Mudar. From Mudar issued Kinana, and from Kinana came Fahr—the foundational patriarch of the formidable Quraish. For generations, the Quraish tribes remained scattered and divided across the plains, until a visionary leader named Qusai bin Kilab forcefully united their ranks within Makkah. From Qusai emerged the noble ‘Abd Manaf, and from him came Hashim.',
        image: require('../assets/chapters/anime/anime_quraish_makkah_1773853901961.png'),
        source: 'The Sealed Nectar - Chapter: Location & Nature of Arab Tribes',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p13',
        pageNumber: 13,
        text: 'It was from this fiercely proud and noble family of Hashim that Allah, in His ultimate wisdom, selected the final Messenger. Prophet Muhammad (peace be upon him) beautifully summarized this divine filtration, stating: "Allah selected Ishmael from the sons of Abraham, Kinana from the sons of Ishmael, Quraish from the sons of Kinana, Hashim from the sons of Quraish, and He selected me from the sons of Hashim." The stage was perfectly set. [Muslim 2/245; Tirmidhi 2/201]',
        image: require('../assets/chapters/anime/anime_prophetic_selection_1773853918299.png'),
        source: 'The Sealed Nectar - Chapter: Location & Nature of Arab Tribes',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      }
    ]
  },
  {
    id: 'ch3-jahiliyyah',
    chapterNumber: 3,
    title: 'The Era of Ignorance',
    titleEn: 'The Era of Ignorance (Jahiliyyah)',
    titleAr: 'الجاهلية',
    description: 'Bli kjent med hvordan araberne levde før islam: The fading of Abrahams religion, idols, tribes, and their unyielding desert ethics.',
    descriptionEn: 'Discover the pre-Islamic society: the introduction of Hubal, superstitions, tribal warfare, and extreme bedouin ethics.',
    estimatedMinutes: 6,
    hijriYear: 'Pre-Islam',
    gregorianYear: 'Ca. 500-600 A.D.',
    coverColor: '#D4AF37',
    source: 'The Sealed Nectar',
    pages: [
      {
        id: 'p1',
        pageNumber: 1,
        text: 'For centuries, the Arabs held firmly to the pure monotheism established by Prophets Abraham and Ishmael (peace be upon them). This began to change when ‘Amr bin Luhai, a highly respected tribal chief, traveled to Syria and witnessed idol worship. Assuming that Syria—the ancient land of Messengers and Scriptures—must be spiritually superior, he returned to Makkah carrying a massive stone idol named Hubal. Blindly trusting his pious reputation, the tribes allowed him to place Hubal in the very center of the sacred Kaaba, marking the tragic beginning of Arabian idolatry.',
        image: require('../assets/chapters/anime/anime_hubal_idol_1774287764872.png'),
        source: 'The Sealed Nectar - Religions of the Arabs',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p2',
        pageNumber: 2,
        text: 'Like a dark shadow, paganism rapidly consumed Makkah and the Hijaz. Powerful, distinct idols were erected across the landscape: \'Manat\' near Qadid, \'Al-Lat\' in Ta\'if, and \'Al-\'Uzza\' in the valley of Nakhlah. The Arabs even dug out the forgotten idols of Noah\'s ancient folk—Wadd, Suwa\', Yaguth, Ya\'uk, and Nasr—re-introducing them to a new generation. By the time of the Prophet\'s final, victorious conquest of Makkah, an astonishing 360 carved idols overcrowded the courtyard of the Holy Kaaba.',
        image: require('../assets/chapters/anime/anime_360_idols_valley_1774287779764.png'),
        source: 'The Sealed Nectar - Religions of the Arabs | [Bukhari 1/222]',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p3',
        pageNumber: 3,
        text: 'Despite desperately clinging to the claim that they followed Abraham\'s religion, absolute polytheism became the defining feature of Arabian life. The bedouins sought the elusive favor of stone idols by performing bloody sacrifices upon pagan altars. Superstition dictated their economy; they dedicated entire classes of livestock (like the Bahira, Sa\'iba, Wasila, and Hami) exclusively to their false gods, absurdly sparing these animals from any useful work, milking, or even slaughter.',
        image: require('../assets/chapters/anime/anime_free_camels_desert_1774287795100.png'),
        source: 'The Sealed Nectar - Religions of the Arabs | [Al-Qur\'an 5:103]',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p4',
        pageNumber: 4,
        text: 'A paralyzing culture of divination gripped the society. For serious life decisions—from marriage proposals to dangerous desert travels—the Arabs relied entirely on casting \'Azlam\' (featherless fortune arrows marked with \'Yes\', \'No\', or remaining blank). Even in grave matters of blood lineage or disputed paternity, they would bring a lavish hundred-camel tribute directly to the idol Hubal, leaving their most critical family judgments purely to the random chance of an arrow caster.',
        image: require('../assets/chapters/anime/anime_divination_arrows_1774287810409.png'),
        source: 'The Sealed Nectar - Religions of the Arabs',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p5',
        pageNumber: 5,
        text: 'Reason and logic were frequently abandoned in favor of deep-seated superstitions. The Arabs placed unwavering conviction in the bizarre tidings of soothsayers, diviners, and astrologers who boldly claimed secret knowledge of the unseen world. Their daily routines were relentlessly dictated by omens: if a released bird happened to fly right, they felt blessed and proceeded with their plans. If the bird turned left, intense pessimism consumed them, and they immediately abandoned their journeys.',
        image: require('../assets/chapters/anime/anime_omen_birds_sky_1774287840058.png'),
        source: 'The Sealed Nectar - Religions of the Arabs',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p6',
        pageNumber: 6,
        text: 'Yet, amidst this overwhelming theological darkness, extraordinary fragments of Abraham\'s original faith survived. The Arabs retained a profound, unwavering devotion to the Holy Sanctuary, still gathering to perform circumambulation (Tawaf), observe the sacred Pilgrimage, stand vigil on the plains of \'Arafah, and offer sacrifices. However, even these holy rituals were heavily adulterated and corrupted by generations of pagan innovation.',
        image: require('../assets/chapters/anime/anime_ancient_kaaba_moonlight_1774287851881.png'),
        source: 'The Sealed Nectar - Religions of the Arabs',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p7',
        pageNumber: 7,
        text: 'This corruption was deeply tied to tribal arrogance. Believing themselves spiritually superior, the elite Quraish arrogantly refused to stand with the commoners at \'Arafah, stopping haughtily at Muzdalifah instead. They even ordered foreign pilgrims to circumambulate the Kaaba in specific Quraish garments; if a pilgrim was too poor to afford them, they were violently forced to perform the holy ritual completely naked. Adding to the absurdity, intense superstition drove them to smash holes in the back walls of their adobe homes, refusing to use their front doors during the pilgrimage season.',
        image: require('../assets/chapters/anime/anime_adobe_houses_holes_1774287866642.png'),
        source: 'The Sealed Nectar - Religions of the Arabs | [Bukhari 1/226]',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p8',
        pageNumber: 8,
        text: 'Pre-Islamic Arabian society presented a profoundly gloomy picture of extreme contrasts. For the tribal nobility, the status of women carried a fierce degree of esteem; tribal wars would ignite and immense blood would be shed instantly to defend a noblewoman\'s honor. Yet beneath this thin veneer of chivalry, the family system was brutally patriarchal. In the lower social strata, women possessed virtually no rights, and open prostitution and sweeping indecency were tragically rampant.',
        image: require('../assets/chapters/anime/anime_opulent_arabian_tent_1774287885170.png'),
        source: 'The Sealed Nectar - Aspects of Pre-Islamic Arabian Society',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p9',
        pageNumber: 9,
        text: 'Nowhere was this darkness more evident than in the treatment of offspring. While some Arabs held their sons dear to their hearts, others were utterly consumed by an illusory, suffocating fear of future poverty and social shame. This paralyzing dread drove them to the unimaginable horror of burying their newborn female children alive in the desert sand. Furthermore, their marital laws were non-existent; men routinely married multiple sisters simultaneously, and sons shamelessly inherited the wives of their deceased fathers.',
        image: require('../assets/chapters/anime/anime_desolate_windy_desert_1774287911860.png'),
        source: 'The Sealed Nectar - Social Life of the Arabs',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p10',
        pageNumber: 10,
        text: 'The harsh reality of desert survival forged an incredibly intense, almost militant emotional attachment to one\'s clan. Their undisputed tribal motto was, "Support your brother whether he is an oppressor or oppressed"—a code they enacted with literal bloodshed. A relentless avarice for supremacy and a volatile sense of pride frequently ignited bitter, devastating wars between neighboring tribes, dragging on for exhausting generations, much like the legendary, bloody feud between the Aws and the Khazraj.',
        image: require('../assets/chapters/anime/anime_abandoned_swords_1774287927388.png'),
        source: 'The Sealed Nectar - Social Life of the Arabs',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p11',
        pageNumber: 11,
        text: 'Daily life in pre-Islamic Arabia was incredibly harsh, shaped by constant tribal warfare and unforgiving desert conditions. For the Arabs, survival depended entirely on trade. However, the perilous caravan routes only became safe during the sacred "prohibited months," a time when all bloodshed was strictly forbidden. During this brief window of peace, the landscape transformed as thousands gathered for grand assemblies like Souq ‘Ukaz—a massive annual market near Ta’if that served not only as a vital economic hub, but as the fiery center of Arabian poetry and culture.',
        image: require('../assets/chapters/anime/anime_trade_camels_oasis_1774287943470.png'),
        source: 'The Sealed Nectar - The Economic Situation',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p12',
        pageNumber: 12,
        text: 'Yet, despite the overwhelming societal evils, the pre-Islamic Arabs possessed truly staggering, surprise-provoking virtues. Chief among them was their legendary hospitality; they competitively emulated one another in generosity, often to the point of personal financial ruin. A bedouin would gladly slaughter his last remaining camel to feed an unexpected, hungry guest in the dead of night. Ironically, even their rampant wine drinking and obsessive gambling were driven by a misguided desire to openly flaunt this opulent generosity and tribal wealth.',
        image: require('../assets/chapters/anime/anime_hospitality_campfire_1774287958633.png'),
        source: 'The Sealed Nectar - Ethics',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p13',
        pageNumber: 13,
        text: 'To an Arab of the Jahiliyyah, speaking a promise was as spiritually binding as incurring a massive debt. A man would unhesitatingly risk the death of his own children and the total destruction of his household rather than face the crushing shame of breaking a sworn covenant. This severe, almost frightening sense of honor, combined with a fierce repudiation of injustice, meant they would violently revolt against even the slightest, unintended allusion to personal or tribal humiliation.',
        image: require('../assets/chapters/anime/anime_covenant_honor_swords_1774287988269.png'),
        source: 'The Sealed Nectar - Ethics',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p14',
        pageNumber: 14,
        text: 'An Arab warrior would never abandon a path that elevated his honor, even if it guaranteed his death. Yet, paradoxically, because their incredibly courageous, sword-driven lives were so brutally volatile, they held \'Hilm\' (profound forbearance, mildness, and emotional restraint) in the highest possible admiration. A leader who possessed true physical power but exhibited immense patience and calm wisdom was revered above all others.',
        image: require('../assets/chapters/anime/anime_firm_will_mountain_1774288004774.png'),
        source: 'The Sealed Nectar - Ethics',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p15',
        pageNumber: 15,
        text: 'Ultimately, their rugged, simple bedouin existence remained utterly untarnished by the deceptive political intrigue and moral decay of the surrounding Roman and Persian empires. These priceless, unyielding ethics—their shocking generosity, unbreakable covenants, and fierce courage—coupled with the fiercely independent geography of Arabia, were the profound, divine reasons Allah uniquely selected the Arabs to shoulder the heaviest burden in history: communicating His final Message to all of mankind.',
        image: require('../assets/chapters/anime/anime_sunrise_hijaz_dawn_1774288021207.png'),
        source: 'The Sealed Nectar - Ethics',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      }
    ]
  },
  {
    id: 'ch4-lineage',
    chapterNumber: 4,
    title: 'Lineage & Family',
    titleEn: 'Lineage & Family of the Prophet (ﷺ)',
    titleAr: 'النسب والأسرة',
    description: 'Oppdag de noble røttene til Profeten (ﷺ), historien om Hashim, Abdul-Muttalib og gjenoppdagelsen av den tapte Zamzam-brønnen.',
    descriptionEn: 'Discover the noble lineage, the legacy of Hashim, Abdul-Muttalib, and the rediscovery of the lost Zamzam well.',
    estimatedMinutes: 5,
    hijriYear: 'Pre-Islam',
    gregorianYear: 'Ca. 450-570 A.D.',
    coverColor: '#A0522D',
    source: 'The Sealed Nectar',
    pages: [
      {
        id: 'p1',
        pageNumber: 1,
        text: 'The lineage of Prophet Muhammad (peace be upon him) is a golden chain of nobility, recognized universally by historians and genealogists. It traces back meticulously from his father \'Abdullah, to \'Abdul-Muttalib, Hashim, \'Abd Munaf, Qusai, and all the way back to \'Adnan. Beyond \'Adnan, the noble ancestry reaches back to Prophet Ishmael, the son of Prophet Abraham (peace be upon them), placing the Prophet\'s roots deep within the holiest of prophetic traditions.',
        image: require('../assets/chapters/anime/anime_golden_family_tree_1774385629921.png'),
        source: 'The Sealed Nectar - The Lineage and Family of Muhammad (ﷺ) | [Ibn Hisham 1/1,2]',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p2',
        pageNumber: 2,
        text: 'The Prophet\'s great-grandfather, Hashim bin \'Abd Munaf, was a man of immense wealth and profound honesty. He assumed the supreme honor of providing food and sweetened water from the Makkan wells to the pilgrims of the Kaaba, as the ancient Zamzam well still lay hidden beneath the sand. A true pioneer, Hashim was the very first to establish the incredibly vital Quraish trade caravans—the legendary journeys of summer and winter to Syria and Yemen—bringing vast prosperity to Makkah.',
        image: require('../assets/chapters/anime/anime_hashim_trade_caravan_1774385664740.png'),
        source: 'The Sealed Nectar - The Prophetic Family | [Ibn Hisham 1/137]',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p3',
        pageNumber: 3,
        text: 'During a trade journey to Syria, Hashim married Salma from the tribe of Najjar in Madinah. He continued his journey but tragically died in Palestine before his son was born. Salma gave birth to a boy with a distinctive streak of white hair, naming him Shaiba. He was raised in Madinah, his noble Makkan identity completely hidden from his father\'s powerful family for years.',
        image: require('../assets/chapters/anime/anime_madinah_courtyard_moonlight_1774385683472.png'),
        source: 'The Sealed Nectar - The Prophetic Family | [Ibn Hisham 1/137]',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p4',
        pageNumber: 4,
        text: 'When Hashim\'s brother, Al-Muttalib, finally discovered his lost nephew, he rode to Madinah to reclaim him. Weeping as he embraced the boy, Al-Muttalib brought him back to Makkah. The city\'s residents, seeing the boy riding behind the chief, mistakenly thought he was a newly purchased slave, shouting, "Look, it is \'Abdul-Muttalib!" (The slave of Muttalib). The name stuck forever, completely replacing his birth name, Shaiba.',
        image: require('../assets/chapters/anime/anime_abdul_muttalib_desert_return_1774385812382.png'),
        source: 'The Sealed Nectar - The Prophetic Family | [Ibn Hisham 1/137,138]',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p5',
        pageNumber: 5,
        text: 'After his uncle\'s death, \'Abdul-Muttalib faced bitter betrayal when his other uncle, Nawfal, usurped his estates. Refused help by the Quraish, the young leader boldly called upon eighty fierce horsemen from his maternal tribe in Madinah. Under the shadow of the Kaaba, they drew their swords, forcing Nawfal to return the stolen rights. Through raw courage and unmatched generosity, \'Abdul-Muttalib quickly rose to become the undisputed, beloved leader of Makkah.',
        image: require('../assets/chapters/anime/anime_kaaba_shadow_standoff_1774385834959.png'),
        source: 'The Sealed Nectar - The Prophetic Family | [Ibn Hisham 1/142-147]',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p6',
        pageNumber: 6,
        text: 'Generations earlier, the fleeing Jurhum tribe had completely buried the holy well of Zamzam, erasing it from memory. \'Abdul-Muttalib, however, was chosen for a grand destiny. While sleeping in the sacred precinct, he received a recurring, powerful dream commanding him to dig in a specific spot. Armed with nothing but a pickaxe and the help of his only son at the time, Al-Harith, he began to excavate the hardened, rocky earth in the sanctuary courtyard.',
        image: require('../assets/chapters/anime/anime_pickaxe_zamzam_night_1774385858039.png'),
        source: 'The Sealed Nectar - The Prophetic Family',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p7',
        pageNumber: 7,
        text: 'As his pickaxe broke through the final layer, the sweet, life-giving water of Zamzam gushed forth anew, washing over ancient treasures buried centuries ago—two golden deer, iron armors, and priceless swords. Quraish fiercely demanded a share of the well, but \'Abdul-Muttalib stood his ground. He melted the golden deer to plate the doors of the Kaaba, forever establishing his sole, Divinely-granted honor to provide Zamzam water to all future pilgrims.',
        image: require('../assets/chapters/anime/anime_zamzam_treasure_found_1774385879784.png'),
        source: 'The Sealed Nectar - The Prophetic Family',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p8',
        pageNumber: 8,
        text: 'Feeling vulnerable with only one son to defend him against the surrounding hostile clans during the Zamzam dispute, \'Abdul-Muttalib made a desperate, solemn vow to Allah: If he were granted ten sons to protect him, he would sacrifice one of them at the Kaaba. Years later, his prayers were answered, and ten strong sons stood by his side. It was time to fulfill his terrifying oath.',
        image: require('../assets/chapters/anime/anime_ten_sons_vow_1774385900043.png'),
        source: 'The Sealed Nectar - The Prophetic Family',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p9',
        pageNumber: 9,
        text: '\'Abdul-Muttalib gathered his sons and drew the divination arrows before the idol Hubal. Tragically, the arrow pointed to \'Abdullah—the youngest, smartest, and most beloved of his sons, and the future father of Prophet Muhammad (peace be upon him). Taking a razor, the grief-stricken father brought \'Abdullah to the Kaaba for slaughter, but the shocked Quraish and his weeping brothers physically blocked him, begging him to find a way to ransom the beloved boy.',
        image: require('../assets/chapters/anime/anime_abdullah_kaaba_sacrifice_1774385925030.png'),
        source: 'The Sealed Nectar - The Prophetic Family | [Ibn Hisham 1/151-155]',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p10',
        pageNumber: 10,
        text: 'Seeking judgment from a diviner, they were instructed to draw arrows between \'Abdullah and ten camels, adding ten more every time the arrow pointed to the boy. Ten times they drew, and ten times the arrow condemned \'Abdullah. Only when the ransom reached a staggering one hundred camels did the arrow finally spare him. One hundred camels were slaughtered, replacing the boy\'s life. Thus, Prophet Muhammad (peace be upon him) would later famously say, "I am the offspring of the slaughtered two"—referring to Prophet Ishmael and his father, \'Abdullah.',
        image: require('../assets/chapters/anime/anime_hundred_camels_desert_1774385945583.png'),
        source: 'The Sealed Nectar - The Prophetic Family | [Ibn Hisham 1/151-155]',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      }
    ]
  },
  {
    id: '1', // Ensure index.tsx matches this ID
    chapterNumber: 1,
    title: 'The Year of the Elephant',
    titleEn: 'The Year of the Elephant',
    titleAr: 'عام الفيل',
    description: 'Abraha\'s army marches toward Mecca with war elephants. Allah protects the Kaaba.',
    descriptionEn: 'Abraha\'s army marches toward Mecca with war elephants. Allah protects the Kaaba.',
    estimatedMinutes: 7,
    hijriYear: '53 f.H.',
    gregorianYear: '570 e.Kr.',
    coverColor: '#8B6914',
    source: 'The Sealed Nectar',
    pages: [
      {
        id: 'p1',
        pageNumber: 1,
        text: 'Abrahah Al-Ashram, the Abyssinian viceroy in Yemen, observed that the Arabs made their pilgrimage to the Ka‘bah in Makkah. Determined to divert this pilgrimage and the associated trade to his own domain, he built a magnificent cathedral in San‘a. However, a man from the Kinana tribe understood this political move. In the dead of night, he stealthily entered the church and defiled its walls. When Abrahah discovered this insult, he was entirely consumed by rage and swore to demolish the Ka‘bah in revenge.',
        image: require('../assets/chapters/anime/anime_abraha_army_red_shields_1773844499859.png'),
        source: 'The Sealed Nectar - The Elephant Raid',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p2',
        pageNumber: 2,
        text: 'Abrahah mobilized a terrifying vanguard: a detachment of massive war elephants, with Abrahah himself riding the largest, Mahmud. When he reached the outskirts of Makkah, his troops looted the camels of the Quraish, including two hundred belonging to ‘Abdul-Muttalib, the Prophet’s grandfather and the leader of Makkah.',
        image: require('../assets/chapters/anime/anime_abraha_army_red_shields_1773844499859.png'),
        source: 'The Sealed Nectar - March to Makkah',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p3',
        pageNumber: 3,
        text: '‘Abdul-Muttalib went to Abrahah’s camp, demanding only his camels back. Surprised, Abrahah asked why the leader of Makkah cared for camels rather than defending the Ka‘bah. ‘Abdul-Muttalib famously replied: "I am the lord of the camels, but the House has its own Lord who will protect it." Realizing they could not fight the army, he ordered the Quraish to flee to the mountain tops, leaving the sanctuary in Allah\'s hands.',
        image: require('../assets/chapters/anime/anime_tent_meeting_1773788255562.png'),
        source: 'The Sealed Nectar - ‘Abdul-Muttalib\'s Wisdom',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p4',
        pageNumber: 4,
        text: 'As the tremendous army advanced, a miraculous event occurred. The lead elephant, Mahmud, simply knelt down. No matter how much they beat it, it refused to take a single step toward the Ka‘bah. If they directed the elephant north, south, or east, it would trot swiftly, but the moment they turned it westward toward Makkah, it fell to its knees in stubborn refusal, restrained by a divine command.',
        image: require('../assets/chapters/anime/anime_elephant_kneeling_red_shields_1773844514117.png'),
        source: 'The Sealed Nectar - The Stubborn Elephant',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p5',
        pageNumber: 5,
        text: 'Then, Allah sent massive flocks of birds (Ababeel), resembling swallows. Each bird carried three stones of baked clay—one in its beak and two in its claws. They hurled these hard stones upon Abrahah’s men, piercing their helmets and bodies, completely destroying the army and leaving them like "chewed-up straw." Abrahah himself fled in a miserable state, dying shortly after.',
        image: require('../assets/chapters/anime/anime_ababeel_accurate_red_shields_1773844585360.png'),
        arabicQuote: 'أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ',
        source: 'The Sealed Nectar / Surah Al-Fil',
        sourceLink: 'https://quran.com/105'
      },
      {
        id: 'p6',
        pageNumber: 6,
        text: 'The inhabitants of Makkah returned safely. This astonishing event, which resonated across the civilized empires of Rome and Persia, took place during the month of Muharram. It occurred merely fifty to fifty-five days before the birth of Prophet Muhammad (ﷺ), serving as a powerful divine precursor (Irhasat) of the Prophethood that was about to dawn upon the world.',
        image: require('../assets/chapters/anime/anime_kaaba_manga_exact_1773843932302.png'),
        source: 'The Sealed Nectar - A Divine Precursor',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      }
    ],
  },
  {
    id: 'ch02-birth',
    chapterNumber: 2,
    title: 'Fødsel og barndom',
    titleEn: 'Birth and Childhood',
    titleAr: 'الولادة والطفولة',
    description: 'Profeten fødes, ammes av Halima, og bryståpningen finner sted.',
    descriptionEn: 'The Prophet is born, nursed by Halima, and the opening of the chest occurs.',
    estimatedMinutes: 8,
    hijriYear: '53 f.H.',
    gregorianYear: '570 e.Kr.',
    coverColor: '#1E3A5F',
    source: 'The Sealed Nectar, p. 32-40',
    pages: [
      {
        id: 'p1',
        pageNumber: 1,
        text: '‘Abdul-Muttalib, the Prophet\'s grandfather, was a respected leader who excavated the sacred Zamzam well. His most beloved son was ‘Abdullah. ‘Abdullah married Amina, the daughter of Wahab, a woman of great honor and noble descent.',
        image: require('../assets/chapters/anime/anime_abdul_muttalib_zamzam_1773786886259.png'),
        source: 'The Sealed Nectar - The Lineage and Family',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p2',
        pageNumber: 2,
        text: 'Shortly after their marriage, ‘Abdullah was sent by his father on a trade journey to Syria. Tragically, he passed away in Madinah on his way back, before his son was even born, leaving Amina a widow and his unborn child an orphan.',
        image: require('../assets/chapters/anime/anime_caravan_departure_1773786900337.png'),
        source: 'The Sealed Nectar - ‘Abdullah',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p3',
        pageNumber: 3,
        text: 'Muhammad (ﷺ), the Master of Prophets, was born in Makkah on a Monday in Rabi\' Al-Awwal in the Year of the Elephant. His mother reported seeing a miraculous light radiating from her at his birth that illuminated the distant palaces of Syria.',
        image: require('../assets/chapters/anime/anime_blessed_birth_light_1773786914941.png'),
        source: 'The Sealed Nectar - His Birth',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p4',
        pageNumber: 4,
        text: 'Following Arab custom, the newborn was entrusted to a Bedouin wet nurse, Haleemah of the Banu Sa\'d tribe. Her life, previously plagued by severe drought and famine, was immediately transformed by miraculous blessings, milk, and rain as soon as she took the orphan in.',
        image: require('../assets/chapters/anime/anime_desert_oasis_haleema_1773786944018.png'),
        source: 'The Sealed Nectar - Babyhood',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      },
      {
        id: 'p5',
        pageNumber: 5,
        text: 'After returning to Makkah, his mother Amina passed away when he was six. His grieving grandfather ‘Abdul-Muttalib took him in, showing him deeper passion and preference than his own children, often seating the young boy on his own mattress in the shade of the Ka\'bah.',
        image: require('../assets/chapters/anime/anime_grandfather_kaaba_1773786960325.png'),
        source: 'The Sealed Nectar - To His Compassionate Grandfather',
        sourceLink: 'https://kalamullah.com/sealed-nectar.html'
      }
    ]
  },
  {
    id: 'ch03-halima',
    chapterNumber: 3,
    title: 'Hos Halima i ørkenen',
    titleEn: 'With Halima in the Desert',
    titleAr: 'عند حليمة في الصحراء',
    description: 'Livet i ørkenen hos Banu Sa\'d, velsignelser og den mirakuløse bryståpningen.',
    descriptionEn: 'Life in the desert with Banu Sa\'d, blessings, and the miraculous opening of the chest.',
    estimatedMinutes: 6,
    hijriYear: '49 f.H.',
    gregorianYear: '574 e.Kr.',
    coverColor: '#92702a',
    source: 'Ar-Raheeq Al-Makhtum, s. 55-58',
  },
  {
    id: 'ch04-orphan',
    chapterNumber: 4,
    title: 'Den foreldreløse',
    titleEn: 'The Orphan',
    titleAr: 'اليتيم',
    description: 'Morens død, bestefar Abdul Muttalibs omsorg, og onkel Abu Talibs beskyttelse.',
    descriptionEn: 'His mother\'s death, grandfather Abdul Muttalib\'s care, and uncle Abu Talib\'s protection.',
    estimatedMinutes: 6,
    hijriYear: '47 f.H.',
    gregorianYear: '576 e.Kr.',
    coverColor: '#2D3748',
    source: 'Ar-Raheeq Al-Makhtum, s. 58-62',
  },
  {
    id: 'ch05-youth',
    chapterNumber: 5,
    title: 'Ungdom og reisen til Syria',
    titleEn: 'Youth and the Journey to Syria',
    titleAr: 'الشباب والرحلة إلى الشام',
    description: 'Muhammad som hyrde, handelsreisen med Abu Talib, og møtet med munken Bahira.',
    descriptionEn: 'Muhammad as a shepherd, the trade journey with Abu Talib, and meeting the monk Bahira.',
    estimatedMinutes: 7,
    hijriYear: '41 f.H.',
    gregorianYear: '582 e.Kr.',
    coverColor: '#5B4A28',
    source: 'Ar-Raheeq Al-Makhtum, s. 62-65',
  },
  {
    id: 'ch06-al-amin',
    chapterNumber: 6,
    title: 'Al-Amin – Den troverdige',
    titleEn: 'Al-Amin – The Trustworthy',
    titleAr: 'الأمين',
    description: 'Muhammad kjent for ærlighet og rettferdighet. Hilf al-Fudul-alliansen.',
    descriptionEn: 'Muhammad known for honesty and justice. The Hilf al-Fudul alliance.',
    estimatedMinutes: 6,
    hijriYear: '33 f.H.',
    gregorianYear: '590 e.Kr.',
    coverColor: '#1A4731',
    source: 'Ar-Raheeq Al-Makhtum, s. 65-68',
  },
  {
    id: 'ch07-khadija',
    chapterNumber: 7,
    title: 'Ekteskapet med Khadija',
    titleEn: 'Marriage to Khadijah',
    titleAr: 'الزواج من خديجة',
    description: 'Muhammad jobber for Khadija, handelsreisen, og det velsignede ekteskapet.',
    descriptionEn: 'Muhammad works for Khadijah, the trade journey, and the blessed marriage.',
    estimatedMinutes: 7,
    hijriYear: '28 f.H.',
    gregorianYear: '595 e.Kr.',
    coverColor: '#7C3AED',
    source: 'Ar-Raheeq Al-Makhtum, s. 68-72',
  },
  {
    id: 'ch08-hira',
    chapterNumber: 8,
    title: 'Hira-grotten',
    titleEn: 'The Cave of Hira',
    titleAr: 'غار حراء',
    description: 'Andakt i Hira-grotten. Engelen Jibril kommer med den første åpenbaringen: Iqra!',
    descriptionEn: 'Contemplation in the Cave of Hira. Angel Jibril brings the first revelation: Iqra!',
    estimatedMinutes: 8,
    hijriYear: '0 H.',
    gregorianYear: '610 e.Kr.',
    coverColor: '#312E81',
    source: 'Ar-Raheeq Al-Makhtum, s. 68-70',
  },
  {
    id: 'ch09-first-believers',
    chapterNumber: 9,
    title: 'De første som trodde',
    titleEn: 'The First Believers',
    titleAr: 'أوائل المؤمنين',
    description: 'Khadija, Abu Bakr, Ali og Zayd. Den hemmelige spredningen av islam.',
    descriptionEn: 'Khadijah, Abu Bakr, Ali, and Zayd. The secret spreading of Islam.',
    estimatedMinutes: 7,
    hijriYear: '0 H.',
    gregorianYear: '610 e.Kr.',
    coverColor: '#065F46',
    source: 'Ar-Raheeq Al-Makhtum, s. 73-78',
  },
  {
    id: 'ch10-secret-dawah',
    chapterNumber: 10,
    title: 'Hemmelig forkynnelse',
    titleEn: 'Secret Preaching',
    titleAr: 'الدعوة السرية',
    description: 'Tre år med hemmelig invitasjon til islam. Dar al-Arqam som samlingssted.',
    descriptionEn: 'Three years of secret invitation to Islam. Dar al-Arqam as gathering place.',
    estimatedMinutes: 6,
    hijriYear: '3 H.',
    gregorianYear: '613 e.Kr.',
    coverColor: '#1E293B',
    source: 'Ar-Raheeq Al-Makhtum, s. 78-82',
  },
  {
    id: 'ch11-open-dawah',
    chapterNumber: 11,
    title: 'Åpen forkynnelse og motstand',
    titleEn: 'Open Preaching and Opposition',
    titleAr: 'الجهر بالدعوة',
    description: 'Profeten forkynner åpent fra Safa-høyden. Quraish begynner motstanden.',
    descriptionEn: 'The Prophet preaches openly from Mount Safa. Quraysh begins their opposition.',
    estimatedMinutes: 7,
    hijriYear: '4 H.',
    gregorianYear: '614 e.Kr.',
    coverColor: '#92400E',
    source: 'Ar-Raheeq Al-Makhtum, s. 82-88',
  },
  {
    id: 'ch12-persecution',
    chapterNumber: 12,
    title: 'Forfølgelsene av de svake',
    titleEn: 'Persecution of the Weak',
    titleAr: 'اضطهاد الضعفاء',
    description: 'Bilal, Ammar, Sumayyah – de første martyrene. Tålmodighet i lidelsen.',
    descriptionEn: 'Bilal, Ammar, Sumayyah – the first martyrs. Patience in suffering.',
    estimatedMinutes: 8,
    hijriYear: '5 H.',
    gregorianYear: '615 e.Kr.',
    coverColor: '#7F1D1D',
    source: 'Ar-Raheeq Al-Makhtum, s. 88-95',
  },
  {
    id: 'ch13-abyssinia',
    chapterNumber: 13,
    title: 'Utvandring til Abyssinia',
    titleEn: 'Migration to Abyssinia',
    titleAr: 'الهجرة إلى الحبشة',
    description: 'De første muslimene flykter til den rettferdige kongen Negus i Etiopia.',
    descriptionEn: 'The first Muslims flee to the just king Negus in Ethiopia.',
    estimatedMinutes: 7,
    hijriYear: '5 H.',
    gregorianYear: '615 e.Kr.',
    coverColor: '#14532D',
    source: 'Ar-Raheeq Al-Makhtum, s. 95-100',
  },
  {
    id: 'ch14-hamza-umar',
    chapterNumber: 14,
    title: 'Hamza og Umars konvertering',
    titleEn: 'Hamza and Umar Accept Islam',
    titleAr: 'إسلام حمزة وعمر',
    description: 'To mektige menn omfavner islam og styrker muslimenes posisjon.',
    descriptionEn: 'Two powerful men embrace Islam and strengthen the Muslims\' position.',
    estimatedMinutes: 7,
    hijriYear: '6 H.',
    gregorianYear: '616 e.Kr.',
    coverColor: '#1E40AF',
    source: 'Ar-Raheeq Al-Makhtum, s. 100-108',
  },
  {
    id: 'ch15-boycott',
    chapterNumber: 15,
    title: 'Boikotten i Shi\'ab Abi Talib',
    titleEn: 'The Boycott in Shi\'ab Abi Talib',
    titleAr: 'حصار شِعب أبي طالب',
    description: 'Tre harde år med handel- og ekteskapsboikott. Sult og lidelse.',
    descriptionEn: 'Three harsh years of trade and marriage boycott. Hunger and suffering.',
    estimatedMinutes: 7,
    hijriYear: '7 H.',
    gregorianYear: '617 e.Kr.',
    coverColor: '#4A1D1D',
    source: 'Ar-Raheeq Al-Makhtum, s. 108-114',
  },
  {
    id: 'ch16-year-of-sorrow',
    chapterNumber: 16,
    title: 'Sorgens år',
    titleEn: 'The Year of Sorrow',
    titleAr: 'عام الحزن',
    description: 'Abu Talib og Khadija dør. Profetens tristeste periode.',
    descriptionEn: 'Abu Talib and Khadijah pass away. The Prophet\'s saddest period.',
    estimatedMinutes: 8,
    hijriYear: '10 H.',
    gregorianYear: '619 e.Kr.',
    coverColor: '#1F2937',
    source: 'Ar-Raheeq Al-Makhtum, s. 114-118',
  },
  {
    id: 'ch17-taif',
    chapterNumber: 17,
    title: 'Reisen til Ta\'if',
    titleEn: 'The Journey to Ta\'if',
    titleAr: 'رحلة الطائف',
    description: 'Avvist og steinkastet i Ta\'if. Profetens bønn og englenes tilbud.',
    descriptionEn: 'Rejected and stoned in Ta\'if. The Prophet\'s prayer and the angels\' offer.',
    estimatedMinutes: 7,
    hijriYear: '10 H.',
    gregorianYear: '619 e.Kr.',
    coverColor: '#78350F',
    source: 'Ar-Raheeq Al-Makhtum, s. 118-122',
  },
  {
    id: 'ch18-isra-miraj',
    chapterNumber: 18,
    title: 'Isra og Mi\'raj',
    titleEn: 'The Night Journey and Ascension',
    titleAr: 'الإسراء والمعراج',
    description: 'Den mirakuløse nattreisen til Jerusalem og himmelfarten.',
    descriptionEn: 'The miraculous night journey to Jerusalem and the ascension to heaven.',
    estimatedMinutes: 9,
    hijriYear: '11 H.',
    gregorianYear: '621 e.Kr.',
    coverColor: '#0F172A',
    source: 'Ar-Raheeq Al-Makhtum, s. 122-130',
  },
  {
    id: 'ch19-aqaba-first',
    chapterNumber: 19,
    title: 'Første Aqaba-ed',
    titleEn: 'First Pledge of Aqaba',
    titleAr: 'بيعة العقبة الأولى',
    description: 'Delegasjonen fra Yathrib møter Profeten. De første medinenserne tror.',
    descriptionEn: 'The delegation from Yathrib meets the Prophet. The first Medinans believe.',
    estimatedMinutes: 6,
    hijriYear: '12 H.',
    gregorianYear: '621 e.Kr.',
    coverColor: '#166534',
    source: 'Ar-Raheeq Al-Makhtum, s. 130-135',
  },
  {
    id: 'ch20-aqaba-second',
    chapterNumber: 20,
    title: 'Andre Aqaba-ed',
    titleEn: 'Second Pledge of Aqaba',
    titleAr: 'بيعة العقبة الثانية',
    description: '73 medinensere sverger troskap. Planen om hijra formes.',
    descriptionEn: '73 Medinans pledge allegiance. The plan for hijra takes shape.',
    estimatedMinutes: 7,
    hijriYear: '13 H.',
    gregorianYear: '622 e.Kr.',
    coverColor: '#14532D',
    source: 'Ar-Raheeq Al-Makhtum, s. 135-142',
  },
  {
    id: 'ch21-hijra',
    chapterNumber: 21,
    title: 'Hijra – Utvandringen',
    titleEn: 'The Hijra – The Migration',
    titleAr: 'الهجرة',
    description: 'Den farlige reisen fra Mekka til Medina. Grotten Thawr og mirakelet.',
    descriptionEn: 'The dangerous journey from Mecca to Medina. The cave of Thawr and the miracle.',
    estimatedMinutes: 9,
    hijriYear: '1 H.',
    gregorianYear: '622 e.Kr.',
    coverColor: '#92702a',
    source: 'Ar-Raheeq Al-Makhtum, s. 142-155',
  },
  {
    id: 'ch22-medina-arrival',
    chapterNumber: 22,
    title: 'Ankomst til Medina',
    titleEn: 'Arrival in Medina',
    titleAr: 'الوصول إلى المدينة',
    description: 'Profeten ankommer Quba, bygger den første moskeen, og entrer Medina.',
    descriptionEn: 'The Prophet arrives at Quba, builds the first mosque, and enters Medina.',
    estimatedMinutes: 7,
    hijriYear: '1 H.',
    gregorianYear: '622 e.Kr.',
    coverColor: '#059669',
    source: 'Ar-Raheeq Al-Makhtum, s. 155-162',
  },
  {
    id: 'ch23-brotherhood',
    chapterNumber: 23,
    title: 'Brorskapet og grunnloven',
    titleEn: 'Brotherhood and the Constitution',
    titleAr: 'المؤاخاة والدستور',
    description: 'Mu\'akhat – brorskapet mellom Muhajirun og Ansar. Grunnloven i Medina.',
    descriptionEn: 'Mu\'akhat – the brotherhood between Muhajirun and Ansar. The Constitution of Medina.',
    estimatedMinutes: 7,
    hijriYear: '1 H.',
    gregorianYear: '623 e.Kr.',
    coverColor: '#1E3A5F',
    source: 'Ar-Raheeq Al-Makhtum, s. 162-170',
  },
  {
    id: 'ch24-badr',
    chapterNumber: 24,
    title: 'Slaget ved Badr',
    titleEn: 'The Battle of Badr',
    titleAr: 'غزوة بدر',
    description: '313 muslimer mot 1000 Quraish-krigere. Den første store seieren.',
    descriptionEn: '313 Muslims against 1000 Quraysh warriors. The first great victory.',
    estimatedMinutes: 10,
    hijriYear: '2 H.',
    gregorianYear: '624 e.Kr.',
    coverColor: '#7F1D1D',
    source: 'Ar-Raheeq Al-Makhtum, s. 170-195',
  },
  {
    id: 'ch25-uhud',
    chapterNumber: 25,
    title: 'Slaget ved Uhud',
    titleEn: 'The Battle of Uhud',
    titleAr: 'غزوة أحد',
    description: 'Quraish angriper igjen. Bueskytterne forlater posten. En hard lekse.',
    descriptionEn: 'Quraysh attacks again. The archers leave their post. A hard lesson.',
    estimatedMinutes: 9,
    hijriYear: '3 H.',
    gregorianYear: '625 e.Kr.',
    coverColor: '#92400E',
    source: 'Ar-Raheeq Al-Makhtum, s. 195-225',
  },
  {
    id: 'ch26-khandaq',
    chapterNumber: 26,
    title: 'Slaget ved graven (Khandaq)',
    titleEn: 'The Battle of the Trench',
    titleAr: 'غزوة الخندق',
    description: '10 000 fiender beleirer Medina. Salman al-Farisis idé om graven.',
    descriptionEn: '10,000 enemies besiege Medina. Salman al-Farisi\'s idea of the trench.',
    estimatedMinutes: 8,
    hijriYear: '5 H.',
    gregorianYear: '627 e.Kr.',
    coverColor: '#1E293B',
    source: 'Ar-Raheeq Al-Makhtum, s. 225-240',
  },
  {
    id: 'ch27-hudaybiyyah',
    chapterNumber: 27,
    title: 'Hudaybiyyah-traktaten',
    titleEn: 'The Treaty of Hudaybiyyah',
    titleAr: 'صلح الحديبية',
    description: 'En tilsynelatende urettferdig avtale som viste seg å være en stor seier.',
    descriptionEn: 'A seemingly unfair treaty that proved to be a great victory.',
    estimatedMinutes: 8,
    hijriYear: '6 H.',
    gregorianYear: '628 e.Kr.',
    coverColor: '#312E81',
    source: 'Ar-Raheeq Al-Makhtum, s. 240-255',
  },
  {
    id: 'ch28-conquest',
    chapterNumber: 28,
    title: 'Erobringen av Mekka',
    titleEn: 'The Conquest of Mecca',
    titleAr: 'فتح مكة',
    description: '10 000 muslimer marsjerer mot Mekka. En fredfull seier og generøs tilgivelse.',
    descriptionEn: '10,000 Muslims march toward Mecca. A peaceful victory and generous forgiveness.',
    estimatedMinutes: 9,
    hijriYear: '8 H.',
    gregorianYear: '630 e.Kr.',
    coverColor: '#D4AF37',
    source: 'Ar-Raheeq Al-Makhtum, s. 255-272',
  },
  {
    id: 'ch29-farewell',
    chapterNumber: 29,
    title: 'Avskjedspilgrimsreisen',
    titleEn: 'The Farewell Pilgrimage',
    titleAr: 'حجة الوداع',
    description: 'Den siste pilgrimsreisen, avskjedsprekenen på Arafat, og islams fullendelse.',
    descriptionEn: 'The final pilgrimage, the farewell sermon at Arafat, and the completion of Islam.',
    estimatedMinutes: 8,
    hijriYear: '10 H.',
    gregorianYear: '632 e.Kr.',
    coverColor: '#F5D060',
    source: 'Ar-Raheeq Al-Makhtum, s. 272-280',
  },
  {
    id: 'ch30-passing',
    chapterNumber: 30,
    title: 'Profetens bortgang',
    titleEn: 'The Passing of the Prophet',
    titleAr: 'وفاة النبي ﷺ',
    description: 'De siste dagene, sykdommen, og avskjeden. Ummaens sorg og Abu Bakrs ord.',
    descriptionEn: 'The final days, illness, and farewell. The Ummah\'s grief and Abu Bakr\'s words.',
    estimatedMinutes: 9,
    hijriYear: '11 H.',
    gregorianYear: '632 e.Kr.',
    coverColor: '#1F2937',
    source: 'Ar-Raheeq Al-Makhtum, s. 280-290',
  },
];

export function getChapterById(id: string | string[] | undefined): Chapter | undefined {
  if (!id) return undefined;
  const singleId = Array.isArray(id) ? id[0] : id;
  return chapters.find(c => c.id === singleId);
}

export function getChapterByNumber(num: number): Chapter | undefined {
  return chapters.find(c => c.chapterNumber === num);
}
