// Small, self-contained pictures. No platform glyphs or network assets.
const ink = '#283054', red = '#ff4659', orange = '#ff9033', gold = '#ffce32', leaf = '#48c477';
const teal = '#12afae', sky = '#6bd6ff', blue = '#4175db', lilac = '#9b76fb', pink = '#ff87ad';
const white = '#fffdf5', cream = '#ffe4be', brown = '#925045', navy = '#3a4470', ice = '#d4f4ff';

const circle = (x, y, rx, fill, ry = rx) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"/>`;
const box = (x, y, width, height, r, fill) => `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${r}" fill="${fill}"/>`;
const path = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const line = (d, stroke = ink, width = 3) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}"/>`;
const rotate = (angle, piece, x = 50, y = 50) => `<g transform="rotate(${angle} ${x} ${y})">${piece}</g>`;
const mirror = part => part + '<g transform="translate(100 0) scale(-1 1)">' + part + '</g>';
const repeat = (n, draw) => Array.from({length:n}, (_, i) => draw(i)).join('');
const dot = (x, y, size = 5) => circle(x, y, size, ink) + circle(x-1, y-1.6, size / 3, white);
const stem = line('M49 32Q53 19 43 10', brown, 5) + path('M50 24Q52 3 81 10Q74 29 50 24Z', leaf);
const smile = line('M43 57Q50 66 57 57', ink, 3.2);
const happy = mirror(dot(36,47,4) + circle(28,55,5,pink,3)) + smile;
const sparkle = path('M50 10Q54 22 66 25Q54 28 50 40Q46 28 34 25Q46 22 50 10',white);

function cub(fur, ears, marks = '') {
  return mirror(ears) + circle(50,53,40,fur,35) + path('M12 63Q45 94 88 63Q81 88 50 88Q19 88 12 63','#36215b16')
    + marks + mirror(dot(34,52) + circle(24,62,6,pink,3)) + circle(50,67,16,white,11)
    + line('M42 69Q46 74 50 68Q54 74 58 69M50 66V68',ink,2.4) + circle(50,63,5,ink,3.8);
}
const bearEar = circle(22,28,16,ink);
const kittenEar = path('M11 45Q6 -8 39 22L37 39Z',cream) + path('M16 33Q12 7 31 25Z',pink);

function pony(striped) {
  const hide = striped ? '#dce5f8' : '#b96b48', mane = striped ? ink : brown;
  return mirror(rotate(-30,circle(26,26,10,hide,19) + circle(26,26,5,pink,11),26,26))
    + path('M28 70Q17 66 18 45Q19 16 50 16Q81 16 82 45Q83 66 72 70Z',hide)
    + (striped ? mirror(path('M18 37L35 40L18 45M18 50L31 54L21 59M40 23L46 42L49 23',ink)) : path('M42 23Q50 57 42 65H57Q49 57 58 23',cream))
    + path('M26 27Q37 4 68 13L62 17L76 23Q65 26 52 24L57 29Q39 32 26 27',mane)
    + mirror(dot(34,48,5)) + circle(50,72,29,striped ? '#a6b0c9' : cream,20)
    + mirror(circle(36,70,3.5,mane,5)) + line('M44 80Q50 84 56 80',ink,2.5);
}

