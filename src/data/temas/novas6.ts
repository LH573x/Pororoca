import type { QuestionDef, ThemeDef } from '../../types';

/**
 * Perguntas novas do fim de novembro de 2026 (a partir do dia 6, para não mudar as rodadas já jogadas).
 * Todas têm universo fechado, conferido na Wikipédia em 29/11/2026.
 */
const DESDE = 6;
const novas = (qs: QuestionDef[]) => qs.map((q) => ({ ...q, desde: DESDE }));

export const lideres: ThemeDef = {
  id: 'lideres',
  name: 'Papas e governantes',
  questions: novas([
    {
      // os 81 nomes adotados pelos 267 papas, de Pedro a Leão XIV (Lista de papas, Wikipédia)
      id: 'papa',
      t: 'O nome de um papa',
      r: 'com ou sem o número, como João Paulo II',
      a: `
1: Francisco|Papa Francisco; João Paulo|João Paulo I|João Paulo 1|João Paulo II|João Paulo 2
2: Bento|Bento I|Bento 1|Bento II|Bento 2|Bento III|Bento 3|Bento IV|Bento 4|Bento V|Bento 5|Bento VI|Bento 6|Bento VII|Bento 7|Bento VIII|Bento 8|Bento IX|Bento 9|Bento X|Bento 10|Bento XI|Bento 11|Bento XII|Bento 12|Bento XIII|Bento 13|Bento XIV|Bento 14|Bento XV|Bento 15|Bento XVI|Bento 16; Pedro|São Pedro; Leão|Leão I|Leão 1|Leão II|Leão 2|Leão III|Leão 3|Leão IV|Leão 4|Leão V|Leão 5|Leão VI|Leão 6|Leão VII|Leão 7|Leão VIII|Leão 8|Leão IX|Leão 9|Leão X|Leão 10|Leão XI|Leão 11|Leão XII|Leão 12|Leão XIII|Leão 13|Leão XIV|Leão 14; Pio|Pio I|Pio 1|Pio II|Pio 2|Pio III|Pio 3|Pio IV|Pio 4|Pio V|Pio 5|Pio VI|Pio 6|Pio VII|Pio 7|Pio VIII|Pio 8|Pio IX|Pio 9|Pio X|Pio 10|Pio XI|Pio 11|Pio XII|Pio 12; João|João I|João 1|João II|João 2|João III|João 3|João IV|João 4|João V|João 5|João VI|João 6|João VII|João 7|João VIII|João 8|João IX|João 9|João X|João 10|João XI|João 11|João XII|João 12|João XIII|João 13|João XIV|João 14|João XV|João 15|João XVI|João 16|João XVII|João 17|João XVIII|João 18|João XIX|João 19|João XX|João 20|João XXI|João 21|João XXII|João 22|João XXIII|João 23
3: Gregório|Gregório I|Gregório 1|Gregório II|Gregório 2|Gregório III|Gregório 3|Gregório IV|Gregório 4|Gregório V|Gregório 5|Gregório VI|Gregório 6|Gregório VII|Gregório 7|Gregório VIII|Gregório 8|Gregório IX|Gregório 9|Gregório X|Gregório 10|Gregório XI|Gregório 11|Gregório XII|Gregório 12|Gregório XIII|Gregório 13|Gregório XIV|Gregório 14|Gregório XV|Gregório 15|Gregório XVI|Gregório 16; Paulo|Paulo I|Paulo 1|Paulo II|Paulo 2|Paulo III|Paulo 3|Paulo IV|Paulo 4|Paulo V|Paulo 5|Paulo VI|Paulo 6; Inocêncio|Inocêncio I|Inocêncio 1|Inocêncio II|Inocêncio 2|Inocêncio III|Inocêncio 3|Inocêncio IV|Inocêncio 4|Inocêncio V|Inocêncio 5|Inocêncio VI|Inocêncio 6|Inocêncio VII|Inocêncio 7|Inocêncio VIII|Inocêncio 8|Inocêncio IX|Inocêncio 9|Inocêncio X|Inocêncio 10|Inocêncio XI|Inocêncio 11|Inocêncio XII|Inocêncio 12|Inocêncio XIII|Inocêncio 13; Clemente|Clemente I|Clemente 1|Clemente II|Clemente 2|Clemente III|Clemente 3|Clemente IV|Clemente 4|Clemente V|Clemente 5|Clemente VI|Clemente 6|Clemente VII|Clemente 7|Clemente VIII|Clemente 8|Clemente IX|Clemente 9|Clemente X|Clemente 10|Clemente XI|Clemente 11|Clemente XII|Clemente 12|Clemente XIII|Clemente 13|Clemente XIV|Clemente 14; Urbano|Urbano I|Urbano 1|Urbano II|Urbano 2|Urbano III|Urbano 3|Urbano IV|Urbano 4|Urbano V|Urbano 5|Urbano VI|Urbano 6|Urbano VII|Urbano 7|Urbano VIII|Urbano 8; Alexandre|Alexandre I|Alexandre 1|Alexandre II|Alexandre 2|Alexandre III|Alexandre 3|Alexandre IV|Alexandre 4|Alexandre V|Alexandre 5|Alexandre VI|Alexandre 6|Alexandre VII|Alexandre 7|Alexandre VIII|Alexandre 8
4: Bonifácio|Bonifácio I|Bonifácio 1|Bonifácio II|Bonifácio 2|Bonifácio III|Bonifácio 3|Bonifácio IV|Bonifácio 4|Bonifácio V|Bonifácio 5|Bonifácio VI|Bonifácio 6|Bonifácio VII|Bonifácio 7|Bonifácio VIII|Bonifácio 8|Bonifácio IX|Bonifácio 9; Sisto|Sisto I|Sisto 1|Sisto II|Sisto 2|Sisto III|Sisto 3|Sisto IV|Sisto 4|Sisto V|Sisto 5; Júlio|Júlio I|Júlio 1|Júlio II|Júlio 2|Júlio III|Júlio 3; Adriano|Adriano I|Adriano 1|Adriano II|Adriano 2|Adriano III|Adriano 3|Adriano IV|Adriano 4|Adriano V|Adriano 5|Adriano VI|Adriano 6; Nicolau|Nicolau I|Nicolau 1|Nicolau II|Nicolau 2|Nicolau III|Nicolau 3|Nicolau IV|Nicolau 4|Nicolau V|Nicolau 5; Martinho|Martinho I|Martinho 1|Martinho II|Martinho 2|Martinho III|Martinho 3|Martinho IV|Martinho 4|Martinho V|Martinho 5; Celestino|Celestino I|Celestino 1|Celestino II|Celestino 2|Celestino III|Celestino 3|Celestino IV|Celestino 4|Celestino V|Celestino 5; Estêvão|Estêvão I|Estêvão 1|Estêvão II|Estêvão 2|Estêvão III|Estêvão 3|Estêvão IV|Estêvão 4|Estêvão V|Estêvão 5|Estêvão VI|Estêvão 6|Estêvão VII|Estêvão 7|Estêvão VIII|Estêvão 8|Estêvão IX|Estêvão 9|Estêvão X|Estêvão 10; Silvestre|Silvestre I|Silvestre 1|Silvestre II|Silvestre 2|Silvestre III|Silvestre 3; Lino
6: Honório|Honório I|Honório 1|Honório II|Honório 2|Honório III|Honório 3|Honório IV|Honório 4; Eugênio|Eugénio|Eugênio I|Eugênio 1|Eugênio II|Eugênio 2|Eugênio III|Eugênio 3|Eugênio IV|Eugênio 4; Calisto|Calixto|Calisto I|Calisto 1|Calisto II|Calisto 2|Calisto III|Calisto 3; Marcelo|Marcelo I|Marcelo 1|Marcelo II|Marcelo 2; Anacleto|Cleto; Vítor|Vítor I|Vítor 1|Vítor II|Vítor 2|Vítor III|Vítor 3; Lúcio|Lúcio I|Lúcio 1|Lúcio II|Lúcio 2|Lúcio III|Lúcio 3; Félix|Félix I|Félix 1|Félix II|Félix 2|Félix III|Félix 3|Félix IV|Félix 4; Sérgio|Sérgio I|Sérgio 1|Sérgio II|Sérgio 2|Sérgio III|Sérgio 3|Sérgio IV|Sérgio 4; Pascoal|Pascoal I|Pascoal 1|Pascoal II|Pascoal 2; Dâmaso|Dâmaso I|Dâmaso 1|Dâmaso II|Dâmaso 2; Anastácio|Anastácio I|Anastácio 1|Anastácio II|Anastácio 2|Anastácio III|Anastácio 3|Anastácio IV|Anastácio 4; Teodoro|Teodoro I|Teodoro 1|Teodoro II|Teodoro 2; Constantino; Zacarias; Valentino; Romano; Formoso
8: Evaristo; Telésforo; Higino; Aniceto; Sotero; Eleutério; Zeferino; Ponciano; Antero; Fabiano; Cornélio; Dionísio; Eutiquiano; Caio|Gaio; Marcelino; Eusébio; Melquíades; Marcos; Libério; Sirício; Zósimo; Hilário; Simplício; Gelásio|Gelásio I|Gelásio 1|Gelásio II|Gelásio 2; Símaco; Hormisda; Agapito|Agapito I|Agapito 1|Agapito II|Agapito 2; Silvério; Vigílio; Pelágio|Pelágio I|Pelágio 1|Pelágio II|Pelágio 2; Sabiniano; Adeodato|Adeodato I|Adeodato 1|Adeodato II|Adeodato 2; Severino; Vitaliano; Dono; Agatão; Cônon|Cónon|Conon; Sisínio; Marinho|Marinho I|Marinho 1|Marinho II|Marinho 2; Lando
`,
    },
    {
      // os 59 primeiros-ministros do Reino Unido/Grã-Bretanha, de Robert Walpole (1721) a Andy Burnham (2026)
      id: 'pmbritanico',
      t: 'Um primeiro-ministro britânico',
      a: `
1: Winston Churchill|Churchill; Margaret Thatcher|Thatcher
2: Tony Blair|Blair; Boris Johnson; Theresa May
3: David Cameron|Cameron; Keir Starmer|Starmer; Liz Truss|Truss; Rishi Sunak|Sunak; Gordon Brown
4: John Major; Neville Chamberlain|Chamberlain; Benjamin Disraeli|Disraeli; William Gladstone|William Ewart Gladstone|Gladstone; Andy Burnham|Burnham
5: Harold Wilson; Clement Attlee|Attlee; Duque de Wellington|Arthur Wellesley|Wellington; William Pitt|Pitt|Pitt, o Jovem|Pitt, o Velho|Conde de Chatham; Robert Peel|Peel; Edward Heath; James Callaghan|Callaghan; Anthony Eden; Harold Macmillan|Macmillan; Robert Walpole|Walpole; David Lloyd George|Lloyd George
7: Ramsay MacDonald|MacDonald; Stanley Baldwin|Baldwin; Herbert Henry Asquith|H. H. Asquith|Asquith; Arthur Balfour|Balfour; Lorde Palmerston|Henry Temple|Palmerston; Lorde Salisbury|Robert Gascoyne-Cecil|Salisbury; Alec Douglas-Home|Douglas-Home; Lorde North|Frederick North; Lorde Melbourne|William Lamb|Melbourne
9: Henry Campbell-Bannerman|Campbell-Bannerman; Andrew Bonar Law|Bonar Law; Lorde Rosebery|Archibald Primrose|Rosebery; Lorde John Russell|John Russell; Conde de Derby|Edward Smith-Stanley|Derby; Conde de Aberdeen|George Hamilton-Gordon|Aberdeen; Conde Grey|Charles Grey; Lorde Liverpool|Robert Jenkinson|Liverpool; George Canning|Canning; Spencer Perceval|Perceval; Henry Addington|Addington; William Grenville; George Grenville; Duque de Portland|William Cavendish-Bentinck|Portland; Conde de Shelburne|William Petty|Shelburne; Duque de Grafton|Augustus FitzRoy|Grafton; Marquês de Rockingham|Charles Watson-Wentworth|Rockingham; Conde de Bute|John Stuart|Bute; Duque de Devonshire|William Cavendish|Devonshire; Duque de Newcastle|Thomas Pelham-Holles|Newcastle; Henry Pelham|Pelham; Conde de Wilmington|Spencer Compton|Wilmington; Visconde Goderich|Frederick John Robinson|Goderich
`,
    },
  ]),
};

