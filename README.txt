QUIZ RUSH - Campus students update

PAANO BUKSAN AT I-INSTALL
- Para sa local testing, patakbuhin ang folder sa localhost. Ang index.html ang root entry; maaari ring buksan nang direkta ang Quiz_Rush.html.
- Sa launch, may maikling loading intro at pagpipiliang mag-install, gumawa ng account, mag-log in, o maglaro bilang guest.
- Guest play ay lokal lang: hindi kasama ang weekly gifts, free spins, daily mission rewards, limited students/items, leaderboard, o cloud sync. Nananatili sa browser ang guest progress.
- I-host ang buong folder sa HTTPS para sa install at cached game files. Kasama sa app ang manifest, service worker, lokal na Three.js/PDF.js/Firebase SDK files, at app icons; kailangang ma-load muna online para ma-cache ang mga ito. Kailangan pa rin ng internet at bagong login sa bawat pagbukas ng account.
- Ang Quiz Rush logo ay nasa icons/quick-rush-logo.svg at ginagamit sa loading intro. Parehong logo art ang nasa square install icons.
- Nasa privacy.html at terms.html ang privacy policy at terms of service. Kailangan kumpirmahin ng user ang checkbox bago gumawa ng account o mag-log in; ang confirmation ay naka-save sa browser para sa susunod na pagbisita.
- Puwedeng gumamit ng system font kapag walang internet; ang Google Fonts ay opsyonal.

FIREBASE ACCOUNT AT ONLINE LEADERBOARD
- Naka-set up ang web app config sa firebase-config.js. Public Firebase web config ito, hindi service-account key o admin credential. Kapag lumabas ang `auth/api-key-not-valid`, kopyahin ulit ang config ng tamang Firebase Web App sa Project settings → Your apps; tiyaking aktibo ang API key at naka-enable ang Identity Toolkit API. Kung may API/referrer restriction ang key, payagan ang Firebase Authentication at ang deployed site na `https://markryantalento-git.github.io/*`.
- Gumawa ng Cloud Firestore database, pagkatapos i-publish ang rules mula firestore.rules sa Firebase Console → Firestore Database → Rules.
- I-enable ang Email/Password provider sa Firebase Console → Authentication → Sign-in method. Idagdag ang deployed domain at `localhost` kung kailangan sa Firebase Authentication → Settings → Authorized domains. Gumamit ng HTTPS o localhost, hindi file://.
- Gumawa ng account gamit ang username (2–14 characters), email, password (minimum 6 characters), at password confirmation. Username ang player display name; mag-log in gamit ang email at password.
- Pinamamahalaan ng Firebase Authentication ang email at password; hindi isinusulat o iniimbak ng app ang password sa Firestore. Gumagawa o nag-a-update ang app ng Firestore document sa `players/{UID}` para sa player ID, display name, overall level, total points, at total stars.
- Session-only ang Firebase Authentication. Kailangang mag-log in ulit sa bawat bagong bukas o refresh ng app. Nananatili sa browser ang lokal na progress; online leaderboard at cloud sync ay nangangailangan ng internet at matagumpay na Firebase/Firestore setup.
- Online leaderboard ay para sa naka-sign-in na players. Online runs sync level, total points, stars, display name, at Player ID sa Firestore.
- Practice / Review: mula sa Home, mag-upload ng text-based PDF/TXT o direktang mag-type ng hindi bababa sa 3 Question / Answer pairs sa format na `Q: Tanong? A: Sagot`. Para sa manual entries, gagamitin ang ibang sagot bilang multiple-choice options. Makikita sa results ang sagot ng player, tamang sagot, porsiyento, at stars (75% = 1, 85% = 2, 99–100% = 3). Huling typed o uploaded reviewer ay naka-save lamang sa lokal na browser para maulit o mapalitan.
- Magsisimula ang online leaderboard stats sa unang signed-in run ng bawat Firebase UID; hindi ia-attribute ang lumang guest score sa bagong account.
- Kailangang naka-sign in at online bago bumili ng paid store items o mag-unlock ng non-starter maps. Preview ay puwede pa rin nang hindi naka-sign in.
- Firestore rules limit profile reads sa signed-in users at writes sa may-ari ng UID. Dahil client-side game ito, hindi ganap na cheat-proof ang submitted scores; server-verified competitive rankings ay mangangailangan ng Cloud Functions.
- Kung Firebase Hosting ang gagamitin, mag-login sa Firebase CLI at patakbuhin ang `firebase deploy --only hosting,firestore:rules` sa project folder para maisama ang index.html, Quiz_Rush.html, firebase-config.js, firestore.rules, vendor/, icons/, manifest, at service worker. Ang index.html ay nagre-redirect sa laro bilang root entry. Ang kasalukuyang GitHub Pages URL na 404 ay hindi pa deployed sa tamang root/path.
- May Open Graph at Twitter Card metadata ang index.html at Quiz_Rush.html; ang preview image ay `icons/quick-rush-share.png`. I-deploy ang mga file at larawan para lumabas ang Quiz Rush logo kapag ibinahagi ang root o game link. Maaaring i-cache ng Facebook/Messenger ang lumang preview; i-refresh ang URL sa Sharing Debugger pagkatapos mag-deploy.