const art = {
  watermelon: () => rotate(-12, path('M5 32H95A45 45 0 0 1 5 32',leaf) + path('M11 32H89A39 39 0 0 1 11 32',cream)
    + path('M16 32H84A34 34 0 0 1 16 32',red) + mirror(circle(29,40,2.3,ink,4)+circle(39,51,2.3,ink,4))+circle(50,41,2.4,ink,4)),
  butterfly: () => mirror(path('M48 53C38 5 0 5 7 34Q8 50 31 55C-2 69 33 101 47 67Z',lilac)
    + path('M42 48C12 6 3 47 42 48',pink) + circle(31,68,8,gold) + circle(20,29,4,white) + line('M50 39Q43 19 37 19') + circle(37,19,3,ink))
    + box(44,37,12,39,6,navy)+circle(50,39,9,ink)+mirror(circle(47,37,1.8,white)),
  cherries: () => line('M26 65Q51 31 47 12Q71 28 72 58',teal,4)
    + path('M48 15Q29 4 10 29Q38 36 48 15',leaf) + circle(70,62,21,'#d92953') + circle(29,70,22,red)
    + line('M16 69Q17 61 24 59M58 62Q58 54 65 52','#ffb9ba',5),
  mushroom: () => path('M34 41L24 75Q24 91 50 90Q76 91 76 75L66 41Z',cream)
    + path('M35 44L30 61Q47 67 70 61L65 44Z','#f1c890') + path('M10 54Q3 52 8 38Q21 8 50 8Q79 8 92 38Q97 52 90 54Q50 62 10 54Z',red)
    + circle(48,26,11,white)+mirror(circle(22,41,6,white))+circle(70,26,4,white)+mirror(dot(39,72,3.2))+line('M46 76Q50 81 54 76',ink,2.5),
  house: () => box(66,15,12,30,3,brown)+path('M16 43L50 12L84 43V88H16Z',gold)+line('M9 46L50 11L91 46',red,11)
    +box(27,53,22,35,6,brown)+circle(43,71,2,gold)+box(55,53,21,21,4,white)+box(58,56,15,15,1,sky)+line('M66 54V72M56 64H75',white,2)
    +line('M9 89H91',leaf,6),
  raccoon: () => cub('#98afc4',bearEar + circle(22,28,9,pink),mirror(path('M14 45Q26 26 44 48Q40 77 17 58Z',navy)+circle(34,52,7,white))+path('M42 20L50 37L58 20',navy)),
  hedgehog: () => path('M8 60L2 52L10 47L6 35L19 34L14 20L27 23L32 10L45 18L54 5L61 15L75 11L76 27L88 26L84 39L94 43L87 54L94 66Q85 81 55 83H25Z',brown)
    +mirror(circle(25,82,6,'#73363e'))+path('M13 68Q21 27 52 44Q84 28 87 68Q77 84 50 84Q23 84 13 68',cream)
    +mirror(dot(35,59,4)+circle(27,68,5,pink,3))+circle(50,69,6,ink,4),
  beetle: () => line('M23 45L12 39M77 45L88 39M21 57H8M79 57H92M25 73L15 79M75 73L85 79M40 27L31 13M60 27L69 13',ink,4)
    +mirror(circle(31,13,4,ink))+circle(50,33,21,ink,18)+circle(50,59,32,red,33)+line('M50 27V92',ink,4)
    +mirror(circle(35,44,6,ink)+circle(30,60,5,ink)+circle(38,74,5,ink)+circle(42,23,3,white)),
  umbrella: () => rotate(14,line('M50 12V75C50 94 25 94 25 76',navy,6)+path('M6 54A44 38 0 0 1 94 54Q83 44 72 54Q50 44 28 54Q17 44 6 54',red)
    +path('M28 54Q30 19 50 16Q70 19 72 54Q50 44 28 54',gold)),
  igloo: () => path('M5 73A44 51 0 0 1 93 73Z',ice)+line('M11 48H87M24 32H74M6 64H91M24 48V64M37 32V48M64 32V48M50 23V32M70 48V64', '#78c6f3',3)
    +path('M32 81V63A22 22 0 0 1 76 63V81Z',sky)+path('M40 81V63A14 14 0 0 1 68 63V81Z',navy)+line('M8 77H31M76 77H92',sky,6),
  yogurt: () => rotate(20,box(55,4,6,42,3,blue)+circle(58,15,9,sky,13))+path('M15 35L23 80Q24 88 32 88H68Q76 88 77 80L85 35Z',pink)
    +box(9,28,82,11,5,lilac)+circle(50,62,19,white)+path('M36 58Q50 48 64 58Q59 74 50 75Q41 74 36 58',red)+path('M35 53L47 55L51 48L54 55L64 53L51 62Z',leaf),
  cat: () => cub(cream, kittenEar, mirror(line('M7 56L23 60M8 69L22 66',brown,2.5))+path('M38 20L42 33L47 19M50 18L54 32L59 19',orange)),
  moon: () => path('M62 7A42 42 0 1 0 92 66Q28 78 62 7',gold)+path('M16 61Q36 89 92 66A42 42 0 0 1 16 61',orange)
    +line('M24 42Q29 49 34 42M32 55Q36 61 41 55',brown,3)+circle(24,53,4,pink,3)+path('M77 10L82 23L96 26L84 35L86 48L75 40L63 47L66 33L55 24L70 23Z',gold),
  ball: () => rotate(-29,circle(50,50,42,red)+path('M50 8A42 42 0 0 0 50 92Q8 48 50 8',gold)
    +path('M50 8Q8 48 50 92Q92 48 50 8',ice)+path('M50 8Q92 48 50 92A42 42 0 0 0 50 8',blue)+circle(50,17,11,white,8)+circle(50,17,6,orange,4)),
  nose: () => path('M38 24Q50 12 62 24L69 52C96 57 86 83 65 78Q50 89 35 78C14 83 4 57 31 52Z','#ffb18e')
    +mirror(circle(30,73,9,'#bc5a53',5))+circle(50,59,18,'#ff9779',16)+circle(44,53,6,'#ffddbf',4),
  cloud: () => path('M23 78A19 19 0 0 1 19 40A29 29 0 0 1 74 36A21 21 0 0 1 77 78Z','#81d6fc')
    +path('M23 70A16 16 0 0 1 19 38A29 29 0 0 1 74 34A18 18 0 0 1 77 70Z',ice)+happy,
  panda: () => cub('#e2e8fa',bearEar,mirror(rotate(25,circle(33,50,11,navy,15),33,50)+circle(34,52,6.6,white))),
  fish: () => path('M32 50Q10 19 7 30Q13 50 7 70Q10 81 32 50M43 32Q50 7 69 15L67 35M43 68Q50 93 69 85L67 65',red)
    +circle(58,50,36,orange,29)+path('M36 27Q25 50 36 73L46 77Q35 50 46 23M57 21Q44 50 57 79H68Q55 50 68 21',white)
    +dot(76,45,5)+line('M75 57Q82 64 90 55',brown,3),
  sun: () => repeat(12,i=>rotate(30*i,box(46,2,8,13,4,orange))) + circle(50,50,31,gold) + happy,
  tiger: () => cub(orange,circle(22,27,15,orange)+circle(22,27,9,cream),mirror(path('M10 49L24 45L15 37M13 68L22 62L10 57M29 24L39 35L38 20',navy))+path('M44 18L50 40L56 18',navy)),
  duck: () => path('M7 43Q27 57 42 46Q66 37 81 53Q93 88 47 88Q11 87 7 43',gold)+circle(64,35,25,gold)
    +path('M82 34Q96 32 97 38Q96 47 78 46Q72 41 82 34',orange)+dot(69,29,4)+circle(61,40,5,pink,3)
    +path('M23 56C60 46 72 64 49 73Q25 78 23 56','#ffe686'),
  flag: () => box(16,12,7,82,3,brown)+circle(19,10,6,gold)+path('M22 18Q41 6 55 18Q74 31 91 17V60Q75 72 55 60Q40 48 22 60',red)
    +path('M55 18Q74 31 91 17V60Q75 72 55 60','#e52f50')+path('M39 22L43 32L54 33L46 40L48 50L39 45L30 50L32 40L24 33L35 32Z',gold),
  bread: () => rotate(-28,box(4,22,92,56,28,brown)+box(4,20,92,51,25,orange)
    +repeat(3,i=>path(`M${18+i*20} 24q15 -6 21 15q-14 3 -21 -15`,cream))
    +line('M20 53L21 54M42 60L43 60M65 48L66 48M84 50L85 50',cream,3)),
  flower: () => line('M50 38V92',teal,6)+mirror(path('M50 85Q25 92 19 63Q44 65 50 85',leaf))
    +repeat(7,i=>rotate(i*360/7,circle(50,17,13,red,16),50,36))+circle(50,36,17,gold)+mirror(dot(44,34,2.4))+line('M46 41Q50 45 54 41',brown,2),
  clock: () => circle(50,52,43,navy)+circle(50,49,43,blue)+circle(50,49,36,white)+repeat(12,i=>rotate(30*i,line('M50 18V22',navy,i%3 ? 2:4),50,49))
    +line('M37 38L50 49L68 30',ink,5)+line('M50 49L61 70',red,2)+circle(50,49,5,red),
  balloon: () => line('M48 64C25 74 68 82 47 96',blue,2.5)+path('M50 61L42 73Q50 76 58 73Z','#c52b61')
    +path('M50 67C21 67 5 5 50 5C95 5 79 67 50 67',red)+line('M32 30Q32 17 45 15','#ffc0c6',6),
  brush: () => rotate(40,box(33,8,26,34,5,sky)+repeat(5,i=>box(32,9+6.6*i,20,5,2,ice))
    +box(50,5,11,63,5,teal)+box(47,51,17,45,8,blue)+line('M55 60V82',sky,4),50,50),
  camera: () => box(20,18,14,12,4,red)+path('M32 30L41 15H62L71 30Z',navy)+box(7,25,86,59,12,navy)+box(7,30,86,16,5,gold)
    +circle(51,55,26,white)+circle(51,55,22,ink)+circle(51,55,16,blue)+circle(51,55,11,navy)+circle(44,48,6,ice)+circle(58,62,3,sky)+box(71,33,13,7,3,white),
  cheese: () => path('M9 49L58 17Q87 19 94 43L89 78L8 85Z',orange)+path('M9 49L58 17Q87 19 94 43Z','#ffe785')
    +path('M9 49L94 43V77L9 85Z',gold)+circle(26,66,8,orange)+circle(54,73,4,orange)+circle(70,58,9,orange)+circle(51,36,8,orange,3)+circle(71,28,5,orange,3),
  horse: () => pony(false),
  icepop: () => rotate(15,box(43,54,14,42,7,'#e6ab74')+box(25,5,50,68,24,red)
    +box(25,26,50,42,6,gold)+box(25,46,50,25,6,teal)+line('M37 21Q37 17 44 14','#ffc8d3',5)+box(34,26,5,31,2,'#ffffff70')),
  top: () => rotate(14,box(43,11,14,31,6,red)+circle(50,15,13,orange,7)
    +path('M8 47Q19 27 50 28Q81 27 92 47Q81 75 50 89Q19 75 8 47',blue)
    +path('M8 47Q20 23 50 26Q80 23 92 47Q55 65 8 47',gold)
    +path('M16 60Q51 72 84 60L74 72Q50 79 26 72',red)+circle(50,35,19,orange,7)+box(46,82,8,10,3,brown)),
  apple: () => path('M50 29C-3 5 5 89 37 90Q50 87 63 90C95 89 103 5 50 29',red)+stem+line('M25 51Q24 38 35 37','#ffc1c7',7),
  egg: () => path('M50 6C17 6 -4 92 50 92C104 92 83 6 50 6','#e4ab77')+path('M49 6C15 6 1 82 46 82C88 82 79 6 49 6','#ffe4b9')
    +line('M33 35Q34 25 43 21',white,6)+happy,
  grapes: () => stem+circle(52,82,11,navy)+circle(41,68,13,'#8540ce')+circle(63,68,13,lilac)+circle(30,53,13,lilac)
    +circle(52,53,13,'#7138b7')+circle(74,53,13,'#8950e0')+circle(23,33,13,'#a986fa')+circle(69,33,13,lilac)+circle(46,34,14,'#9055d8')
    +line('M17 31L20 28M40 31L43 28M61 31L64 28M35 64L38 61','#ecdfff',4),
  jellyfish: () => repeat(5,i=>line(`M${23+i*13} 48c-12 16 15 23 0 ${i%2?34:43}`,i%2?pink:lilac,7))
    +path('M11 46Q14 8 50 8Q86 8 89 46Q89 66 70 56Q61 66 50 56Q40 66 30 56Q10 66 11 46',pink)
    +line('M27 29Q31 20 41 19','#ffdcdb',5)+mirror(dot(34,38,4))+line('M45 45Q50 50 55 45'),
  kite: () => rotate(-15,line('M47 64C31 90 83 76 71 96',blue,2)
    +path('M20 31L50 4L80 31L50 70Z',gold)+path('M20 31L50 4V31H80L50 70V31Z',red)
    +path('M20 31H50V70Z',teal)+path('M36 67L46 73L56 68L55 81L46 74L36 79Z',lilac)+path('M57 77L66 83L76 78L76 91L66 84L57 89Z',red)),
  lemon: () => rotate(-33,path('M17 44Q46 6 83 42Q99 43 91 58Q81 57 78 63Q41 94 15 58Q0 57 9 44Z',gold)
    +line('M26 44Q34 36 42 36','#fff7a4',5)+path('M58 31Q59 11 80 14Q80 30 58 31',leaf)+circle(59,63,2,orange)+circle(67,58,2,orange)),
  orange: () => circle(50,56,37,orange)+stem+line('M26 48Q26 38 38 34','#ffde93',6)+circle(70,63,2,gold)+circle(61,70,2,gold)+circle(71,72,2,gold),
  queen: () => box(13,20,74,72,27,brown)+path('M18 96Q50 60 82 96Z',lilac)+circle(50,54,30,'#ffcb94')+mirror(circle(20,66,5,gold)+dot(38,52,3.8)+circle(31,60,5,pink,3))
    +line('M44 65Q50 70 56 65','#c43d56',3)+path('M18 11L35 21L50 6L65 21L82 11L73 33H27Z',gold)
    +line('M27 34H73',orange,5)+path('M50 15L56 22L50 29L44 22Z',red)+circle(50,86,5,gold),
  rainbow: () => [red,orange,gold,leaf,blue,lilac].map((c,i)=>line(`M${7+i*6} 69A${43-i*6} ${49-i*6} 0 0 1 ${93-i*6} 69`,c,7)).join('')
    +mirror(box(2,65,41,16,8,ice)+circle(22,66,12,ice)),
  violin: () => rotate(31,box(44,4,12,19,5,brown)+line('M39 11H61M39 17H61',ink,4)
    +path('M27 52Q24 35 50 33Q76 35 73 52Q61 63 74 70C83 102 17 102 26 70Q39 63 27 52',brown)
    +path('M30 50Q26 36 50 35Q74 36 70 50Q55 61 71 71C78 96 22 96 29 71Q45 61 30 50',orange)
    +box(45,18,10,41,2,ink)+line('M49 54V87M52 54V87',white,1.5)+line('M42 68H58',cream,5)+box(44,77,12,15,4,navy)
    +mirror(line('M37 68Q42 68 39 61Q36 54 40 54',brown,2))),
  xylophone: () => rotate(-12,box(7,34,86,9,3,brown)+box(7,58,86,9,3,brown)
    +[red,orange,gold,leaf,sky,lilac].map((c,i)=>box(8+14*i,19+3*i,13,66-6*i,4,c)+circle(14+14*i,38,2,white)+circle(14+14*i,62,2,white)).join('')
    +line('M14 13L86 25',brown,4)+circle(15,13,7,'#e64b83')),
  zebra: () => pony(true),
};

export function picture(key) {
  const shape = Object.hasOwn(art, key) ? art[key]() : sparkle;
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${shape}</svg>`;
}