export const premios: ThemeDef = {
  id: 'premios',
  name: 'Prêmios',
  questions: novas([
    {
      // todos os vencedores do Oscar de melhor ator, da 1ª (1929) à 98ª cerimônia (2026)
      id: 'oscarator',
      t: 'Um ator que ganhou o Oscar de melhor ator',
      r: 'até a cerimônia de 2026',
      a: `
1: Leonardo DiCaprio|DiCaprio; Tom Hanks
2: Al Pacino|Pacino; Marlon Brando|Brando; Robert De Niro|De Niro; Anthony Hopkins; Joaquin Phoenix; Will Smith; Denzel Washington|Denzel; Jack Nicholson|Nicholson
3: Dustin Hoffman; Russell Crowe; Sean Penn; Daniel Day-Lewis; Nicolas Cage; Matthew McConaughey|McConaughey; Cillian Murphy; Rami Malek; Kevin Spacey; Brendan Fraser; Michael B. Jordan
4: Clark Gable; Humphrey Bogart|Bogart; Gregory Peck; Paul Newman; Michael Douglas; Jamie Foxx; Adrien Brody; Gary Oldman; Eddie Redmayne; Colin Firth; Jeff Bridges; Roberto Benigni|Benigni; Sidney Poitier; John Wayne; Gene Hackman|Hackman; Charlton Heston; James Stewart|Jimmy Stewart; Henry Fonda
5: Gary Cooper; Spencer Tracy; Laurence Olivier; Yul Brynner; Philip Seymour Hoffman; Forest Whitaker; Casey Affleck; Jean Dujardin; Ben Kingsley; Geoffrey Rush; Alec Guinness; Burt Lancaster; Robert Duvall; Jeremy Irons; William Hurt; Jon Voight; George C. Scott; Jack Lemmon; Lee Marvin; Rex Harrison; Bing Crosby; James Cagney; Richard Dreyfuss; Ernest Borgnine
7: Emil Jannings; Warner Baxter; George Arliss; Lionel Barrymore; Wallace Beery; Fredric March; Charles Laughton; Victor McLaglen; Paul Muni; Robert Donat; Paul Lukas; Ray Milland; Ronald Colman; Broderick Crawford; José Ferrer; William Holden; David Niven; Maximilian Schell; Paul Scofield; Rod Steiger; Cliff Robertson; Art Carney; Peter Finch; F. Murray Abraham
`,
    },
    {
      // todas as vencedoras do Oscar de melhor atriz, da 1ª (1929) à 98ª cerimônia (2026)
      id: 'oscaratriz',
      t: 'Uma atriz que ganhou o Oscar de melhor atriz',
      r: 'até a cerimônia de 2026',
      a: `
1: Meryl Streep; Julia Roberts
2: Nicole Kidman; Emma Stone; Natalie Portman; Sandra Bullock; Jennifer Lawrence; Charlize Theron; Audrey Hepburn; Kate Winslet; Halle Berry
3: Cate Blanchett; Jodie Foster; Gwyneth Paltrow; Reese Witherspoon; Julianne Moore; Michelle Yeoh; Marion Cotillard; Elizabeth Taylor; Grace Kelly; Vivien Leigh; Frances McDormand; Brie Larson; Hilary Swank; Ingrid Bergman; Katharine Hepburn; Sophia Loren; Jane Fonda; Julie Andrews
4: Helen Mirren; Olivia Colman; Renée Zellweger; Kathy Bates; Susan Sarandon; Jessica Lange; Diane Keaton; Emma Thompson; Holly Hunter; Helen Hunt; Jessica Chastain; Bette Davis; Joan Crawford; Barbra Streisand; Liza Minnelli; Cher; Sally Field; Mikey Madison; Jessie Buckley
5: Maggie Smith; Shirley MacLaine; Faye Dunaway; Sissy Spacek; Jessica Tandy; Marlee Matlin; Ginger Rogers; Olivia de Havilland; Joan Fontaine; Anne Bancroft; Simone Signoret; Julie Christie; Glenda Jackson; Ellen Burstyn; Louise Fletcher; Anna Magnani; Janet Gaynor; Mary Pickford; Claudette Colbert
7: Norma Shearer; Marie Dressler; Helen Hayes; Luise Rainer; Greer Garson; Jennifer Jones; Loretta Young; Jane Wyman; Judy Holliday; Shirley Booth; Joanne Woodward; Susan Hayward; Patricia Neal; Geraldine Page
`,
    },
    {
      // todos os vencedores do Nobel de Literatura, de 1901 a 2026 (Fundação Nobel)
      id: 'nobel',
      t: 'Um escritor que ganhou o Nobel de Literatura',
      a: `
1: José Saramago|Saramago; Gabriel García Márquez|García Márquez|Gabriel Garcia Marquez|Gabo
2: Ernest Hemingway|Hemingway; Pablo Neruda|Neruda; Mario Vargas Llosa|Vargas Llosa; Albert Camus|Camus; Bob Dylan; Jean-Paul Sartre|Sartre
3: Winston Churchill|Churchill; Hermann Hesse|Hesse; Thomas Mann; John Steinbeck|Steinbeck; William Faulkner|Faulkner; T. S. Eliot|TS Eliot; Rudyard Kipling|Kipling; George Bernard Shaw|Bernard Shaw; Octavio Paz; Toni Morrison; Kazuo Ishiguro|Ishiguro; Boris Pasternak|Pasternak; Gabriela Mistral; Samuel Beckett|Beckett; Aleksandr Soljenítsin|Alexander Solzhenitsyn|Soljenitsin; Annie Ernaux
4: Doris Lessing; Orhan Pamuk|Pamuk; Han Kang; Jon Fosse; Olga Tokarczuk; Svetlana Alexievich; Alice Munro; Günter Grass|Gunter Grass; Bertrand Russell; Luigi Pirandello|Pirandello; Rabindranath Tagore|Tagore; Yasunari Kawabata|Kawabata; Kenzaburo Oe|Kenzaburō Ōe; Mo Yan; Peter Handke; Harold Pinter; Wisława Szymborska|Szymborska; Dario Fo; Patrick Modiano; Louise Glück; Abdulrazak Gurnah; László Krasznahorkai|Krasznahorkai; Anne Carson; J. M. Coetzee|Coetzee; V. S. Naipaul|Naipaul; Seamus Heaney; W. B. Yeats|William Butler Yeats|Yeats; Miguel Ángel Asturias|Asturias; André Gide|Gide; Herta Müller; Elfriede Jelinek; Wole Soyinka; Naguib Mahfouz; Nadine Gordimer
6: Sinclair Lewis; Eugene O'Neill; Pearl S. Buck|Pearl Buck; Henri Bergson|Bergson; Anatole France; Knut Hamsun|Hamsun; Selma Lagerlöf; Henryk Sienkiewicz|Sienkiewicz; Theodor Mommsen; Romain Rolland; Maurice Maeterlinck; Juan Ramón Jiménez; Camilo José Cela; Saul Bellow; Isaac Bashevis Singer; Czesław Miłosz|Czeslaw Milosz; Joseph Brodsky; Derek Walcott; Elias Canetti; William Golding; Mikhail Sholokhov|Mikhail Chólokhov; Ivan Bunin; Salvatore Quasimodo; Eugenio Montale; Giosuè Carducci; Imre Kertész; Gao Xingjian; J. M. G. Le Clézio|Le Clézio; Tomas Tranströmer; Halldór Laxness; Ivo Andrić; Giorgos Seferis; Odysseas Elytis; Jaroslav Seifert; François Mauriac; Saint-John Perse; Claude Simon; Patrick White; Heinrich Böll; Sigrid Undset; Grazia Deledda; John Galsworthy
8: Sully Prudhomme; Bjørnstjerne Bjørnson|Bjornstjerne Bjornson; Frédéric Mistral; José Echegaray; Rudolf Eucken|Rudolf Christoph Eucken; Paul Heyse; Gerhart Hauptmann; Verner von Heidenstam; Karl Gjellerup|Karl Adolph Gjellerup; Henrik Pontoppidan; Carl Spitteler; Jacinto Benavente; Władysław Reymont|Wladyslaw Reymont; Erik Axel Karlfeldt; Roger Martin du Gard; Frans Eemil Sillanpää|Sillanpää; Johannes V. Jensen|Johannes Vilhelm Jensen; Pär Lagerkvist; Shmuel Yosef Agnon|S. Y. Agnon; Nelly Sachs; Eyvind Johnson; Harry Martinson; Vicente Aleixandre
`,
    },
  ]),
};

