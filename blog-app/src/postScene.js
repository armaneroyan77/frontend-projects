// Words for every scene, in English, Armenian, Armenian in Latin letters and Russian.
// A word also matches its longer forms: "hik" finds "hiking".
// Words of up to 3 letters, and words ending with $, must match exactly.
// When two scenes match equally, the one that is higher in the list wins.
const scenes = {
  code: 'react javascript$ typescript js css html code coding program develop software website frontend backend routing python computer կոդ ծրագրավոր համակարգիչ cragravor hamakargich код программ компьютер',
  space: 'space cosmos rocket planet moon$ galaxy astronaut universe mars$ տիեզերք հրթիռ լուսին մոլորակ tiezerq hrtir lusin космос ракет луна',
  plane: 'plane plain$ airplane aeroplane airport flight flying$ pilot ինքնաթիռ թռիչք օդանավ inqnatir trichq odanav самолет самолёт полет',
  car: 'car cars drive driving driver road$ bmw mercedes taxi motor մեքենա ավտոմեքենա ճանապարհ meqena mekena avto машин авто$',
  music: 'music song singer singing guitar piano concert band$ dance dancing երաժշտ երգ երգեր երգիչ պար համերգ erajsht yerg erg erger hamerg музык песн концерт',
  sport: 'sport football soccer basketball tennis$ gym fitness training workout match$ goal messi ronaldo սպորտ ֆուտբոլ մարզ խաղադաշտ futbol marzvel marzum спорт футбол',
  game: 'game gaming gamer playstation xbox minecraft dota fortnite chess խաղ խաղեր խաղալ xax xaxer xaxal игра$ игры$',
  food: 'food eat eating pizza burger cook$ cooking recipe breakfast lunch dinner restaurant coffee cake$ bread khorovats ուտել ուտելիք խոհանոց խորոված հաց սուրճ xorovac utel utelu hac surch еда рецепт кофе',
  santa: 'santa christmas xmas$ claus$ clause$ snowman reindeer newyear պապ$ պապի$ պապիկ կաղանդ ամանոր papi$ papik kaghand kaxand amanor мороз$ новогод рождеств',
  party: 'birthday party celebrat holiday gift present$ wedding ծնունդ տոն նվեր խնջույք cnund nver праздник рожден подар',
  animal: 'cat cats dog dogs animal pet pets wolf wolves parrot bird$ birds$ horse lion$ lions$ tiger puppy kitten bear$ bears$ zoo կատու շուն կենդանի գայլ թութակ katu shun kendani gayl кот собак животн волк',
  love: 'love loving heart romantic valentine girlfriend boyfriend family mother$ mom սեր սիրում սիրտ ընտանիք մայր ser sirum sirt yntaniq любовь люблю сердц семь',
  money: 'money dollar rich$ bitcoin crypto business salary price bank$ banks$ փող գումար բիզնես աշխատավարձ pox gumar biznes деньги бизнес',
  movie: 'movie film$ films$ cinema netflix series$ actor youtube video կինո ֆիլմ սերիալ kino$ serial$ фильм кино$',
  study: 'book books read$ reading school university exam lesson homework study studying student teacher learn գիրք դպրոց համալսարան դաս դասեր քննություն սովոր girq dproc hamalsaran das daser qnnutyun sovor книг школ урок учеб',
  star: 'famous celebrity star$ stars$ winner champion best$ legend king$ success հայտնի աստղ լավագույն հաղթ haytni astx lavaguyn haxt извест звезд лучш',
  idea: 'idea$ ideas$ know knows knowledge everything think thinking smart brain mind$ genius philosophy invent գիտեմ միտք խելացի գաղափար gitem mitq xelaci gaxapar знаю идея$ мысл',
  rain: 'rain rainy weather storm autumn winter snow$ snowy cold$ sad sadness lonely անձրև եղանակ ձմեռ աշուն ձյուն տխուր andzrev yexanak dzmer ashun txur дожд погод зим груст',
  home: 'home$ house apartment city town$ village yerevan armenia տուն քաղաք գյուղ երևան հայաստան tun qaxaq gyux hayastan дом город',
  flower: 'flower garden spring$ tree$ trees$ forest nature plant$ plants$ green$ ծաղիկ այգի գարուն ծառ անտառ բնություն caxik aygi garun bnutyun цвет$ цветы весн лес природ',
  trip: 'weekend hik travel trip trips mountain vacation summer sea beach camping արշավ լեռ սար սարեր ճամփորդ ամառ ծով հանգիստ arshav ler sar sarer champord amar cov hangist путешеств гора$ горы$ море отпуск лето',
  question: 'who why what$ question answer how ինչու ով ինչ ինչպես հարց inchu inch inchpes harc почему кто что как вопрос',
}
const greeting = 'hello hi hey welcome first բարև ողջույն առաջին barev voghjuyn arajin привет перв'

const toMatchers = (list) =>
  list.split(' ').map((word) => {
    const exact = word.endsWith('$') || word.length <= 3
    const stem = word.replace('$', '')
    return exact ? (value) => value === stem : (value) => value.startsWith(stem)
  })

const topics = Object.entries(scenes).map(([name, list]) => [name, toMatchers(list)])
const greetingMatchers = toMatchers(greeting)

const getWords = (text) => [
  // "և" and "եւ" are two spellings of the same Armenian letter pair
  ...new Set(text.toLowerCase().replaceAll('եւ', 'և').match(/\p{L}+/gu)),
]

const findTopic = (words) => {
  let best = { name: null, score: 0 }
  topics.forEach(([name, matchers]) => {
    const score = words.filter((word) => matchers.some((matches) => matches(word))).length
    if (score > best.score) best = { name, score }
  })
  return best.name
}

// The title decides first. The content is used only if the title has no known topic.
export const getPostScene = ({ title = '', content = '' }) => {
  const titleWords = getWords(title)
  const contentWords = getWords(content)
  const topic = findTopic(titleWords) ?? (title.includes('?') ? 'question' : null)
  if (topic) return topic

  const isGreeting = titleWords.some((word) => greetingMatchers.some((matches) => matches(word)))
  if (isGreeting) return 'hello'

  return findTopic(contentWords) ?? (titleWords.length > 0 ? 'letter' : 'writing')
}
