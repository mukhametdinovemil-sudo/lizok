'use strict';
// Маленькие иллюстрации разделов и островов. Та же палитра и контур, что у Пинки.
(() => {
  const {p,l,c,e,r,g,at,both,times,star,spark,heart,flower,moon,add} = Art;
  const cream = '#fff8e6', warm = '#bf5763', violet = '#69479e', ink = '#493467', gold = '#c67b39', teal = '#277e8c';
  const icon = (name,d) => add(name,'0 0 80 80',d);
  const cloud = (x,y,k,f) => at(x,y,k,p('M-45 12Q-53-4-35-6Q-28-21-12-15C-9-34 18-32 23-11Q39-16 42 1Q55 0 54 12Z',f));
  const balloon = (x,y,k,f) => at(x,y,k,l('M-7 15L-4 29H4L8 15','#b67290',2) + r(-5,25,10,8,2,'wood','#c08675',1)
    + p('M-6 18Q-30-10-10-21Q0-27 11-21Q31-10 6 18Z',f,'#fff1ee',1.6)
    + p('M-3 17Q-13-14 0-23Q13-14 3 17Z','#fff6df') + r(-6,16,12,4,2,'gold'));
  const peaks = p('M0 137Q28 110 56 120Q112 85 173 122Q214 86 271 119Q347 62 400 83V165H0Z','#c9adef')
    + p('M0 108Q36 96 72 126Q146 110 157 143Q196 100 246 127Q311 78 400 115V168H0Z','#ab9fe6')
    + p('M196 147Q210 120 282 129L312 111Q349 121 400 98V168H0Z','#9980d6')
    + times(8,i=>at(53*i,118-17*Math.cos(i*1.8),.85,p('M0 11Q-5-22 7-20Q19-19 14 11','#9071cd')));
  const morning = r(0,0,400,166,0,'day')+p('M0 0H400V166H0Z','#eeeeff40') + c(355,70,38,'#fff6cf77') + c(355,70,28,'#fff7d4')
    + cloud(366,88,.83,'#fffff3') + cloud(192,110,.85,'#fff6fe') + peaks;
  const evening = r(0,0,400,166,0,'dawn') + moon(348,70,1.32) + cloud(218,116,1,'#fff0fa') + peaks;
  // Первый план оставляет место под имя, копилку и выбранного помощника.
  const trim = p('M0 0H183Q190 14 166 22Q116 19 108 30Q50 47 0 29Z','#ffffff38')
    + cloud(-8,133,1.32,'#ffe0ec') + cloud(72,153,1.3,'#ffe6ed') + cloud(157,162,1.6,'#ffeced')
    + cloud(244,151,1.5,'#ffe5ed') + cloud(321,146,1.82,'#ffe2eb') + cloud(390,127,1.22,'#ffeaf4')
    + cloud(-5,151,1.1,'pearl')+cloud(42,167,1.33,'pearl')+cloud(111,178,1.38,'pearl')
    + cloud(182,184,1.7,'pearl') + cloud(241,167,1.18,'pearl')+cloud(320,165,1.42,'pearl') + cloud(391,155,1.3,'pearl')
    + balloon(257,38,.81,'rose') + balloon(194,13,.4,'grape') + spark(216,66,.86) + spark(190,102,.81)
    + star(23,123,.95,'gold','#ea9e5e',-14) + star(220,140,1,'gold','#ea9e5e',11) + spark(383,70,1.1)
    + star(376,119,.82,'gold','#ea9e5e',-17) + spark(235,108,.85) + c(205,37,2.3,'white') + c(262,14,3,'white');
  add('morning','0 0 400 166',morning + trim);
  add('evening','0 0 400 166',evening + trim);
  add('islands','0 0 380 528',cloud(333,80,1.4,'#ffffffb3') + cloud(10,188,1.1,'#fffc') + cloud(102,335,1.28,'#fffb')
    + balloon(321,83,1.05,'peach') + balloon(43,387,.95,'grape') + spark(223,27,1.7) + spark(62,277,1.34)
    + star(194,377,.68,'gold','#f3b562') + spark(139,194,1.1) + cloud(366,470,1,'#fff9') + star(245,100,.59));
  icon('home',star(40,39,3.04,'gold','#d98024',-7) + spark(32,30,.88) + spark(68,13,.73,'#ffbd3f'));
  icon('learn',both(p('M40 22Q25 12 6 18V63Q28 60 40 68Z','blue',violet,3)
    + p('M40 19Q25 7 11 12V55Q29 52 40 61Z','pearl','#8761ba',2.3)
    + l('M18 23L32 26M18 31L32 34M18 39L28 41','#bea4e1',2.6),80)
    + p('M50 14L59 12V32L54 27 50 32Z','rose',warm,1.5) + star(23,52,1.1));
  icon('games',p('M39 23C14 10 10 25 5 53Q3 76 25 58L31 51H49L55 58Q76 76 75 53C70 25 66 10 41 23Z','grape',violet,3)
    + l('M14 35Q18 22 28 25M47 25Q61 19 65 34','#f0d8ff',3) + l('M17 41H31M24 34V48',ink,5.7)
    + c(51,43,5,'rose',violet) + c(61,35,5,'gold',violet));
  icon('chest',r(10,17,60,52,10,'wood',warm,2.7) + r(9,38,62,22,5,'berry',warm,2)
    + p('M9 36Q5 10 26 10H54Q75 10 71 36Z','rose',warm,2.5)
    + both(r(17,12,7,53,2,'gold','#da7c41',1.4),80) + r(7,33,66,8,3,'gold',gold) + star(40,40,1.35,'gold',warm)
    + spark(13,18,1.22) + spark(67,56,.87));
  icon('speed',p('M40 6L12 44Q10 49 16 49H34L28 72Q28 78 34 73L69 31Q72 25 65 25H46L57 5Z','gold',gold,2.7)
    + l('M24 41L41 16','#fffada',4) + spark(19,16,1,'#ffaf42') + spark(60,58,1.1,'#ffaf42'));
  icon('balloons',l('M13 28Q17 56 37 75Q58 66 66 29M40 48Q34 64 39 77',warm,2)
    + e(19,33,14,19,'sky',violet,2.2)+e(61,29,14,19,'gold',gold,2.2)+e(40,28,19,25,'rose',warm,2.3)
    + l('M28 22Q30 14 37 11','white',3.8) + heart(40,32,.73,'pearl',warm) + r(34,52,12,6,3,'berry',warm));
  icon('puzzles',p('M7 14H30C14-2 63-2 47 14H68V34C85 19 85 64 68 48V70H46C61 51 14 51 29 70H7V47C24 64 24 16 7 33Z','grape',violet,2.5)
    + star(39,36,1.23) + spark(18,23,.58));
  icon('awards',p('M11 10H69L62 57Q46 70 11 62Z','pearl',violet,2.4)
    + l('M21 23H57M22 32H48M22 41H43','#bf9fe9',3.3)
    + p('M46 59L43 75 53 70 60 76 64 59','berry',warm,2) + c(55,52,16,'gold',gold,2.3) + star(55,52,.96,'pearl',gold));
  icon('calendar',r(8,13,64,57,9,'pearl',violet,2.7)+r(8,13,64,20,6,'rose',violet,2.3)
    + both(r(22,6,6,15,3,'gold',violet,1.8),80) + heart(40,51,1.3) + both(c(19,47,2.5,'#cbafea')+c(19,56,2.5,'#cbafea'),80));
  icon('store',p('M10 28H70L74 68Q48 76 6 68Z','rose','#b44678',2.6)+l('M26 35V22A14 15 0 0 1 54 22V35','#8c436c',6)
    + l('M26 35V22A14 15 0 0 1 54 22V35','#fff2bb',3.1) + flower(40,51,1.4,'pearl',warm));
  icon('math',r(9,6,61,68,10,'mint',teal,2.6) + r(18,14,43,16,4,'pearl',teal,1.9)
    + times(6,i=>r(18+i%3*16,37+Math.floor(i/3)*16,11,11,3,i===5?'gold':'pearl',teal,1.4)) + star(54,21,.62));
  icon('russian',r(9,9,47,62,7,'pearl',violet,2.4)+times(4,i=>l(`M18 ${23+i*10}H44`,'#b99ce9',3.5))
    + g('rotate(33 53 44)',r(46,8,15,48,4,'gold',gold,2) + r(46,8,15,13,3,'rose',warm,2)
    + p('M46 55L53 71 61 55Z','pearl',gold,2)+p('M50 65L53 71 57 65Z',ink)));
  // У всех помощников теперь одинаковые размеры в меню и на карте.
  const features = both(e(27,43,5.5,7,'irisEye',ink,1)+c(25.5,40,2.2,'#fff')+e(20,54,5.6,3,'#ff90ae'),80)
    + p('M36 54Q40 58 44 54Q40 64 36 54','rose',warm,1.5);
  icon('cat',both(p('M9 36L7 9Q11 5 31 24Z','wood',warm,2.5)+p('M13 26L12 14 22 24Z','rose'),80)
    + e(40,44,34,28,'wood',warm,2.4)+e(40,55,15,11,cream) + features + heart(40,51,.3)
    + both(l('M13 48L3 46M14 54L4 56',ink,1.6),80));
  icon('bunny-face',both(e(25,22,10,20,'pearl',violet,2.2)+e(25,21,6,14,'petal'),80)
    + e(40,49,33,26,'pearl',violet,2.5)+g('translate(0 3)',features)+heart(40,53,.31)+flower(59,26,.95));
  icon('uni',both(p('M13 36L9 9Q11 7 30 24Z','petal',violet,2.3),80) + e(40,47,33,27,'pearl',violet,2.4)
    + p('M17 31Q33 9 54 14Q68 15 67 33L57 26Q43 40 17 31Z','grape',violet)
    + p('M34 25L40 3 48 25Z','gold',gold,2.2) + l('M37 14L43 11M36 20L45 16',gold,1.7)
    + e(40,57,15,11,'petal') + features + star(58,26,.71));
})();