export const ligasNovas: QuestionDef[] = novas([
  {
    // os 30 times da MLB (liga de beisebol dos EUA e do Canadá) em 2026
    id: 'mlb',
    t: 'Um time da MLB (beisebol)',
    a: `
1: New York Yankees|Yankees
2: Boston Red Sox|Red Sox; Los Angeles Dodgers|Dodgers
3: Chicago Cubs|Cubs; San Francisco Giants|Giants; New York Mets|Mets
4: Chicago White Sox|White Sox; St. Louis Cardinals|Saint Louis Cardinals|Cardinals; Houston Astros|Astros; Atlanta Braves|Braves; Philadelphia Phillies|Phillies; Toronto Blue Jays|Blue Jays; Miami Marlins|Marlins
5: Detroit Tigers|Tigers; Oakland Athletics|Athletics|Sacramento Athletics|A's; Los Angeles Angels|Angels; Texas Rangers|Rangers; Seattle Mariners|Mariners; San Diego Padres|Padres; Baltimore Orioles|Orioles; Cleveland Guardians|Guardians; Pittsburgh Pirates|Pirates; Minnesota Twins|Twins
6: Cincinnati Reds|Reds; Milwaukee Brewers|Brewers; Kansas City Royals|Royals; Colorado Rockies|Rockies; Arizona Diamondbacks|Diamondbacks; Tampa Bay Rays|Rays; Washington Nationals|Nationals
`,
  },
  {
    // os 32 times da NHL (liga de hóquei no gelo dos EUA e do Canadá) em 2026
    id: 'nhl',
    t: 'Um time da NHL (hóquei no gelo)',
    a: `
1: Chicago Blackhawks|Blackhawks
2: Boston Bruins|Bruins; New York Rangers|Rangers; Toronto Maple Leafs|Maple Leafs; Montreal Canadiens|Montréal Canadiens|Canadiens
3: Detroit Red Wings|Red Wings; Pittsburgh Penguins|Penguins; Los Angeles Kings|LA Kings|Kings; Vegas Golden Knights|Golden Knights; Philadelphia Flyers|Flyers; Edmonton Oilers|Oilers
4: Anaheim Ducks|Ducks; San Jose Sharks|Sharks; Tampa Bay Lightning|Lightning; Florida Panthers|Panthers; Washington Capitals|Capitals; Colorado Avalanche|Avalanche; New York Islanders|Islanders; New Jersey Devils|Devils; Vancouver Canucks|Canucks; Dallas Stars|Stars; Seattle Kraken|Kraken; Buffalo Sabres|Sabres
6: Calgary Flames|Flames; Ottawa Senators|Senators; Winnipeg Jets|Jets; Minnesota Wild|Wild; St. Louis Blues|Saint Louis Blues|Blues; Nashville Predators|Predators; Carolina Hurricanes|Hurricanes; Columbus Blue Jackets|Blue Jackets; Utah Mammoth|Mammoth|Utah Hockey Club
`,
  },
]);

