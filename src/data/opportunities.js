// Real, current opportunities. Structured so this array can later be
// swapped for a live API response without touching any component code.
//
// Shape:
//   id, title, category, image, pattern (placeholder-art fallback style),
//   deadline: { date?, time?, label?, archiveDate? }  — see src/utils/deadline.js
//     (archiveDate: last day of a label-only event; archives the listing
//      after that day without adding a countdown indicator)
//   essential: { duration, cost, participants, whoFor, organizer }
//   description: string | { mn: string, en: string }
//   links: [{ label, href }]
//   contactNote?: string — shown when no link is available for a field

import unicefClubImg from "../assets/opportunities/unicef-club.png";
import tfmInternshipImg from "../assets/opportunities/tfm-internship.png";
import monichatImg from "../assets/opportunities/monichat-ambassador.png";
import cleanupDayImg from "../assets/opportunities/cleanup-day.png";
import esportsVolunteersImg from "../assets/opportunities/esports-volunteers.png";
import ssmOpenDayImg from "../assets/opportunities/ssm-open-day.png";
import soundMeditationImg from "../assets/opportunities/sound-meditation.png";
import japanStudyFairImg from "../assets/opportunities/japan-study-fair.png";
import nightMarathonImg from "../assets/opportunities/night-marathon-volunteers.png";
import lightlabHiringImg from "../assets/opportunities/lightlab-hiring.png";
import goodwavesImg from "../assets/opportunities/goodwaves-volunteers.png";
import microcreditZorigImg from "../assets/opportunities/microcredit-zorig-scholarship.png";
import manuulHackClubImg from "../assets/opportunities/manuul-hack-club.png";
import berkeleyClubImg from "../assets/opportunities/berkeley-club-autumn-intake.png";
import feltCityTourImg from "../assets/opportunities/felt-city-walking-tour.png";
import aoMockTrialImg from "../assets/opportunities/ao-mock-trial.png";
import recycleRallyImg from "../assets/opportunities/recycle-rally-2026.png";
import yscBookFairImg from "../assets/opportunities/ysc-book-fair.png";
import wingsOfHopeImg from "../assets/opportunities/wings-of-hope-volunteers.png";
import openParliamentImg from "../assets/opportunities/open-parliament-hackathon.png";
import wcsFieldAssistantImg from "../assets/opportunities/wcs-field-assistant.png";
import arcEduTeenResearcherImg from "../assets/opportunities/arc-edu-teen-researcher.png";
import artGalleryPaintingCourseImg from "../assets/opportunities/mongolian-art-gallery-painting-course.png";
import seanAcademyVolunteerImg from "../assets/opportunities/sean-academy-volunteer-english-teacher.png";
import teenHuraldaiImg from "../assets/opportunities/teen-huraldai-2026.png";
import irimResearcherImg from "../assets/opportunities/irim-student-researcher-2026.png";
import japanYouthSummitImg from "../assets/opportunities/japan-youth-summit-2027.png";
import imagineArtImg from "../assets/opportunities/imagine-art-festival-tosool-2026.png";
import youthChangemakersImg from "../assets/opportunities/youth-changemakers-summit-2026.png";
import dataQuestImg from "../assets/opportunities/data-quest-2026.png";
import ypgMentorshipImg from "../assets/opportunities/ypg-mentorship-2026-2027.png";
import mind4youthImg from "../assets/opportunities/mind4youth-internship.png";
import ilspsdImg from "../assets/opportunities/ilspsd-emjm-2027.png";
import ydnEssayImg from "../assets/opportunities/ydn-winter-essay-2026.png";
import actAmbassadorImg from "../assets/opportunities/act-youth-ambassador-2027.png";
import mecWinterImg from "../assets/opportunities/mec-winter-internship-2027.png";
import oxfordProjectImg from "../assets/opportunities/oxford-project-competition-2027.png";
import lpydcImg from "../assets/opportunities/learning-planet-ydc-2026-2027.png";
import riseErdenetImg from "../assets/opportunities/rise-erdenet-ambassador.png";
import taiwanIcdfImg from "../assets/opportunities/taiwan-icdf-scholarship-2027.png";
import lotStaffImg from "../assets/opportunities/lot-2027-staff.png";
import mitDlabImg from "../assets/opportunities/mit-dlab-youth-co-design-summit.png";
import oyuHackathonImg from "../assets/opportunities/oyu-tolgoi-mining-innovation-hackathon.png";
import readersImg from "../assets/opportunities/worldwide-readers-volunteers-2027.png";
import heritageInternImg from "../assets/opportunities/heritage-high-school-internship-2027.png";
import earthPrizeImg from "../assets/opportunities/earth-prize-2027.png";
import notreDameImg from "../assets/opportunities/notre-dame-leadership-seminars.png";
import yrisImg from "../assets/opportunities/yris-essay-prize-2027.png";
import yaleAmbassadorImg from "../assets/opportunities/yale-ep-global-ambassador.png";

export const FILTERS = [
  { id: "all", label: "All" },
  { id: "scholarships", label: "Scholarships" },
  { id: "competitions", label: "Competitions" },
  { id: "volunteering", label: "Volunteering" },
  { id: "internships", label: "Internships" },
];

