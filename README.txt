QUICK RUSH - Campus runner update

PAANO BUKSAN AT I-INSTALL
- Para sa local testing, buksan ang Quiz_Rush.html. Mas mainam patakbuhin ang folder sa localhost.
- Sa launch, may maikling loading intro at pagpipilian para mag-install, magpatuloy sa browser, o mag-sign in.
- Para sa install at offline mode, i-host ang buong folder sa HTTPS. Kasama sa app ang manifest, service worker, local Three.js/PDF.js files, at app icons; kailangang ma-load muna online para ma-cache ang laro.
- Ang Quick Rush logo ay nasa icons/quick-rush-logo.svg; ginagamit din ito sa loading intro. Nasa icons folder ang square install icons.
- Puwedeng gumamit ng system font kapag walang internet; ang Google Fonts ay opsyonal.
- Ang Google at Facebook sign-in ay hindi pa naka-enable. Kailangan munang i-configure ang Firebase Authentication providers at public web app config.
- Offline mode ay para sa laro at lokal na naka-save na progress. Hindi kasama ang online leaderboard o account sync kapag walang koneksyon.
- Para sa online leaderboard at player profiles, piliin ang Cloud Firestore. Hindi kailangan ang Realtime Database para sa kasalukuyang game design; mananatiling local ang leaderboard hanggang maidagdag ang Firebase web config at Firestore rules.

BAGONG FEATURE: ⚡ Quick Play
- Main menu > "Quick Play" > pumili ng grade at subject.
- Bawat subject ay may sariling Mission Board (30 levels, 10 worlds).
- Bawat level: 8 tanong, 3 hearts.
    ⭐   = 3+ tamang sagot
    ⭐⭐  = 5+ tamang sagot
    ⭐⭐⭐ = 7+ tamang sagot  (may 3-star badge ang level)
- Kailangan ng at least 1 ⭐ para ma-unlock ang susunod na level.
- +25 coin bonus sa bawat bagong star. Kapag 3 stars lahat ng 30 levels: +5 medal points (Mission master).
- Naka-save ang progress sa browser (per subject at per grade).

PARA BAGUHIN (sa loob ng Quiz_Rush.html, hanapin ang "const QL=30,QN=8,UNLOCK=1"):
- QL = bilang ng levels, QN = tanong kada level
- UNLOCK = stars na kailangan para mabuksan ang susunod (gawing 3 kung 3 stars talaga bago umusad)

COLLEGE LEVEL (bago)
- Sa Grade level, piliin ang "🎓 College". Papalitan ang subjects ng mga programs:
  GE, BSIS, BSCS, BSPsych, BSA, BSEd, BSN, BSCE, BSBA, BSHM/TM, BSCrim, ABComm, BSBio.
- Gumagana ito sa Quick Play (mission board bawat program) at sa regular na mission list.
- Para magdagdag ng program/tanong: hanapin ang "const COLP" (listahan ng programs) at "const COL" (mga tanong).