export const bairrosNovas: QuestionDef[] = novas([
  {
    // os 96 distritos oficiais do município de São Paulo (Prefeitura de São Paulo)
    id: 'distritosp',
    t: 'Um distrito da cidade de São Paulo',
    a: `
1: Pinheiros; Mooca|Moóca; Sé
2: Liberdade; Santana; Butantã; Itaquera; Tatuapé; Vila Mariana; Morumbi; Lapa; Moema; Consolação; Bela Vista; Santo Amaro; Ipiranga
3: Itaim Bibi|Itaim; Perdizes; Jardim Paulista|Jardins; Brás; Penha; República; Santa Cecília; Barra Funda; Bom Retiro; Saúde; Jabaquara; Capão Redondo; Alto de Pinheiros; Campo Belo; Tucuruvi; Vila Prudente; Cidade Tiradentes
4: Belém; Cambuci; Pirituba; Freguesia do Ó|Freguesia; Brasilândia|Vila Brasilândia; Casa Verde; Vila Leopoldina; Campo Limpo; Grajaú; São Miguel|São Miguel Paulista; Guaianases; Sapopemba; Carrão; Vila Formosa; Vila Matilde; Vila Maria; Tremembé; Jaçanã; Parelheiros; Jardim Ângela; Rio Pequeno; Vila Sônia; Aricanduva; Cidade Ademar; Socorro; Água Rasa; Pari; Limão; Mandaqui; Perus; Jaguaré; Jaraguá
6: Vila Andrade; Vila Guilherme; Vila Medeiros; Cachoeirinha; Cursino; São Lucas; São Mateus; São Rafael; Iguatemi; Itaim Paulista; Ermelino Matarazzo; Ponte Rasa; Cangaíba; Artur Alvim; Cidade Líder; Parque do Carmo; José Bonifácio; Lajeado; Vila Curuçá; Vila Jacuí; Jardim Helena; Cidade Dutra; Pedreira; Campo Grande; Jardim São Luís; Sacomã; Raposo Tavares; São Domingos; Anhanguera; Jaguara; Marsilac
`,
  },
]);

