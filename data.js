const source=(label,url)=>({label,url});
const data=[
{name:'Clas Ohlson',cat:'home',scope:'Clas Ohlson Group',year:'2025/26',type:'reported',ratio:55,note:['VD / medianersättning, omräknad till heltid.','CEO / median remuneration, full-time adjusted.'],sources:[{"label":"Annual report 2025/26 · S1-16 (PDF)","url":"https://about.clasohlson.com/files/documents/co-annualreport-2526.pdf"},{"label":"Clas Ohlson · official report archive","url":"https://about.clasohlson.com/en/sustainability/reports_and_documents"}]},
{name:'Axfood',alias:'Willys · Hemköp',cat:'food',scope:'Axfood Group',year:'2025',type:'reported',ratio:28,note:['Högst betald / medianersättning; faktisk ersättning under året.','Highest paid / median remuneration; actual compensation during the year.'],sources:[{"label":"Annual report 2025 · p. 83 (PDF)","url":"https://mb.cision.com/Main/1306/4310375/3943712.pdf#page=83"},{"label":"Axfood · annual report 2025 publication","url":"https://www.axfood.com/newsroom/press-releases/2026/02/axfood-publishes-annual-and-sustainability-report-2025/"},{"label":"Axfood · annual report 2024 publication (historical comparison, p. 79)","url":"https://www.axfood.com/newsroom/press-releases/2025/02/axfood-publishes-annual-and-sustainability-report-2024/"},{"label":"Axfood · official annual report archive","url":"https://www.axfood.com/investors/reports-and-presentations/annual-reports/"}]},
{name:'H&M',alias:'COS · ARKET · & Other Stories · H&M Home',cat:'fashion',scope:'H&M Group · global',year:'2025',type:'reported',ratio:90.4,note:['Högst betald / medianersättning, global personal.','Highest paid / median remuneration, global workforce.'],sources:[{"label":"Annual report 2025 · printed p. 102 (PDF)","url":"https://hmgroup.com/wp-content/uploads/2026/03/HM-Group-Annual-and-sustainability-report-2025.pdf#page=53"},{"label":"H&M Group · annual report 2025 publication","url":"https://hmgroup.com/news/h-m-hennes-mauritz-ab-publishes-its-annual-and-sustainability-report-2025/"}]},
{name:'Lindex',alias:'Stockmann',cat:'fashion',scope:'Lindex Group (Finland)',year:'2025',type:'reported',ratio:17.81,note:['Koncernmedian, heltidsjusterad. Metoden ändrades 2025.','Group median, full-time adjusted. Method changed in 2025.'],sources:[{"label":"Lindex Group · annual report 2025 · S1-16 (PDF)","url":"https://www.lindexgroup.com/wp-content/uploads/sites/5/2026/03/LindexGroup-Ar-2025.pdf"},{"label":"Lindex Group · official annual report archive (2025 and 2024)","url":"https://www.lindexgroup.com/en/investors/reports-and-publications/annual-reports-in-pdf-format/"}]},
{name:'Boozt',alias:'Booztlet',cat:'fashion',scope:'Boozt Group',year:'2025',type:'reported',ratio:29,note:['Koncernmedian; lön, förmåner, pension och periodiserad bonus.','Group median; salary, benefits, pension and period-adjusted bonus.'],sources:[{"label":"Annual report 2025 · pp. 65–66 (PDF)","url":"https://storage.mfn.se/dfadd7c7-d227-4293-b084-99295099a7a2/uk-boozt-annual-report-2025.pdf#page=65"},{"label":"Boozt Group · official reports and presentations","url":"https://www.booztgroup.com/reports-and-presentations"}]},
{name:'Lyko',cat:'beauty',scope:'Lyko Group',year:'2025',type:'proxy',ratio:2600000/(394400000/889),numerator:2600000,denominator:394400000/889,note:['VD:s totala ersättning / genomsnittlig lön per heltidstjänst (394,4 mkr / 889). Olika ersättningskomponenter; median saknas.','Total CEO compensation / average wage per FTE (SEK 394.4m / 889). Components differ; median unavailable.'],sources:[{"label":"Annual report 2025 · remuneration, note 9, FTE count (PDF)","url":"https://storage.mfn.se/b54fa2de-ec4f-42d5-8742-e335a44c673a/lyko-2025-eng-final.pdf"},{"label":"Lyko · annual report 2025 publication (Swedish and English reports)","url":"https://lyko.com/sv/om-lyko/investerare/finansiella-rapporter/lykos-ars---hallbarhetsredovisning-2025-har-publicerats"}]},
... [
['Alewalds','sport','','Alewalds Sport AB'],['ICA Gruppen','food','ICA · Apotek Hjärtat','ICA Gruppen'],['Mio','home','','Mio'],['Systembolaget','food','','Systembolaget'],['Kappahl','fashion','','Kappahl'],['Coop Sverige','food','','Coop Sverige AB'],['Apotek Hjärtat','health','','Swedish entity · ICA Gruppen'],['Cellbes','fashion','','Cellbes'],['Bygghemma','home','','Swedish division · BHG Group'],['IKEA Sverige','home','','IKEA Svenska Försäljnings AB'],['Hages Radio TV','electronics','','Hages Radio TV'],['Wassén Livs','food','','Independent ICA retailer'],['Y. Carlstedt AB','other','','Y. Carlstedt AB']
].map(([name,cat,alias,scope])=>({name,cat,alias,scope,year:'—',type:'unknown',ratio:null,note:['Ingen jämförbar medianbaserad koncernkvot har verifierats.','No comparable group-level median ratio has been verified.'],sources:[]})),
... [['Rusta','home'],['Kjell & Company','electronics'],['Apotea','health']].map(([name,cat])=>({name,cat,scope:name,year:'—',type:'unknown',ratio:null,note:['Ingen jämförbar kvot har verifierats i denna version.','No comparable ratio has been verified in this version.'],sources:[]}))];