export const opportunities = [
  {
    id: "unicef-club-mongolia-2026",
    title:
      "UNICEF Club Mongolia хөтөлбөрийн 2026–2027 оны хичээлийн жилийн бүртгэл нээгдлээ!",
    category: "volunteering",
    image: unicefClubImg,
    pattern: "grid",
    deadline: { date: "2026-09-21" },
    essential: {
      duration: "Registration period: Sep 7–21, 2026",
      cost: "Free",
      participants: "Not specified",
      whoFor: "Secondary school & university students",
      organizer: "UNICEF Club Mongolia",
    },
    description: {
      mn: `ЕБС-ийн сурагчид, их, дээд сургуулийн оюутан залуус та бүхнийг өөрсдийн сургууль дээрээ UNICEF Club байгуулж, хүүхдийн сайн сайхны төлөө хувь нэмрээ оруулахыг урьж байна.

Бүртгэлийн хугацаа: 2026 оны 9-р сарын 7 – 21
Дэлгэрэнгүй мэдээлэл: https://shorturl.at/cxMvU
Бүртгүүлэх холбоос: https://shorturl.at/dSDn3`,
      en: `Registration for the 2026–2027 UNICEF Club Mongolia is now open!

We invite students to start a UNICEF Club at their school or university to take action for child rights.

Registration period: September 7 – 21, 2026
Learn more: https://shorturl.at/cxMvU
Register: https://shorturl.at/dSDn3`,
    },
    links: [
      { label: "Register", href: "https://shorturl.at/dSDn3" },
      { label: "Learn more", href: "https://shorturl.at/cxMvU" },
    ],
  },
  {
    id: "tfm-full-time-intern-program",
    title: "Бүтэн цагийн дадлагажигч хөтөлбөр зарлагдлаа!",
    category: "internships",
    image: tfmInternshipImg,
    pattern: "stripe",
    deadline: { date: "2026-09-13", time: "23:59" },
    essential: {
      duration: "Not specified",
      cost: "Not specified",
      participants: "Not specified",
      whoFor: "Gap-year students",
      organizer: "Teach for Mongolia",
    },
    description: `Нийгэмд хувь нэмрээ оруулах хүсэлтэй завсар жил авч буй залуус та бүхнийг манай багийн нэг хэсэг болохыг урьж байна.

Өргөдөл хүлээж авах эцсийн хугацаа: 2026 оны 9-р сарын 13, 23:59 цаг
Өргөдөл илгээх форм: https://forms.gle/ZgB3pfVgRPmNvR2G9`,
    links: [{ label: "Apply", href: "https://forms.gle/ZgB3pfVgRPmNvR2G9" }],
  },
  {
    id: "monichat-ambassador-2026",
    title: "MONICHAT ТЭТГЭЛЭГТЭЙ AMBASSADOR",
    category: "scholarships",
    image: monichatImg,
    pattern: "radial",
    deadline: { date: "2026-12-25" },
    essential: {
      duration: "Point collection through Dec 25, 2026",
      cost: "Free to join",
      participants: "40 spots",
      whoFor: "University students",
      organizer: "MoniChat & Mongolian Students' Association",
    },
    description: `Сургуульдаа MoniChat брэндийн дуу хоолой болж, CV-дээ үнэ цэнтэй туршлага нэмэнгээ тэтгэлэг авах боломж нээгдлээ!

Бид идэвхтэй, бүтээлч 40 оюутныг сонгож тэтгэлэгт "Брэнд амбассадор"-оор шалгаруулна.

Ambassador болсноор:
Мөнгөн тэтгэлгийн эзэн болох
Контент бүтээх болон маркетингийн туршлагатай болох
Сургалт, менторшипт хамрагдах
Арга хэмжээ, уулзалт, нетворкинг хөтөлбөрүүдэд оролцох

Хэрхэн оролцох вэ?
1. MoniChat апп-аа татах: https://onelink.to/dr8ng3
2. Аппликэйшнд бүртгэлээ үүсгэх
3. Оюутны мэдээллээ баталгаажуулах
4. "Тэтгэлэгт бүртгүүлэгч" хэсэгт хүсэлтээ илгээх: https://www.monichat.mn/scholarship2026

Оноо цуглуулах заавар:
● MoniChat апп суулгах = 1 оноо
● Найзаа урих = 1 оноо
● Брэндийн талаарх Reel контентын идэвхжил:
○ 1 Like = 1 оноо
○ 1 Comment = 2 оноо

Оролцогчдын урилга, reel, контентын чанар, идэвхжил болон цуглуулсан нийт оноог нэгтгэн дүгнэж, шилдэг 40 Амбассадорт тэтгэлэг олгоно.

⏰ Бүртгэлийн хугацаа: 2026 оны 12-р сарын 25 хүртэл`,
    links: [
      { label: "Apply for the scholarship", href: "https://www.monichat.mn/scholarship2026" },
      { label: "Download the MoniChat app", href: "https://onelink.to/dr8ng3" },
    ],
  },
  {
    id: "world-cleanup-day-mongolia-6",
    title: "World Cleanup Day in Mongolia – 6",
    category: "volunteering",
    image: cleanupDayImg,
    pattern: "diagonal",
    deadline: { label: "Rolling until event day", archiveDate: "2026-11-21" },
    essential: {
      duration: "Rolling until event day",
      cost: "Free",
      participants: "Not specified",
      whoFor: "Open to all",
      organizer: "CleanUp Mongolia",
    },
    description: `A big thank you to everyone who is joining us in protecting our planet and supporting us in raising awareness about Cleanup Day

Let's come together to make our city cleaner and our planet greener.

Join the Cleanup Day event in Ulaanbaatar!
Register here: https://forms.gle/jR3FTh7FvWgjmMbP8

Every action counts. Let's clean up together!

#WorldCleanupDay #CleanupDay #Mongolia #Ulaanbaatar #CleanMongolia`,
    links: [{ label: "Register", href: "https://forms.gle/jR3FTh7FvWgjmMbP8" }],
  },
  {
    id: "mct-east-asia-ulaanbaatar-volunteers",
    title: "VOLUNTEERS WANTED — MCT East Asia Ulaanbaatar (eSports Network)",
    category: "volunteering",
    image: esportsVolunteersImg,
    pattern: "dots",
    deadline: { date: "2026-10-15" },
    essential: {
      duration: "Event volunteering — registration through Oct 15, 2026",
      cost: "Free",
      participants: "Not specified",
      whoFor: "Youth interested in esports & event organizing",
      organizer: "eSports Network (ESN) — MCT East Asia Ulaanbaatar",
    },
    description: `И-спорт болон арга хэмжээ зохион байгуулалтад сонирхолтой хүүхэд, залуус анхаарлаа хандуулаарай

ESN - eSports Network-оос албан ёсны эрхтэй зохион байгуулах гэж буй MCT East Asia Ulaanbaatar тэмцээний сайн дурын ажилтны бүртгэл нээгдлээ.

Ази тивийн шилдэгүүд Улаанбаатар хотноо ирэхэд уулзаж, улсаа төлөөлөх чухал ажлын нэгээхэн хэсэг болмоор байвал энэ боломжийг алдалгүй заавал бүртгүүлээрэй.

Volunteer-д бүртгүүлэх линк BIO дээр байгаа.

Бүртгэл 2026.10.15 хүртэл үргэлжлэнэ.

Тэмцээний нэг хэсэг болж, танилын хүрээгээ тэлж, сайхан дурсамж бүтээгээрэй`,
    links: [],
    contactNote:
      "No direct registration link was shared for this one — the organizer says to use the link in their Instagram bio.",
  },
  {
    id: "ssm-mongolia-open-day-2026",
    title: "Swiss School of Management Mongolia — OPEN DAY 2026",
    category: "events",
    image: ssmOpenDayImg,
    pattern: "diagonal",
    deadline: { label: "Event day — Sep 12, 2026", archiveDate: "2026-09-12" },
    essential: {
      duration: "One day, 11:00–16:00",
      cost: "Free",
      participants: "Not specified",
      whoFor: "Prospective BBA / MBA / DBA students",
      organizer: "Swiss School of Management (SSM) Mongolia, in partnership with Tetgeleg",
    },
    description: `Швейцарын боловсролыг Монголдоо эзэмших боломж!

35 жилийн түүхтэй Swiss School of Management (SSM)-ийн Монгол дахь салбарын Нээлттэй өдөрлөгт урьж байна.

Өдөрлөгөөр:
BBA | MBA | DBA хөтөлбөрүүд
Элсэлт, сургалтын төлбөр, тэтгэлгийн мэдээлэл
Европ болон олон улсын кампусуудад суралцах боломж
Мэргэжил, карьерын зөвлөгөө авах боломжтой.

9-р сарын 12 | 11:00–16:00
Люкс Центр, 3-р давхар
Бүртгүүлэх: https://forms.cloud.microsoft/r/sDbC6jSMR8

Өөрийн олон улсын боловсролын боломжоо судлахыг хүсвэл хүрэлцэн ирээрэй!`,
    links: [{ label: "Register", href: "https://forms.cloud.microsoft/r/sDbC6jSMR8" }],
  },
  {
    id: "sound-meditation-gallery-volunteers",
    title: "Sound Meditation Mongolia & Sanctuary Gallery — Volunteer Team",
    category: "volunteering",
    image: soundMeditationImg,
    pattern: "radial",
    deadline: { label: "Rolling / not specified", archiveDate: "2026-11-21" },
    essential: {
      duration: "Rolling / not specified",
      cost: "Free",
      participants: "Not specified",
      whoFor: "Students interested in art, events, and creative spaces",
      organizer: "Sound Meditation Mongolia & Sanctuary Gallery",
    },
    description: `Sound Meditation Mongolia & Sanctuary Gallery нь Media Art Exhibition болон Sound Meditation-ний арга хэмжээ, үйл ажиллагаанд хамтран ажиллах Volunteer багийн гишүүдийг хайж байна.

Хэрэв та:
• Урлаг, бүтээлч орчинд дуртай
• Хүмүүстэй зөв боловсон харилцах чадвартай
• Event зохион байгуулалт сонирхдог
• Шинэ зүйл сурах, туршлага хуримтлуулах
хүсэлтэй бол Volunteer багт нэгдээрэй.

Бидний зохион байгуулж буй Sound Meditation арга хэмжээ, үзэсгэлэн болон бусад бүтээлч үйл ажиллагаанд оролцож, туршлага хуримтлуулахын зэрэгцээ оролцооны урамшуулал авах боломжтой.

Таны хийх зүйлс:
• Зочид угтах, мэдээлэл өгөх
• Бүртгэл хийх
• Event-ийн зохион байгуулалтад туслах
• Gallery орчны бэлтгэлд дэмжлэг үзүүлэх
• Маркетингийн үйл ажиллагаанд дэмжлэг үзүүлэх

CV-гээ манай багт илгээнэ үү.`,
    links: [{ label: "Email: soundmeditationmongolia@gmail.com", href: "mailto:soundmeditationmongolia@gmail.com" }],
  },
  {
    id: "study-in-japan-fair-2026",
    title: "Японд суралцах тухай мэдээллийн яармаг-2026 (Study in Japan Information Fair 2026)",
    category: "events",
    image: japanStudyFairImg,
    pattern: "grid",
    deadline: { label: "Event days — Oct 3–4, 2026", archiveDate: "2026-10-04" },
    essential: {
      duration: "Two days, 11:00–17:00",
      cost: "Free — no pre-registration required",
      participants: "Not specified",
      whoFor: "Students interested in studying in Japan",
      organizer: "Mongolia-Japan Center, with the Japanese Embassy & JASSO",
    },
    description: `ТА ЯПОНД СУРАЛЦАХЫГ ХҮСЭЖ БАЙНА УУ?
Тэгвэл энэ намар таны заавал оролцох арга хэмжээний нэг бол "Японд суралцах тухай мэдээллийн яармаг-2026" юм!

2026 оны 10-р сарын 3,4-ний өдрүүдэд тус төв нь 17 дахь удаагийн "Японд суралцах тухай мэдээллийн яармаг-2026"-г танхимаар зохион байгуулах гэж байна

Тус мэдээллийн яармагийн үеэр Японы улсын болоод хувийн их дээд сургуулиудын төлөөлөгчид оролцон, сургуулийнхаа танилцуулгыг хийх бөгөөд та өөрийн сонирхсон сургуулийн танилцуулгыг сонсож, ганцаарчилсан зөвлөгөө авах боломжтой.

Мөн бид дараах үйл ажиллагааг Япон улсад суралцахаар төлөвлөж буй та бүхэнд хүргэх болно.
Тэтгэлэг олгодог албан ёсны байгууллагуудаас тэтгэлгийн талаарх үнэн зөв мэдээлэл авах.
Японд сурсан төгсөгчдөөс Япон улсад хэрхэн суралцах, амьдрах талаарх бодит туршлагыг сонсох.
Япон улсад хувийн зардлаар суралцах шалгалт (EJU) -ын хими, физикт хэрхэн бэлдэх вэ үйл ажиллагаа зэрэг Японд суралцахтай холбоотой цогц мэдээллийг авах боломжтой.

ОРОЛЦОГЧ СУРГУУЛИУД
1. Каназава их сургууль
2. Кэйо их сургууль
3. Китами инженер, технологийн их сургууль
4. Киото Тачибана их сургууль
5. Кюүшү Сангёо их сургууль
6. Нийгата мужийн их сургууль
7. Токио олон улсын их сургууль
8. Такэо Ази их сургууль
9. Хёого мужийн их сургууль
10. Риккёо их сургууль
11. Яманаши Гакүин их сургууль

МАТЕРИАЛААР ОРОЛЦОХ СУРГУУЛИУД
12. Киото дэвшилтэт шинжлэх ухааны их сургууль
13. Ямагата их сургууль

ОРОЛЦОГЧ БАЙГУУЛЛАГУУД
1. Япон улсын Элчин сайдын яам
2. Японы оюутныг дэмжих байгууллага (JASSO)

2026 оны 10-р сарын 3,4-ний өдрүүдэд
Монгол-Японы төвийн байранд
⏰ 11:00–17:00 цаг
ҮНЭ ТӨЛБӨРГҮЙ
Урьдчилан бүртгүүлэх шаардлагагүй

Японд суралцах мөрөөдлөө биелүүлэхэд хэрэгтэй бүх мэдээллээ нэг дороос аваарай!

Дэлгэрэнгүй мэдээллийг Монгол-Японы төвийн 7511-0879 (Ext-1), 8065-0879 утсаар холбогдон авах боломжтой.`,
    links: [
      { label: "Facebook event page", href: "https://www.facebook.com/events/1600404958459625" },
    ],
  },
  {
    id: "night-marathon-2026-volunteers",
    title: "Night Marathon 2026 — сайн дурын ажилтны бүртгэл",
    category: "volunteering",
    image: nightMarathonImg,
    pattern: "grid",
    deadline: { label: "Event day — Sep 26, 2026", archiveDate: "2026-09-26" },
    essential: {
      duration: "One event day, Sep 26, 2026",
      cost: "Free",
      participants: "Not specified",
      whoFor: "Volunteers aged 18+",
      organizer: "Night Marathon 2026, Ulaanbaatar",
    },
    description: `"Night Marathon 2026" сайн дурын ажилтны бүртгэл эхэллээ

Хотын шөнийн хамгийн онцгой арга хэмжээний нэг хэсэг болж, мянга мянган гүйгчийн урам зориг, эрч хүчийг мэдэрч, мартагдашгүй туршлагыг хамтдаа бүтээхийг хүсэж байна уу? Тэгвэл "Night Marathon 2026" арга хэмжээнд сайн дурын ажилтнаар нэгдээрэй.

Та арга хэмжээний өдөр бидэнтэй ажиллаж, UB Night Marathon-ийг амжилттай зохион байгуулахад өөрийн хувь нэмрээ оруулах боломжтой.

Шинэ хүмүүстэй танилцана
Томоохон эвент зохион байгуулалтыг амжилттай бүтээх чухал багийн нэг хэсэг болно
Багаар ажиллаж, харилцааны ур чадвараа хөгжүүлнэ
Хотын шөнийн хамгийн онцгой мөчүүдийн нэгийг хамтдаа бүтээнэ

Бүртгэлээ илгээсний дараа манай баг тантай холбогдож, ажлын чиг үүрэг, дэлгэрэнгүй мэдээлэл болон шаардлагатай сургалтыг танилцуулна.

Санамж: Сайн дурын ажилтнаар бүртгүүлэх оролцогч 18 нас хүрсэн байх шаардлагатай.

2026.09.26
Сүхбаатарын талбай

Run the City. Light the Night.`,
    links: [{ label: "Register", href: "https://www.nightmarathon.mn/volunteer" }],
  },
  {
    id: "lightlab-sales-social-assistant",
    title: "LightLab-д борлуулалт & сошиал медиа туслах ажилтан авна",
    category: "internships",
    image: lightlabHiringImg,
    pattern: "dots",
    deadline: { label: "Rolling — apply anytime", archiveDate: "2026-11-21" },
    essential: {
      duration: "3–4 weekdays 12:00–19:00, plus 1–2 weekend days 10:00–19:00",
      cost: "Not specified",
      participants: "Not specified",
      whoFor: "Students with a flexible schedule, or gap-year students",
      organizer: "LightLab",
    },
    description: `LightLab-д маань өдөр тутмын борлуулалт болон сошиал медиа хариуцаж ажиллах идэвхтэй, хариуцлагатай, сошиалд сонирхолтой хүн хайж байна.

Бид хэнийг хайж байна вэ?
Хичээлийн хуваарь уян хатан оюутан
Эсвэл gap year авч байгаа хүн
Instagram, Facebook болон сошиал медиа маркетингт сонирхолтой /өмнө нь ажиллаж байсан эсвэл маркетингаар сурдаг бол давуу тал/
Хүмүүстэй зөв боловсон, найрсаг харилцаж чаддаг
Хариуцлагатай, эмх цэгцтэй, бие даан ажиллах чадвартай
Interior design, home decoration мөн decor гэрлүүдэд сонирхолтой
Жолооны үнэмлэхтэй, өөрийн машинтай бол том давуу тал
Instagram/Facebook дээр ажиллаж байсан туршлагатай бол давуу тал

⏰ Ажлын цаг:
Ажлын 3-4 өдөр 12:00 – 19:00
Мөн амралтын 1-2 өдөр 10:00-19:00
Оюутан болон gap year-тэй байгаа хүмүүст тохиромжтой уян хатан цагийн хуваарь

CV-гээ илгээнэ үү`,
    links: [
      { label: "Email: narniigereltord@gmail.com", href: "mailto:narniigereltord@gmail.com" },
    ],
    contactNote: "You can also call LightLab directly at 88886759.",
  },
  {
    id: "goodwaves-ngo-volunteers-2026",
    title: "GoodWaves NGO — шинэ элсэлт",
    category: "volunteering",
    image: goodwavesImg,
    pattern: "radial",
    deadline: { label: "Enrollment: Sep 1 – Oct 1, 2026", archiveDate: "2026-11-21" },
    essential: {
      duration: "Enrollment window Sep 1 – Oct 1, 2026",
      cost: "Free",
      participants: "Not specified",
      whoFor: "Youth who want to be part of a change, not just a one-off volunteer",
      organizer: "GoodWaves NGO",
    },
    description: `Чи зүгээр нэг volunteer биш, өөрчлөлтийн нэг хэсэг болохыг хүсэж байна уу? GoodWaves-ийн шинэ элсэлт явагдаж байна.

Сайн дурын ажил гэдэг зөвхөн бусдад туслах тухай биш. Энэ бол өөрийгөө хөгжүүлэх, шинэ зүйл сурах, шинэ хүмүүстэй танилцах, өөрийн санаагаа бодит ажил болгох боломж юм.

Тэгвэл чи volunteer болсноор юу авч болох вэ?

Хэрвээ чи:
Нийгэмдээ эерэг өөрчлөлт хийхийг хүсдэг
Шинэ зүйл туршиж үзэх дуртай
Шинэ хүмүүстэй хамтран ажиллахыг хүсдэг
Өөрийгөө хөгжүүлэхийг хүсдэг бол

GoodWaves чамайг хүлээж байна.

Элсэлт: 09.01 – 10.01

Жижиг үйлдэл. Том нөлөө.
Чиний давалгаа хаанаас эхлэх вэ?`,
    links: [],
    contactNote:
      "No direct enrollment link was shared for this one — check the GoodWaves NGO Instagram for the sign-up link.",
  },
  {
    id: "microcredit-zorig-scholarship-2026",
    title: "Микро Кредит ББСБ × Зориг сангийн тэтгэлэгт хөтөлбөр 2026",
    category: "scholarships",
    image: microcreditZorigImg,
    pattern: "stripe",
    deadline: { date: "2026-09-27", time: "23:59" },
    essential: {
      duration: "Application closes Sep 27, 2026, 23:59",
      cost: "Free to apply",
      participants: "Not specified",
      whoFor:
        "University students (year 2+) in health/medicine fields in Ulaanbaatar, cumulative GPA 3.2+",
      organizer: "Microcredit NBFI & Zorig Foundation",
    },
    description: `Микро Кредит ББСБ × Зориг сангийн ТЭТГЭЛЭГТ ХӨТӨЛБӨР 2026 зарлагдлаа.

Эрүүл мэндийн салбарын ирээдүйн боловсон хүчнийг дэмжих зорилгоор Микро Кредит ББСБ болон Зориг сан хамтран тэтгэлэгт хөтөлбөр хэрэгжүүлдэг билээ.

Хэн хамрагдах вэ?
Улаанбаатар хотод байрлах эрүүл мэнд, анагаах ухааны чиглэлээр мэргэжилтэн бэлтгэдэг их, дээд сургуулийн 2 болон түүнээс дээш дамжаанд суралцаж буй, нийт суралцсан хугацааны голч дүн 3.2 ба түүнээс дээш оюутнууд хамрагдах боломжтой.

Тэтгэлэгт хөтөлбөрт хамрагдсанаар:
• Сургалтын төлбөрийн тэтгэлэг авах
• Эрүүл мэнд, нийгмийн салбарт эерэг өөрчлөлт авчрах хүсэл эрмэлзэлтэй залуусын хүрээлэлд нэгдэх боломжтой.

Өргөдөл хүлээн авах эцсийн хугацаа:
2026 оны 9 дүгээр сарын 27-ны 23:59 цаг

Өргөдлийн маягтыг цахимаар бөглөнө.`,
    links: [
      {
        label: "Apply",
        href: "https://form.jotform.com/zorigfoundation/microcredit2026",
      },
    ],
    contactNote: "More information: 11-315444.",
  },
  {
    id: "manuul-hack-club-2026",
    title: "Manuul Hack Club — Weekly Coding Meetups",
    category: "events",
    image: manuulHackClubImg,
    pattern: "dots",
    deadline: { label: "Ongoing — Mondays & Wednesdays, 16:30–18:30", archiveDate: "2026-11-21" },
    essential: {
      duration: "Recurring, Mon & Wed, 16:30–18:30",
      cost: "Free",
      participants: "Not specified",
      whoFor: "High school students in Ulaanbaatar",
      organizer: "Manuul Hack Club (Hack Club global network)",
    },
    description: {
      mn: `Hack Club бол дэлхийн 100 гаруй орны 140,000 гаруй өсвөр насны залуусыг холбосон олон улсын ашгийн бус нийгэмлэг юм. Бид сурагчдад зориулсан орчныг бүрдүүлж, өөрсдийн санаагаа бодит төсөл болгон хөгжүүлэхэд тусалдаг. Manuul Hack Club нь энэхүү дэлхийн сүлжээний албан ёсны салбар бөгөөд долоо хоног бүр цуглаж хамтдаа суралцаж, код бичиж байна.

Хэзээ: Даваа, Лхагва гараг бүр | 16:30 – 18:30
Хаана: American Corner Ulaanbaatar
Бүртгүүлэх: Профиль дээрх линкээр нэвтрээрэй.`,
      en: `Hack Club is a global non-profit community of over 140,000 teenagers across 100+ countries who code and build projects together. It gives high schoolers total freedom to build real apps, hardware, and websites with direct backing from major tech organizations. Manuul Hack Club is the local chapter right here in Ulaanbaatar.

When: Mondays & Wednesdays | 16:30 – 18:30
Where: American Corner Ulaanbaatar
Register: Link in bio.`,
    },
    links: [],
    contactNote: "Registration link is in the Manuul Hack Club Instagram bio.",
  },
  {
    id: "berkeley-club-autumn-intake-2026",
    title: "Berkeley Club Autumn Admissions — 7 Days Left",
    category: "competitions",
    image: berkeleyClubImg,
    pattern: "diagonal",
    deadline: { date: "2026-09-20" },
    essential: {
      duration: "Applications close Sep 20, 2026",
      cost: "Not specified",
      participants: "Not specified",
      whoFor: "University students (National University of Mongolia)",
      organizer: "Berkeley Club (МУИС)",
    },
    description: `Шинэ хичээлийн жилээ өөртөө шинэ боломж нээж эхлүүлээрэй
• Илтгэх урлаг
• Парламентын болон шүүхийн мэтгэлцээн
• Академик сургалт
• Халуун дулаан хамт олон
• Өөрийгөө хөгжүүлэх олон боломж

Өөрийгөө сорьж, илтгэх урлаг, мэтгэлцээнээр ур чадвараа хөгжүүлэхийг хүсэж байвал яг одоо бүртгүүлээрэй

Бүртгэл: 2026.09.20 хүртэл
Online бүртгэлийн LINK IN BIO
МУИС-ийн 2 байрны хоёр давхарт элсэлт явагдаж байна.`,
    links: [],
    contactNote:
      "In-person registration is open at MUIS Building 2, 2nd floor. Online registration link is in the Berkeley Club Instagram bio.",
  },
  {
    id: "felt-city-walking-tour-2026-09-20",
    title: "\"Felt City\" Walking Tour",
    category: "events",
    image: feltCityTourImg,
    pattern: "stripe",
    deadline: { date: "2026-09-20", time: "11:00" },
    essential: {
      duration: "2–3 hours",
      cost: "50,000₮ per person",
      participants: "Not specified",
      whoFor: "General public",
      organizer: "\"Гэр өргөө\" ТББ (NGO) — curators A. Darisuren, S. Uurtsaikh",
    },
    description: `"Гэр өргөө" ТББ судалгааны төслийн хүрээнд судлаач, фото зурагчдын хамтаар Германы Мюнхен хотод болсон олон улсын архитектурын үзэсгэлэнд Зөвлөлтийн үед бэлэглэсэн орон сууцны хороолол, бүтээн байгуулалтыг тэнд амьдарч буй гурван үеийн өнцгөөс судалсан юм. Үзэсгэлэнгийн сэдвээр "The Gift: Spaces of Global Socialism and Their Afterlives" ном хэвлэгдсэн.

Улаанбаатар хотод бэлэглэсэн, олон улсын тусламжаар барьсан ямар барилга, байгууламжийг Та мэдэх вэ? "Тусламж", "бэлэг" гэдэг үгсийн цаана ямар утга агуулагддаг талаар Та юу гэж боддог вэ? Нийгэм, эдийн засгийн хөгжлийн явцад бэлэг, тусламжийг үе, үеийнхэн хэрхэн ойлгож, тайлбарладаг вэ?

Куратор: А. Дарьсүрэн, С. Үүрцайх
Цуглах цэг: Барилгачдын талбай
Огноо: 9-р сарын 20-ны Ням гараг
Эхлэх цаг: 11 цаг
Хугацаа: 2-3 цаг
Тайлбар: Монгол хэл дээр
Нэг хүний төлбөр: 50'000`,
    links: [],
    contactNote: "Meeting point: Барилгачдын талбай. Registration form is in the organizer's Instagram bio.",
  },
  {
    id: "ao-mock-trial-volunteers",
    title: "AO Mock Trial — сайн дурын ажилтны бүртгэл",
    category: "volunteering",
    image: aoMockTrialImg,
    pattern: "stripe",
    deadline: { label: "Rolling — register via the form", archiveDate: "2026-11-21" },
    essential: {
      duration: "Not specified",
      cost: "Free",
      participants: "Not specified",
      whoFor: "Students interested in law and court procedure",
      organizer: "AO Academy",
    },
    description: `AO MOCK TRIAL — Сайн дурын ажилтнаар бүртгүүлээрэй!

Хууль, шүүх процесстой ойрхон ажиллах сонирхолтой юу? AO Mock Trial-ийн зохион байгуулалтад нэгдэж, туршлага хуримтлуулаарай.`,
    links: [
      {
        label: "Register",
        href: "https://docs.google.com/forms/d/e/1FAIpQLSeqR38oS6CYaGv3PcnmzcmvDbUh8m4Iw8TSth0CH4N449F3Rw/viewform",
      },
    ],
  },
  {
    id: "recycle-rally-2026",
    title: "Recycle Rally 2026 — хуванцар цуглуулах аян",
    category: "competitions",
    image: recycleRallyImg,
    pattern: "grid",
    deadline: { date: "2026-12-04" },
    essential: {
      duration: "Sep 7 – Dec 4, 2026",
      cost: "Free",
      participants: "School teams",
      whoFor: "All public and private schools in Ulaanbaatar",
      organizer: "Mongolia Without Waste, CFLI/FCIL, TML Plastic, Save",
    },
    description: `RECYCLE RALLY 2026 is here!

UB schools — collect PET-1 plastic bottles and compete for cash prizes + recycling bins

Sep 7 – Dec 4, 2026
Open to all public & private schools in Ulaanbaatar

Нийслэлийн ЕБС-уудыг хуванцар цуглуулах аянд нэгдэхийг урьж байна. ЕБС-ийн сурагчдад байгаль орчныг хамгаалах, хог хаягдлыг эх үүсвэр дээр нь ангилах дадал хэвшүүлэх, хуванцар хог хаягдлын хор хөнөөл болон дахин боловсруулах боломжийн талаар мэдлэг олгох зорилготой аян.

I байр: Сертификат, 2,500,000 төгрөгийн үнийн бүхий шагнал, 850,000 төгрөгийн үнийн бүхий хуванцар ангилах сав.

From Waste to Wonder`,
    links: [{ label: "Full guidelines", href: "https://shorturl.at/6HwAL" }],
  },
  {
    id: "ysc-book-fair-2026-volunteers",
    title: "YSC × Номын баяр 2026 — сайн дурын ажилтны бүртгэл",
    category: "volunteering",
    image: yscBookFairImg,
    pattern: "radial",
    deadline: { label: "Event days: Sep 18–20, 2026", archiveDate: "2026-09-20" },
    essential: {
      duration: "Sep 18, 19, 20 — 10:00–18:00 (full day or shift)",
      cost: "Free",
      participants: "Not specified",
      whoFor: "Punctual youth with good communication skills; prior YSC/YP experience an advantage",
      organizer: "Mongol Ecology Center, Youth Sustainability Corps",
    },
    description: `YSCхНомын баяр 2026

40 дэхь удаагийн номын баярын арга хэмжээнд Монгол Экологи Төвийн асар дээр хөтөлбөрүүдийг танилцуулах, мэдээлэл өгөх, судалгаа авах зэрэг ажилд оролцох сайн дурын залуусыг бүртгэж байна.

Хэнийг сонгох вэ?
9-р сарын 18, 19, 20-ны өдрүүдэд өглөө 10:00-18:00 цаг хүртэл бүтэн эсвэл цагаа тохироод ээлжлээд гарах боломжтой
Цаг сайн баримталдаг, харилцааны соёлтой
YSC хөтөлбөрт оролцож байсан болон YP-ийн ЗБ эсвэл сайн дурын ажилтнаар оролцож байсан бол давуу талтай

Шалгараад амжилттай ажилласан оролцогчдод YSC оноо болон мерч өгөх болно.`,
    links: [],
    contactNote: "Registration link is in the Mongol Ecology Center Instagram bio (@mongolecologycenter).",
  },
  {
    id: "wings-of-hope-online-volunteers",
    title: "Итгэлийн Далавч ТББ — онлайн сайн дурын баг",
    category: "volunteering",
    image: wingsOfHopeImg,
    pattern: "diagonal",
    deadline: { date: "2026-10-01" },
    essential: {
      duration: "Fully online, ongoing",
      cost: "Free",
      participants: "Not specified",
      whoFor: "Youth aged 15+",
      organizer: "Итгэлийн Далавч ТББ (Wings of Hope NGO)",
    },
    description: `Итгэлийн Далавч ТББ-ын сайн дурын багт урьж байна!

Та өөрийн амьдарч буй хороо, дүүрэг, аймаг, сумандаа хүүхдийн эрх хэрхэн зөрчигдөж, боловсролын салбарт ямар тэгш бус байдал үүсэж байгааг анзаардаг уу?

"Итгэлийн Далавч" ТББ нь 15 болон түүнээс дээш насны залуусыг онлайн сайн дурын багийн бүрэлдэхүүндээ урьж байна.

Бид хамтдаа юу хийх вэ?
• Асуудлыг тодорхойлж, дуу хоолой нь болох
• Бодит шийдэл боловсруулах
• Шийдвэр гаргагчдад нөлөөлөх

Танд ямар боломжууд нээгдэх вэ?
Бүрэн онлайн
Хүсэлт хүргүүлэх туршлага
Сертификат
Байгууллагын гишүүнчлэл`,
    links: [{ label: "Register", href: "https://forms.gle/zWrEgEwG2DJPmcgX7" }],
    contactNote: "Contact: itgeliindalavch@gmail.com",
  },
  {
    id: "open-parliament-hackathon-2026",
    title: "Open Parliament Hackathon — бүртгэл",
    category: "competitions",
    image: openParliamentImg,
    pattern: "grid",
    deadline: { date: "2026-09-24", time: "12:00" },
    essential: {
      duration: "24-hour hackathon",
      cost: "Free",
      participants: "Teams of 3 (must include one developer)",
      whoFor: "Youth interested in civic tech and AI",
      organizer: "Монгол Улсын Их Хурлын Тамгын газар, The Asia Foundation, Unread Media",
    },
    description: `"Open Parliament Hackathon" бүртгэл эхэллээ!

Парламентын үйл ажиллагааг иргэдэд илүү нээлттэй, ойлгомжтой, хүртээмжтэй болгох технологийн шийдэл танд байна уу?

Оролцогчид парламентын үйл ажиллагаатай холбоотой бодит асуудлууд дээр ажиллаж, технологи болон хиймэл оюуны боломжийг ашигласан шийдлийг 24 цагийн дотор хөгжүүлнэ.

Баг бүр 3 гишүүнтэй байх бөгөөд нэг гишүүн нь заавал хөгжүүлэгч байх ёстой. Бүртгүүлсэн багуудаас 10 багийг эцсийн шатанд сонгон шалгаруулна.

Санаагаа бодит шийдэл болгоорой.`,
    links: [
      {
        label: "Register",
        href: "https://docs.google.com/forms/d/e/1FAIpQLSdEwQmTIrDjO-s-A7kpsg_0gZlyoc8S4tpVGsrYTk9E3cG4bw/viewform",
      },
    ],
  },
  {
    id: "wcs-mongolia-field-assistant",
    title: "WCS Монгол — Хээрийн судалгаанд туслах ажилтан",
    category: "internships",
    image: wcsFieldAssistantImg,
    pattern: "radial",
    deadline: { date: "2026-09-25", time: "17:00" },
    essential: {
      duration: "2026.10.01 – 2026.10.11",
      cost: "Not specified",
      participants: "1",
      whoFor: "Students/graduates in biology, ecology, or conservation, able to work in field conditions",
      organizer: "Wildlife Conservation Society (WCS) Mongolia",
    },
    description: `НЭЭЛТТЭЙ АЖЛЫН БАЙР: Хээрийн судалгаанд оролцох туслах ажилтан

WCS Монгол Өмнөговь аймагт цоохор ирвэсийн судалгааны ажилд туслах оюутан эсвэл төгсөгчийг урьж байна!

Байршил: Өмнөговь аймаг (Номгон, Баян-Овоо сум)
Ажиллах хугацаа: 2026.10.01 – 2026.10.11

Гүйцэтгэх үүрэг: Автомат камерын шалгалт, батарей/SD карт солих, мэдээлэл хуулах болон хээрийн тэмдэглэл хөтлөх

Тавигдах шаардлага: Биологи, экологи, байгаль хамгааллын чиглэлээр суралцдаг/төгссөн, хээрийн нөхцөлд ажиллах боломжтой

Өөрийн туршлага, CV-гээ "Цоохор ирвэс-Хээрийн туслах ажилтан - Овог нэр" гэсэн гарчигтайгаар илгээнэ үү.`,
    links: [
      { label: "Email application", href: "mailto:procurementmongolia@wcs.org" },
    ],
    contactNote: "Phone: 323719 · mongolia.wcs.org",
  },
  {
    id: "arc-edu-teen-researcher-2026-intake-2",
    title: "ARC EDU — \"Teen Researcher\" мэргэжил сонголтын цогц хөтөлбөр (2 дахь элсэлт)",
    category: "events",
    image: arcEduTeenResearcherImg,
    pattern: "radial",
    deadline: { date: "2026-10-31" },
    essential: {
      duration: "Oct 31 – Nov 15, 2026 (In-person: 10.31–11.07 · Project: 11.09–13 · Graduation: 11.14–15)",
      cost: "2,500,000₮ (includes 10 days of meals, instruction, a trip, and materials)",
      participants: "Not specified",
      whoFor: "10th & 11th grade students (English A2+). Not open to 12th graders or gap-year students.",
      organizer: "ARC EDU боловсролын төв",
    },
    description: `ИРЭЭДҮЙДЭЭ БЭЛЭН ҮҮ?

ARC EDU боловсролын төвөөс 10, 11-р ангийн сурагчдад зориулсан МЭРГЭЖИЛ СОНГОЛТ + ИХ СУРГУУЛИЙН БЭЛТГЭЛ + СУДАЛГААНЫ АЖИЛ гэсэн үндсэн хэсгүүдтэй "Teen Researcher" мэргэжил сонголтын цогц хөтөлбөрийнхөө 2 дахь элсэлтийг зарлаж байна!

Хөтөлбөрийн хүрээнд сурагчид:
4 мэргэжлийн талбарын 12 төслөөс сонгож, тухайн мэргэжлийн менторын удирдлага дор салбартайгаа гүнзгий танилцана.
Салбарын асуудлаар шинжлэх ухааны судалгаа хийж, үр дүн гаргана.
Судалсан асуудалтай холбоотой төсөл хэрэгжүүлж, шийдэл боловсруулна.
Их сургуулийн элсэлтийн цогц сургалтад хамрагдаж, ахлах сургуулийн төлөвлөгөөгөө гаргана (College counseling).
Багаар ажиллах, олны өмнө ярих, бусадтай харилцах, асуудал шийдвэрлэх, өөрийгөө илэрхийлэх чадваруудаа хөгжүүлнэ.
Мэргэжлийн чиг баримжаагаа олж, ирээдүйн сонголтоо зөв хийх боломжтой болно.

Мэргэжлийн 4 чиглэл:
Нийгмийн ухаан: Нийгэм, хүмүүнлэг, социологи, сэтгүүл зүй, олон улс харилцаа, хууль, иргэний нийгэм салбарын 2 төсөл
Санхүү эдийн засаг: Хөрөнгө оруулалт, татвар, эдийн засаг салбарын 2 төсөл
Технологи: Хиймэл оюун, мэдээллийн аюулгүй байдал салбарын 2 төсөл
Байгалийн ШУ ба инженерчлэл: Хими (анагаах), биологи, хүрээлэн буй орчин, физикийн салбарын тус бүр 1 төсөл

(Менторуудын танилцуулга тун удахгүй тавигдана)

Хэрэгжих хугацаа: 2026.10.31-11.15
Танхимын сургалт: 2026.10.31-11.07
Төсөл: 2026.11.09-13
Хөтөлбөрийн төгсөлт: 2026.11.14-15

Байршил: EduPark төв 609 тоот
Хэнд тохиромжтой вэ: Мэргэжлээ сонгосон ч бүрэн итгэлтэй биш байгаа, өөрийгөө олж нээх, хөгжүүлэх сонирхолтой 10, 11-р ангийн сурагчдад. (Англи хэлний А2-с дээш түвшинтэй байх).
12-р анги ба өнжих жил авсан сурагчид хамрагдах боломжгүй болно.
Төлбөр: 2,500,000₮ /Төлбөрт 10 хоногийн өдрийн хоол, оройн цай, сургалт, аялал, ашиглагдах материал багтсан болно/`,
    links: [{ label: "Register", href: "https://forms.gle/qjPCH4cRvMEETDcH7" }],
  },
  {
    id: "mongolian-art-gallery-painting-course",
    title: "Монголын Уран Зургийн Галерей — Уран зургийн сургалт",
    category: "events",
    image: artGalleryPaintingCourseImg,
    pattern: "grid",
    deadline: { label: "Rolling enrollment", archiveDate: "2026-11-21" },
    essential: {
      duration: "Beginner through advanced levels",
      cost: "Not specified",
      participants: "Not specified",
      whoFor: "Anyone interested in learning painting, beginner to advanced",
      organizer: "Монголын Уран Зургийн Галерей",
    },
    description: `Монголын уран зургийн галерейн "УРАН ЗУРГИЙН СУРГАЛТ"-даа элсэлт авч байна.

Суралцах агуулга:
• Хар зураг, өнгө судлал, зохиомж
• Их сургуульд элсэх ур чадварын шалгалтад бэлтгэх
• Мэргэжлийн зураачийн заах хичээлүүд анхан шатнаас ахисан түвшин хүртэл явагдана.

Хаяг: СБД, 8-р хороо, Соёлын төв өргөө, B корпус – Монголын Уран Зургийн Галерей
Холбогдох утас: 11327177, 99598735`,
    links: [],
    contactNote: "Утас: 11327177, 99598735",
  },
  {
    id: "sean-academy-volunteer-english-teacher-2026",
    title: "Sean Academy — Хүүхдүүдэд англи хэл заах сайн дурын ажил",
    category: "volunteering",
    image: seanAcademyVolunteerImg,
    pattern: "grid",
    // No registration deadline was published; the programme runs to Dec 20,
    // so archiveDate retires the listing after that (label-only rule).
    deadline: { label: "Programme starts Oct 10, 2026", archiveDate: "2026-12-20" },
    essential: {
      duration: "Oct 10 – Dec 20, 2026 · 3 times a week, 1.5 hours each",
      cost: "Free (volunteers receive transport allowance)",
      participants: "6 volunteers (±)",
      whoFor: "Intermediate/advanced English speakers. Under-18s may assist as teaching helpers with a signed parental consent form.",
      organizer: "Sean English Academy (Hurteemj)",
    },
    description: `Манай анхны сайн дурын ажил зарлагдлаа!

Sean academy-д хүүхдүүдэд англи хэл заах
Улаанчулуутын хогийн цэгийн ойролцоо
10-р сарын 10 – 12-р сарын 20, долоо хоногт 3 удаа, удаадаа 1.5 цаг
6 хүн авна (+,-)

Сонгинохайрхан дүүргийн хүүхдүүдэд англи хэл заах сайн дурын ажилтан хайж байна. Англи хэлний дунд, ахисан түвшний хүмүүс бүгд тавтай морилно уу.

Сайн дурынханд:
Унааны мөнгө
Recommendation letter
Гадаадад суралцах зөвлөгөө

Утасны дугаараа үнэн зөв оруулаарай, баталгаажсан хүмүүстэй бид утсаар ярина. 18-аас доош насныхан туслах багшаар ажиллаж болох ч эцэг эхийн зөвшөөрлийн хуудас заавал шаардлагатай.

Бүртгүүлэх заавар 2-р зурагт hurteemj.github.io/.mn

#Hurteemj #volunteermongolia #English #songinhairhan`,
    links: [
      { label: "Register", href: "https://hurteemj.github.io/.mn" },
      { label: "Instagram", href: "https://www.instagram.com/sean.english.academy/" },
    ],
  },
  {
    id: "teen-huraldai-2026-applications",
    title: "TEEN ХУРАЛДАЙ 2026 — Байгальд ээлтэй залуусын чуулга уулзалт (өргөдөл нээгдлээ)",
    category: "events",
    image: teenHuraldaiImg,
    pattern: "radial",
    deadline: { date: "2026-10-14", time: "23:45" },
    essential: {
      duration: "Application closes Oct 14, 2026, 23:45 (Ulaanbaatar time)",
      cost: "Free — accommodation, meals and inter-city travel for regional participants are covered",
      participants: "Not specified",
      whoFor: "Students in grades 9–12 from across Mongolia",
      organizer: "Mongolian Ecology Center NGO, with EU co-funding (YSC programme)",
    },
    description: `БАЙГАЛЬД ЭЭЛТЭЙ ЗАЛУУСЫН ИХ ХУРАЛДАЙН ЦАГ ИРЛЭЭ!

Монгол орны дөрвөн зүг, найман зовхист оршин суугаа 9-12-р ангийн сурагчдын анхааралд!

Монгол Экологи Төв НҮТББ-аас Европын Холбооны хамтын санхүүжилтээр хэрэгжүүлдэг "YSC" буюу "Залуучуудын Тогтвортой Хөгжлийн Корпус" хөтөлбөрийн хүрээнд ТАВ дахь жилдээ зохион байгуулж буй "TEEN ХУРАЛДАЙ 2026" Байгальд ээлтэй залуусын чуулга уулзалтын оролцогчдыг сонгон шалгаруулах өргөдөл намрын дунд сард ийнхүү нээгдлээ.

Та био хэсэг дэх холбоосоор нэвтэрч өргөдлөө илгээгээрэй.

⏰ Өргөдөл хүлээн авах холбоос 10 дугаар сарын 14-ны 23:45 цагт хаагдах болно. (Улаанбаатар хотын цагаар)

‼ Өргөдлийг зөвхөн холбоосоор нэвтэрч илгээх ба имэйл хаяг, бусад хэлбэрээр болон хоцорч илгээсэн тохиолдолд хүлээн авахгүйг анхаарна уу.

Хөтөлбөрт арга хэмжээний үеэр байрлах газар, хоол, мөн орон нутгаас оролцох оролцогчдын хот хоорондын тээврийн зардал багтсан болно.

Өргөдлөө илгээж буй байгальд ээлтэй залуу манлайлагч танд амжилт хүсье. Тун удахгүй уулзах өлзийтэй сайхан ерөөлийг өргөн дэвшүүлье.`,
    links: [
      { label: "Apply", href: "https://form.jotform.com/262721959731465" },
    ],
  },
  {
    id: "irim-student-researcher-program-2026",
    title: "13th Annual Student Researcher Program — Independent Research Institute of Mongolia (IRIM)",
    category: "internships",
    image: irimResearcherImg,
    pattern: "grid",
    deadline: { date: "2026-10-20", time: "23:59" },
    essential: {
      duration: "4 weeks: Oct 27 – Nov 20, 2026 · 4–8 hours per week",
      cost: "Free",
      participants: "Not specified",
      whoFor: "Third-year students or above (GPA above 3.0) in social sciences, humanities, natural sciences or business",
      organizer: "Independent Research Institute of Mongolia (IRIM)",
    },
    description: `Applications open for the 13th Annual Student Researcher Program

The Independent Research Institute of Mongolia (IRIM) invites students interested in research and analysis to apply for the 2026 intake of its annual Student Researcher Program.

The program runs for four weeks (27 Oct – 20 Nov).

By participating in the program, you will:
Learn research methodology and how to work with data through a dedicated researcher training program.
Gain foundational knowledge of research methods, the effective use of artificial intelligence, and the research sector.
Strengthen your research and personal skills and receive support in writing research papers.
Explore opportunities to collaborate with IRIM.
Work and learn alongside your peers.
Share research findings on digital transformation.
Gain practical experience through research projects.

Eligibility requirements:
Have an interest in research and analysis.
Have a GPA above 3.0.
Be studying social sciences, humanities, natural sciences, or business.
Be a third-year student or above.
Be able to commit 4–8 hours per week throughout the program.

Application deadline: 20 October 2026 at 23:59. Late applications will not be considered.

For more information about the program, please visit IRIM's website or call 8670-6007.`,
    links: [{ label: "Application form", href: "https://forms.gle/nCvqUsBxW91J5D8b7" }],
    contactNote: "Phone: 8670-6007",
  },
  {
    id: "japan-youth-summit-2027",
    title: "Japan Youth Summit 2027 — Fully funded registration open (Osaka, Japan)",
    category: "scholarships",
    image: japanYouthSummitImg,
    pattern: "radial",
    deadline: { date: "2026-12-20" },
    essential: {
      duration: "May 10–13, 2027 · Osaka, Japan",
      cost: "Fully funded registration available",
      participants: "Not specified",
      whoFor: "Young innovators interested in SDG 4, 8, 9, 11 and 13",
      organizer: "Youth Break the Boundaries (YBB) with Puspresnas",
    },
    description: `YOUR IDEAS DESERVE A GLOBAL STAGE.

What if your next big idea could help shape a better world?

At the Japan Youth Summit 2027, young innovators come together to explore bold ideas, exchange global perspectives, and develop youth-led solutions for a more sustainable future.

And now, the door is OPEN!

FULLY FUNDED REGISTRATION IS AVAILABLE!

Theme: Youth Innovation for a World Without Limits

Turn your passion into purpose with:
SDG 4 — Quality Education
SDG 8 — Decent Work & Economic Growth
SDG 9 — Industry, Innovation & Infrastructure
SDG 11 — Sustainable Cities & Communities
SDG 13 — Climate Action

Osaka, Japan
May 10–13, 2027
Application Deadline: December 20, 2026

Your ideas matter. Your voice matters. And your journey toward global impact can start TODAY.

#JapanYouthSummit2027 #YouthForChange #GlobalLeadership #YouthInnovation #SustainableDevelopment`,
    links: [],
    contactNote: "The original post gives the application link as a QR code on the poster. Check the organizers' Instagram for the link.",
  },
  {
    id: "tosool-hand-drawing-contest-2026",
    title: "“ТӨСӨӨЛ-2026” гар зургийн уралдаан — IMAGINE ART FESTIVAL",
    category: "competitions",
    image: imagineArtImg,
    pattern: "diagonal",
    deadline: { label: "See the programme guidelines for the submission date", archiveDate: "2026-11-21" },
    essential: {
      duration: "Held as part of IMAGINE ART FESTIVAL 2026 at AIC Steppe Arena",
      cost: "Free",
      participants: "Not specified",
      whoFor: "Children aged 15–19 interested in art and drawing",
      organizer: "Gonchigsumlaa Foundation (with UNICEF Mongolia and AIC Steppe Arena)",
    },
    description: `Гончигсумлаа сангаас жил бүр зохион байгуулдаг “ТӨСӨӨЛ” гар зургийн уралдаан эхэллээ!

Ирээдүйд уран бүтээлч болох хүсэл эрмэлзэлтэй, урлаг, уран зурагт сонирхолтой 15-19 настай хүүхдүүдийн дунд зохион байгуулагдаг “ТӨСӨӨЛ-2026” гар зургийн уралдаан 5 дахь жилдээ “IMAGINE ART FESTIVAL”-ын хүрээнд “AIC STEPPE ARENA”-д болох гэж байна.

Уран зургаар өөрсдийгөө илэрхийлж, бүтээлч мэдрэмжээ хөгжүүлэх хүсэлтэй хүүхдүүд та бүхэн хөтөлбөрийн удирдамжтай танилцан бүтээлээ ирүүлээрэй!

#imagineartfestival2026 #gonchigsumlaafoundation #guidingtobrighterfutures #aicsteppearena`,
    links: [{ label: "Instagram", href: "https://www.instagram.com/gonchigsumlaa_foundation/" }],
  },
  {
    id: "youth-changemakers-summit-2026-budapest",
    title: "Youth Changemakers Summit 2026 — Budapest, Hungary (70 scholarship awards)",
    category: "scholarships",
    image: youthChangemakersImg,
    pattern: "stripe",
    deadline: { date: "2026-10-11" },
    essential: {
      duration: "Dec 2–5, 2026 · Budapest, Hungary",
      cost: "30 fully funded and 40 partially funded awards",
      participants: "70 scholarship awards",
      whoFor: "Ages 16–48, all nationalities and academic backgrounds. No IELTS or previous conference experience required.",
      organizer: "thegiic.org",
    },
    description: `YOU’RE ELIGIBLE. NOW MAKE YOUR MOVE.

Applications are open for the Youth Changemakers Summit 2026 in Budapest, Hungary.

70 SCHOLARSHIP AWARDS
30 Fully Funded | 40 Partially Funded

FULLY FUNDED BENEFITS
International Airfare | 4-Star Shared Accommodation | Forum Meals | Official Invitation Letter | Embassy Support | Full Summit Access | Global Networking | Speaking Opportunity | Official Certificate

ELIGIBILITY
Ages 16–48 | All Nationalities | All Academic Backgrounds | Students, Professionals, Entrepreneurs & Changemakers | No IELTS Required | No Previous International Conference Experience Required

02–05 December 2026 | Budapest, Hungary
Deadline: 11 October 2026

#YCS2026 #FullyFunded #YouthOpportunities #InternationalConference #Budapest2026`,
    links: [{ label: "Apply", href: "https://www.thegiic.org" }],
  },
  {
    id: "data-quest-2026",
    title: "DATA QUEST судалгааны уралдаан — 92,000,000₮-ийн шагналын сантай",
    category: "competitions",
    image: dataQuestImg,
    pattern: "grid",
    deadline: { date: "2026-12-10", time: "23:59" },
    essential: {
      duration: "Registration until December 10, 2026, 23:59",
      cost: "Free to enter · 92,000,000₮ prize pool for research funding",
      participants: "Teams (5 teams are selected)",
      whoFor: "Bachelor's and master's students in Mongolia",
      organizer: "DATA QUEST (see Posted.mn for details)",
    },
    description: `DATA QUEST судалгааны уралдааны бүртгэл эхэлсэн байна.

Бакалавр, магистрын түвшний оюутнуудад зориулсан тус уралдаан нь Монголын залуусын амьдралын хэв маяг, боловсрол, хөдөлмөр эрхлэлт, нийгмийн оролцоо зэрэг асуудлыг бодит өгөгдөлд тулгуурлан судлах боломж олгож буйгаараа онцлог юм.

Уралдааны хүрээнд шалгарсан таван баг судалгаагаа хэрэгжүүлэх санхүүжилтээс гадна мэргэжлийн зөвлөгөө, менторын дэмжлэг авах боломжтой.

Бүртгэл: 2026.12.10-ны 23:59 цаг хүртэл

Уралдааны шалгаруулалт, судалгааны шаардлага, санхүүжилтийн нөхцөлийн талаар дэлгэрэнгүйг Posted.mn-ээс уншаарай.`,
    links: [{ label: "Posted.mn", href: "https://posted.mn" }],
    contactNote: "Registration link: search “DATA QUEST | залуу судлаачдад грант олгох төсөл” on Posted.mn.",
  },
  {
    id: "ypg-mentorship-2026-2027",
    title: "YPG менторшип хөтөлбөр 2026–2027 — бүртгэл эхэллээ",
    category: "internships",
    image: ypgMentorshipImg,
    pattern: "radial",
    deadline: { date: "2026-12-14", time: "23:59" },
    essential: {
      duration: "1 year (11th year of the programme, running since 2015)",
      cost: "Free",
      participants: "Not specified",
      whoFor: "Young professionals up to age 30 (born after Jan 1, 1996), living in Ulaanbaatar, with 2+ years of work experience",
      organizer: "Young Professionals' Group (YPG) NGO",
    },
    description: `2015 оноос хойш 11 дэх жилдээ хэрэгжиж буй Залуу мэргэжилтнүүдийн холбоо (YPG)-ны менторшип хөтөлбөр нь 30 хүртэлх насны залуу мэргэжилтнүүдийг салбар бүрийн тэргүүлэгчидтэй холбож, нэг жилийн хугацаанд ментороосоо суралцах, карьер болон манлайллын ур чадвараа хөгжүүлэх боломжийг олгодог.

Тавигдах шаардлага:
✔️ Улаанбаатар хотод оршин суудаг байх
✔️ 30 хүртэлх настай (1996.01.01-нээс хойш төрсөн)
✔️ 2 ба түүнээс дээш жилийн ажлын туршлагатай байх

Өргөдөл хүлээн авах хугацаа: 2026.12.14-ны 23:59 хүртэл

Өргөдөл гаргах заавар:

1. Worki.mn дээр бүртгүүлж, профайлаа үүсгэн YPG менторшип 2026–2027 ажлын зарын мэдээлэлтэй танилцана.

2. Эсээ болон видео танилцуулгаа бэлтгэнэ.
• Эсээ: YPG-ээс өгсөн 3 асуултад хариулж, Google Docs дээр бэлтгэн, Anyone with the link – Viewer тохиргоотойгоор Worki профайлын “Холбоос” хэсэгт Essay нэрээр оруулна.
• Видео: 2 минут хүртэлх видео танилцуулгаа YouTube-д Unlisted тохиргоотой байршуулж, холбоосыг мөн Worki профайлын “Холбоос” хэсэгт нэмнэ.

Эсээний асуултуудыг ажлын зарын “Нэмэлт мэдээлэл” хэсгээс харна уу.

3. Материалаа бүрэн оруулсны дараа ажлын зар руу буцаж “CV илгээх” товчийг дарж өргөдлөө баталгаажуулна.

Google Docs болон YouTube холбоосууд нээлттэй эсэхийг шалгаарай.

Зохион байгуулагч: Залуу Мэргэжилтнүүдийн Холбоо (YPG) ТББ
Ерөнхий ивээн тэтгэгч: MSM Group
Дэмжигч байгууллага: Mongolian Talent Network | Worki`,
    links: [
      { label: "Send CV on Worki", href: "https://worki.mn/job/85011955327651" },
      { label: "YPG Instagram", href: "https://www.instagram.com/globalshapersub/" },
    ],
  },
  {
    id: "erasmus-mundus-ilspsd-2027",
    title: "Erasmus Mundus Joint Master in International Law of Security, Peace and Sustainable Development (ILSPSD) — fully funded, September 2027 intake",
    category: "scholarships",
    image: ilspsdImg,
    pattern: "radial",
    deadline: { date: "2027-01-04" },
    essential: {
      duration: "24 months (two-year joint master's, starts September 2027)",
      cost: "Fully funded: tuition (€24,000) plus a monthly allowance of up to €1,400 for all 24 months",
      participants: "Merit-based selection, all nationalities eligible",
      whoFor: "Graduates in law, international relations or related fields",
      organizer: "Leuphana University of Lüneburg with the ILSPSD consortium (IBEI, Glasgow, ULB, NOVA Lisbon, Tartu)",
    },
    description: `Scholarship applications are open for the September 2027 intake of the two-year Erasmus Mundus Joint Master (EMJM) in International Law of Security, Peace and Sustainable Development (ILSPSD). Deadline: 4 January 2027.

What the scholarship covers: full tuition (€24,000) plus a monthly allowance of up to €1,400 for the full 24 months of the programme — a fully funded master's degree.

How scholarships are awarded: exclusively on merit. The consortium's selection committee assesses academic merit (relevance and level of previous studies), the personal statement, the academic references, and relevant research or professional experience. All nationalities are eligible.

Where you can study: everyone spends the first semester at Leuphana University of Lüneburg and the second at the Institut Barcelona d'Estudis Internacionals (IBEI). Depending on the chosen study track, the second year takes place at the University of Glasgow, Université libre de Bruxelles, Universidade NOVA de Lisboa or the University of Tartu.

Who can apply: graduates in law, international relations or related fields. Check the entry requirements, including the additional requirements of each study track, on the programme website.

Questions? If the website and FAQs do not answer them, write to ILSPSD@leuphana.de.`,
    links: [{ label: "Apply (ILSPSD)", href: "https://lnkd.in/eNPe99Ek" }],
    contactNote: "Contact: ILSPSD@leuphana.de",
  },
  {
    id: "ydn-winter-essay-2026",
    title: "Youth Diplomacy Network — Winter Essay Competition 2026",
    category: "competitions",
    image: ydnEssayImg,
    pattern: "diagonal",
    deadline: { date: "2027-01-01" },
    essential: {
      duration: "Open Dec 5, 2026 – Jan 1, 2027 (deadline 8:00 PM GMT)",
      cost: "Free",
      participants: "Individual essays, 1,000–1,500 words, in English, PDF format",
      whoFor: "Young people aged 15–25, worldwide",
      organizer: "The Youth Diplomacy Network (YDN)",
    },
    description: `Essay question: “To what extent should states prioritize their national interests over their international responsibilities in an increasingly interconnected world?”

Guidelines
• Eligibility: 15–25 years old.
• Word count: 1,000–1,500 words, in English.
• Deadline: 1 January 2027, 8:00 PM GMT.
• File format: PDF (up to 10 MB).
• All external sources must be properly cited.
• Submissions must be original, unpublished work.
• AI-generated essays are not permitted. AI may be used for limited proofreading and language assistance, which must be acknowledged.

Judging & recognition
Essays are evaluated on argumentation, understanding of international relations, research, originality and writing quality. The top three submissions are selected by the YDN judging panel and may be published on the YDN Substack. Certificates go only to the first, second and third-place winners; there are no participation certificates.

By submitting, you agree to evaluation by the YDN judging panel and that selected winning entries may be published on YDN's platforms, subject to your consent.

The submission form (name, school or university, country, age and year of birth, essay file, author declaration) is on the “Events” page of the YDN website.

Contact: info@youthdiplomacynetwork.org`,
    links: [{ label: "YDN website (Events page)", href: "https://youthdiplomacynetwork.org" }],
    contactNote: "Contact: info@youthdiplomacynetwork.org",
  },
  {
    id: "act-youth-ambassador-2027",
    title: "Act To Change — 2027 Youth Ambassador Program (US high-school students)",
    category: "internships",
    image: actAmbassadorImg,
    pattern: "grid",
    deadline: { date: "2026-12-12" },
    essential: {
      duration: "7 months, January – July 2027 (4–8 hours/month)",
      cost: "Free",
      participants: "Cohort of AANHPI youth",
      whoFor: "AANHPI youth in grades 9–12 in the 2026–2027 school year who live in the 50 United States",
      organizer: "Act To Change",
    },
    description: `Apply to join Act To Change's Youth Ambassador Program, a 7-month leadership initiative for AANHPI youth who want to speak out against bullying, uplift their community and drive change.

Eligibility: AANHPI youth currently in grades 9–12 during the 2026–2027 school year who live in the 50 United States. (Not open to students living outside the US.)

Commitment: 6 of 7 virtual meetings, held on the third Saturday of each month, plus independent work — about 4–8 hours a month.

Benefits
• Leadership and social justice training
• Mentorship and skill-building workshops
• A chance to design and pitch an Impact Project in front of AAPI leaders
• A Summer Graduation Showcase with invited guests and possible travel (location TBD)

Deadline: Saturday, December 12 at 11:59 PM ET.

Act To Change wants your own voice: please do not submit AI-generated answers. If responses appear to be fully AI-generated, your application may not be considered.`,
    links: [{ label: "Application form", href: "https://docs.google.com/forms/d/1ebkqh1MarB0Nt69WElihmqSx9VMsZowZ8l2HHKFkGW4/viewform" }],
  },
  {
    id: "mind4youth-marketing-editorial-intern",
    title: "Mind4Youth — Marketing / Editorial Internship (mental health awareness)",
    category: "internships",
    image: mind4youthImg,
    pattern: "dots",
    essential: {
      duration: "Not specified (projects and assignments)",
      cost: "Free to apply · no deadline announced (applications open now)",
      participants: "Not specified",
      whoFor: "High school or university students with a passion for mental health advocacy (no experience needed)",
      organizer: "Mind4Youth",
    },
    description: `Mind4Youth is looking for a passionate Marketing / Editorial Intern. If you love writing, design or social media and want to help spread mental health awareness to youth around the world, this is for you.

To apply, you must:
• Attend a high school or university
• Be able to commit time to projects and assignments
• Have a passion for mental health advocacy (no experience needed)

How to apply: fill out the application at bit.ly/m4yintern. Learn more at mind4youth.com/student-internship.

Results are sent out 2 weeks after you apply. No application deadline was announced, so apply early.`,
    links: [
      { label: "Apply (bit.ly/m4yintern)", href: "https://bit.ly/m4yintern" },
      { label: "Learn more", href: "https://mind4youth.com/student-internship" },
    ],
  },
  {
    id: "mec-winter-internship-2027",
    title: "Монгол Экологи Төв — 2027 оны эхний хөтөлбөр болох Өвлийн дадлага",
    category: "internships",
    image: mecWinterImg,
    pattern: "dots",
    deadline: { date: "2026-12-20", time: "23:00" },
    essential: {
      duration: "4 weeks, starting Jan 4, 2027 (about 10 hours per week)",
      cost: "Free · in-person at the office (remote not possible)",
      participants: "Not specified",
      whoFor: "Students in grades 9–12 with written and spoken English and Mongolian, punctual and able to work in a team",
      organizer: "Mongol Ecology Center, Youth Sustainability Corps (YSC), with EU support",
    },
    description: `2027 ОНЫ ЭХНИЙ ХӨТӨЛБӨР БОЛОХ ӨВЛИЙН ДАДЛАГА ЗАРЛАГДЛАА

Дадлагажигч нь тухайн хугацаанд байгууллагын өдөр тутмын үйл ажиллагаанд дэмжлэг үзүүлж, хэрэгжүүлдэг 4 хөтөлбөрт гар бие оролцож, туслахаас гадна байгаль орчны хамгааллын хүрээнд мэдлэг, туршлагууд хуримтлуулах юм. Өвлийн дадлага 2027 оны 1-р сарын 4-нөөс эхлэнэ.

Тавигдах шаардлага:
• Биечлэн оффис дээр ирж дадлага хийх (зайнаас боломжгүй)
• Англи болон Монгол хэлний бичгийн болон ярианы чадвартай
• Цаг баримтлах, багаар ажиллах чадвартай
• 9-12 дугаар ангийн суралцагч байх
• Дадлага хийх хугацаа: 4 долоо хоног
• 7 хоногт +10 цаг дадлагажих боломжтой байх

Бүртгэлийн хаагдах хугацаа: 2026 оны 12-р сарын 20-ны 23:00 цагт (Улаанбаатар хотын цагаар)

BIO хэсэгт байрлах холбоосоор бүртгэлээ илгээгээрэй.`,
    links: [{ label: "Mongol Ecology Center on Instagram", href: "https://www.instagram.com/mongolecologycenter/" }],
    contactNote: "Registration link is in the Mongol Ecology Center Instagram bio (@mongolecologycenter).",
  },
  {
    id: "oxford-project-competition-2027-mongolia",
    title: "Oxford University Press Mongolia — PROJECT COMPETITION 2027 (Voice for Gender Equality)",
    category: "competitions",
    image: oxfordProjectImg,
    pattern: "grid",
    deadline: { date: "2027-03-05" },
    essential: {
      duration: "Nov 2, 2026 – Mar 27, 2027 (final round Mar 27)",
      cost: "Free",
      participants: "Teams of 4 students (grades 10–12) plus an advising teacher",
      whoFor: "Grade 10–12 students at schools that use Oxford English programmes",
      organizer: "Oxford University Press Mongolia",
    },
    description: `"PROJECT COMPETITION 2027 – MONGOLIA" уралдаан

Oxford University Press Mongolia нь Оксфордын англи хэлний хөтөлбөр хэрэгжүүлдэг сургуулиудын ахлах ангийн 10–12 дугаар ангийн сурагчдад зориулан уралдааныг 6 дахь жилдээ зохион байгуулж байна.

Зорилго: НҮБ-ын "Тогтвортой хөгжил – 2030" хөтөлбөрийн "Жендэрийн эрх тэгш байдал" (SDG 5) зорилтын хүрээнд "Voice for Gender Equality" сэдвээр асуудлыг тодорхойлж, судалгаа хийж, бодит шийдэл боловсруулж, түүнийг танилцуулах.

Оролцогчид: хөтөлбөр хэрэгжүүлэгч сургуулиудын ахлах ангийн 10–12-р ангийн 4 сурагч 1 баг болж, зөвлөх багшийн хамт оролцоно.

Хугацаа:
• 2026.11.02 — Уралдааны чиглүүлэг танилцуулна
• 2027.03.05 — Багийн төслийн материал илгээх
• 2027.03.27 — Эцсийн шалгаруулалт, ялагчдыг тодруулна

Үе шат:
1. Чиглүүлэг танилцуулах — оролцогч сурагч, зөвлөх багш нарт цахимаар чиглүүлэг, танилцуулга хийнэ.
2. Төслийн бэлтгэл, хэрэгжилт — төслийн зорилго, хамрах хүрээг тодорхойлох; үйл ажиллагааг төлөвлөх, хуваарь гаргах; төслөө хэрэгжүүлэх; үр дүнг үнэлэх; тайлан боловсруулах.
3. Тайлан, илтгэл — сургууль тус бүр 1 шилдэг багаа шалгаруулж төслийн явцын тайланг 2027 оны 3-р сарын 5-ны дотор Oxford University Press Mongolia-д илгээнэ. Эцсийн шалгаруулалт 3-р сарын 27-нд болно. Шалгарсан багууд илтгэлээ info@uiie.edu.mn хаягаар илгээнэ. Баг 5–7 минутын илтгэл тавих ба багийн гишүүн бүр оролцоно. Шилдэг гурван баг шалгарна.

Шагнал: 1-3-р байр — сурах бичгийн багц, сертификат болон гарын бэлэг. Зөвлөх багшид Oxford толь бичиг, сертификат.

Холбоо барих: info@uiie.edu.mn · утас 75776375 · Орчлон Комплекс оффис барилга, 307 тоот, 3 давхар, Баянзүрх дүүрэг, Улаанбаатар.`,
    links: [],
    contactNote: "Contact: info@uiie.edu.mn · 75776375. Teams enter through their school's Oxford programme coordinator.",
  },
  {
    id: "learning-planet-youth-design-challenge-2026-2027",
    title: "Learning Planet Youth Design Challenge 2026–2027 — олон улсын хөтөлбөр",
    category: "events",
    image: lpydcImg,
    pattern: "radial",
    deadline: { date: "2027-01-07" },
    essential: {
      duration: "2026–2027 programme year",
      cost: "Free to apply · selected participants can receive up to $1,000 in project funding",
      participants: "Not specified",
      whoFor: "Young people aged 15–26 running real projects on peace and democracy, mental health, or environment and climate change",
      organizer: "Learning Planet Institute (UN University research centre partner); post translated by the UN Association of Mongolia",
    },
    description: `“LEARNING PLANET YOUTH DESIGN CHALLENGE” ОЛОН УЛСЫН ХӨТӨЛБӨР ӨРГӨДӨЛ АВЧ БАЙНА

Нийгэмд эерэг өөрчлөлт авчрах төслийн санаагаа бодит болгож, дараагийн шатанд гаргахад бэлэн үү?

“Learning Planet Youth Design Challenge” хөтөлбөрийн 2026-2027 оны элсэлт явагдаж байна. Энэхүү хөтөлбөрийг НҮБ-ын Их сургуулийн судалгааны төвийн үүрэг гүйцэтгэгч “Learning Planet Institute”-ээс санаачлан хэрэгжүүлж буй юм.

Хэрэв та 15-26 настай, Энх тайван ба ардчилал, Сэтгэцийн эрүүл мэнд, Байгаль орчин ба уур амьсгалын өөрчлөлт гэсэн чиглэлээр бодит үйл ажиллагаа, санаачилга хэрэгжүүлдэг бол энэхүү хөтөлбөрт шалгарснаар танд дараах боломжууд нээгдэнэ:
• Нийгмийн энтрепренершипийн практик сургалтад хамрагдах
• Олон улсын салбарын тэргүүлэх мэргэжилтнүүдээс менторшип, зөвлөгөө авах
• Дэлхийн 100 гаруй орны нийгмийн өөрчлөлтийг манлайлагч залуустай туршлага, мэдлэгээ солилцох
• Хэрэгжүүлж буй төсөл, хөтөлбөрөө олон улсад таниулж, хүлээн зөвшөөрүүлэх
• Хөтөлбөрт шалгарсан оролцогчид 1,000 ам.доллар хүртэлх төслийн санхүүжилт авах боломжтой

Өргөдлийг 2027 оны 01 сарын 07-ныг хүртэл хүлээн авна.

Жич: Тус хөтөлбөрийн зарыг НҮБ-ын Нийгэмлэг орчуулан хүргэж байгаа болно.`,
    links: [{ label: "Programme page and application", href: "https://www.learningplanetinstitute.org/en/programs/lp-ydc/" }],
  },
  {
    id: "rise-erdenet-ambassador-2026",
    title: "RISE Erdenet — Ambassador шинэ элсэлт (ХААН Банк × ЦойлогсоZ)",
    category: "internships",
    image: riseErdenetImg,
    pattern: "dots",
    essential: {
      duration: "Not specified",
      cost: "Free · no deadline announced (applications open now)",
      participants: "Ambassador team",
      whoFor: "Active, creative, leadership-minded students and youth in Erdenet city",
      organizer: "RISE student development programme — ХААН Банк with the ЦойлогсоZ community",
    },
    description: `RISE ERDENET | AMBASSADOR ШИНЭ ЭЛСЭЛТ

Эрдэнэт хотын идэвхтэй, бүтээлч, манлайлагч залуусыг RISE Ambassador багт урьж байна!

ХААН Банк болон ЦойлогсоZ коммьюнитигийн хамтран хэрэгжүүлж буй RISE оюутны хөгжлийн хөтөлбөр нь Эрдэнэт хотын оюутан залуусыг хөгжлийн шинэ боломж, үнэ цэнтэй хүрээлэл, хэрэгцээт ур чадвартай холбох зорилгоор Ambassador багийнхаа шинэ элсэлтийг зарлаж байна.

RISE Ambassador болсноор:
• Өөр өөр мэргэжлийн оюутнуудтай танилцаж, хүрээллээ тэлнэ.
• Багаар ажиллах, манлайлах, харилцааны ур чадвараа хөгжүүлнэ.
• Оюутнуудад тулгамдаж буй асуудлыг тодорхойлж, шийдэл санаачлан хэрэгжүүлнэ.
• Эвент, төсөл, хөтөлбөрүүдийг хамтран зохион байгуулна.
• Үе тэнгийн залуустаа эерэгээр нөлөөлж, бодит өөрчлөлтийг бүтээнэ.

Бид зөвхөн идэвхтэй оролцогчдыг бус, асуудлыг олж хардаг, шийдэл санаачилдаг, хамтдаа хэрэгжүүлдэг залуусын нэгдлийг бий болгохыг зорьж байна.

Бүртгүүлэх холбоос: Bio хэсэгт байгаа.`,
    links: [{ label: "Registration form", href: "https://forms.gle/kf6SMqgHQdjjXEcE8" }],
  },
  {
    id: "taiwan-icdf-scholarship-2027-mongolia",
    title: "2027 TaiwanICDF Scholarship — Mongolian students (master's and doctoral)",
    category: "scholarships",
    image: taiwanIcdfImg,
    pattern: "grid",
    deadline: { date: "2027-03-15" },
    essential: {
      duration: "Master's and doctoral programmes (length varies by programme)",
      cost: "Scholarship · coverage details not given in the announcement",
      participants: "21 participating universities",
      whoFor: "Outstanding students from Mongolia applying for English-taught master's or doctoral programmes in Taiwan",
      organizer: "TaiwanICDF, announced by Taiwan in Mongolia",
    },
    description: `2027 TaiwanICDF Scholarship for Mongolian students

2027 TaiwanICDF Scholarship now open for applications; outstanding students from Mongolia are welcome to apply.

Online applications for the 2027 TaiwanICDF Scholarship are open from December 1, 2026, to March 15, 2027. A total of 21 universities are participating, offering master's and doctoral programs, all taught in English.

Applicants must register on the TaiwanICDF website by March 15, 2027. In the meantime, they should apply to eligible universities and degree programs on their own.

Монгол орчуулга:
2027 оны TaiwanICDF-ийн тэтгэлэгт хөтөлбөр Монгол оюутнуудад зориулан өргөдөл хүлээн авч байна. Монгол Улсын шилдэг оюутнуудыг өргөдөл илгээхийг урьж байна.

2027 оны TaiwanICDF-ийн тэтгэлгийн онлайн өргөдлийг 2026 оны 12-р сарын 1-ээс 2027 оны 3-р сарын 15-ныг хүртэл хүлээн авна. Нийт 21 их сургууль хамрагдах бөгөөд бүгд англи хэлээр заадаг магистр, докторын хөтөлбөрүүдийг санал болгож байна.

Өргөдөл гаргагчид 2027 оны 3-р сарын 15-ны дотор TaiwanICDF-ийн вэбсайт дээр бүртгүүлэх ёстой. Үүний зэрэгцээ тэтгэлэгт хамрагдах боломжтой их сургууль болон зэргийн хөтөлбөрүүдэд өөрсдөө бие даан өргөдөл гаргах шаардлагатай.

Эх сурвалж: Taiwan in Mongolia (ROC Taiwan Mongolia office)`,
    links: [
      { label: "Taiwan in Mongolia (ROC Taiwan Mongolia office) announcements", href: "https://www.roc-taiwan.org/mn/cat/70.html" },
      { label: "TaiwanICDF official website", href: "https://www.icdf.org.tw" },
    ],
    contactNote: "Register on the TaiwanICDF website by March 15, 2027 and apply to the participating universities separately.",
  },
  {
    id: "lot-2027-staff-applications",
    title: "Leaders of Tomorrow (LOT) 2027 — Staff & Volunteer Applications",
    category: "volunteering",
    image: lotStaffImg,
    pattern: "dots",
    deadline: { date: "2027-01-31" },
    essential: {
      duration: "LOT 2027 exchange programme season",
      cost: "Not specified in the announcement",
      participants: "Not specified",
      whoFor: "Motivated, creative and dependable people with strengths in teaching, design, writing or organization",
      organizer: "Leaders of Tomorrow (LOT)",
    },
    description: `LOT 2027 staff applications are officially OPEN!

We are looking for motivated, creative, and dependable people to help deliver an exchange experience that brings young people together from around the world. Whether your strengths lie in teaching, design, writing, or organization, there is a place for you on our team.

Open positions:
• Administrative Assistant
• Admissions Associate
• Bridge Fellow
• Copywriter
• English Language Instructor
• Graphic Designer
• Program Assistant
• Program Facilitator
• Program Interviewer
• Program Reviewer
• Social Media Coordinator
• STEAM Trainer

Build meaningful connections. Grow your skills. Make a real difference in the lives of young people around the world.

Deadline: January 31, 2027

Монгол товчлол: Leaders of Tomorrow (LOT) 2027 оны хөтөлбөрийн ажилтан, сайн дурынхныг урьж байна. Багш, дизайн, зохиол бичвэр, зохион байгуулалтын чиглэлээр 12 албан тушаал нээлттэй. Өргөдлийн эцсийн хугацаа: 2027 оны 1-р сарын 31.`,
    links: [{ label: "Apply for a staff position", href: "https://bridges.lotep.org/admissions/staff/positions/" }],
  },
  {
    id: "mit-dlab-youth-co-design-summit-2027",
    title: "MIT D-Lab Youth Co-Design Summit — Ulaanbaatar Living Lab",
    category: "events",
    image: mitDlabImg,
    pattern: "radial",
    deadline: { date: "2026-12-28" },
    essential: {
      duration: "5 days, January 11–15, 2027",
      cost: "Not specified in the announcement",
      participants: "Not specified",
      whoFor: "Mongolian students and young people interested in air pollution, energy and urban planning",
      organizer: "MIT D-Lab with Ulaanbaatar Living Lab (Impact Lab venue)",
    },
    description: `Massachusetts-ийн Технологийн Институт (MIT)-ийн D-Lab Монголын оюутан залууст зориулсан Youth Co-Design Summit хөтөлбөрт оролцогчдыг урьж байна!

Та таван өдрийн турш MIT болон Wellesley коллежийн оюутнуудтай хамтран Улаанбаатар хотын агаарын бохирдол, эрчим хүч, хот төлөвлөлтийн тулгамдсан асуудлыг шийдэх, олон нийтэд тулгуурласан шийдлийг боловсруулна.

Хөтөлбөрийн хүрээнд та:
• MIT D-Lab-ын Design Cycle аргачлалаар асуудлыг тодорхойлж, системээр сэтгэж сурна
• Багаараа санаа гаргаж, түүнийгээ туршина
• Эрчим хүчний тэгш, тэсвэртэй байдлын талаарх ойлголтоо гүнзгийрүүлнэ

Хугацаа: 2027 оны 1-р сарын 11–15
Хаяг: Impact Lab
Бүртгүүлэх эцсийн хугацаа: 12-р сарын 28 (Даваа) дуустал

Бүртгэл: ublivinglab.com хаягаар орон өргөдлөө илгээгээрэй.

Visuals by @yesuqn`,
    links: [{ label: "Ulaanbaatar Living Lab (apply here)", href: "https://ublivinglab.com" }],
  },
  {
    id: "oyu-tolgoi-mining-innovation-hackathon-2027",
    title: "Oyu Tolgoi × Startup Mongolia — Mining Innovation Hackathon (45 million ₮ prize pool)",
    category: "competitions",
    image: oyuHackathonImg,
    pattern: "grid",
    deadline: { date: "2027-01-08" },
    essential: {
      duration: "3 days, January 22–24, 2027, Ulaanbaatar",
      cost: "Free to apply · prize pool 45,000,000₮",
      participants: "Individuals, teams of 3–5, or startups; 30 ideas shortlisted, 15 go on to build prototypes",
      whoFor: "Anyone aged 18+, any profession: individuals, teams and startups with ideas for mining operations",
      organizer: "Oyu Tolgoi with Startup Mongolia NGO",
    },
    description: `“ОЮУ ТОЛГОЙ" КОМПАНИ, СТАРТАП МОНГОЛ ТББ ХАМТРАН “MINING INNOVATION. HACKATHON” АРГА ХЭМЖЭЭГ ЗОХИОН БАЙГУУЛНА

Бүртгэл 2026 оны 12-р сарын 21-ээс 2027 оны 1-р сарын 8 хүртэл явагдана. Шагналын сан 45 сая төгрөг.

“Оюу толгой” компанийн санаачилгаар уул уурхайн салбарын бодит сорилт, хэрэгцээнд шийдэл олох, инновац бүтээх зорилготой Mining Innovation. Hackathon арга хэмжээг “Стартап монгол” ТББ-тай хамтран 2027 оны 1 дүгээр сарын 22-24-ний өдрүүдэд Улаанбаатар хотод зохион байгуулна. Өргөдлийг 2027 оны 1 дүгээр сарын 8-ны өдрийг дуустал цахимаар хүлээн авна.

Гурван өдрийн турш Оюу толгойн ажилтнуудтай нэг дор цуглаж, уурхайн үйлдвэрлэл, үйл ажиллагааг илүү аюулгүй, бүтээмжтэй, тогтвортой болгох шинэлэг санаа боловсруулж, хэрэгжихүйц туршилтын загвар (prototype) хөгжүүлнэ. Шийдэл заавал технологийн байх шаардлагагүй, үйл ажиллагаа, үйлдвэрлэлийн шийдэл байж болно.

Шалгаруулалт: ирүүлсэн өргөдлөөс 30 санааг шигшиж хакатонд оролцуулна. Эхний өдөр (1-р сарын 22) 15 санааг сонгож, баг бүрдэж прототип боловсруулна. Сүүлийн өдөр 15 баг шүүгчдийн өмнө шийдлээ танилцуулж, шилдэг 3 багийг шалгаруулна.

Хэн оролцож болох вэ?
• Хувь хүн: 18-аас дээш насны ямар ч мэргэжилтэй хүмүүс
• Баг: 3-5 хүний бүрэлдэхүүнтэй
• Стартап: Жижиг, дунд үйлдвэр, үйлчилгээг дэмжих тухай хуулийн 5 дугаар зүйлд заасан ангилалд хамаарах хуулийн этгээд

Хэрхэн бүртгүүлэх вэ? Цахим маягт бөглөж, шийдэл санаагаа нэг минутад багтаан танилцуулсан pitch видеогоо хавсаргана. Нэг өргөдөл гаргагч нэг санаа ирүүлнэ.

Шагнал (нийт 45 сая төгрөг): 1-р байр 20 сая, 2-р байр 15 сая, 3-р байр 10 сая төгрөг. Оролцогчид Оюу толгойн мэргэжилтнүүд, бизнес, технологийн mentor-уудаас зөвлөгөө авах, уул уурхайн инновацын хүрээлэлд өөрсдийгөө таниулах боломжтой.`,
    links: [{ label: "Register (Startup Mongolia)", href: "https://startupmongol.com/events/mining-innovation-hackathon" }],
  },
  {
    id: "worldwide-readers-volunteers-2027",
    title: "The Worldwide Readers Book Club — 2027 Volunteer (Сайн дурын ажилтан) Recruitment",
    category: "volunteering",
    image: readersImg,
    pattern: "dots",
    essential: {
      duration: "One Saturday a month, 4 hours (13:30–17:30)",
      cost: "Free · phone and transport costs are covered",
      participants: "Not specified",
      whoFor: "Ages 16+, respecting Mongolian traditions, aspiring global citizens; Mongolian script (reading level) and English B1 or above",
      organizer: "The Worldwide Readers Book Club",
    },
    description: `2027 ОНЫ “САЙН ДУРЫН АЖИЛТАН”-Ы ЭЛСЭЛТ ЗАРЛАГДЛАА

Тавигдах шаардлага:
• 16-с дээш настай
• Монгол ёс заншилаа дээдэлдэг
• Дэлхийн иргэн болохыг эрмэлзэгч

Хэлний мэдлэг:
• Монгол бичиг (унших хэмжээнд)
• Англи хэл (B1 дээш)
• Бусад гадаад хэлний аль нэгийг эзэмшсэн байвал давуу тал болно (Хятад, Орос, Герман, Япон, Солонгос, Франц)

Байршил:
• Улаанбаатар хот
• 21 аймаг
• Дэлхийн нийслэл хотууд

Манай багт нэгдсэнээр:
• Сертификат
• Утас, унааны зардал
• Мэргэжил сонгох зөвлөгөө
• Тэтгэлэг авах зөвлөгөө
• Сард нэг удаа Бямба гарагт 4 цаг зарцуулна (13:30 - 17:30)
• Тусгай уулзалт, дотоод арга хэмжээ
• Спонсорын бэлэг
• Хөгжилдөнгөө суралцах боломж
• Сургалтын тэтгэлэг (ТББ-ын журмын дагуу)

Хэрхэн өргөдөл өгөх вэ: танилцуулгаа мэйлээр илгээнэ үү: theworldwidereaders@gmail.com`,
    links: [{ label: "The Worldwide Readers on Instagram", href: "https://www.instagram.com/theworldwidereaders/" }],
    contactNote: "No deadline was announced. Send your introduction to theworldwidereaders@gmail.com.",
  },
  {
    id: "heritage-high-school-internship-2027",
    title: "Ахлах ангийн дадлагын хөтөлбөр — Мэдье. Ойлгоё. Өвлөе. (history, culture and heritage)",
    category: "internships",
    image: heritageInternImg,
    pattern: "grid",
    deadline: { date: "2026-12-30", time: "23:59" },
    essential: {
      duration: "4 weeks, January 2–30, 2027 (6+ hours a week, 24–40 hours in total)",
      cost: "250,000₮ programme fee, paid only if you are selected",
      participants: "10 students",
      whoFor: "Grade 10–11 students interested in history, culture and heritage",
      organizer: "Partners on the poster: Natural History Museum of Mongolia, Ulaanbaatar City Museum, National Library of Mongolia, Steppe Futurism, Mongolian Art Gallery",
    },
    description: `Мэдье. Ойлгоё. Өвлөе.

Бид 10–11-р ангийн сурагчдадаа зориулан 4 долоо хоногийн дадлагын хөтөлбөр зарлаж байна.

Хөтөлбөрийн хугацаанд сурагчид түүх, соёл, өвийн чиглэлийн байгууллагад долоо хоногт багадаа 6 цаг, дадлагын хугацаанд нийт 24–40 цаг дадлагажиж, цуглуулсан мэдлэг, туршлага, сэтгэгдэл дээрээ тулгуурлан тухайн байгууллагад хэрэгжүүлж болох санал боловсруулан танилцуулна.

• Бүртгэлийн хугацаа: 2026 оны 12-р сарын 30-ны 23:59 хүртэл (холбоосыг bio дээр байршуулсан)
• Хөтөлбөрийн хугацаа: 2027 оны 1-р сарын 2–30
• Суудлын тоо: 10 сурагч
• Хөтөлбөрийн хураамж: 250,000₮ (зөвхөн шалгарсан тохиолдолд суудлаа баталгаажуулж төлнө)
• Төлбөрт багтах зүйлс: ОЙ өвийн өртөөн сургалт, мэргэжил сонголт / их дээд сургуулийн элсэлтийн ганцаарчилсан зөвлөгөө, явцын уулзалт, нээлт болон хаалтын үйл ажиллагаа (тус бүр 1 удаа).`,
    links: [],
    contactNote: "The registration link is in the organizer's Instagram bio (it was not included in the post text).",
  },
  {
    id: "the-earth-prize-2027",
    title: "The Earth Prize 2027 — Global Sustainability Competition (US$100,000+ in prizes)",
    category: "competitions",
    image: earthPrizeImg,
    pattern: "radial",
    deadline: { date: "2027-01-10" },
    essential: {
      duration: "Register by Jan 10, 2027; project submissions by Jan 31, 2027",
      cost: "Free to register · US$100,000+ in prizes",
      participants: "Individuals or teams of up to 5 students",
      whoFor: "Students aged 13–19 anywhere in the world, in secondary education",
      organizer: "The Earth Prize (The Earth Foundation, Geneva)",
    },
    description: `The Earth Prize is a flagship global sustainability competition for young people aged 13–19. You develop a real project tackling an environmental challenge, and the best projects win funding and global recognition.

• Students aged 13–19
• Open worldwide
• US$100,000+ in prizes
• Register by 10 January 2027
• The 2027 submission portal is now open

According to the official site, project submissions are due by 31 January 2027, selected Scholar teams are matched with mentors, and regional winners receive US$10,000 to implement their project.

Монгол товчлол: The Earth Prize бол 13–19 настай сурагчдад зориулсан дэлхийн хэмжээний тогтвортой байдлын уралдаан. Байгаль орчны бодит асуудлыг шийдэх төсөл боловсруулж, шилдэг төслүүд санхүүжилт болон олон улсын хүлээн зөвшөөрөлт авна. Бүртгүүлэх эцсийн хугацаа: 2027 оны 1-р сарын 10.`,
    links: [{ label: "The Earth Prize 2027 (official site)", href: "https://www.theearthprize.org/2027" }],
  },
  {
    id: "notre-dame-leadership-seminars",
    title: "Notre Dame Leadership Seminars — 10-day, fully funded programme",
    category: "events",
    image: notreDameImg,
    pattern: "grid",
    essential: {
      duration: "10 days on the University of Notre Dame campus",
      cost: "Tuition, housing and meals are paid by the University",
      participants: "About 150 students admitted each year",
      whoFor: "Academically talented students who show impressive leadership in their communities",
      organizer: "University of Notre Dame",
    },
    description: `Leadership Seminars is a competitive, 10-day program on Notre Dame's campus for academically talented students who show impressive leadership within their communities. Approximately 150 students are admitted to Leadership Seminars each year, and students could be eligible to receive one transferable college credit upon completion of the program.

Tuition, housing, and meals for students admitted to Leadership Seminars will be paid for by the University.

Applications are live.

Монгол товчлол: Notre Dame их сургуулийн 10 хоногийн Leadership Seminars хөтөлбөр нь олон нийтдээ манлайлал харуулдаг, сурлагын өндөр амжилттай сурагчдад зориулагдсан. Жил бүр ойролцоогоор 150 сурагч элсэх ба сургалтын төлбөр, байр, хоолыг их сургууль хариуцна. Хөтөлбөр дуусгасан сурагч нэг шилжүүлж болох коллежийн кредит авах боломжтой. Өргөдөл одоо нээлттэй.`,
    links: [{ label: "Apply (Notre Dame enrollment portal)", href: "https://enrollment.nd.edu/portal/appstart" }],
    contactNote: "The announcement did not state a deadline, travel costs, grade level or dates; check the application portal for them.",
  },
  {
    id: "yris-essay-prize-2027",
    title: "Yale Review of International Studies (YRIS) Essay Prize 2027",
    category: "competitions",
    image: yrisImg,
    pattern: "grid",
    deadline: { date: "2027-01-31" },
    essential: {
      duration: "Essays due Jan 31, 2027 · live virtual award ceremony Feb 21, 2027",
      cost: "Free to enter · Gold winner receives up to $3,990 in cash and scholarship combined",
      participants: "Individual essays of 1,000 to 1,500 words",
      whoFor: "High school students worldwide",
      organizer: "Yale Review of International Studies (YRIS), with Lumiere Education",
    },
    description: `The Yale Review of International Studies Essay Prize invites students to take a side on the questions shaping international affairs: live disputes that policymakers are arguing over right now. Winning essays are published by YRIS, reaching an audience that already follows these debates closely.

This edition adds four prompts, scholarships, and a live award ceremony. Judges reward a clear position, defended with evidence, and tested against the strongest objection a careful reader could raise.

Winners are selected by YRIS's undergraduate editors at Yale, against a published rubric, in a double-blind review process.

The top three essays (Gold, Silver, Bronze) win cash, a scholarship, and guaranteed publication in YRIS. The Gold winner receives up to $3,990 in cash and scholarship combined.

Free to enter, open to high school students worldwide, up to 1,500 words, essays due January 31, 2027. Winners are honored at a live virtual ceremony on February 21, 2027.

(The early-bird bonus of an extra $100 on any scholarship for submitting by December 27, 2026 has ended.)

Монгол товчлол: Йелийн их сургуулийн YRIS сэтгүүлийн олон улсын харилцааны эссэ уралдаан. Дунд сургуулийн сурагчид дэлхий даяар үнэ төлбөргүй оролцох боломжтой, эссэ 1,000–1,500 үгтэй, эцсийн хугацаа 2027 оны 1-р сарын 31. Шилдэг 3 эссэ (Алт, Мөнгө, Хүрэл) бэлэн мөнгө, тэтгэлэг авч YRIS сэтгүүлд хэвлэгдэнэ. Алтан шагнал хүртэгч бэлэн мөнгө болон тэтгэлэг хамтдаа 3,990 ам.доллар хүртэл авна.`,
    links: [{ label: "Register for free (Yale Essay Prize)", href: "https://yale.highschoolessaycomp.org/register" }],
  },
  {
    id: "yale-ep-global-ambassador-program",
    title: "Yale EP Global Ambassador Program (Regional / National Ambassador, Global Growth Fellow)",
    category: "internships",
    image: yaleAmbassadorImg,
    pattern: "dots",
    essential: {
      duration: "Not specified",
      cost: "Free to apply · ambassadors earn certificates, recognition and monetary awards",
      participants: "A small international cohort",
      whoFor: "Ambitious high school students; selective, every application is reviewed individually",
      organizer: "Yale Essay Prize, hosted with the Yale Review of International Studies",
    },
    description: `The Yale EP Global Ambassador Program is a selective role for ambitious high school students, run with the Yale Essay Prize, hosted with the Yale Review of International Studies, Yale's undergraduate global affairs journal.

Join a small international cohort of student leaders as a Regional Ambassador, National Ambassador, or Global Growth Fellow. Ambassadors earn certificates, recognition, and monetary awards, get featured on the website and Instagram, and gain leadership experience to highlight on their college applications.

Every application is reviewed individually, and not everyone is selected.

Монгол товчлол: Yale Essay Prize-ийн дэргэдэх Дэлхийн элчин сайдын хөтөлбөр нь сурлагаа дээшлүүлэхийг хүсэгч ахлах ангийн сурагчдад зориулсан сонгон шалгаруулалттай үүрэг юм. Бүс нутгийн элчин, үндэсний элчин эсвэл Global Growth Fellow болж, гэрчилгээ, хүлээн зөвшөөрөлт, мөнгөн шагнал авч, манлайллын туршлага хуримтлуулна. Өргөдөл бүрийг тус тусад нь хянах бөгөөд бүгд сонгогдохгүй.`,
    links: [{ label: "Apply (Yale EP ambassadors)", href: "https://highschoolessaycomp.org/ambassadors" }],
    contactNote: "No deadline was announced.",
  },
];