BAGONG FEATURE: 🗺️ Mission Maps at Progress
- Home > "Start Mission" opens the current grade and subject's mission map; choose an unlocked level there to start its quiz.
- Bottom navigation > "Levels" lets players choose a grade and subject to view map progress only. The same saved stars and map are used by Start Mission.
- Bawat subject, course, at Grade 11/12 strand ay may sariling Mission Board (48 levels, 16 worlds), kasama ang MOA · Mall of Asia at Mayon Volcano.
- Bawat level: 8 tanong at 6 cute heart lives; tumataas ang bilang ng hearts ayon sa dami ng tanong hanggang 10. Bawas ang isang heart sa maling sagot o bangga, at talo kapag naubos.
    ⭐   = hindi bababa sa 75% na tamang sagot
    ⭐⭐  = hindi bababa sa 85% na tamang sagot
    ⭐⭐⭐ = 99–100% na tamang sagot (perfect stars)
- Puntos, coins, hearts, at pause controls ay ipinapakita bilang compact na cute icon popups sa gameplay HUD.
- May hiwalay ding medal-point indicator 🏅 sa HUD; nag-a-update ito sa medal pickup at sa bawat limang tamang sagot. Sa run results, nakaayos sa icon cards ang correct answers, coins, medal points, at total points.
- Grades 7–10 ay may secondary-level subject choices: Mathematics, Integrated Science, English Language Arts, Filipino, Araling Panlipunan, TLE · ICT, MAPEH, Values Education, at Mixed Subjects. May sariling middle/high-school question bank ang TLE · ICT, MAPEH, at Values Education.
- Kailangan ng at least 1 ⭐ para ma-unlock ang susunod na level.
- +25 coin bonus sa bawat bagong star. Kapag 3 stars lahat ng 48 levels: +5 medal points (Mission master).
- Naka-save ang progress sa browser (per subject at per grade).

PARA BAGUHIN (sa loob ng Quiz_Rush.html, hanapin ang "const QL=48,QN=8,UNLOCK=1"):
- QL = bilang ng levels, QN = tanong kada level
- UNLOCK = stars na kailangan para mabuksan ang susunod (gawing 3 kung 3 stars talaga bago umusad)

COLLEGE LEVEL (bago)
- Sa Grade level, piliin ang "🎓 College". Papalitan ang subjects ng mga programs:
  GE, BSIS, BSCS, BSPsych, BSA, BSEd, BSN, BSCE, BSBA, BSHM/TM, BSCrim, ABComm, BSBio.