export const mundoNovas: QuestionDef[] = novas([
  {
    // os 56 países membros da Comunidade das Nações (Commonwealth) em 2026
    id: 'commonwealth',
    t: 'Um país da Comunidade das Nações (Commonwealth)',
    r: 'membro hoje',
    a: `
1: Reino Unido|Inglaterra; Canadá; Austrália; Índia
2: Nova Zelândia; África do Sul; Jamaica; Paquistão
3: Nigéria; Quênia|Quénia; Singapura|Cingapura; Malásia; Bangladesh; Gana; Sri Lanka; Bahamas
4: Barbados; Trinidad e Tobago; Moçambique; Ruanda; Chipre; Malta; Fiji|Fidji; Uganda; Tanzânia; Camarões; Gabão; Togo; Zâmbia; Namíbia; Botsuana|Botswana; Maldivas; Ilhas Maurício|Maurício; Belize; Guiana
6: Antígua e Barbuda; Dominica; Granada; Santa Lúcia; São Cristóvão e Névis|São Cristóvão e Nevis; São Vicente e Granadinas; Papua-Nova Guiné|Papua Nova Guiné; Ilhas Salomão; Samoa; Tonga; Vanuatu; Kiribati; Nauru; Tuvalu; Seicheles; Serra Leoa; Gâmbia; Malawi|Malaui; Lesoto|Lesotho; Essuatíni|Eswatini|Suazilândia; Brunei
`,
  },
  {
    // todas as seleções que já jogaram a fase final da Eurocopa, de 1960 a 2024 (nomes históricos valem)
    id: 'euro',
    t: 'Uma seleção que já jogou a Eurocopa',
    r: 'fase final, de 1960 a 2024',
    a: `
1: Portugal; Espanha; França; Alemanha|Alemanha Ocidental; Itália
2: Inglaterra; Holanda|Países Baixos; Bélgica; Croácia
3: Suíça; Suécia; Dinamarca; Polônia|Polónia; Turquia; Grécia; Rússia; República Tcheca|Tchéquia|Chéquia; Áustria
4: Ucrânia; Sérvia; Escócia; País de Gales; Irlanda; Romênia|Roménia; Hungria; Noruega; Eslováquia; Eslovênia|Eslovénia; Islândia; Bulgária; União Soviética|URSS; Iugoslávia|Jugoslávia; Tchecoslováquia|Checoslováquia
6: Irlanda do Norte; Albânia; Finlândia; Macedônia do Norte|Macedónia do Norte; Letônia|Letónia; Geórgia; CEI|Comunidade dos Estados Independentes
`,
  },
]);