VISUAL AT AUDIO UPDATE
- Cute pastel classroom colors, school-themed subject tiles, and kid runners dressed in animal costumes.
- Casual mobile-game reference styling: illustrated map paths, rounded level tiles, playful popups, and a scrollable level-select grid.
- Candy-bright, raised 3D-style dashboard controls with Home, Achievements, Levels, Shop, and News navigation.
- Settings for background music, sound effects, and gameplay hints; audio choices are saved in the browser.
- Settings also include an About Quick Rush section crediting Mark Ryan Talento and the 2026 rights notice.
- Browse and preview every 3D environment, including locked worlds; level and coin requirements still apply before a world can be selected. Locked environments, store items, and levels show lock badges, and each world has extra themed 3D scenery.
- The selected environment card floats and animates when switching worlds; clouds drift in the 3D preview, and mission-map scenery, completed paths, and available level markers have subtle motion.
- Cute subject badges, coin and medal counters, achievement popups, and a campus bulletin.
- In the Runner Locker, preview all 17 runners and try accessories on the 3D character before buying or equipping them. The 3D preview stays in view while the runner, accessory, and power-up list scrolls. Character cards and the player profile use rendered 3D face portraits instead of initials. Bellaty (beaver girl) and Tatupe (bear costume) are limited characters that cost 12 medal points each. New legendary medal-unlock runners include Pippa (owl scholar, 16 medals), Mallow (axolotl space explorer, 18 medals), and Solara (lion cub captain, 18 medals). Earn medal points through play; character unlocks do not affect quiz difficulty or gameplay power. Accessories include caps, crowns, a wizard hat, halo, bow, glasses, flower clip, backpacks, and sneakers.
- Tap the circular profile card at the upper left to edit the player name and choose a profile portrait. All runner portraits are shown; locked runners cannot be selected until unlocked in the Runner Locker. The profile portrait is separate from the currently equipped runner.
- The Home character preview is kept clear of the title; the game name sits in its own raised banner. Weekly Gift and Daily Missions shortcuts are on the left.
- The Home screen opens to a full-view 3D scene, with Quick Rush and Start Mission actions over the background. Open Start Mission to choose a grade and subject; close the mission panel with its × button to return to the full character view.
- On launch, a short pastel introduction shows animated school icons and a loading bar before automatically opening Home.
- The leaderboard shortcut is on the left side of Home, below the weekly gift and daily missions, and uses trophy and podium icons. Scores are currently stored in the browser; online rankings require account/backend sync setup.
- Runners wave while idling; bags follow the torso and shoes are attached to the runner's moving legs, so they stay in place during a run.
- Weekly Gift can be claimed once each week for coins and a free accessory (or a larger coin bundle if every accessory is owned). Daily Missions include an automatic daily check-in, finishing a run, and answering questions correctly; each reward can be claimed once per day.
- The Weekly Gift icon shakes and the Daily Missions icon pulses; both animations respect reduced-motion settings.
- Shop categories stay in one horizontal row and can be swiped sideways; only the item list scrolls vertically.
- Eyes, nose, mouth, and animal facial details are mounted together on each character's head; Bellaty has twin ponytails, and Tatupe wears a bear costume. The medal counter uses a purple badge to distinguish it from gold coins.
- Dashboard icons gently animate, with hover and press feedback on buttons. Respect the device's reduced-motion preference.
- Regular missions set thinking time automatically from grade, subject, and level, with a 10-second minimum. Reviewer timer choices are 30, 20, 15, and 10 seconds; a custom timer appears only after a valid PDF/TXT reviewer has been uploaded.
- Procedural background music and softer sound effects start after the first tap/click; use SFX ON/OFF to mute.
- I-drag ang character sa preview para i-rotate. Sa Runner Locker, piliin ang runner card para mag-preview bago bumili.
- 🧍 Mas detailed na katawan: sapatos, daliri, belt, backpack, kilay, bibig, jacket.
- 🌍 10 environments na (bago: Boracay Beach, Moon Base, Volcano Pass, Jungle Ruins, Banaue Terraces).
- Mission boards ay may 30 levels sa 10 worlds (3 levels bawat world).

OVERALL PROFILE AT ENVIRONMENTS
- Bawat 1,000 lifetime game points ay nagdadagdag ng isang overall level.
- Ipinapakita ng profile ang overall level, total points, at lahat ng Quick Play stars.
- Ranggo ng leaderboard: overall level, total points, tapos total stars.
- Gamitin ang kaliwa/kanang arrow sa home screen para mag-browse ng environment. Kailangang maabot ang level at mabayaran ang coins bago ito magamit:
  Campus Track (free), Desert Dash (Lv 3 / 200 coins), Snowy Trail (Lv 5 / 300),
  Neon City (Lv 8 / 500), Candy Land (Lv 11 / 700), Boracay Beach (Lv 14 / 900),
  Moon Base (Lv 17 / 1,200), Volcano Pass (Lv 20 / 1,500),
  Jungle Ruins (Lv 24 / 1,800), Banaue Terraces (Lv 28 / 2,200).