- Gumagana ito sa Quick Play (mission board bawat program) at sa regular na mission list.
- Para magdagdag ng program/tanong: hanapin ang "const COLP" (listahan ng programs) at "const COL" (mga tanong).

SENIOR HIGH SCHOOL STRANDS (Grade 11–12)
- Piliin ang Grade 11 o Grade 12 para lumabas ang STEM, ABM, HUMSS, GAS, TVL–ICT, TVL–Home Economics, Sports, at Arts & Design.
- Bawat strand ay may sariling quiz questions para sa napiling grade at sariling 48-level mission board; naka-save nang magkahiwalay ang stars/progress kada strand at grade.
- Gumagana rin ang strands sa regular mission setup at sa Quiz Rush mixed-question run. Grade 11 at Grade 12 have grade-specific question sets.

VISUAL AT AUDIO UPDATE
- Cute pastel classroom colors, school-themed subject tiles, and kid students dressed in animal costumes.
- Casual mobile-game reference styling: illustrated map paths, rounded level tiles, playful popups, and a scrollable level-select grid.
- Candy-bright, raised 3D-style dashboard controls with Home, Achievements, Levels, Store (cute cart icon), and News navigation.
- Settings for background music, sound effects, and gameplay hints; audio choices are saved in the browser.
- The welcome screen, loading intro, and Settings > About Quiz Rush credit Mark Ryan Talento, thank Rosebel Orticio for her support and encouragement, and show the 2026 all-rights-reserved notice and game version.
- Browse and preview every 3D environment, including locked worlds; level and coin requirements still apply before a world can be selected. Locked environments, store items, and levels show lock badges, and each world has extra themed 3D scenery.
- The selected environment card floats and animates when switching worlds; clouds drift in the 3D preview, and mission-map scenery, completed paths, and available level markers have subtle motion.
- Cute subject badges, coin and medal counters, achievement popups, and a campus bulletin.
- In the Students & Classrooms Store, preview all 22 students and try accessories on the 3D character before buying or equipping them. The 3D preview stays in view while the student, accessory, and power-up list scrolls. Student cards and the player profile use rendered 3D face portraits instead of initials. Rare students are Tatupe (bear costume, 23 medal points) and Bellaty (beaver girl, 25). Elite students are Drako (10), Unie (formerly Ohnie, 15), and Troy (20). Legendary students include Pippa (owl scholar, 16), Mallow (axolotl space explorer, 18), Solara (lion cub captain, 18), Tiko (original teal starbot, 22), Mico (white tiger with a glowing aura, 30), Miley (midnight bunny with rose-pink stars, 32), and Navi (original teal sky-manta explorer, 32). Dexter is a monkey-costume boy available for 650 coins. Earn medal points through play; student unlocks do not affect quiz difficulty or gameplay power. Accessories include caps, crowns, a wizard hat, halo, bow, glasses, flower clip, backpacks, and sneakers.
- The Classrooms tab has 13 themed rooms, each with a distinct teacher appearance, gender, and hairstyle. Grades 1–10 rooms cost 200–1,100 coins; Grade 11, Grade 12, and College rooms cost 99, 129, and 159 medals. Complete all 48 levels of at least one mission course in a grade with a star on each level to unlock that grade's classroom.
- Owned students sit at eight 3D desks and chairs facing the teacher and board; the student currently featured in the standing preview is excluded from the seated roster. Changing the selected student updates the seated class and standing 3D preview. Rooms include a clock, windows, Philippine flag, pictures, an alphabet sign, a ball, plants, and room-specific musical or festive props alongside school supplies. Selected classrooms, including the library and higher-priced themed rooms, feature individually styled and colored 3D bookshelves.
- Limited Roller Skates are available in the Accessories Store for 25 medal points and can be previewed on the 3D student.
- Student cards are sorted by cost: free students first, then coin prices from low to high, followed by medal prices from low to high because medals are the rarer currency.
- Tap the circular profile card at the upper left to edit the player name and choose a profile portrait. All student portraits are shown; locked students cannot be selected until unlocked in the Students Store. The profile portrait is separate from the currently selected student.
- The Home character preview is kept clear of the title; the game name sits in its own raised banner. Weekly Gift, Daily Missions, and Prize Wheel shortcuts are on the left.
- The Home screen opens to a full-view 3D scene, with compact, flatter Quick Rush and Start Mission actions over the background. Start Mission opens a panel to choose a grade and its subject, Senior High strand, or college program, then opens that mission map directly. Use Levels to browse saved progress.
- Quick Run asks players to choose a grade and subject, Senior High strand, or college program. It continues with new question batches until hearts run out, moves toward higher-grade content over time, and increases the pace as levels rise. New personal bests are saved per grade and subject/strand/program; older grade-only records are kept for compatibility. Open Quick Run mechanics before playing to review controls, scoring, hearts, and difficulty progression.
- In the Students Store, characters stand with subtle waiting/fit-adjustment gestures by default. Tap a student (or the Dance button) for a short original animation with alternating foot taps, a light bounce, and arm swings. Students start with a 3-second 3-2-1-GO countdown and a synthesized, layered electronic race-start buzzer.
- Character dialogue now prefers a natural-sounding English voice installed on the device, with gentle character-specific pitch/rate and excited, happy, or reassuring delivery. This replaces the electronic beep patterns previously used as character voices; available voice quality depends on the device.
- On launch, a short pastel introduction shows animated school icons and a loading bar before the welcome/account screen. The first time a player continues into the game, a guided Home tour explains the main buttons and features.
- The leaderboard shortcut is on the left side of Home, below the weekly gift, daily missions, and prize wheel. Online rankings identify each signed-in player by their unique Firebase ID.
- Students wave while idling; arms and hands stay attached to the moving torso and swing in sync with the legs. Heads have a separate, gentle idle and running motion. Shoes remain attached to the moving legs.
- Tapping or interacting with a student plays a short, cute synthesized animal-style call matched to its costume; the SFX mute and volume controls apply.
- Classroom 3D scenes have eight student desks and chairs, books, a miniature globe, a microscope, framed side-wall windows, outlined corners, grade-themed learning displays, detailed wall decor, and teachers with glasses, individually varied faces and hairstyles, and visible back hair. Ceiling lights are omitted to keep the room and characters clear. The Home Start Mission button uses a pink theme.
- Each classroom teacher walks between classroom sides, pauses for five seconds, and raises a hand to write on the nearby chalkboard as part of the background animation. FAQs for accounts, guest mode, reviewers, stars, touch controls, audio, and troubleshooting appear directly below the Settings heading.
- The Students & Classrooms preview keeps its dance action and “Student is dancing” status to the side of the character. The Home mission panel also offers a Play Story button with a “Coming soon!” notice. About Quiz Rush explains that the game makes studying and reviewing more enjoyable for students who find them challenging. Mallow's large mint-green head ring was removed so it no longer overlaps the face.
- First-time players see a step-by-step Home tour after choosing Guest or continuing from account login. Each step spotlights the button or feature being explained and dynamically places the guide in available space above or below it, shrinking the guide to keep the highlighted controls visible on smaller screens. Players can skip the tour or replay it from Settings. The FAQs explain Quiz Rush's learning-and-running purpose.
- Weekly Gift can be claimed once each week for coins and a free accessory (or a larger coin bundle if every accessory is owned). Daily Missions include an automatic daily check-in, finishing a run, and answering questions correctly; each reward can be claimed once per day.
- The Home shortcut is labeled SPIN. The Weekly Prize Spin sits between Daily Missions and the leaderboard: 2 free spins per week, then optional spins for 2 medal points each. White radial outlines separate the 16 slots. Bokya spaces use a red X; coin and medal spaces reuse the gold and purple currency badges from the gameplay HUD. Winning spins show a Congratulations popup with confetti, a cheerful sound, and a short voice cue; Bokya shows a sad popup and sound. Attempting to spin without free spins or enough medals shows the reason, while the medal-spin option stays available.
- The notification bell beside Settings shows available weekly spins, claimable gifts and mission rewards, new Store updates, newly earned achievements, and unread release notes. Matching badges appear on News, Store, weekly Spin, and Achievements until viewed or used. The current version is 1.7.10 and is also shown in the intro and Settings > About Quiz Rush. Add a release entry and bump `GAME_VERSION` in `Quiz_Rush.html` when publishing a new version.
- Complete all 48 levels of a grade, subject, strand, or college-course mission board with at least one star per level to earn its Diploma and Course Champion trophy. Earn three stars on every level for a Best-in-course certificate. A 9-second ceremony shows only students who played that course, smiling and jumping with a 3D medal worn on the chest and a trophy and certificate in hand. The ceremony respects reduced-motion settings, and awards are kept in the Achievements cabinet.
- Small-screen layouts keep classroom cards, student previews, mission controls, and the graduation stage readable without overlapping the characters or action buttons.
- Play Story currently displays a “Coming soon!” notice instead of opening the storybook while the full story adventure is being prepared.
- Practice / Review and 1v1 Wi-Fi Challenge buttons on Home use a compact, flatter style, with tighter sizing on small screens.
- Achievements can be browsed with left/right arrows by grade (1–10), Grade 11 or Grade 12 strand, overall awards, or individual college program. Each medal, certificate, or trophy drawer has three readable storage layers with nine slots each. Every course map and level opens its course reviewer; the first 10 course-note opens are free, then one free view is added every 24 hours (unused daily views accumulate), and other opens cost 5 medals. A parsed uploaded PDF/TXT reviewer can be opened without limits. Game mechanics are available for Quick Run and each mission level, with the selected grade, strand, or course shown.
- Medal pickups spawn with a 10% chance per question. Background music includes two original Filipino-inspired instrumental tracks; copyrighted commercial songs are not bundled.
- The Weekly Gift icon shakes and the Daily Missions icon pulses; both animations respect reduced-motion settings.
- Store categories stay in one horizontal row and can be swiped sideways; only the item list scrolls vertically.
- Eyes, nose, mouth, and animal facial details are mounted together on each character's head; the curved mouth follows the lower-face surface so it sits flush against the face. Bellaty has twin ponytails, and Tatupe wears a bear costume. The medal counter uses a purple badge to distinguish it from gold coins.
- Dashboard icons gently animate, with hover and press feedback on buttons. Respect the device's reduced-motion preference.
- Regular missions set thinking time automatically from grade, subject, and level, with a 10-second minimum. Reviewer timer choices are 30, 20, 15, and 10 seconds; a custom timer appears only after a valid PDF/TXT reviewer has been uploaded.
- Pumili sa apat na procedural background-music track at i-adjust nang magkahiwalay ang music at sound-effects volume sa Settings; naka-save ang preference sa browser.
- Bawat tanong ay may limang-segundong frozen read window. Madadaling tanong ay may 5–8 segundong timer; mas mahihirap na tanong ay may 15–20 segundo. Ang mismong answer choices ay 3D answer gates sa bawat lane; makukuha lang ang score kapag nalampasan ng character ang gate ng tamang sagot. Wala nang hiwalay na random hazard sa answer corridor. Reviewer custom timer choices remain available.
- I-pause ang gameplay gamit ang pause button o Escape. Itinatago at hinaharangan ng pause screen ang tanong at choices, at tumitigil ang timer at galaw. Puwedeng mag-resume, mag-retry ng parehong run, o mag-quit pabalik sa menu; ang pag-quit ay nag-fo-forfeit ng rewards ng kasalukuyang run.
- I-drag ang character sa preview para i-rotate. Sa Students Store, piliin ang student card para mag-preview bago bumili. Sa touchscreen, mag-swipe pakaliwa/pakanan para magpalit ng lane, pataas para tumalon, at pababa para mag-slide; i-tap ang sagot, gamitin ang on-screen power-up/signature-move buttons, o i-tap ang Pause sa HUD.
- 🧍 Mas detailed na katawan: sapatos, daliri, belt, backpack, kilay, bibig, jacket.
- 🌍 16 environments/maps na: Campus Track, Desert Dash, Snowy Trail, Neon City, Candy Land, Boracay Beach, Moon Base, Volcano Pass, Jungle Ruins, Banaue Terraces, Bohol Chocolate Hills, Bongliw Elementary School, Infanta National High School, Rizal Park · Manila, MOA · Mall of Asia, at Mayon Volcano. Sa MOA map ay may 3D mall facade, Ferris wheel, at Globe landmark; Mayon ay may conical volcano scenery at Cagsawa-style bell-tower ruins.
- Mas malalaki ang mga school building sa Campus Track at school maps, na may layered roof, framed windows, entrance door, signboard, at hagdan.
- Naka-lock bilang default ang Bohol Chocolate Hills (overall Lv 31 / 2,500 coins), Bongliw Elementary School (Lv 34 / 3,000 coins), Infanta National High School (Lv 37 / 3,500 coins), Rizal Park · Manila (Lv 40 / 4,000 coins), MOA · Mall of Asia (Lv 43 / 4,500 coins), at Mayon Volcano (Lv 46 / 5,000 coins). Makikita ang preview gamit ang home-screen arrows.
- Mission boards ay may 48 levels sa 16 worlds (3 levels bawat world), na may magkakahiwalay na progress kada grade/subject, college course, o Grade 11/12 strand. Kasama sa mapa ang course/strand badge, star-progress bar, at label ng bawat world at level range.