data.push({name:'Byggmax',cat:'home',scope:'Byggmax Group',year:'2025',type:'reported',ratio:24,note:['Högst betald / medianersättning, justerad för deltid och delår; pension ingår.','Highest paid / median remuneration, adjusted for part-time and part-year employment; includes pensions.'],sources:[{"label":"Annual report 2025 · S1-16, p. 57 (PDF)","url":"https://om.byggmax.se/sites/byggmax/files/pr/202603302514-1.pdf?ts=1774968856#page=57"},{"label":"Byggmax · annual report 2025 publication","url":"https://om.byggmax.se/en/investors/financial-reports/byggmax-group-ab-publ-publishes-annual-and-sustainability-report-2025"}]});
const historyData={
 'Axfood':{prior:[{year:'2024',ratio:57.1}],comparable:false,note:['Redan 2024 användes avtalad heltidslön och utbetald rörlig ersättning för anställda den 1 december. År 2025 ingår alla som fått lön under året, med faktisk ersättning omräknad till helårsekvivalenter. Pension och avgångsvederlag ingår inte 2025. En mer heltäckande metod kan ge ett annat utfall; utan en omräknad jämförelsesiffra går det inte att särskilja metod- och löneeffekter.','In 2024 the calculation already used contracted full-time salary and paid variable remuneration for employees on 1 December. In 2025 everyone paid during the year is included, with actual remuneration converted to full-year equivalents. Pensions and severance are excluded in 2025. The broader method may produce a different result; without a restated comparison the method and pay effects cannot be separated.']},
 'Lindex':{prior:[{year:'2024',ratio:43.22}],comparable:false,note:['2025 års rapport anger att metoden ändrats till heltidsjusterade, faktiskt utbetalda ersättningar inklusive rörlig ersättning. Den högst betalda personens ersättning minskade också. Effekterna kan inte särskiljas.','The method changed to full-time-equivalent actual disbursements including variable pay. The highest-paid individual’s pay also decreased. The effects cannot be separated.']}
};
for(const d of data){if(d.name==='Axfood')d.note=['Högst betald / medianersättning, heltidsjusterad. Pension och avgångsvederlag ingår inte. Metodändring 2025.','Highest paid / median remuneration, full-time adjusted. Excludes pensions and severance. Method changed in 2025.'];d.id=d.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');d.history=d.type==='reported'?[...(historyData[d.name]?.prior||[]),{year:d.year,ratio:d.ratio}]:[];d.comparable=historyData[d.name]?.comparable??false;d.historyNote=historyData[d.name]?.note||null;}
// Brand relationships are separate from remuneration evidence; checked 2026-12-18.
const brandDirectory={
  "Clas Ohlson": {
    "groups": [
      {
        "label": [
          "Koncernens varumärken och försäljningskanaler",
          "Group brands and sales channels"
        ],
        "names": [
          "Teknikmagasinet",
          "Teknikdelar",
          "Batteriexperten",
          "PhoneLife",
          "Reservdelaronline",
          "Spares",
          "Zandparts",
          "Clas Fixare"
        ],
        "url": "https://about.clasohlson.com/en/about_us/brands_and_sales_channels"
      }
    ],
    "note": [
      "Teknikmagasinet ingår via PhoneLife sedan november 2025.",
      "Teknikmagasinet joined via PhoneLife in November 2025."
    ]
  },
  "Axfood": {
    "groups": [
      {
        "label": [
          "Kedjor och verksamheter",
          "Chains and operations"
        ],
        "names": [
          "Willys",
          "Hemköp",
          "City Gross",
          "Snabbgross",
          "Urban Deli",
          "Dagab"
        ],
        "url": "https://www.axfood.se/om-axfood/bolagsfamilj/"
      },
      {
        "label": [
          "Anslutna butikskoncept",
          "Affiliated store concepts"
        ],
        "names": [
          "Tempo",
          "Handlar'n",
          "Matöppet"
        ],
        "url": "https://www.axfood.se/om-axfood/bolagsfamilj/"
      },
      {
        "label": [
          "Delägda verksamheter",
          "Part-owned businesses"
        ],
        "names": [
          "Apohem",
          "Eurocash"
        ],
        "url": "https://www.axfood.com/newsroom/press-releases/2026/02/axfood-publishes-annual-and-sustainability-report-2025/"
      },
      {
        "label": [
          "Egna produktvarumärken (urval)",
          "Private-label products (selection)"
        ],
        "names": [
          "Garant",
          "Eldorado",
          "Minstingen",
          "Såklart",
          "Dazzley",
          "Spicefield",
          "Powerking",
          "Banderos",
          "Monte Castello",
          "Fraiche D'or",
          "Frischgold",
          "Fresca D'oro",
          "Omega",
          "Smart Pets"
        ],
        "url": "https://www.axfood.se/om-axfood/egna-varor/vara-varumarken/"
      }
    ],
    "note": [
      "Vissa butiker är handlarägda. Anslutning eller delägande innebär inte att butikens anställda omfattas av koncernkvoten.",
      "Some stores are independently owned. Affiliation or part-ownership does not establish that store employees are covered by the group ratio."
    ]
  },
  "H&M": {
    "groups": [
      {
        "label": [
          "Koncernens varumärken och verksamheter",
          "Group brands and businesses"
        ],
        "names": [
          "H&M Home",
          "H&M Move",
          "H&M Beauty",
          "COS",
          "Weekday",
          "Cheap Monday",
          "Monki",
          "& Other Stories",
          "ARKET",
          "Singular Society",
          "Sellpy"
        ],
        "url": "https://hmgroup.com/about-us/corporate-governance/company-management/"
      }
    ],
    "note": [
      "Sellpy ingår i koncernens New Growth & Ventures. Kvoten gäller koncernens rapporterade omfattning, inte en separat beräkning per varumärke.",
      "Sellpy is part of the group's New Growth & Ventures. The ratio reflects reported group coverage, not a separate calculation for each brand."
    ]
  },
  "Lindex": {
    "groups": [
      {
        "label": [
          "Koncernens verksamheter",
          "Group businesses"
        ],
        "names": [
          "Stockmann"
        ],
        "url": "https://www.lindexgroup.com/en/lindex-group/information-about-the-group/"
      }
    ]
  },
  "Boozt": {
    "groups": [
      {
        "label": [
          "Koncernens nätbutiker",
          "Group webstores"
        ],
        "names": [
          "Boozt.com",
          "Booztlet"
        ],
        "url": "https://www.booztgroup.com/whoweare"
      }
    ],
    "note": [
      "Externa varumärken som säljs på Boozt är inte automatiskt koncernens egna.",
      "Third-party brands sold by Boozt are not necessarily owned by the group."
    ]
  },
  "Lyko": {
    "groups": [
      {
        "label": [
          "Egna varumärken och koncept (urval)",
          "Own brands and concepts (selection)"
        ],
        "names": [
          "Make Up Store",
          "Scandinavian Soap Factory",
          "Lyko Fab Store"
        ],
        "url": "https://lyko.com/sv/om-lyko/investerare/finansiella-rapporter/lykos-ars---hallbarhetsredovisning-2025-har-publicerats"
      }
    ],
    "note": [
      "Externa varumärken i Lykos sortiment ingår inte i denna lista.",
      "Third-party brands sold by Lyko are not included in this list."
    ]
  },
  "ICA Gruppen": {
    "groups": [
      {
        "label": [
          "Koncernens verksamheter",
          "Group businesses"
        ],
        "names": [
          "ICA Sverige",
          "Apotek Hjärtat",
          "ICA Banken",
          "ICA Försäkring",
          "ICA Fastigheter"
        ],
        "url": "https://www.icagruppen.se/en/about-ica-gruppen/our-business/"
      },
      {
        "label": [
          "Handlarägda butiker",
          "Independently owned retail network"
        ],
        "names": [
          "ICA",
          "ICA Nära",
          "ICA Supermarket",
          "ICA Kvantum",
          "Maxi ICA Stormarknad"
        ],
        "url": "https://www.icagruppen.se/om-ica-gruppen/var-verksamhet/vara-bolag/ica-sverige/"
      }
    ],
    "note": [
      "ICA-handlarna äger och driver sina egna butiker. En koncernkvot är inte en lokal handlares kvot.",
      "ICA retailers own and operate their individual stores. A group ratio is not the local retailer's ratio."
    ]
  },
  "Apotek Hjärtat": {
    "groups": [
      {
        "label": [
          "Moderbolag",
          "Parent group"
        ],
        "names": [
          "ICA Gruppen"
        ],
        "url": "https://www.icagruppen.se/om-ica-gruppen/var-verksamhet/vara-bolag/apotek-hjartat/"
      }
    ]
  },
  "Kappahl": {
    "groups": [
      {
        "label": [
          "Koncernens varumärken",
          "Group brands"
        ],
        "names": [
          "Newbie"
        ],
        "url": "https://www.kappahl.com/en-us/om-kappahl-group/this-is-kappahl-group"
      }
    ]
  },
  "Bygghemma": {
    "groups": [
      {
        "label": [
          "Moderbolag och andra koncernbutiker (urval)",
          "Parent group and fellow group retailers (selection)"
        ],
        "names": [
          "BHG Group",
          "Nordic Nest",
          "Trademax",
          "Chilli",
          "Furniturebox",
          "Svenssons"
        ],
        "url": "https://careers.wearebhg.com/"
      },
      {
        "label": [
          "Koncernens varumärkesöversikt",
          "Group brand portfolio"
        ],
        "names": [
          "BHG"
        ],
        "url": "https://www.wearebhg.com/brands/"
      }
    ],
    "note": [
      "Detta är kopplingar till BHG Group, inte varumärken som ägs av Bygghemma självt. Den svenska Bygghemma-enheten har ingen verifierad mediankvot här.",
      "These are BHG Group connections, not brands owned by Bygghemma itself. No verified median ratio for the Swedish Bygghemma entity is listed here."
    ]
  },
  "Kjell & Company": {
    "groups": [
      {
        "label": [
          "Koncern och systerbutik",
          "Group and sister retailer"
        ],
        "names": [
          "Kjell Group",
          "AV-Cables"
        ],
        "url": "https://kjellgroup.com/en/about-us/"
      }
    ]
  },
  "Byggmax": {
    "groups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Skånska Byggvaror",
          "Right Price Tiles",
          "Grönt Fokus",
          "Næstved Lavpristræ",
          "Nordrum"
        ],
        "url": "https://om.byggmax.se/sites/byggmax/files/pr/202603302514-1.pdf?ts=1774968856#page=15"
      },
      {
        "label": [
          "Koncernens verksamhet",
          "Group operations"
        ],
        "names": [
          "Byggmax Studio"
        ],
        "url": "https://www.byggmax.se/"
      }
    ],
    "note": [
      "Koncernens rapporterade kvot är inte en separat kvot för varje varumärke eller eventuell franchisetagare.",
      "The reported group ratio is not a separate ratio for each brand or franchisee."
    ]
  }
};
for(const row of data){const entry=brandDirectory[row.name];if(entry){row.brandGroups=entry.groups;row.brandNote=entry.note||null;row.alias=entry.groups.flatMap(g=>g.names).join(' · ');}}
const tiers=[{id:'preferred',range:'1× – 5×',color:'#16805a'},{id:'acceptable',range:'5× – 10×',color:'#69a86d'},{id:'avoid',range:'10× – 20×',color:'#d5a142'},{id:'high',range:'20× – 50×',color:'#dd7944'},{id:'extreme',range:'50× +',color:'#d34c4c'},{id:'unrated',range:'—',color:'#999999'}];
const band=r=>r===null?tiers[5]:r<=5?tiers[0]:r<=10?tiers[1]:r<20?tiers[2]:r<50?tiers[3]:tiers[4];const finalBand=d=>d.type==='reported'?band(d.ratio):tiers[5];
function trend(d){if(d.history.length<2)return 'missing';if(!d.comparable)return 'break';const a=d.history.at(-2).ratio,b=d.history.at(-1).ratio;return b<a?'down':b>a?'up':'flat';}