OVERALL PROFILE AT ENVIRONMENTS
- Bawat 1,000 lifetime game points ay nagdadagdag ng isang overall level; may progress bar sa ilalim ng level badge na napupuno bago mag-level up.
- Ipinapakita ng profile ang overall level, total points, at lahat ng Quick Play stars.
- Ranggo ng leaderboard: overall level, total points, tapos total stars.
- Gamitin ang kaliwa/kanang arrow sa home screen para mag-browse ng environment. Kailangang maabot ang level at mabayaran ang coins bago ito magamit:
  Campus Track (free), Desert Dash (Lv 3 / 200 coins), Snowy Trail (Lv 5 / 300),
  Neon City (Lv 8 / 500), Candy Land (Lv 11 / 700), Boracay Beach (Lv 14 / 900),
  Moon Base (Lv 17 / 1,200), Volcano Pass (Lv 20 / 1,500),
  Jungle Ruins (Lv 24 / 1,800), Banaue Terraces (Lv 28 / 2,200),
  Bohol Chocolate Hills (Lv 31 / 2,500), Bongliw Elementary School (Lv 34 / 3,000),
  Infanta National High School (Lv 37 / 3,500).
- Rizal Park · Manila (Lv 40 / 4,000 coins).
- MOA · Mall of Asia (Lv 43 / 4,500 coins), Mayon Volcano (Lv 46 / 5,000 coins).

NEARBY 1V1
- Mula sa 1v1 mode, isang player ang gumagawa ng invite code; ipapadala ito sa kalaban, na gagawa naman ng reply code. Ibalik ang reply code sa unang player para makakonekta at makapagsimula.
- Dinisenyo para sa magkaparehong Wi-Fi/hotspot; kailangan ng compatible browser at direktang peer connection. Hindi garantisado ang koneksyon sa lahat ng hotspot dahil maaaring harangin ng network o browser ang device-to-device traffic. Subukan muna sa aktuwal na dalawang device.
- Bluetooth ay hindi kasama sa browser/PWA version. Walang built-in server signaling, automatic device discovery, o relay server sa kasalukuyang bersyon.
- Ipinapakita ang coin at medal icon kasabay ng presyo sa shop at environment purchase buttons.
