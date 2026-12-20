const source=(label,url)=>({label,url});
const data=[
{name:'Clas Ohlson',cat:'home',scope:'Clas Ohlson Group',year:'2025/26',type:'reported',ratio:55,note:['VD / medianersättning, omräknad till heltid.','CEO / median remuneration, full-time adjusted.'],sources:[{"label":"Annual report 2025/26 · S1-16 (PDF)","url":"https://about.clasohlson.com/files/documents/co-annualreport-2526.pdf"},{"label":"Clas Ohlson · official report archive","url":"https://about.clasohlson.com/en/sustainability/reports_and_documents"}]},
{name:'Axfood',alias:'Willys · Hemköp',cat:'food',scope:'Axfood Group',year:'2025',type:'reported',ratio:28,note:['Högst betald / medianersättning; faktisk ersättning under året.','Highest paid / median remuneration; actual compensation during the year.'],sources:[{"label":"Annual report 2025 · p. 83 (PDF)","url":"https://mb.cision.com/Main/1306/4310375/3943712.pdf#page=83"},{"label":"Axfood · annual report 2025 publication","url":"https://www.axfood.com/newsroom/press-releases/2026/02/axfood-publishes-annual-and-sustainability-report-2025/"},{"label":"Axfood · annual report 2024 publication (historical comparison, p. 79)","url":"https://www.axfood.com/newsroom/press-releases/2025/02/axfood-publishes-annual-and-sustainability-report-2024/"},{"label":"Axfood · official annual report archive","url":"https://www.axfood.com/investors/reports-and-presentations/annual-reports/"}]},
{name:'H&M',alias:'COS · ARKET · & Other Stories · H&M Home',cat:'fashion',scope:'H&M Group · global',year:'2025',type:'reported',ratio:90.4,note:['Högst betald / medianersättning, global personal.','Highest paid / median remuneration, global workforce.'],sources:[{"label":"Annual report 2025 · printed p. 102 (PDF)","url":"https://hmgroup.com/wp-content/uploads/2026/03/HM-Group-Annual-and-sustainability-report-2025.pdf#page=53"},{"label":"H&M Group · annual report 2025 publication","url":"https://hmgroup.com/news/h-m-hennes-mauritz-ab-publishes-its-annual-and-sustainability-report-2025/"}]},
{name:'Lindex',alias:'Stockmann',cat:'fashion',scope:'Lindex Group (Finland)',year:'2025',type:'reported',ratio:17.81,note:['Koncernmedian, heltidsjusterad. Metoden ändrades 2025.','Group median, full-time adjusted. Method changed in 2025.'],sources:[{"label":"Lindex Group · annual report 2025 · S1-16 (PDF)","url":"https://www.lindexgroup.com/wp-content/uploads/sites/5/2026/03/LindexGroup-Ar-2025.pdf"},{"label":"Lindex Group · official annual report archive (2025 and 2024)","url":"https://www.lindexgroup.com/en/investors/reports-and-publications/annual-reports-in-pdf-format/"}]},
{name:'Boozt',alias:'Booztlet',cat:'fashion',scope:'Boozt Group',year:'2025',type:'reported',ratio:29,note:['Koncernmedian; lön, förmåner, pension och periodiserad bonus.','Group median; salary, benefits, pension and period-adjusted bonus.'],sources:[{"label":"Annual report 2025 · pp. 65–66 (PDF)","url":"https://storage.mfn.se/dfadd7c7-d227-4293-b084-99295099a7a2/uk-boozt-annual-report-2025.pdf#page=65"},{"label":"Boozt Group · official reports and presentations","url":"https://www.booztgroup.com/reports-and-presentations"}]},
{name:'Lyko',cat:'beauty',scope:'Lyko Group',year:'2025',type:'unknown',ratio:null,note:['Ingen bolagsredovisad jämförbar ersättningskvot verifierad. Tidigare egen uppskattning har tagits bort enligt vår metod.','No comparable company-reported ratio verified. The previous project estimate has been withdrawn under our methodology.'],sources:[{"label":"Annual report 2025 · remuneration, note 9, FTE count (PDF)","url":"https://storage.mfn.se/b54fa2de-ec4f-42d5-8742-e335a44c673a/lyko-2025-eng-final.pdf"},{"label":"Lyko · annual report 2025 publication (Swedish and English reports)","url":"https://lyko.com/sv/om-lyko/investerare/finansiella-rapporter/lykos-ars---hallbarhetsredovisning-2025-har-publicerats"}]},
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
      "Axfoods kvot gäller koncernens anställda. Av 203 Hemköpsbutiker vid utgången av 2025 var 69 koncernägda och 134 handlarägda. Handlarägda butiker är separata arbetsgivare; deras löner ingår normalt inte i Axfoods koncernkvot. En anslutning eller ett delägande visar inte i sig att en verksamhets anställda ingår.",
      "Axfood\u0027s ratio covers group employees. Of 203 Hemköp stores at year-end 2025, 69 were group-owned and 134 retailer-owned. Independently owned stores are separate employers; their wages are normally outside Axfood\u0027s group ratio. Affiliation or partial ownership alone does not establish employee coverage."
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
      "Kvoten 24× gäller Byggmax Groups rapporterade personal i koncernens löne- och HR-system, inte en separat beräkning för varje varumärke, butik eller land. Pension ingår.",
      "The 24× ratio covers the employees reported through Byggmax Group payroll and HR systems, not a separate calculation for each brand, store or country. Pension costs are included."
    ]
  }
};
for(const row of data){const entry=brandDirectory[row.name];if(entry){row.brandGroups=entry.groups;row.brandNote=entry.note||null;row.alias=entry.groups.flatMap(g=>g.names).join(' · ');}}
const tiers=[{id:'preferred',range:'1× – 5×',color:'#16805a'},{id:'acceptable',range:'5× – 10×',color:'#69a86d'},{id:'avoid',range:'10× – 20×',color:'#d5a142'},{id:'high',range:'20× – 50×',color:'#dd7944'},{id:'extreme',range:'50× +',color:'#d34c4c'},{id:'unrated',range:'—',color:'#999999'}];
const band=r=>r===null?tiers[5]:r<=5?tiers[0]:r<=10?tiers[1]:r<20?tiers[2]:r<50?tiers[3]:tiers[4];const finalBand=d=>d.type==='reported'&&!d.ratingExcluded?band(d.ratio):tiers[5];
function trend(d){if(d.history.length<2)return 'missing';if(!d.comparable)return 'break';const a=d.history.at(-2).ratio,b=d.history.at(-1).ratio;return b<a?'down':b>a?'up':'flat';}

// Swedish retail expansion, researched 2026-12-18. Unverified report leads remain unrated.
const expansionPatches={
  "ICA Gruppen": {
    "sources": [
      {
        "label": "Official report / report publication",
        "url": "https://www.icagruppen.se/arkiv/pressmeddelandearkiv/2026/ica-gruppen-publicerar-arsredovisning-for-2025/"
      }
    ],
    "note": [
      "2025 års rapport anger 40 % för högst betald jämfört med medianersättning för svenska anställda. Enheten och omfattningen gör att en jämförbar koncernkvot inte verifierats.",
      "The 2025 report labels 40% for highest-paid versus median remuneration of Swedish employees. Unit and scope prevent verification of a comparable group-wide ratio."
    ]
  },
  "Systembolaget": {
    "sources": [
      {
        "label": "Official report / report publication",
        "url": "https://www.omsystembolaget.se/foretagsfakta/systembolaget-i-siffror/ansvarsredovisning/"
      },
      {
        "label": "Responsibility report 2025 (PDF)",
        "url": "https://www.omsystembolaget.se/globalassets/pdf/ansvarsredovisning/ansvarsredovisning-2025.pdf"
      }
    ]
  },
  "Kappahl": {
    "sources": [
      {
        "label": "Official report / report publication",
        "url": "https://www.kappahl.com/en-us/about-kappahl-group/media--news/news/2026/kappahl-group-doubles-revenue-from-circular-business-and-continues-to-reduce-climate-emissions"
      },
      {
        "label": "Official report / report publication",
        "url": "https://www.kappahl.com/sv-se/about-kappahl-group/sustainability/hallbarhetsrapporter"
      },
      {
        "label": "2025 report · registry copy, p. 71 (PDF)",
        "url": "https://data.brreg.no/regnskapsregisteret/regnskap/aarsregnskap/kopi/947659138/2025#page=71"
      }
    ],
    "note": [
      "2025: 13,7 anges med procentenhet för heltidsjusterad svensk personal. Koncernomfattning och enhet behöver bekräftas.",
      "2025: 13.7 is labelled as a percentage for FTE-adjusted Swedish staff. Group scope and unit require confirmation."
    ]
  },
  "Rusta": {
    "sources": [
      {
        "label": "Official report / report publication",
        "url": "https://investors.rusta.com/en/rusta-publishes-annual-and-sustainability-report-for-the-financial-year-2025-26/"
      },
      {
        "label": "Annual report 2025/26 (PDF)",
        "url": "https://storage.mfn.se/ee98d318-828d-410d-8de5-bc10a5702357/rusta-ar2526-eng.pdf"
      }
    ]
  },
  "Kjell & Company": {
    "sources": [
      {
        "label": "Official report / report publication",
        "url": "https://kjellgroup.com/en/mfn_news/kjell-group-publishes-annual-and-sustainability-report-2025/"
      },
      {
        "label": "Annual report 2025 (PDF)",
        "url": "https://storage.mfn.se/11512923-d7bb-413a-b5f6-2e876ad66b32/kjell-group-annual-report-2025.pdf"
      }
    ]
  },
  "Apotea": {
    "sources": [
      {
        "label": "Official report / report publication",
        "url": "https://ir.apotea.se/gov/%C3%A5rsst%C3%A4mmor/%C3%A5rsst%C3%A4mma2026"
      },
      {
        "label": "Annual report 2025 (PDF)",
        "url": "https://storage.mfn.se/fa07042c-8531-4172-9a3f-2d5ce6bd9cc5/arsredovisning-2025.pdf"
      }
    ]
  }
};
for(const r of data){const p=expansionPatches[r.name];if(p){r.sources=[...p.sources,...r.sources];if(p.note)r.note=p.note;}}
const expansionRows=[
  {
    "name": "Ellos Group",
    "cat": "fashion",
    "scope": "Ellos Holding AB (publ) · group",
    "year": "2025",
    "type": "reported",
    "ratio": 11.8,
    "note": [
      "VD / medianersättning för övriga anställda; fast och rörlig ersättning samt skattepliktiga förmåner, exklusive pension.",
      "CEO / median remuneration of other employees; fixed and variable pay and taxable benefits, excluding pensions."
    ],
    "sources": [
      {
        "label": "Annual report 2025 · S1-16, p. 64 (PDF)",
        "url": "https://www.ellosgroup.se/sites/ellos-group/files/pr/202604159254-2.pdf?ts=1776322159#page=64"
      },
      {
        "label": "Official report / report publication",
        "url": "https://www.ellosgroup.se/sv/node/782"
      }
    ],
    "history": [
      {
        "year": "2024",
        "ratio": 15.5
      },
      {
        "year": "2025",
        "ratio": 11.8
      }
    ],
    "comparable": true,
    "historyNote": [
      "2025 års rapport anger lägre rörlig ersättning till VD som förklaring till nedgången.",
      "The 2025 report attributes the decrease to lower variable CEO remuneration."
    ],
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Ellos",
          "Jotex",
          "Homeroom",
          "Elpy"
        ],
        "url": "https://www.ellosgroup.se/sv/node/782"
      }
    ],
    "id": "ellos-group",
    "alias": "Ellos · Jotex · Homeroom · Elpy"
  },
  {
    "name": "Bokusgruppen",
    "cat": "books",
    "scope": "Bokusgruppen AB (publ) · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Tabellen om högsta ersättning jämfört med medianlön visar 9,48 (2025), 7,74 (2024), 9,58 (2023), men anger procent som enhet. Möjlig kvot under 10; enhet och omfattning behöver bekräftas. BTJ ingår först 2025.",
      "The highest-pay/median-pay table shows 9.48 (2025), 7.74 (2024), 9.58 (2023), but labels the unit as percent. Potential ratio below 10; unit and scope require confirmation. BTJ is included from 2025."
    ],
    "sources": [
      {
        "label": "Annual and sustainability report 2025 · p. 51 (PDF)",
        "url": "https://www.bokusgruppen.com/files/mfn/reports/2026-03-26/bokusgruppen-ab-publ-ars-och-hallbarhetsredovisning-2025.pdf#page=51"
      },
      {
        "label": "Official report / report publication",
        "url": "https://www.bokusgruppen.com/investerare/rapporter/2026/bokusgruppen-publicerar-ars-och-hallbarhetsredovisning-for-2025/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Bokus",
          "Akademibokhandeln",
          "Bokus Play",
          "BTJ"
        ],
        "url": "https://www.bokusgruppen.com/files/mfn/reports/2026-03-26/bokusgruppen-ab-publ-ars-och-hallbarhetsredovisning-2025.pdf"
      }
    ],
    "id": "bokusgruppen",
    "alias": "Bokus · Akademibokhandeln · Bokus Play · BTJ"
  },
  {
    "name": "New Wave Group",
    "cat": "fashion",
    "scope": "New Wave Group AB (publ) · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "2025: 3,9 är ett genomsnitt av dotterbolagens VD/median-kvoter, inte koncernens högsta ersättning dividerad med koncernmedianen. Ingen grön klassning.",
      "2025: 3.9 averages subsidiary CEO/median ratios rather than dividing the group's highest compensation by the group median. Not eligible for a green rating."
    ],
    "sources": [
      {
        "label": "Sustainability report 2025 · printed p. 82 (PDF)",
        "url": "https://www.nwg.se/globalassets/reports/arsredovisningar/en/2025/nwg_sustainability_en_2025_lq.pdf#page=50"
      },
      {
        "label": "Company information / retail operations",
        "url": "https://www.nwg.se/en/about-new-wave-group/operating-segments/gifts-and-home-furnishings/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Craft",
          "Kosta Boda",
          "Orrefors",
          "Sagaform",
          "Tenson"
        ],
        "url": "https://www.nwg.se/en/our-brands/"
      }
    ],
    "id": "new-wave-group",
    "alias": "Craft · Kosta Boda · Orrefors · Sagaform · Tenson"
  },
  {
    "name": "BHG Group",
    "cat": "home",
    "scope": "BHG Group AB (publ) · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "2025: rapporterad 3,0 är ett genomsnitt av kvoter i koncernens bolag. Inte en verifierad koncernövergripande medianersättningskvot.",
      "2025: reported 3.0 averages ratios across group companies. It is not a verified group-wide median remuneration ratio."
    ],
    "sources": [
      {
        "label": "Annual report 2025 · p. 67 (PDF)",
        "url": "https://storage.mfn.se/c5848800-b33b-4433-883d-602be5ba08d4/bhg-group-ab-annual-report-2025.pdf#page=67"
      },
      {
        "label": "Official report / report publication",
        "url": "https://www.wearebhg.com/investors/financial-reports/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Bygghemma",
          "Nordic Nest",
          "Trademax",
          "Chilli",
          "Furniturebox",
          "Svenssons"
        ],
        "url": "https://www.wearebhg.com/brands/"
      }
    ],
    "id": "bhg-group",
    "alias": "Bygghemma · Nordic Nest · Trademax · Chilli · Furniturebox · Svenssons"
  },
  {
    "name": "Synsam",
    "cat": "health",
    "scope": "Synsam AB (publ) · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "2025: 34,4 baseras på genomsnittlig ersättning, inte median. Pension ingår, sociala avgifter exkluderas.",
      "2025: 34.4 uses mean remuneration rather than median; includes pension and excludes social security contributions."
    ],
    "sources": [
      {
        "label": "Annual report 2025 · p. 84 (PDF)",
        "url": "https://www.synsamgroup.com/sv/wp-content/uploads/sites/4/2021/10/wkr0006-56.pdf#page=84"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "id": "synsam"
  },
  {
    "name": "Dustin",
    "cat": "electronics",
    "scope": "Dustin Group AB (publ) · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "2024/25: rapporten visar 12,9 för fast lön med metodbegränsningar. Nyare årsrapport 2025/26 lokaliserad men jämförbar totalersättningskvot ej verifierad.",
      "2024/25: the report shows 12.9 for fixed salary with methodological limitations. A newer 2025/26 report was located, but comparable total remuneration ratio is not verified."
    ],
    "sources": [
      {
        "label": "Annual report 2024/25 · p. 63 (PDF)",
        "url": "https://www.dustingroup.com/sites/dustin/files/pr/202511182295-1.pdf#page=63"
      },
      {
        "label": "Official report / report publication",
        "url": "https://www.dustingroup.com/en/press/annual-and-sustainability-report-dustin-group-2499016"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "id": "dustin"
  },
  {
    "name": "Apoteket",
    "cat": "health",
    "scope": "Apoteket AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Ingen jämförbar medianbaserad ersättningskvot verifierad. Länkarna är underlag för vidare granskning, inte belägg för en viss kvot.",
      "No comparable median remuneration ratio verified. Links are leads for further review, not evidence of a particular ratio."
    ],
    "sources": [
      {
        "label": "Official report / report publication",
        "url": "https://www.apoteket.se/om-apoteket/finansiella-rapporter/"
      },
      {
        "label": "Annual report 2025 (PDF)",
        "url": "https://www.apoteket.se/imagevault/publishedmedia/9qmyf4w3lam5ljzczugl/apoteket-arsredovisning-2025.pdf"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "id": "apoteket"
  },
  {
    "name": "Åhléns",
    "cat": "home",
    "scope": "Åhléns Group AB (publ) · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Ingen jämförbar medianbaserad ersättningskvot verifierad. Länkarna är underlag för vidare granskning, inte belägg för en viss kvot.",
      "No comparable median remuneration ratio verified. Links are leads for further review, not evidence of a particular ratio."
    ],
    "sources": [
      {
        "label": "Official report / report publication",
        "url": "https://www.ahlensgroup.se/en/ahlens-group-ab-publ-publishes-annual-report-for-the-2025-2026-financial-year/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Åhléns",
          "Designtorget",
          "Åhléns Outlet"
        ],
        "url": "https://www.ahlensgroup.se/en/"
      }
    ],
    "id": "ahlens",
    "alias": "Åhléns · Designtorget · Åhléns Outlet"
  },
  {
    "name": "Jula",
    "cat": "home",
    "scope": "Jula Holding AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Ingen jämförbar medianbaserad ersättningskvot verifierad. Länkarna är underlag för vidare granskning, inte belägg för en viss kvot.",
      "No comparable median remuneration ratio verified. Links are leads for further review, not evidence of a particular ratio."
    ],
    "sources": [
      {
        "label": "Annual report 2025 (PDF)",
        "url": "https://storage.googleapis.com/julaholding-com/media/documents/Annual_Report_Jula_Holding_2025.pdf"
      },
      {
        "label": "Official report / report publication",
        "url": "https://julaholding.com/en/sustainable-business/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Jula",
          "Hööks"
        ],
        "url": "https://julaholding.com/en/our-companies/"
      }
    ],
    "id": "jula",
    "alias": "Jula · Hööks"
  },
  {
    "name": "Stadium",
    "cat": "sport",
    "scope": "Stadium AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Ingen jämförbar medianbaserad ersättningskvot verifierad. Länkarna är underlag för vidare granskning, inte belägg för en viss kvot.",
      "No comparable median remuneration ratio verified. Links are leads for further review, not evidence of a particular ratio."
    ],
    "sources": [
      {
        "label": "Official report / report publication",
        "url": "https://www.stadium.se/sustainability/reports-and-governance-documents"
      },
      {
        "label": "Company information / retail operations",
        "url": "https://www.stadium.se/about-stadium"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "id": "stadium"
  },
  {
    "name": "Biltema",
    "cat": "home",
    "scope": "Biltema Sweden AB · Swedish entity",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Ingen jämförbar medianbaserad ersättningskvot verifierad. Länkarna är underlag för vidare granskning, inte belägg för en viss kvot.",
      "No comparable median remuneration ratio verified. Links are leads for further review, not evidence of a particular ratio."
    ],
    "sources": [
      {
        "label": "Sustainability report 2024 (PDF)",
        "url": "https://www.biltema.se/globalassets/environment/sustainability-report-2024-may-7-v2.pdf#page=5"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "id": "biltema"
  },
  {
    "name": "Gekås Ullared",
    "cat": "home",
    "scope": "Gekås Ullared AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Ingen jämförbar medianbaserad ersättningskvot verifierad. Länkarna är underlag för vidare granskning, inte belägg för en viss kvot.",
      "No comparable median remuneration ratio verified. Links are leads for further review, not evidence of a particular ratio."
    ],
    "sources": [
      {
        "label": "Company information / retail operations",
        "url": "https://www.gekas.se/om-oss/"
      },
      {
        "label": "Company information / retail operations",
        "url": "https://www.gekas.se/om-oss/gekas-ullared-i-siffror/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "id": "gekas-ullared"
  },
  {
    "name": "Bergendahls",
    "cat": "home",
    "scope": "Bergendahl Invest AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Ingen jämförbar medianbaserad ersättningskvot verifierad. Länkarna är underlag för vidare granskning, inte belägg för en viss kvot.",
      "No comparable median remuneration ratio verified. Links are leads for further review, not evidence of a particular ratio."
    ],
    "sources": [
      {
        "label": "Company information / retail operations",
        "url": "https://bergendahls.se/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "EKO"
        ],
        "url": "https://bergendahls.se/eko-2/"
      }
    ],
    "id": "bergendahls",
    "alias": "EKO"
  },
  {
    "name": "Granit",
    "cat": "home",
    "scope": "Granit Funktion & Förvaring AB · Swedish retail entity",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Ingen jämförbar medianbaserad ersättningskvot verifierad. Länkarna är underlag för vidare granskning, inte belägg för en viss kvot.",
      "No comparable median remuneration ratio verified. Links are leads for further review, not evidence of a particular ratio."
    ],
    "sources": [
      {
        "label": "Company information / retail operations",
        "url": "https://www.granit.com/se/miljopolicy/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "id": "granit"
  },
  {
    "name": "Elgiganten",
    "cat": "electronics",
    "scope": "Elgiganten AB · Swedish entity",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Ingen jämförbar medianbaserad ersättningskvot verifierad. Länkarna är underlag för vidare granskning, inte belägg för en viss kvot.",
      "No comparable median remuneration ratio verified. Links are leads for further review, not evidence of a particular ratio."
    ],
    "sources": [
      {
        "label": "2024/25 company report (PDF)",
        "url": "https://www.elgiganten.se/resource/blob/6448508/bea79d3c25b7885ac741800c13c92a13/elgiganten-arsredovisning-2425-data.pdf"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "id": "elgiganten"
  },
  {
    "name": "NetOnNet",
    "cat": "electronics",
    "scope": "NetOnNet AB · Swedish entity within Komplett Group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Ingen jämförbar medianbaserad ersättningskvot verifierad. Länkarna är underlag för vidare granskning, inte belägg för en viss kvot.",
      "No comparable median remuneration ratio verified. Links are leads for further review, not evidence of a particular ratio."
    ],
    "sources": [
      {
        "label": "Parent report 2025 · subsidiary information (PDF)",
        "url": "https://www.komplettgroup.com/media/5hijglgq/appendix-to-items-4-7-and-16-annual-and-sustainability-report-2025.pdf"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "id": "netonnet"
  },
  {
    "name": "Webhallen",
    "cat": "electronics",
    "scope": "Webhallen Sverige AB · Swedish entity within Komplett Group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Ingen jämförbar medianbaserad ersättningskvot verifierad. Länkarna är underlag för vidare granskning, inte belägg för en viss kvot.",
      "No comparable median remuneration ratio verified. Links are leads for further review, not evidence of a particular ratio."
    ],
    "sources": [
      {
        "label": "Parent report 2025 · subsidiary information (PDF)",
        "url": "https://www.komplettgroup.com/media/5hijglgq/appendix-to-items-4-7-and-16-annual-and-sustainability-report-2025.pdf"
      },
      {
        "label": "Company information / retail operations",
        "url": "https://career.webhallen.com/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "id": "webhallen"
  },
  {
    "name": "Komplett Sverige",
    "cat": "electronics",
    "scope": "Komplett Services Sweden AB · Swedish entity",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Ingen jämförbar medianbaserad ersättningskvot verifierad. Länkarna är underlag för vidare granskning, inte belägg för en viss kvot.",
      "No comparable median remuneration ratio verified. Links are leads for further review, not evidence of a particular ratio."
    ],
    "sources": [
      {
        "label": "Parent report 2025 · subsidiary information (PDF)",
        "url": "https://www.komplettgroup.com/media/5hijglgq/appendix-to-items-4-7-and-16-annual-and-sustainability-report-2025.pdf"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "id": "komplett-sverige"
  },
  {
    "name": "POWER",
    "cat": "electronics",
    "scope": "Power Sverige AB · Swedish entity",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Ingen jämförbar medianbaserad ersättningskvot verifierad. Länkarna är underlag för vidare granskning, inte belägg för en viss kvot.",
      "No comparable median remuneration ratio verified. Links are leads for further review, not evidence of a particular ratio."
    ],
    "sources": [
      {
        "label": "Company information / retail operations",
        "url": "https://www.power.se/kundservice/om-power/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "id": "power"
  },
  {
    "name": "Dollarstore",
    "cat": "home",
    "scope": "Dollarstore AB · Swedish entity within Tokmanni Group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Ingen jämförbar medianbaserad ersättningskvot verifierad. Länkarna är underlag för vidare granskning, inte belägg för en viss kvot.",
      "No comparable median remuneration ratio verified. Links are leads for further review, not evidence of a particular ratio."
    ],
    "sources": [
      {
        "label": "Company information / retail operations",
        "url": "https://www.dollarstore.se/om-dollarstore"
      },
      {
        "label": "Parent financial and sustainability reports 2025",
        "url": "https://tokmannigroup.com/en/investors/reports-and-presentations/financial-corporate-governance-and-sustainability-reports-2025/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "id": "dollarstore"
  },
  {
    "name": "KICKS",
    "cat": "beauty",
    "scope": "KICKS Kosmetikkedjan AB · Swedish entity",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Ingen jämförbar medianbaserad ersättningskvot verifierad. Länkarna är underlag för vidare granskning, inte belägg för en viss kvot.",
      "No comparable median remuneration ratio verified. Links are leads for further review, not evidence of a particular ratio."
    ],
    "sources": [
      {
        "label": "Official report / report publication",
        "url": "https://www.kicks.se/om-kicks/hallbarhet/hallbarhetsrapport"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "id": "kicks"
  },
  {
    "name": "Kronans Apotek",
    "cat": "health",
    "scope": "Kronans Apotek AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Ingen jämförbar medianbaserad ersättningskvot verifierad. Länkarna är underlag för vidare granskning, inte belägg för en viss kvot.",
      "No comparable median remuneration ratio verified. Links are leads for further review, not evidence of a particular ratio."
    ],
    "sources": [
      {
        "label": "Official report / report publication",
        "url": "https://www.kronansapotek.se/om-oss/hallbarhet/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "id": "kronans-apotek"
  },
  {
    "name": "DOZ Apotek",
    "cat": "health",
    "scope": "Admenta Sweden AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Ingen jämförbar medianbaserad ersättningskvot verifierad. Länkarna är underlag för vidare granskning, inte belägg för en viss kvot.",
      "No comparable median remuneration ratio verified. Links are leads for further review, not evidence of a particular ratio."
    ],
    "sources": [
      {
        "label": "Company information / retail operations",
        "url": "https://dozapotek.se/om-doz-apotek"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "id": "doz-apotek"
  },
  {
    "name": "MEDS",
    "cat": "health",
    "scope": "MEDS Apotek AB (publ)",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Ingen jämförbar medianbaserad ersättningskvot verifierad. Länkarna är underlag för vidare granskning, inte belägg för en viss kvot.",
      "No comparable median remuneration ratio verified. Links are leads for further review, not evidence of a particular ratio."
    ],
    "sources": [
      {
        "label": "Official report / report publication",
        "url": "https://corporate.meds.se/media/pressmeddelanden/2026/meds-publicerar-arsredovisning-for-2025/"
      },
      {
        "label": "Annual report 2025 (PDF)",
        "url": "https://corporate.meds.se/files/Bolagsstammor/2026/meds_arsredovisning_2025_final_ir-site-version.pdf"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "id": "meds"
  },
  {
    "name": "INTERSPORT",
    "cat": "sport",
    "scope": "Intersport AB · Swedish entity",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Ingen jämförbar medianbaserad ersättningskvot verifierad. Länkarna är underlag för vidare granskning, inte belägg för en viss kvot.",
      "No comparable median remuneration ratio verified. Links are leads for further review, not evidence of a particular ratio."
    ],
    "sources": [
      {
        "label": "Official report / report publication",
        "url": "https://www.intersport.se/vart-ansvar"
      },
      {
        "label": "Company information / retail operations",
        "url": "https://www.intersport.se/kundservice/vid-kop-shop-on-line/allmanna-kopvillkor"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "id": "intersport"
  },
  {
    "name": "XXL",
    "cat": "sport",
    "scope": "XXL Sport & Vildmark AB · Swedish entity",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Ingen jämförbar medianbaserad ersättningskvot verifierad. Länkarna är underlag för vidare granskning, inte belägg för en viss kvot.",
      "No comparable median remuneration ratio verified. Links are leads for further review, not evidence of a particular ratio."
    ],
    "sources": [
      {
        "label": "Company information / retail operations",
        "url": "https://www.xxl.se/kundservice/koepvillkor"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "id": "xxl"
  },
  {
    "name": "Outnorth",
    "cat": "sport",
    "scope": "Outnorth AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Ingen jämförbar medianbaserad ersättningskvot verifierad. Länkarna är underlag för vidare granskning, inte belägg för en viss kvot.",
      "No comparable median remuneration ratio verified. Links are leads for further review, not evidence of a particular ratio."
    ],
    "sources": [
      {
        "label": "Company information / retail operations",
        "url": "https://www.outnorth.com/se/kopvillkor"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "id": "outnorth"
  },
  {
    "name": "Naturkompaniet",
    "cat": "sport",
    "scope": "Naturkompaniet AB · Swedish entity",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Ingen jämförbar medianbaserad ersättningskvot verifierad. Länkarna är underlag för vidare granskning, inte belägg för en viss kvot.",
      "No comparable median remuneration ratio verified. Links are leads for further review, not evidence of a particular ratio."
    ],
    "sources": [
      {
        "label": "Company information / retail operations",
        "url": "https://www.naturkompaniet.se/service/om-naturkompaniet/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "id": "naturkompaniet"
  },
  {
    "name": "RevolutionRace",
    "cat": "sport",
    "scope": "RVRC Holding AB (publ) · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Ingen jämförbar medianbaserad ersättningskvot verifierad. Länkarna är underlag för vidare granskning, inte belägg för en viss kvot.",
      "No comparable median remuneration ratio verified. Links are leads for further review, not evidence of a particular ratio."
    ],
    "sources": [
      {
        "label": "Official report / report publication",
        "url": "https://corporate.revolutionrace.com/en/press-releases/publication-of-rvrc-holdings-annual-report-including-the-sustainability-report-2025-26"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "RevolutionRace",
          "ICANIWILL"
        ],
        "url": "https://corporate.revolutionrace.com/en/press-releases/notice-of-annual-general-meeting-in-rvrc-holding-ab-publ-4/"
      }
    ],
    "id": "revolutionrace",
    "alias": "RevolutionRace · ICANIWILL"
  },
  {
    "name": "CDON Group",
    "cat": "electronics",
    "scope": "CDON AB (publ) · marketplace group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Ingen jämförbar medianbaserad ersättningskvot verifierad. Länkarna är underlag för vidare granskning, inte belägg för en viss kvot.",
      "No comparable median remuneration ratio verified. Links are leads for further review, not evidence of a particular ratio."
    ],
    "sources": [
      {
        "label": "Official report / report publication",
        "url": "https://investors.cdon.com/en/press-releases/press-releases/press-release/?slug=d37dca80-c27c-47bc-ba1e-dcd5564f2e70"
      },
      {
        "label": "Annual report 2025 (PDF)",
        "url": "https://storage.mfn.se/a1627483-9382-454f-ba32-0fd4cbbbf37f/cdon-group-annual-report-2025.pdf"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "CDON",
          "Fyndiq"
        ],
        "url": "https://storage.mfn.se/a1627483-9382-454f-ba32-0fd4cbbbf37f/cdon-group-annual-report-2025.pdf"
      }
    ],
    "id": "cdon-group",
    "alias": "CDON · Fyndiq"
  },
  {
    "name": "Nelly",
    "cat": "fashion",
    "scope": "Nelly Group AB (publ) · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Ingen jämförbar medianbaserad ersättningskvot verifierad. Länkarna är underlag för vidare granskning, inte belägg för en viss kvot.",
      "No comparable median remuneration ratio verified. Links are leads for further review, not evidence of a particular ratio."
    ],
    "sources": [
      {
        "label": "Annual report 2025 (PDF)",
        "url": "https://www.nellygroup.com/files/documents/nelly-group-ab-annual-report-2025-eng-final.pdf"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "id": "nelly"
  },
  {
    "name": "Björn Borg",
    "cat": "fashion",
    "scope": "Björn Borg AB (publ) · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Ingen jämförbar medianbaserad ersättningskvot verifierad. Länkarna är underlag för vidare granskning, inte belägg för en viss kvot.",
      "No comparable median remuneration ratio verified. Links are leads for further review, not evidence of a particular ratio."
    ],
    "sources": [
      {
        "label": "Official report / report publication",
        "url": "https://corporate.bjornborg.com/pressreleases/bjorn-borg-annual-report-2025"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "id": "bjorn-borg"
  },
  {
    "name": "MEKO",
    "cat": "auto",
    "scope": "MEKO AB (publ) · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Ingen jämförbar medianbaserad ersättningskvot verifierad. Länkarna är underlag för vidare granskning, inte belägg för en viss kvot.",
      "No comparable median remuneration ratio verified. Links are leads for further review, not evidence of a particular ratio."
    ],
    "sources": [
      {
        "label": "Official report / report publication",
        "url": "https://meko.com/news/pr/2026-04-15-meko-publishes-annual-and-sustainability-report-for-2025/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "id": "meko"
  },
  {
    "name": "Bilia",
    "cat": "auto",
    "scope": "Bilia AB (publ) · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Ingen jämförbar medianbaserad ersättningskvot verifierad. Länkarna är underlag för vidare granskning, inte belägg för en viss kvot.",
      "No comparable median remuneration ratio verified. Links are leads for further review, not evidence of a particular ratio."
    ],
    "sources": [
      {
        "label": "Annual report 2025 · issuer announcement via Nasdaq",
        "url": "https://view.news.eu.nasdaq.com/view?id=b3f4e4605ac141e22756c025c8b7023f7&lang=en&src=listed"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "id": "bilia"
  },
  {
    "name": "Thule",
    "cat": "sport",
    "scope": "Thule Group AB (publ) · group, direct-to-consumer sales",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Ingen jämförbar medianbaserad ersättningskvot verifierad. Länkarna är underlag för vidare granskning, inte belägg för en viss kvot.",
      "No comparable median remuneration ratio verified. Links are leads for further review, not evidence of a particular ratio."
    ],
    "sources": [
      {
        "label": "Official report / report publication",
        "url": "https://www.thulegroup.com/en/press/thule-publishes-its-annual-report-and-sustainability-report-2025-2442813"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "id": "thule"
  }
];
data.push(...expansionRows);

// Additional primary source for the Hemköp ownership distinction.
data.find(d=>d.name==='Axfood').sources.push({"label":"Hemköp · ownership and store counts 2025","url":"https://www.axfood.com/about-axfood/the-axfood-family/hemkop/"});

// Coverage policy: prioritize retail groups or entities with >= SEK 100m net sales or >= 50 employees; smaller verified median ratios qualify as exceptions.
const coveragePolicy={minNetSalesSEK:100000000,minEmployees:50,verifiedMedianException:true};
const localStoreWarnings={
  "Axfood": {
    "sv": "Kontrollera din lokala butik. Axfoods 28× avser koncernens egen personal, inklusive direktanställda hos dotterbolag som Dagab. Handlarägda Hemköp, Tempo, Handlar’n och Matöppet har egna arbetsgivare. Deras lönekvoter är inte fastställda här. Butikerna har dock affärsavtal med Axfood och får varor via Dagab. Kontrollera ägare och organisationsnummer på kvittot eller fråga butiken innan du använder koncernkvoten för ditt butiksval.",
    "en": "Check your local store. Axfood's 28× covers its group employees, including direct employees of subsidiaries such as Dagab. Independently owned Hemköp, Tempo, Handlar'n and Matöppet stores have separate employers. Their own pay ratios are not established here. They do have commercial arrangements with Axfood and receive supplies via Dagab. Check the owner and company registration number on your receipt or ask the store before using the group ratio in your shopping decision.",
    "url": "https://www.hemkop.se/butik-sok",
    "label": [
      "Hitta din Hemköpsbutik",
      "Find your Hemköp store"
    ]
  },
  "ICA Gruppen": {
    "sv": "Kontrollera din lokala butik. ICA-handlarna äger och driver egna butiksbolag. Koncernens ersättningsuppgifter är inte den enskilda handlarens lönekvot. Kontrollera butiksbolag och organisationsnummer på kvittot eller fråga butiken.",
    "en": "Check your local store. ICA retailers own and operate separate store companies. Group remuneration information is not the individual retailer's pay ratio. Check the store company and registration number on your receipt or ask the store.",
    "url": "https://www.icagruppen.se/om-ica-gruppen/var-verksamhet/vara-bolag/ica-sverige/",
    "label": [
      "Om ICA:s handlarägda butiker",
      "About ICA's independent retailers"
    ]
  }
};
for(const r of data){if(localStoreWarnings[r.name])r.localStoreWarning=localStoreWarnings[r.name];}
data.find(d=>d.name==='Axfood').sources.push(...[{"label":"Annual report 2025 · p. 42, reporting scope","url":"https://mb.cision.com/Main/1306/4310375/3943712.pdf#page=42"},{"label":"Axfood · group organization","url":"https://www.axfood.se/om-axfood/organisation/"},{"label":"Konkurrensverket · City Gross acquisition, paras. 153–155","url":"https://www.konkurrensverket.se/globalassets/dokument/konkurrens/beslut/avskrivningsbeslut/24-0505.pdf#page=38"},{"label":"Hemköp · store finder","url":"https://www.hemkop.se/butik-sok"},{"label":"Hemköp · online purchase terms and store seller","url":"https://www.hemkop.se/artikel/anvandarvillkor"}]);
// Below-threshold standalone records, without verified median ratios; group coverage may be reconsidered.
for(const name of ["Wassén Livs","Hages Radio TV","Y. Carlstedt AB"]){const i=data.findIndex(r=>r.name===name);if(i!==-1)data.splice(i,1);}

// Disclosure review: only directly reported group ratios; mean values remain unclassified.
const disclosurePatches={
  "Synsam": {
    "type": "mean",
    "ratio": 34.4,
    "year": "2025",
    "note": [
      "Bolagets rapporterade kvot: VD jämfört med genomsnittlig lön för övriga anställda. Förmåner och pension ingår; sociala avgifter exkluderas. Median saknas.",
      "Company-reported CEO-to-mean ratio, excluding the CEO from employee pay. Benefits and pensions included; social contributions excluded. Median unavailable."
    ]
  },
  "Rusta": {
    "status": "notMaterial",
    "year": "2025/26",
    "note": [
      "Bolaget anger att uppgiften om VD:s ersättningskvot enligt ESRS S1-16 97(b) är ej väsentlig (Not material), års- och hållbarhetsredovisning 2025/26, s. 90. Ingen mediankvot redovisas där.",
      "The company marks the CEO pay-ratio datapoint ESRS S1-16 97(b) as Not material in its 2025/26 annual and sustainability report, p. 90. No median ratio is disclosed there."
    ]
  },
  "Bokusgruppen": {
    "type": "reported",
    "ratio": 9.48,
    "year": "2025",
    "history": [
      {
        "year": "2023",
        "ratio": 9.58
      },
      {
        "year": "2024",
        "ratio": 7.74
      },
      {
        "year": "2025",
        "ratio": 9.48
      }
    ],
    "comparable": false,
    "historyNote": [
      "Jämförelsetalen kommer från 2025 års rapport och har inte godkänts separat. BTJ ingår först 2025; ingen jämförbar trend visas.",
      "Comparative figures come from the 2025 report and have not been separately approved. BTJ is included only from 2025; no comparable trend is shown."
    ]
  },
  "ICA Gruppen": {
    "status": "ambiguous",
    "year": "2025"
  },
  "Kappahl": {
    "status": "ambiguous",
    "year": "2025"
  },
  "BHG Group": {
    "status": "incomparable",
    "year": "2025",
    "note": [
      "Bolaget redovisar 3,0 som ett genomsnitt av bolagens kvoter. Detta är inte högsta ersättningen dividerad med medianen för hela koncernen. Måttet godtas inte som ersättningskvot här.",
      "The company reports 3.0 as an average of company-level ratios. This is not the highest remuneration divided by the entire group's employee median. Not accepted as a directory ratio."
    ]
  },
  "New Wave Group": {
    "status": "incomparable",
    "year": "2025",
    "note": [
      "Bolaget redovisar 3,9 som ett genomsnitt av dotterbolagens VD/median-kvoter. Måttet godtas inte som koncernövergripande ersättningskvot.",
      "The company reports 3.9 as an average of subsidiary CEO/median ratios. Not accepted as a group-wide remuneration ratio."
    ]
  },
  "Dustin": {
  "type": "reported",
  "ratio": 13.2,
  "year": "2025/26",
  "history": [
    {
      "year": "2023/24",
      "ratio": 12.8
    },
    {
      "year": "2024/25",
      "ratio": 12.9
    },
    {
      "year": "2025/26",
      "ratio": 13.2
    }
  ],
  "comparable": false,
  "historyNote": [
    "Rapporten redovisar 12,8 (2023/24), 12,9 (2024/25) och 13,2 (2025/26). Ändrad beräkning av FTE, årsarbetstid och anställningstid innebär att jämförbar trend inte kan fastställas.",
    "The report presents 12.8 (2023/24), 12.9 (2024/25) and 13.2 (2025/26). Changes to FTE, annual working hours and employment-duration calculations prevent a reliable trend comparison."
  ]
},
  "Thule": {
    "type": "reported",
    "ratio": 34,
    "year": "2025",
    "history": [
      {
        "year": "2025",
        "ratio": 34
      }
    ],
    "note": [
      "VD / medianersättning för övriga anställda vid årets slut. Pension och incitament ingår; naturaförmåner exkluderas. Produktionsbonus uppskattas i rapporten.",
      "CEO / median remuneration of all other employees at year-end. Includes pensions and incentives; excludes benefits in kind. Production bonuses are estimated in the report."
    ]
  }
};
for(const r of data){if(disclosurePatches[r.name])Object.assign(r,disclosurePatches[r.name]);}
data.find(r=>r.name==='Rusta').sources.unshift({"label":"Annual report 2025/26 · ESRS S1-16 97(b), p. 90 (PDF)","url":"https://storage.mfn.se/ee98d318-828d-410d-8de5-bc10a5702357/rusta-ar2526-eng.pdf#page=90"});
data.find(r=>r.name==='Thule').sources.unshift({"label":"Annual report 2025 · S1-16, p. 121 (PDF)","url":"https://www.thulegroup.com/sites/thulegroup/files/pr/20260414-20843e5a-a811-4133-8363-2953374c1f64-1.pdf#page=121"});
const evidenceStatus=d=>d.type==='reported'?'reported':d.type==='mean'?'mean':d.status||'review';
const evidenceLabels={sv:{reported:'Bolagsredovisad – median',mean:'Bolagsredovisad – genomsnitt',review:'Under granskning',notMaterial:'Ej väsentlig enligt bolaget',incomparable:'Ej jämförbar',ambiguous:'Oklar redovisning',notDisclosed:'Ej offentligt redovisad'},en:{reported:'Company-reported – median',mean:'Company-reported – mean',review:'Under review',notMaterial:'Deemed non-material by company',incomparable:'Not comparable',ambiguous:'Ambiguous disclosure',notDisclosed:'Not publicly disclosed'}};
const evidenceLabel=(d,lang)=>evidenceLabels[lang][evidenceStatus(d)];

// 2026-12-18: review of the eight published median ratios against issuer-report text.
// This verifies transcription and disclosed definitions, not payroll data or visual PDF pages.
// Approved international retail groups with Swedish consumer operations.
data.push(...[
  {
    "name": "Inditex",
    "id": "inditex",
    "cat": "fashion",
    "scope": "Inditex Group · global",
    "year": "2025",
    "type": "reported",
    "ratio": 267,
    "note": [
      "Högst betald / medianersättning för koncernens anställda globalt. Räkenskapsåret 1 februari 2025–31 januari 2026. Beräkningskriterierna ändrades och bolaget räknade om 2024 års jämförelsetal (278).",
      "Highest paid / median remuneration of employees across the group globally. Fiscal year 1 February 2025–31 January 2026. Calculation criteria changed; the issuer restated the 2024 comparative (278)."
    ],
    "sources": [
      {
        "label": "Annual report 2025 · PDF 165 (S1-16_02) (PDF)",
        "url": "https://www.inditex.com/itxcomweb/api/media/59f58f71-301d-4a50-85a6-0441fb9f37c5/ENGL-CCAAeIGGrupo2025.pdf#page=165"
      },
      {
        "label": "Inditex · FY2025 results and retail concepts",
        "url": "https://www.inditex.com/itxcomweb/hm/en/press/news-detail/b870d5ec-6b7e-491d-b38e-340cd69036df/fy2025-result"
      }
    ],
    "history": [
      {
        "year": "2024",
        "ratio": 278
      },
      {
        "year": "2025",
        "ratio": 267
      }
    ],
    "comparable": true,
    "historyNote": [
      "2024 års värde är omräknat av bolaget enligt 2025 års metod, inte Klyftans egen beräkning.",
      "The 2024 value was restated by the issuer under its 2025 methodology, not calculated by Klyftan."
    ],
    "alias": "Zara",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter i urval",
          "Group businesses (selection)"
        ],
        "names": [
          "Zara"
        ],
        "url": "https://www.inditex.com/itxcomweb/hm/en/press/news-detail/b870d5ec-6b7e-491d-b38e-340cd69036df/fy2025-result"
      }
    ]
  },
  {
    "name": "Hornbach",
    "id": "hornbach",
    "cat": "home",
    "scope": "HORNBACH Holding AG & Co. KGaA · group",
    "year": "2025/26",
    "type": "reported",
    "ratio": 52.6,
    "note": [
      "Bolagsredovisad koncernmediankvot 52,6. Täljaren bygger på ledningsersättning från föregående räkenskapsår 2024/25, medan medianen avser personal 2025/26. Faktiskt utbetald ersättning och arbetstid, inklusive deltid, används. Ingen färgklassning eftersom perioderna skiljer sig.",
      "Company-reported group median ratio of 52.6. The numerator uses prior-year management remuneration (2024/25), whereas the employee median covers 2025/26. Actual paid remuneration and hours worked, including part-time employees, are used. No colour classification because the periods differ."
    ],
    "sources": [
      {
        "label": "Annual report 2025/26 · 171 (PDF)",
        "url": "https://www.hornbach-holding.de/media/document/74d4cea8-cf47-42b2-b368-733609e226a9/assets/3_20260519_HH_GB_EN.pdf?disposition=inline#page=171"
      },
      {
        "label": "HORNBACH Holding · business model and Swedish retail operations",
        "url": "https://www.hornbach-holding.de/en/company/business-modell"
      }
    ],
    "history": [
      {
        "year": "2025/26",
        "ratio": 52.6
      }
    ],
    "comparable": false,
    "historyNote": null,
    "ratingExcluded": true
  },
  {
    "name": "Kesko",
    "id": "kesko",
    "cat": "home",
    "scope": "Kesko Group · Finland and other markets",
    "year": "2025",
    "type": "reported",
    "ratio": 47,
    "note": [
      "Högst betald / median total årsersättning för övriga anställda i koncernen. Underlaget avser aktivt anställda vid årets slut; nyanställda under året och anställda med längre frånvaro exkluderas enligt rapportens definition. Koncernen omfattar även dagligvaru-, bil- och B2B-handel.",
      "Highest paid / median annual total remuneration of other group employees. Based on active year-end employees; employees joining during the year and employees with extended absences are excluded under the report definition. The group also includes grocery, automotive and B2B trade."
    ],
    "sources": [
      {
        "label": "Annual report 2025 · 156 (PDF)",
        "url": "https://www.kesko.fi/492fca/globalassets/03-sijoittaja/raporttikeskus/2026/q1/vuosiraportti-2025/kesko-annual-report-2025.pdf#page=156"
      },
      {
        "label": "Kesko · annual report 2025 publication",
        "url": "https://www.kesko.fi/en/media/news-and-releases/stock-exchange-releases/2026/keskos-2025-annual-report-has-been-published/"
      },
      {
        "label": "Kesko · K-Bygg retail operations",
        "url": "https://www.kesko.fi/en/media/news-and-releases/news/2023/kesko-sweden-to-concentrate-its-building-and-home-improvement-trade-operations-under-the-k-bygg-chain/"
      }
    ],
    "history": [
      {
        "year": "2024",
        "ratio": 33
      },
      {
        "year": "2025",
        "ratio": 47
      }
    ],
    "comparable": true,
    "historyNote": [
      "Rapportens jämförelsetal för 2024 är 33; koncernförändringar kan påverka jämförbarheten.",
      "The report gives 33 for 2024; group changes may affect comparability."
    ],
    "alias": "K-Bygg",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter i urval",
          "Group businesses (selection)"
        ],
        "names": [
          "K-Bygg"
        ],
        "url": "https://www.kesko.fi/en/media/news-and-releases/news/2023/kesko-sweden-to-concentrate-its-building-and-home-improvement-trade-operations-under-the-k-bygg-chain/"
      }
    ]
  }
]);
Object.assign(data.find(r=>r.name==='Dollarstore'),{
  "name": "Dollarstore",
  "id": "dollarstore",
  "cat": "home",
  "scope": "Tokmanni Group · Finland, Sweden and Denmark",
  "year": "2025",
  "type": "reported",
  "ratio": 21,
  "note": [
    "VD / medianersättning på koncernnivå; inte Dollarstores egen svenska kvot. Lön och förmåner ingår. Sverige och Danmark prisnivåjusteras mot Finland. 2025 används median över alla länder i stället för viktat genomsnitt av nationella medianer 2024. Båda åren anges som 21; ingen säker trend.",
    "CEO / group median remuneration; not a Swedish Dollarstore-only ratio. Includes salaries and benefits. Swedish and Danish amounts are adjusted for price levels relative to Finland. In 2025 the group uses a cross-country median rather than a weighted average of national medians in 2024. Both years are reported as 21; no reliable trend."
  ],
  "sources": [
    {
      "label": "Annual report 2025 · 88 (PDF)",
      "url": "https://tokmannigroup.com/wp-content/uploads/2026/04/Tokmanni-Group-Corporation-Report-by-the-Board-of-Directors-and-Financial-Statements-2025.pdf#page=88"
    },
    {
      "label": "Tokmanni · financial statement bulletin 2025, Dollarstore segment",
      "url": "https://tokmannigroup.com/en/newsroom/tokmanni-group-corporations-financial-statement-bulletin-2025-tokmanni-segments-profitability-improved-actions-ongoing-at-dollarstore-segment/"
    },
    {
      "label": "Company information / retail operations",
      "url": "https://www.dollarstore.se/om-dollarstore"
    },
    {
      "label": "Parent financial and sustainability reports 2025",
      "url": "https://tokmannigroup.com/en/investors/reports-and-presentations/financial-corporate-governance-and-sustainability-reports-2025/"
    }
  ],
  "history": [
    {
      "year": "2024",
      "ratio": 21
    },
    {
      "year": "2025",
      "ratio": 21
    }
  ],
  "comparable": false,
  "historyNote": [
    "2024: 21 enligt 2025 års rapport. Samma tal innebär inte en oförändrad klyfta eftersom metoden ändrats.",
    "2024: 21 as stated in the 2025 report. Equal reported values do not establish an unchanged gap because the methodology changed."
  ],
  "alias": "Tokmanni"
});
const sourceReview={
  "Inditex": {
    "ratio": 267,
    "page": "PDF 165 (S1-16_02)",
    "url": "https://www.inditex.com/itxcomweb/api/media/59f58f71-301d-4a50-85a6-0441fb9f37c5/ENGL-CCAAeIGGrupo2025.pdf#page=165",
    "note": [
      "Högst betald / medianersättning för koncernens anställda globalt. Räkenskapsåret 1 februari 2025–31 januari 2026. Beräkningskriterierna ändrades och bolaget räknade om 2024 års jämförelsetal (278).",
      "Highest paid / median remuneration of employees across the group globally. Fiscal year 1 February 2025–31 January 2026. Calculation criteria changed; the issuer restated the 2024 comparative (278)."
    ]
  },
  "Hornbach": {
    "ratio": 52.6,
    "page": "171",
    "url": "https://www.hornbach-holding.de/media/document/74d4cea8-cf47-42b2-b368-733609e226a9/assets/3_20260519_HH_GB_EN.pdf?disposition=inline#page=171",
    "note": [
      "Bolagsredovisad koncernmediankvot 52,6. Täljaren bygger på ledningsersättning från föregående räkenskapsår 2024/25, medan medianen avser personal 2025/26. Faktiskt utbetald ersättning och arbetstid, inklusive deltid, används. Ingen färgklassning eftersom perioderna skiljer sig.",
      "Company-reported group median ratio of 52.6. The numerator uses prior-year management remuneration (2024/25), whereas the employee median covers 2025/26. Actual paid remuneration and hours worked, including part-time employees, are used. No colour classification because the periods differ."
    ]
  },
  "Kesko": {
    "ratio": 47,
    "page": "156",
    "url": "https://www.kesko.fi/492fca/globalassets/03-sijoittaja/raporttikeskus/2026/q1/vuosiraportti-2025/kesko-annual-report-2025.pdf#page=156",
    "note": [
      "Högst betald / median total årsersättning för övriga anställda i koncernen. Underlaget avser aktivt anställda vid årets slut; nyanställda under året och anställda med längre frånvaro exkluderas enligt rapportens definition. Koncernen omfattar även dagligvaru-, bil- och B2B-handel.",
      "Highest paid / median annual total remuneration of other group employees. Based on active year-end employees; employees joining during the year and employees with extended absences are excluded under the report definition. The group also includes grocery, automotive and B2B trade."
    ]
  },
  "Dollarstore": {
    "ratio": 21,
    "page": "88",
    "url": "https://tokmannigroup.com/wp-content/uploads/2026/04/Tokmanni-Group-Corporation-Report-by-the-Board-of-Directors-and-Financial-Statements-2025.pdf#page=88",
    "note": [
      "VD / medianersättning på koncernnivå; inte Dollarstores egen svenska kvot. Lön och förmåner ingår. Sverige och Danmark prisnivåjusteras mot Finland. 2025 används median över alla länder i stället för viktat genomsnitt av nationella medianer 2024. Båda åren anges som 21; ingen säker trend.",
      "CEO / group median remuneration; not a Swedish Dollarstore-only ratio. Includes salaries and benefits. Swedish and Danish amounts are adjusted for price levels relative to Finland. In 2025 the group uses a cross-country median rather than a weighted average of national medians in 2024. Both years are reported as 21; no reliable trend."
    ]
  },
  "Bokusgruppen": {
    "ratio": 9.48,
    "page": "51",
    "url": "https://www.bokusgruppen.com/files/mfn/reports/2026-03-26/bokusgruppen-ab-publ-ars-och-hallbarhetsredovisning-2025.pdf#page=51",
    "note": [
      "Bolaget redovisar högsta ersättning jämfört med medianlön. Klyftan tolkar 9,48 som en multipel, trots att tabellen anger procent och differens. VD:s redovisade ersättning på 4,5 Mkr (s. 92) stöder rimligheten i tolkningen, men medianbelopp, ersättningskomponenter, heltidsjustering och uttrycklig divisionsformel är inte verifierade. Bolaget har inte bekräftat enhetsrättelsen. BTJ ingår först 2025.",
      "The company reports highest remuneration relative to median pay. Klyftan interprets 9.48 as a multiple although the table labels it as a percentage and a difference. The disclosed CEO remuneration of SEK 4.5 million (p. 92) supports the plausibility of this interpretation, but the median amount, pay components, full-time adjustment and explicit division formula have not been verified. The issuer has not confirmed a unit correction. BTJ is included from 2025."
    ]
  },
  "Dustin": {
  "ratio": 13.2,
  "page": "60, 62",
  "url": "https://mb.cision.com/Main/11857/4427406/4383013.pdf#page=60",
  "note": [
    "Högst betald / median total årsersättning för övriga anställda enligt ESRS S1-16. Tabellen anger %, men bolagets uttryckliga divisionsformel och måttets definition talar för 13,2 gånger. Enheten är inte uttryckligen rättad av bolaget. Fast och rörlig ersättning samt förmåner ingår; pension nämns inte uttryckligen. Lön och arbetstid justeras för anställningstid och FTE. Metodändring 2025/26.",
    "Highest paid / median annual total remuneration of other employees under ESRS S1-16. The table says %, but the explicit division formula and metric definition support interpreting 13.2 as a multiple. The company has not expressly corrected the unit. Includes fixed and variable pay and benefits; pensions are not explicitly mentioned. Pay and hours are adjusted for employment duration and FTE. Method changed in 2025/26."
  ]
},
  "Clas Ohlson": {
    "ratio": 55,
    "page": "81",
    "url": "https://mb.cision.com/Main/1116/4370483/4179926.pdf#page=81",
    "note": [
      "VD / medianersättning. Alla som varit anställda och fått ersättning under räkenskapsåret 1 maj 2025–30 april 2026, exklusive VD. Medianpopulationens ersättning omräknas till heltid; fast och relevant rörlig ersättning, förmåner och incitament ingår.",
      "CEO / median remuneration. Employees employed and remunerated during 1 May 2025–30 April 2026, excluding CEO. Employee remuneration adjusted to full-time; fixed and relevant variable remuneration, benefits and incentives included."
    ]
  },
  "Axfood": {
    "ratio": 28,
    "page": "83",
    "url": "https://mb.cision.com/Main/1306/4310375/3943712.pdf#page=83",
    "note": [
      "Högst betald / medianersättning för övriga anställda som fått lön under året, omräknad till helårsekvivalenter. Pension, avgångsvederlag och kostnadsersättningar exkluderas. Metodändring 2025.",
      "Highest paid / median remuneration of other employees paid during the year, converted to full-year equivalents. Excludes pensions, severance and expense reimbursements. Method changed in 2025."
    ]
  },
  "H&M": {
    "ratio": 90.4,
    "page": "102, 104–105",
    "url": "https://hmgroup.com/wp-content/uploads/2026/03/HM-Group-Annual-and-Sustainability-Report-2025.pdf#page=53",
    "note": [
      "Högst betald / medianersättning för övriga anställda globalt. Kontant ersättning och långsiktiga incitament ingår; naturaförmåner exkluderas. Heltidsjustering av just ersättningskvoten framgår inte uttryckligen av metodtexten.",
      "Highest paid / median remuneration of other employees globally. Includes cash remuneration and long-term incentives; excludes benefits in kind. The methodology does not explicitly specify full-time adjustment of this ratio."
    ]
  },
  "Lindex": {
    "ratio": 17.81,
    "page": "112",
    "url": "https://oam.fi/cns-web/oam/viewAttachment.action?messageAttachmentId=339312#page=112",
    "note": [
      "Koncernmedian. Beräkningsunderlaget utgår från aktiva anställda med giltiga avtal vid årets slut; längre sammanhängande frånvaro exkluderas enligt löneunderlagets definition. Heltids- och helårsjusterad grundlön samt rörlig ersättning. Metodändring 2025.",
      "Group median. Underlying pay data covers active employees with valid contracts at year-end and excludes long-term continuous absence as defined in the report. Full-time, full-year base pay plus variable pay. Method changed in 2025."
    ]
  },
  "Boozt": {
    "ratio": 29,
    "page": "65–66",
    "url": "https://storage.mfn.se/dfadd7c7-d227-4293-b084-99295099a7a2/uk-boozt-annual-report-2025.pdf#page=65",
    "note": [
      "Koncernmedian för samtliga dotterbolag. Utbetald beskattad lön, förmåner och pension; bonus hänförs till rätt år. Heltidsjustering av ersättningskvoten anges inte uttryckligen.",
      "Group median covering all subsidiaries. Paid and taxed salary, benefits and pensions; bonuses allocated to the relevant year. Full-time adjustment of the remuneration ratio is not explicitly stated."
    ]
  },
  "Byggmax": {
    "ratio": 24,
    "page": "57",
    "url": "https://om.byggmax.se/sites/byggmax/files/pr/202603302514-1.pdf?ts=1774968856#page=57"
  },
  "Ellos Group": {
    "ratio": 11.8,
    "page": "64",
    "url": "https://www.ellosgroup.com/sites/ellos-group/files/pr/202604159253-2.pdf?ts=1776322165#page=64",
    "note": [
      "VD / medianersättning för övriga anställda; fast och rörlig ersättning samt skattepliktiga förmåner, exklusive pension. Bolaget redovisar 15,5 för 2024 och förklarar nedgången med VD:s rörliga ersättning.",
      "CEO / median remuneration of other employees; fixed and variable pay and taxable benefits, excluding pensions. The company reports 15.5 for 2024 and attributes the decrease to variable CEO remuneration."
    ]
  },
  "Thule": {
    "ratio": 34,
    "page": "121",
    "url": "https://www.thulegroup.com/sites/thulegroup/files/pr/20260414-20843e5a-a811-4133-8363-2953374c1f64-1.pdf#page=121"
  }
};
for(const r of data){const a=sourceReview[r.name];if(!a)continue;r.review={date:'2026-12-18',page:a.page,method:'report-text',url:a.url};if(a.note)r.note=a.note;if(!r.sources.some(s=>s.url===a.url))r.sources.unshift({label:'Annual report · p. '+a.page+' (reviewed source)',url:a.url});}

// Human maintainer approved the original eight median figures, Dustin 2025/26 and the Bokusgruppen 2025 interpretation on 2026-12-18; see SOURCE-REVIEW.md for limitations.
// Inditex, Hornbach and Kesko were manually checked by the maintainer; Dollarstore/Tokmanni approved with its reported comparative. See SOURCE-REVIEW.md.
// This records figure verification, not an audit of payroll or all historical values.
const manualApprovals={
  "Inditex": {
    "date": "2026-12-18",
    "period": "2025",
    "ratio": 267,
    "source": "https://www.inditex.com/itxcomweb/api/media/59f58f71-301d-4a50-85a6-0441fb9f37c5/ENGL-CCAAeIGGrupo2025.pdf#page=165"
  },
  "Hornbach": {
    "date": "2026-12-18",
    "period": "2025/26",
    "ratio": 52.6,
    "source": "https://www.hornbach-holding.de/media/document/74d4cea8-cf47-42b2-b368-733609e226a9/assets/3_20260519_HH_GB_EN.pdf?disposition=inline#page=171"
  },
  "Kesko": {
    "date": "2026-12-18",
    "period": "2025",
    "ratio": 47,
    "source": "https://www.kesko.fi/492fca/globalassets/03-sijoittaja/raporttikeskus/2026/q1/vuosiraportti-2025/kesko-annual-report-2025.pdf#page=156"
  },
  "Dollarstore": {
    "date": "2026-12-18",
    "period": "2025",
    "ratio": 21,
    "source": "https://tokmannigroup.com/wp-content/uploads/2026/04/Tokmanni-Group-Corporation-Report-by-the-Board-of-Directors-and-Financial-Statements-2025.pdf#page=88"
  },
  "Bokusgruppen": {
    "date": "2026-12-18",
    "period": "2025",
    "ratio": 9.48,
    "source": "https://www.bokusgruppen.com/files/mfn/reports/2026-03-26/bokusgruppen-ab-publ-ars-och-hallbarhetsredovisning-2025.pdf#page=51"
  },
  "Dustin": {
  "date": "2026-12-18",
  "period": "2025/26",
  "ratio": 13.2,
  "source": "https://mb.cision.com/Main/11857/4427406/4383013.pdf#page=60"
},
  "Clas Ohlson": {
    "date": "2026-12-18",
    "period": "2025/26",
    "ratio": 55,
    "source": "https://mb.cision.com/Main/1116/4370483/4179926.pdf#page=81"
  },
  "Axfood": {
    "date": "2026-12-18",
    "period": "2025",
    "ratio": 28,
    "source": "https://mb.cision.com/Main/1306/4310375/3943712.pdf#page=83"
  },
  "H&M": {
    "date": "2026-12-18",
    "period": "2025",
    "ratio": 90.4,
    "source": "https://hmgroup.com/wp-content/uploads/2026/03/HM-Group-Annual-and-Sustainability-Report-2025.pdf#page=53"
  },
  "Lindex": {
    "date": "2026-12-18",
    "period": "2025",
    "ratio": 17.81,
    "source": "https://oam.fi/cns-web/oam/viewAttachment.action?messageAttachmentId=339312#page=112"
  },
  "Boozt": {
    "date": "2026-12-18",
    "period": "2025",
    "ratio": 29,
    "source": "https://storage.mfn.se/dfadd7c7-d227-4293-b084-99295099a7a2/uk-boozt-annual-report-2025.pdf#page=65"
  },
  "Byggmax": {
    "date": "2026-12-18",
    "period": "2025",
    "ratio": 24,
    "source": "https://om.byggmax.se/sites/byggmax/files/pr/202603302514-1.pdf?ts=1774968856#page=57"
  },
  "Ellos Group": {
    "date": "2026-12-18",
    "period": "2025",
    "ratio": 11.8,
    "source": "https://www.ellosgroup.com/sites/ellos-group/files/pr/202604159253-2.pdf?ts=1776322165#page=64"
  },
  "Thule": {
    "date": "2026-12-18",
    "period": "2025",
    "ratio": 34,
    "source": "https://www.thulegroup.com/sites/thulegroup/files/pr/20260414-20843e5a-a811-4133-8363-2953374c1f64-1.pdf#page=121"
  }
};
for(const r of data){const a=manualApprovals[r.name];if(a&&a.period===r.year&&a.ratio===r.ratio&&a.source===r.review?.url)r.manualReview=a;}
data.find(r=>r.name==='Clas Ohlson').sources.push(...[{"label":"Annual report 2024/25 · historical research, no ratio verified","url":"https://about.clasohlson.com/files/documents/2025-en-clas-ohlson-annual-and-sustainability-report-2024-2025.pdf"},{"label":"Annual report 2023/24 · historical research, no ratio verified","url":"https://about.clasohlson.com/files/documents/2024-en-clas-ohlson-annual--sustainability-report-2023_24.pdf"},{"label":"Issuer announcement · first CSRD report, 2025/26","url":"https://news.cision.com/clas-ohlson/r/clas-ohlson-publishes-annual-report-for-2025-26%2Cc4370483"}]);

data.find(r=>r.name==='Dustin').sources.push(...[{"label":"Annual report 2025/26 · S1 reporting principles, p. 62","url":"https://mb.cision.com/Main/11857/4427406/4383013.pdf#page=62"},{"label":"Dustin · official report archive","url":"https://www.dustingroup.com/en/reports"}]);

// Systembolaget: verified disclosure status, not a numerical ratio.
Object.assign(data.find(r=>r.name==='Systembolaget'),{"year":"2025","status":"notMaterial","note":["Ansvarsredovisning 2025, s. 114, anger uppgiften ESRS S1-16 97(b) om VD:s ersättning i relation till medianen som ej väsentlig (fotnot 3). Ingen kvot anges där.","The 2025 responsibility report, p. 114, identifies ESRS S1-16 97(b), CEO remuneration relative to employee median, as not material (footnote 3). No ratio is stated there."]});
data.find(r=>r.name==='Systembolaget').sources.unshift({"label":"Responsibility report 2025 · S1-16 97(b), p. 114","url":"https://www.omsystembolaget.se/globalassets/pdf/ansvarsredovisning/ansvarsredovisning_utskriftsversion_2025.pdf#page=114"});

data.find(r=>r.name==='Bokusgruppen').sources.push({"label":"Annual and sustainability report 2025 · p. 92 (CEO remuneration cross-check)","url":"https://www.bokusgruppen.com/files/mfn/reports/2026-03-26/bokusgruppen-ab-publ-ars-och-hallbarhetsredovisning-2025.pdf#page=92"});

// Relevant consumer retailers; no verified median ratio yet.
data.push(...[
  {
    "name": "Lars Larsen Group",
    "id": "lars-larsen-group",
    "cat": "home",
    "alias": "JYSK",
    "scope": "Lars Larsen Group · group (Denmark)",
    "year": "2025/26",
    "type": "unknown",
    "ratio": null,
    "note": [
      "JYSK anger att CSRD-rapportering inleds 2027 via moderbolaget Lars Larsen Group. Koncernens årsredovisning 2024/25 anger FY28 (2027/28). Ingen jämförbar mediankvot verifierad; framtida rapportering garanterar inte att måttet redovisas.",
      "JYSK states that CSRD reporting begins in 2027 through its parent Lars Larsen Group. The group's 2024/25 annual report specifies FY28 (2027/28). No comparable median ratio verified; future reporting does not guarantee disclosure of the metric."
    ],
    "sources": [
      {
        "label": "Lars Larsen Group · annual report 2025/26 publication",
        "url": "https://www.larslarsengroup.com/en/my-news-desk/lars-larsen-group-delivers-record-revenue-and-record-profit-for-fy26-3488558"
      },
      {
        "label": "JYSK · data transparency and CSRD reporting",
        "url": "https://www.jysk.com/data-transparency"
      },
      {
        "label": "Lars Larsen Group · annual report 2024/25, pp. 50–51",
        "url": "https://www.larslarsengroup.com/download/2539892#page=27"
      },
      {
        "label": "JYSK · annual reports",
        "url": "https://jysk.com/index.php/annual-report"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter i urval",
          "Group businesses (selection)"
        ],
        "names": [
          "JYSK"
        ],
        "url": "https://www.larslarsengroup.com/en/my-news-desk/lars-larsen-group-delivers-record-revenue-and-record-profit-for-fy26-3488558"
      }
    ]
  },
  {
    "name": "Varner",
    "id": "varner",
    "cat": "fashion",
    "alias": "Dressmann · Dressmann XL · Cubus · Bik Bok · Carlings · Volt · Junkyard",
    "scope": "Varner Group · Norway and other Nordic markets",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Hållbarhetsrapport 2025 lokaliserad. Projektansvarig har inte hittat en ersättningskvot; ingen jämförbar mediankvot verifierad. Uppgiften är fortsatt under granskning, inte ett konstaterande att bolaget saknar redovisning.",
      "2025 sustainability report located. The project maintainer did not find a pay ratio; no comparable median ratio has been verified. This remains under review, not a finding that the company does not disclose the metric."
    ],
    "sources": [
      {
        "label": "Varner · Sustainability Report 2025 (PDF)",
        "url": "https://varner.com/globalassets/sustainability/sustainability/sustainability-report/varner-sustainability-report-2025-komprimert.pdf"
      },
      {
        "label": "Varner · brands and operations",
        "url": "https://varner.com/en/about-us/"
      },
      {
        "label": "Varner · sustainability and report archive",
        "url": "https://varner.com/en/sustainability/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter i urval",
          "Group businesses (selection)"
        ],
        "names": [
          "Dressmann",
          "Dressmann XL",
          "Cubus",
          "Bik Bok",
          "Carlings",
          "Volt",
          "Junkyard"
        ],
        "url": "https://varner.com/en/about-us/"
      }
    ]
  }
]);

// Maintainer-approved group consolidation and retail additions, 2026-12-18.
for (let i=data.length-1;i>=0;i--) if (["netonnet","webhallen","komplett-sverige","kicks"].includes(data[i].id)) data.splice(i,1);
data.push(...[
  {
    "name": "Komplett Group",
    "id": "komplett-sverige",
    "cat": "electronics",
    "scope": "Komplett ASA · group",
    "year": "2025",
    "type": "reported",
    "ratio": 16.5,
    "note": [
      "Högst betald / median total årsersättning för koncernen. Fast och rörlig ersättning samt naturaförmåner ingår; harmoniserade definitioner av heltidsekvivalenter. 16,5 gånger motsvarar att medianen är cirka 6 % av den högsta ersättningen. Första rapporteringsåret.",
      "Highest paid / median annual total compensation at group level. Includes fixed pay, variable pay and benefits in kind; harmonised full-time equivalent definitions. A ratio of 16.5 means median pay is approximately 6% of the highest pay. First year of reporting."
    ],
    "sources": [
      {
        "label": "Report 2025 · p. 84 (PDF)",
        "url": "https://www.komplettgroup.com/media/5hijglgq/appendix-to-items-4-7-and-16-annual-and-sustainability-report-2025.pdf#page=84"
      }
    ],
    "history": [
      {
        "year": "2025",
        "ratio": 16.5
      }
    ],
    "comparable": false,
    "historyNote": null,
    "review": {
      "date": "2026-12-18",
      "page": "84",
      "method": "report-text",
      "url": "https://www.komplettgroup.com/media/5hijglgq/appendix-to-items-4-7-and-16-annual-and-sustainability-report-2025.pdf#page=84"
    },
    "manualReview": {
      "date": "2026-12-18",
      "period": "2025",
      "ratio": 16.5,
      "source": "https://www.komplettgroup.com/media/5hijglgq/appendix-to-items-4-7-and-16-annual-and-sustainability-report-2025.pdf#page=84"
    },
    "alias": "Komplett · NetOnNet · Webhallen",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Komplett",
          "NetOnNet",
          "Webhallen"
        ],
        "url": "https://www.komplettgroup.com/media/5hijglgq/appendix-to-items-4-7-and-16-annual-and-sustainability-report-2025.pdf#page=84"
      }
    ],
    "legacyIds": [
      "netonnet",
      "webhallen"
    ]
  },
  {
    "name": "Matas Group",
    "id": "kicks",
    "cat": "beauty",
    "scope": "Matas A/S · group",
    "year": "2025/26",
    "type": "reported",
    "ratio": 94,
    "note": [
      "ESRS S1-16 97(b): högst betald / median total årsersättning på koncernnivå. Finansdirektören var högst betald 2025/26. Jämförelsetalet 115 för 2024/25 är omräknat av bolaget (tidigare 78); ingen säker trend visas i avvaktan på separat metodkontroll.",
      "ESRS S1-16 97(b): highest paid / median annual total remuneration at group level. The CFO was the highest paid individual in 2025/26. The issuer restated the 2024/25 comparative to 115 (previously 78); no trend shown pending separate methodology review."
    ],
    "sources": [
      {
        "label": "Report 2025/26 · p. 23 (PDF)",
        "url": "https://docs.publicnow.com/viewDoc?filename=137532%5CEXT%5C761C8D16EF21ED8FD616E11A0EB4F913CBB565DA_BDFA7A919A1A3E1F47D7C4199FCBCB38152ED977.PDF#page=23"
      },
      {
        "label": "Matas Group · corporate governance and remuneration reports",
        "url": "https://matasgroup.com/governance/"
      }
    ],
    "history": [
      {
        "year": "2024/25",
        "ratio": 115
      },
      {
        "year": "2025/26",
        "ratio": 94
      }
    ],
    "comparable": false,
    "historyNote": [
      "115 är bolagets omräknade jämförelsetal, inte en uppskattning.",
      "115 is the issuer's restated comparative, not an estimate."
    ],
    "review": {
      "date": "2026-12-18",
      "page": "23",
      "method": "report-text",
      "url": "https://docs.publicnow.com/viewDoc?filename=137532%5CEXT%5C761C8D16EF21ED8FD616E11A0EB4F913CBB565DA_BDFA7A919A1A3E1F47D7C4199FCBCB38152ED977.PDF#page=23"
    },
    "manualReview": {
      "date": "2026-12-18",
      "period": "2025/26",
      "ratio": 94,
      "source": "https://docs.publicnow.com/viewDoc?filename=137532%5CEXT%5C761C8D16EF21ED8FD616E11A0EB4F913CBB565DA_BDFA7A919A1A3E1F47D7C4199FCBCB38152ED977.PDF#page=23"
    },
    "alias": "KICKS · Matas",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "KICKS",
          "Matas"
        ],
        "url": "https://matasgroup.com/governance/"
      }
    ]
  },
  {
    "name": "Gina Tricot",
    "id": "gina-tricot",
    "cat": "fashion",
    "scope": "Gina Tricot · own workforce, group report",
    "year": "2025",
    "type": "reported",
    "ratio": 4.1,
    "note": [
      "Hållbarhetsrapport 2025, s. 36, anger ersättningskvoten mellan högst betald och median till 4,1 under egen arbetskraft. Tabellen anger inte uttryckligen ersättningskomponenter, helårs-/heltidsjustering eller om högst betald exkluderas från medianen. Ingen egen uppskattning.",
      "2025 Sustainability Report, p. 36, reports a highest-paid-to-median ratio of 4.1 under own workforce. The table does not explicitly specify pay components, full-year/full-time adjustment or whether the highest-paid person is excluded from the median. No estimate by Klyftan."
    ],
    "sources": [
      {
        "label": "Report 2025 · p. 36 (PDF)",
        "url": "https://a.storyblok.com/f/288317571359012/x/7aacd902fb/final-ginatricot_sustainabilityreport_2025_v2.pdf#page=36"
      }
    ],
    "history": [
      {
        "year": "2025",
        "ratio": 4.1
      }
    ],
    "comparable": false,
    "historyNote": null,
    "review": {
      "date": "2026-12-18",
      "page": "36",
      "method": "report-text",
      "url": "https://a.storyblok.com/f/288317571359012/x/7aacd902fb/final-ginatricot_sustainabilityreport_2025_v2.pdf#page=36"
    },
    "manualReview": {
      "date": "2026-12-18",
      "period": "2025",
      "ratio": 4.1,
      "source": "https://a.storyblok.com/f/288317571359012/x/7aacd902fb/final-ginatricot_sustainabilityreport_2025_v2.pdf#page=36"
    }
  },
  {
    "name": "Costco",
    "id": "costco",
    "cat": "food",
    "scope": "Costco Wholesale Corporation · US reporting scope",
    "year": "2026",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Verksamhet i Sverige (Täby och Malmö). Proxy statement 2026 anger 281:1 enligt amerikanska regler, men svenska anställda exkluderas från medianurvalet. Ingen jämförbar koncernkvot verifierad eller färgklassning.",
      "Operates in Sweden (Täby and Malmö). The 2026 proxy statement reports 281:1 under US rules but excludes Swedish employees when identifying the median. No comparable group ratio verified or colour rating."
    ],
    "sources": [
      {
        "label": "2026 Proxy Statement · PDF pp. 27–28",
        "url": "https://s201.q4cdn.com/287523651/files/doc_financials/2026/ar/COSTCO-WHOLESALE-CORP-2026-Proxy-Statement.pdf#page=27"
      },
      {
        "label": "Swedish warehouse expansion · property owner announcement",
        "url": "https://mfn.se/a/prisma-properties-2/prisma-properties-signs-25-year-lease-agreement-with-costco-in-kungens-kurva"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "status": "incomparable"
  },
  {
    "name": "Homeco",
    "id": "homeco",
    "cat": "home",
    "scope": "Homeco AS · group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Moderbolag till Cervera. Projektansvarig har granskat rapporten utan att hitta en mediankvot. Fortsatt under granskning.",
      "Cervera's parent company. The maintainer reviewed the report but did not find a median ratio. Remains under review."
    ],
    "sources": [
      {
        "label": "Homeco · investor information",
        "url": "https://www.homeco.no/investor"
      },
      {
        "label": "Homeco · Cervera",
        "url": "https://www.homeco.no/companies/cervera"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Cervera",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Cervera"
        ],
        "url": "https://www.homeco.no/companies/cervera"
      }
    ]
  },
  {
    "name": "Rituals",
    "id": "rituals",
    "cat": "beauty",
    "scope": "Rituals Cosmetics · group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Hållbarhetsinformation finns online; ingen jämförbar mediankvot verifierad. Fortsatt under granskning.",
      "Sustainability information is available online; no comparable median ratio verified. Remains under review."
    ],
    "sources": [
      {
        "label": "Rituals · sustainability report 2025",
        "url": "https://sustainability.rituals.com/2025/home"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "BESTSELLER",
    "id": "bestseller",
    "cat": "fashion",
    "scope": "BESTSELLER A/S · group",
    "year": "2025/26",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Årsrapport 2025/26 anger att bolaget förbereder CSRD-rapportering. Ingen jämförbar mediankvot verifierad.",
      "The 2025/26 annual report states the company is preparing for CSRD reporting. No comparable median ratio verified."
    ],
    "sources": [
      {
        "label": "Annual report 2025/26 (PDF)",
        "url": "https://bestseller.com/media/hdknbnta/bestseller_ar_25-26_100_ppi.pdf"
      },
      {
        "label": "BESTSELLER · reports",
        "url": "https://bestseller.com/sustainability/reporting/reports"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "JACK & JONES · VERO MODA · ONLY",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "JACK & JONES",
          "VERO MODA",
          "ONLY"
        ],
        "url": "https://bestseller.com/media/hdknbnta/bestseller_ar_25-26_100_ppi.pdf"
      }
    ]
  },
  {
    "name": "Lager 157",
    "id": "lager-157",
    "cat": "fashion",
    "scope": "Lager 157 · retail operations",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Hållbarhetsinformation lokaliserad. Ingen jämförbar mediankvot verifierad.",
      "Sustainability information located. No comparable median ratio verified."
    ],
    "sources": [
      {
        "label": "Lager 157 · sustainability information",
        "url": "https://www.lager157.com/sv-se/hallbarhet/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Normal",
    "id": "normal",
    "cat": "beauty",
    "scope": "NORMAL A/S · group (Denmark)",
    "year": "2025/26",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Årsredovisning för 2025/26 lokaliserad via dansk företagsdatabas. Ingen jämförbar mediankvot verifierad.",
      "2025/26 financial statements located via a Danish company-data service. No comparable median ratio verified."
    ],
    "sources": [
      {
        "label": "NORMAL A/S · 2025/26 filing lead",
        "url": "https://datapublica.dk/en/companies/34883793-normal-a-s/financials"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Pandora manually approved; travel retail and existing group reporting updates.
data.push(...[
  {
    "name": "Pandora",
    "id": "pandora",
    "cat": "fashion",
    "scope": "Pandora A/S · global group",
    "year": "2025",
    "type": "reported",
    "ratio": 122.4,
    "note": [
      "Högst betald (VD) / median total årsersättning för övriga anställda enligt ESRS S1-16. VD:s avgångsavtal exkluderas. Årsrapporten anger procent i tabellen men definitionen och ersättningsrapporten stöder tolkningen som kvot. 2024 års jämförelsetal är omräknat av bolaget.",
      "Highest paid (CEO) / median annual total compensation of other employees under ESRS S1-16. The CEO exit agreement is excluded. The annual report's percent heading is interpreted as a multiple based on the definition and remuneration report. The issuer restated the 2024 comparative."
    ],
    "sources": [
      {
        "label": "Annual report 2025 · p. 77",
        "url": "https://www.pandoragroup.com/staticcontent?format=pdf&title=Annual+Report+2025&url=https%3A%2F%2Fpandoragroup.gcs-web.com%2Fstatic-files%2F7632c60c-1ab3-4ec6-add0-d8307488af48#page=77"
      },
      {
        "label": "Remuneration report 2025 · p. 29",
        "url": "https://pandoragroup.com/staticcontent?format=pdf&title=Remuneration+Report+2025&url=https%3A%2F%2Fpandoragroup.gcs-web.com%2Fstatic-files%2F49c3460a-41ac-4714-9716-1c8f6174b217#page=29"
      },
      {
        "label": "Pandora · Swedish retail operations",
        "url": "https://se.pandora.net/sv/om-denna-hemsida/imprint.html"
      }
    ],
    "history": [
      {
        "year": "2024",
        "ratio": 237.4
      },
      {
        "year": "2025",
        "ratio": 122.4
      }
    ],
    "comparable": false,
    "historyNote": [
      "2024 omräknat av bolaget; separat historisk metodkontroll återstår.",
      "2024 restated by issuer; separate historical methodology review pending."
    ],
    "review": {
      "date": "2026-12-19",
      "page": "77; remuneration report 29",
      "method": "report-text",
      "url": "https://www.pandoragroup.com/staticcontent?format=pdf&title=Annual+Report+2025&url=https%3A%2F%2Fpandoragroup.gcs-web.com%2Fstatic-files%2F7632c60c-1ab3-4ec6-add0-d8307488af48#page=77"
    },
    "manualReview": {
      "date": "2026-12-19",
      "period": "2025",
      "ratio": 122.4,
      "source": "https://www.pandoragroup.com/staticcontent?format=pdf&title=Annual+Report+2025&url=https%3A%2F%2Fpandoragroup.gcs-web.com%2Fstatic-files%2F7632c60c-1ab3-4ec6-add0-d8307488af48#page=77"
    }
  },
  {
    "name": "Avolta",
    "id": "avolta",
    "cat": "beauty",
    "scope": "Avolta AG · global travel retail and food service group",
    "alias": "Stockholm Duty Free · Göteborg Duty Free",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "notDisclosed",
    "note": [
      "Driver bland annat taxfreebutiker på Arlanda och Landvetter. GRI 2-21 utelämnas i årsrapporten 2025 med hänvisning till sekretess och skilda internationella arbetsmarknader. Ingen kvot eller färgklassning. Varumärkesbutiker som drivs på uppdrag omfattar inte respektive varumärkes övriga butiker.",
      "Operates duty-free shops at Arlanda and Landvetter, among others. The 2025 report omits GRI 2-21, citing confidentiality and differing international labour markets. No ratio or colour rating. Licensed airport stores do not represent other stores of the respective brands."
    ],
    "sources": [
      {
        "label": "Annual report 2025 · GRI 2-21, PDF p. 389",
        "url": "https://www.avoltaworld.com/system/files/2026-03/Annual_Report_2025.pdf#page=389"
      },
      {
        "label": "Swedavia · Stockholm Duty Free",
        "url": "https://www.swedavia.se/arlanda/shopping/duty-free/"
      },
      {
        "label": "Swedavia · Göteborg Duty Free",
        "url": "https://www.swedavia.se/landvetter/shopping/duty-free/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "brandGroups": [
      {
        "label": [
          "Svenska taxfreebutiker (urval)",
          "Swedish duty-free stores (selection)"
        ],
        "names": [
          "Stockholm Duty Free",
          "Göteborg Duty Free"
        ],
        "url": "https://jobb.dufry.se/"
      }
    ]
  }
]);
Object.assign(data.find(r=>r.id==="naturkompaniet"),{
  "name": "Fenix Outdoor",
  "scope": "Fenix Outdoor International AG · group",
  "alias": "Naturkompaniet · Fjällräven",
  "year": "2025",
  "status": "notDisclosed",
  "note": [
    "Koncernens CSR-rapport 2025 redovisar nationella ersättningskvoter för 2024, bland annat Sverige 8,7. Fotnot anger att kvoterna inte beräknades för 2025. Ingen jämförbar aktuell koncernkvot.",
    "The 2025 CSR report lists country-level 2024 ratios, including Sweden at 8.7. Its footnote states the ratios were not calculated in 2025. No comparable current group ratio."
  ],
  "sources": [
    {
      "label": "CSR report 2025 · p. 53, W-8",
      "url": "https://www.fenixoutdoor.com/wp-content/uploads/2026/03/CSR_2025_FINAL.pdf#page=53"
    },
    {
      "label": "Annual report 2025 · group and retail operations",
      "url": "https://www.fenixoutdoor.com/wp-content/uploads/2026/03/ANNUAL-REPORT-2025_FINAL.pdf"
    },
    {
      "label": "Company information / retail operations",
      "url": "https://www.naturkompaniet.se/service/om-naturkompaniet/"
    }
  ],
  "brandGroups": [
    {
      "label": [
        "Koncernens verksamheter (urval)",
        "Group businesses (selection)"
      ],
      "names": [
        "Naturkompaniet",
        "Fjällräven"
      ],
      "url": "https://career.fenixoutdoor.se/pages/about-us"
    }
  ]
});
Object.assign(data.find(r=>r.id==="elgiganten"),{
  "name": "Currys",
  "scope": "Currys plc · UK and Nordic group",
  "alias": "Elgiganten · Elkjøp",
  "year": "2025/26",
  "status": "incomparable",
  "note": [
    "Koncernens årsrapport 2025/26 redovisar VD-kvot mot medianen bland brittiska anställda, inte hela koncernen. Elgigantens svenska personal omfattas inte av medianen. Ingen jämförbar koncernkvot.",
    "The 2025/26 group report gives a CEO ratio against UK employees' median rather than the whole group. Elgiganten's Swedish workforce is not included in the median. No comparable group ratio."
  ],
  "sources": [
    {
      "label": "Annual report 2025/26 · UK CEO pay ratio, p. 104 (PDF p. 106)",
      "url": "https://www.currysplc.com/media/0mcgiwur/currys-annual-report-2025-26-web.pdf#page=106"
    },
    {
      "label": "Currys · Nordic retail brands",
      "url": "https://www.currysplc.com/news-media/press-releases/currys-interim-results-202627/"
    },
    {
      "label": "2024/25 company report (PDF)",
      "url": "https://www.elgiganten.se/resource/blob/6448508/bea79d3c25b7885ac741800c13c92a13/elgiganten-arsredovisning-2425-data.pdf"
    }
  ]
});

// Swedish consumer-market coverage; global reporting population identified explicitly.
data.find(r=>r.id==='avolta').cat='travel';
data.push(...[
  {
    "name": "adidas",
    "id": "adidas",
    "cat": "sport",
    "scope": "adidas AG · global group",
    "year": "2025",
    "type": "reported",
    "ratio": 185,
    "note": [
      "Global ESRS S1-16. Medianpersonen identifieras med avtalsenlig/målsatt direkt ersättning omräknad till heltid; faktisk totalersättning inklusive förmåner jämförs. Formeln anger ×100 trots att texten anger kvoten 185 (2024: 177). Tolkning som multipel; ingen bekräftad rättelse eller oberoende medianberäkning. Tysklands genomsnittskvot 61 är ett annat mått.",
      "Global ESRS S1-16. Median employee identified using contractual/target direct compensation adjusted to full time; actual total compensation including benefits is compared. The formula says ×100 although the text reports a ratio of 185 (2024: 177). Interpreted as a multiple; no issuer correction or independent median calculation. Germany's mean ratio of 61 is a different metric."
    ],
    "sources": [
      {
        "label": "Annual report 2025 · S1-16, total remuneration",
        "url": "https://report.adidas-group.com/2025/en/group-management-report-sustainability-statement/esrs-s1-own-workforce/metrics-and-targets.html"
      },
      {
        "label": "adidas · Swedish retail stores",
        "url": "https://www.adidas.se/stores/sweden/stockholm"
      }
    ],
    "history": [
      {
        "year": "2024",
        "ratio": 177
      },
      {
        "year": "2025",
        "ratio": 185
      }
    ],
    "comparable": false,
    "historyNote": null,
    "review": {
      "date": "2026-12-19",
      "page": "S1-16 · Total remuneration",
      "method": "report-text",
      "url": "https://report.adidas-group.com/2025/en/group-management-report-sustainability-statement/esrs-s1-own-workforce/metrics-and-targets.html"
    },
    "manualReview": {
      "date": "2026-12-19",
      "period": "2025",
      "ratio": 185,
      "source": "https://report.adidas-group.com/2025/en/group-management-report-sustainability-statement/esrs-s1-own-workforce/metrics-and-targets.html"
    }
  },
  {
    "name": "PUMA",
    "id": "puma",
    "cat": "sport",
    "scope": "PUMA SE · global group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "note": [
      "Koncernkvot finns i tabell T.65; manuell kontroll återstår.",
      "Group ratio appears in table T.65; human verification pending."
    ],
    "sources": [
      {
        "label": "Annual report 2025 · S1-16, T.65",
        "url": "https://annual-report.puma.com/2025/en/combined-management-report/sustainability-statement/social-information/s1-own-workforce/index.html"
      },
      {
        "label": "PUMA · Swedish direct consumer sales",
        "url": "https://eu.puma.com/se/en/help/faq"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Zalando",
    "id": "zalando",
    "cat": "fashion",
    "scope": "Zalando SE · group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "note": [
      "S. 195: medianbaserad kvot trots benämningen average remuneration ratio. Styrelseledningen exkluderas från medianen. ABOUT YOU ingår sedan juli 2025. Manuell kontroll återstår.",
      "P. 195: median-based despite the label average remuneration ratio. Management board members excluded from the median. ABOUT YOU joined in July 2025. Human verification pending."
    ],
    "sources": [
      {
        "label": "Annual report 2025 · p. 195",
        "url": "https://corporate.zalando.com/sites/default/files/media-download/zalando-se_en_full-csrd-esrs-report_annual-report_2025.pdf#page=195"
      },
      {
        "label": "Zalando · ABOUT YOU acquisition",
        "url": "https://corporate.zalando.com/en/investor-relations/zalando-and-about-you-successfully-complete-transaction"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "ABOUT YOU",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "ABOUT YOU"
        ],
        "url": "https://corporate.zalando.com/en/investor-relations/zalando-and-about-you-successfully-complete-transaction"
      }
    ]
  },
  {
    "name": "LVMH",
    "id": "lvmh",
    "cat": "beauty",
    "scope": "LVMH SE · global group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "note": [
      "VD / medianersättning för 99 % av tillsvidareanställda globalt: 72,9 enligt rapporten, men aktieprogram exkluderas. Ingen jämförbar totalersättningskvot; ingen färgklassning.",
      "CEO / median pay of 99% of permanent employees globally: 72.9 as reported, excluding share plans. No comparable total remuneration ratio; no colour rating."
    ],
    "sources": [
      {
        "label": "Universal Registration Document 2025 · Social 1.4.2 (p. 146)",
        "url": "https://urd.lvmh.com/en/2025"
      },
      {
        "label": "Sephora Sweden · LVMH ownership",
        "url": "https://www.sephora.se/om-sephora_SC.html"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "status": "incomparable",
    "alias": "Sephora",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Sephora"
        ],
        "url": "https://www.sephora.se/om-sephora_SC.html"
      }
    ]
  }
]);

// Maintainer-approved current PUMA and Zalando ratios.
Object.assign(data.find(r=>r.id==="puma"),{
  "type": "reported",
  "ratio": 198,
  "note": [
    "Högst betald / median total årsersättning för aktiv personal globalt, heltidsjusterad; högst betald exkluderas från medianen. 2024 års jämförelsetal 168; separat historisk metodkontroll återstår.",
    "Highest paid / median annual total remuneration of active employees globally, full-time adjusted; highest paid excluded from median. 2024 comparative 168; separate historical methodology review pending."
  ],
  "history": [
    {
      "year": "2024",
      "ratio": 168
    },
    {
      "year": "2025",
      "ratio": 198
    }
  ],
  "comparable": false,
  "historyNote": [
    "Äldre jämförelsetal enligt 2025 års rapport; separat metodkontroll återstår.",
    "Historical comparative as reported in 2025; separate methodology review pending."
  ],
  "review": {
    "date": "2026-12-19",
    "page": "S1-16 · table T.65",
    "method": "report-text",
    "url": "https://annual-report.puma.com/2025/en/combined-management-report/sustainability-statement/social-information/s1-own-workforce/index.html"
  },
  "manualReview": {
    "date": "2026-12-19",
    "period": "2025",
    "ratio": 198,
    "source": "https://annual-report.puma.com/2025/en/combined-management-report/sustainability-statement/social-information/s1-own-workforce/index.html"
  }
});
Object.assign(data.find(r=>r.id==="zalando"),{
  "type": "reported",
  "ratio": 50.4,
  "note": [
    "Koncernens medianbaserade ersättningskvot, trots benämningen average remuneration ratio. Ledningsgruppen exkluderas från medianen; ABOUT YOU ingår i koncernen sedan juli 2025. Ingen säker trend visas.",
    "Group median-based remuneration ratio despite the label average remuneration ratio. Management board members are excluded from the median; ABOUT YOU joined the group in July 2025. No reliable trend shown."
  ],
  "history": [
    {
      "year": "2024",
      "ratio": 48.5
    },
    {
      "year": "2025",
      "ratio": 50.4
    }
  ],
  "comparable": false,
  "historyNote": [
    "Äldre jämförelsetal enligt 2025 års rapport; separat metodkontroll återstår.",
    "Historical comparative as reported in 2025; separate methodology review pending."
  ],
  "review": {
    "date": "2026-12-19",
    "page": "195",
    "method": "report-text",
    "url": "https://corporate.zalando.com/sites/default/files/media-download/zalando-se_en_full-csrd-esrs-report_annual-report_2025.pdf#page=195"
  },
  "manualReview": {
    "date": "2026-12-19",
    "period": "2025",
    "ratio": 50.4,
    "source": "https://corporate.zalando.com/sites/default/files/media-download/zalando-se_en_full-csrd-esrs-report_annual-report_2025.pdf#page=195"
  }
});

// Further relevant Swedish consumer retailers, pending comparable ratio approval.
data.push(...[
  {
    "name": "Nike",
    "id": "nike",
    "cat": "sport",
    "scope": "NIKE, Inc. · global group",
    "year": "2026",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Amerikansk proxyrapport anger en VD/mediankvot enligt SEC-regler. Medianpersonen identifierades 2025 och återanvändes 2026; arbetstid enligt schema snarare än generell heltidsomräkning. Manuell kontroll och bedömning av jämförbarhet återstår.",
      "US proxy statement reports a CEO/median ratio under SEC rules. Median employee identified in 2025 and reused in 2026; scheduled working hours rather than a general full-time adjustment. Human verification and comparability review pending."
    ],
    "sources": [
      {
        "label": "2026 proxy statement · CEO pay ratio, p. 55",
        "url": "https://investors.nike.com/sec-filings/all-sec-filings/content/0000320187-26-000089/nke-20260715.htm"
      },
      {
        "label": "Nike · Swedish retail stores",
        "url": "https://www.nike.com/se/en/retail/directory/sweden"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "HUGO BOSS",
    "id": "hugo-boss",
    "cat": "fashion",
    "scope": "HUGO BOSS AG · group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "notDisclosed",
    "note": [
      "Årsrapportens ESRS-index anger S1-16 som ej tillämpad. Ingen jämförbar mediankvot verifierad.",
      "Annual report ESRS index lists S1-16 as not applied. No comparable median ratio verified."
    ],
    "sources": [
      {
        "label": "Annual report 2025 · additional disclosures, PDF p. 7",
        "url": "https://annualreport.hugoboss.com/2025/_assets/downloads/additional-information-hb-ar25.pdf#page=7"
      },
      {
        "label": "BOSS · Stockholm store",
        "url": "https://www.hugoboss.com/se/boss-store-biblioteksgatan-1-stockholm/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "JD Sports",
    "id": "jd-sports",
    "cat": "sport",
    "scope": "JD Sports Fashion plc · group",
    "year": "2025/26",
    "type": "unknown",
    "ratio": null,
    "status": "incomparable",
    "note": [
      "Årsrapportens VD-kvot avser brittiska anställda enligt brittiska regler. Ingen jämförbar koncernkvot verifierad.",
      "Annual report CEO pay ratio covers UK employees under UK rules. No comparable group ratio verified."
    ],
    "sources": [
      {
        "label": "Annual report 2026 · remuneration report",
        "url": "https://data.fca.org.uk/artefacts/NSM/DirectUpload/NI-000145270/NI-000145270.pdf#page=116"
      },
      {
        "label": "JD Sports · Swedish stores",
        "url": "https://www.jdsports.se/store-locator/all-stores/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Nestlé",
    "id": "nestle",
    "cat": "food",
    "scope": "Nestlé S.A. · global group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Direkt konsumenthandel i Sverige genom Nespresso. Ingen jämförbar aktuell mediankvot verifierad.",
      "Direct consumer retail in Sweden through Nespresso. No comparable current median ratio verified."
    ],
    "sources": [
      {
        "label": "Nestlé · sustainability performance metrics",
        "url": "https://www.nestle.com/sustainability/performance-reporting/non-financial-kpis"
      },
      {
        "label": "Nespresso · Swedish boutiques",
        "url": "https://www.nespresso.com/se/en/butiker"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Nespresso",
    "brandGroups": [
      {
        "label": [
          "Koncernens konsumenthandel (urval)",
          "Group consumer retail (selection)"
        ],
        "names": [
          "Nespresso"
        ],
        "url": "https://www.nespresso.com/se/en/butiker"
      }
    ]
  },
  {
    "name": "Swatch Group",
    "id": "swatch-group",
    "cat": "fashion",
    "scope": "The Swatch Group Ltd · global group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "notDisclosed",
    "note": [
      "GRI 2-21 utelämnas enligt hållbarhetsrapporten 2025 med hänvisning till sekretess för medianersättning. Ingen kvot eller färgklassning.",
      "GRI 2-21 omitted in the 2025 sustainability report, citing confidentiality of median compensation. No ratio or colour rating."
    ],
    "sources": [
      {
        "label": "Sustainability report 2025 · GRI 2-21, p. 118 (PDF p. 119)",
        "url": "https://www.swatchgroup.com/sites/default/files/media-files/sustainability-report-2025_en.pdf#page=119"
      },
      {
        "label": "Swatch · Stockholm store",
        "url": "https://www.swatch.com/en-en/storedetails?sid=R552328"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Maintainer verified Nike; add six relevant consumer groups with no approved comparable ratio.
Object.assign(data.find(r=>r.id==='nike'),{
  "type": "reported",
  "ratio": 746,
  "ratingExcluded": true,
  "status": "incomparable",
  "note": [
    "Bolagsredovisad global VD/mediankvot enligt amerikanska SEC-regler: 746:1. VD 36 340 876 USD; medianperson 48 695 USD. Medianpersonen identifierades 2025 och återanvändes 2026; timanställdas ersättning beräknades från schemalagd arbetstid. Ingen generell heltidsomräkning. Ingen färgklassning på grund av metodskillnader, inte för att medianpersonen arbetar i Storbritannien.",
    "Company-reported global CEO-to-median ratio under US SEC rules: 746:1. CEO USD 36,340,876; median employee USD 48,695. Median employee identified in 2025 and reused in 2026; hourly workers' compensation was based on scheduled hours. No general full-time adjustment. No colour rating because of methodology differences, not because the median employee works in the UK."
  ],
  "sources": [
    {
      "label": "2026 proxy statement · CEO pay ratio, pp. 55–56",
      "url": "https://investors.nike.com/sec-filings/all-sec-filings/content/0000320187-26-000089/nke-20260715.htm"
    },
    {
      "label": "Nike · Swedish retail stores",
      "url": "https://www.nike.com/se/en/retail/directory/sweden"
    }
  ],
  "history": [
    {
      "year": "2026",
      "ratio": 746
    }
  ],
  "comparable": false,
  "historyNote": null,
  "review": {
    "date": "2026-12-19",
    "page": "CEO Pay Ratio, pp. 55–56",
    "method": "report-text",
    "url": "https://investors.nike.com/sec-filings/all-sec-filings/content/0000320187-26-000089/nke-20260715.htm"
  },
  "manualReview": {
    "date": "2026-12-19",
    "period": "2026",
    "ratio": 746,
    "source": "https://investors.nike.com/sec-filings/all-sec-filings/content/0000320187-26-000089/nke-20260715.htm"
  }
});
data.push(...[
  {
    "name": "Apple",
    "id": "apple",
    "cat": "electronics",
    "scope": "Apple Inc. · global group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Global VD/mediankvot enligt amerikanska SEC-regler finns i proxyrapporten; manuell kontroll och bedömning av jämförbarhet återstår. Egna svenska butiker och direktförsäljning online.",
      "Global CEO-to-median ratio under US SEC rules appears in the proxy statement; maintainer verification and comparability review pending. Own Swedish stores and direct online sales."
    ],
    "sources": [
      {
        "label": "2026 proxy statement · CEO Pay Ratio 2025, printed p. 62",
        "url": "https://www.sec.gov/Archives/edgar/data/320193/000130817926000008/aapl_courtesy-pdf.pdf#page=64"
      },
      {
        "label": "SEC filing · 2026 proxy statement",
        "url": "https://www.sec.gov/Archives/edgar/data/320193/000130817926000008/aapl014016-def14a.htm"
      },
      {
        "label": "Apple Store · Sweden",
        "url": "https://www.apple.com/se/retail/storelist/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Musti Group",
    "id": "musti-group",
    "cat": "other",
    "scope": "Musti Group Oyj · group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "notDisclosed",
    "note": [
      "S1-16: uppgifter om ersättningskvot saknas för 2025. En ny HR-systemfunktion ska färdigställas 2026 för att möjliggöra rapportering. Ingen kvot eller färgklassning.",
      "S1-16: remuneration ratio data unavailable for 2025. A new HR system feature is to be completed in 2026 to enable reporting. No ratio or colour rating."
    ],
    "sources": [
      {
        "label": "Annual report 2025 · S1-16, PDF p. 92",
        "url": "https://www.mustigroup.com/wp-content/uploads/2026/03/Musti-Group-Annual-Report-2025.pdf#page=92"
      },
      {
        "label": "Musti Group · stores and brands",
        "url": "https://www.mustigroup.com/our-stores/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Arken Zoo · VetZoo",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Arken Zoo",
          "VetZoo"
        ],
        "url": "https://www.mustigroup.com/our-stores/"
      }
    ]
  },
  {
    "name": "Kid",
    "id": "kid",
    "cat": "home",
    "scope": "Kid ASA · group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "notMaterial",
    "note": [
      "ESRS S1-16 97(b) klassas som ej väsentlig i årsrapportens tabell på s. 85. Ingen aktuell mediankvot verifierad.",
      "ESRS S1-16 97(b) is designated not material in the annual report table on p. 85. No current median ratio verified."
    ],
    "sources": [
      {
        "label": "Annual report 2025 · ESRS datapoints, p. 85",
        "url": "https://live.euronext.com/sites/default/files/company_press_releases/attachments_oslo/2026/04/08/670165_Kid%20ASA%20-%20Annual%20Report%202025.pdf#page=85"
      },
      {
        "label": "Kid · reports and brands",
        "url": "https://investor.kid.no/reports-and-presentations/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Hemtex · Kid Interior",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Hemtex",
          "Kid Interior"
        ],
        "url": "https://investor.kid.no/reports-and-presentations/"
      }
    ]
  },
  {
    "name": "Europris",
    "id": "europris",
    "cat": "home",
    "scope": "Europris ASA · group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "notDisclosed",
    "note": [
      "2025 års rapport anger att S1-16 tagits bort efter översyn av väsentlighetsbedömningen. Ingen aktuell mediankvot verifierad.",
      "The 2025 report states that S1-16 was removed following a review of the materiality assessment. No current median ratio verified."
    ],
    "sources": [
      {
        "label": "Annual report 2025 · own workforce, p. 71",
        "url": "https://s21.q4cdn.com/815767348/files/doc_financials/2025/ar/Europris-ASA-Annual-report-2025.pdf#page=71"
      },
      {
        "label": "Europris · annual report 2025",
        "url": "https://s21.q4cdn.com/815767348/files/doc_financials/2025/ar/Europris-ASA-Annual-report-2025.pdf"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "ÖoB",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "ÖoB"
        ],
        "url": "https://s21.q4cdn.com/815767348/files/doc_financials/2025/ar/Europris-ASA-Annual-report-2025.pdf"
      }
    ]
  },
  {
    "name": "Flügger",
    "id": "flugger",
    "cat": "home",
    "scope": "Flügger group A/S · group",
    "year": "2025/26",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Årsrapporten s. 35 anger att bolaget inte längre omfattas av CSRD-kraven från 2025/26. Ingen aktuell jämförbar mediankvot verifierad; äldre rapporter kvarstår för granskning.",
      "Annual report p. 35 states that the company is no longer subject to CSRD reporting from 2025/26. No current comparable median ratio verified; older reports remain to be reviewed."
    ],
    "sources": [
      {
        "label": "Annual report 2025/26 · reporting basis, p. 35",
        "url": "https://www.flugger.com/wp-content/uploads/2026/07/Flugger-arsrapport-2025-26-1.pdf#page=35"
      },
      {
        "label": "Flügger · annual report archive",
        "url": "https://www.flugger.com/en/investor_eng/reports/"
      },
      {
        "label": "Flügger · Swedish stores",
        "url": "https://www.flugger.se/kontakt/hitta-butik/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "HelloFresh",
    "id": "hellofresh",
    "cat": "food",
    "scope": "HelloFresh SE · global group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Årsrapportens hållbarhetsdel lokaliserad. Ingen jämförbar mediankvot hittad i tillgänglig rapporttext. Fortsatt under granskning.",
      "Annual report sustainability section located. No comparable median ratio found in available report text. Remains under review."
    ],
    "sources": [
      {
        "label": "Annual report 2025 · non-financial report",
        "url": "https://www.moreir.de/media/document/9cffaffe-61ae-468c-b5df-9ad9e13f1df4/assets/Annual_Report_2025.pdf?disposition=inline"
      },
      {
        "label": "HelloFresh · Sweden",
        "url": "https://www.hellofresh.se/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Maintainer verified Apple; seven further consumer-retail reporting entities.
Object.assign(data.find(r=>r.id==='apple'),{
  "type": "reported",
  "ratio": 533,
  "ratingExcluded": true,
  "status": "incomparable",
  "note": [
    "Bolagsredovisad global VD/mediankvot enligt amerikanska SEC-regler: 533:1. VD 74 294 811 USD; medianperson 139 483 USD. Ny medianperson identifierades 2025 med grundlön, bonus, provision och aktietilldelningar. Grundlön för tillsvidareanställda som inte arbetat hela året omräknades till helår, men ingen generell heltidsomräkning anges. Ingen färgklassning på grund av metodskillnader.",
    "Company-reported global CEO-to-median ratio under US SEC rules: 533:1. CEO USD 74,294,811; median employee USD 139,483. A new median employee was identified in 2025 using base salary, bonuses, commissions and equity awards. Base salaries of permanent employees who worked less than the full year were annualized, but general full-time adjustment is not stated. No colour rating because of methodology differences."
  ],
  "history": [
    {
      "year": "2025",
      "ratio": 533
    }
  ],
  "comparable": false,
  "historyNote": null,
  "review": {
    "date": "2026-12-19",
    "page": "62 (PDF 64)",
    "method": "report-text",
    "url": "https://www.sec.gov/Archives/edgar/data/320193/000130817926000008/aapl_courtesy-pdf.pdf#page=64"
  },
  "manualReview": {
    "date": "2026-12-19",
    "period": "2025",
    "ratio": 533,
    "source": "https://www.sec.gov/Archives/edgar/data/320193/000130817926000008/aapl_courtesy-pdf.pdf#page=64"
  }
});
data.push(...[
  {
    "name": "Golden Heights",
    "id": "golden-heights",
    "cat": "fashion",
    "scope": "Golden Heights AB (publ) · group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "notMaterial",
    "note": [
      "Koncernens första ESRS-rapport anger S1-16 punkt 97 b som ej väsentlig (s. 40). Ingen aktuell mediankvot redovisad där.",
      "The group's first ESRS report designates S1-16 paragraph 97(b) not material (p. 40). No current median ratio disclosed there."
    ],
    "sources": [
      {
        "label": "Annual report 2025 · ESRS index, p. 40",
        "url": "https://www.iduna.se/files/financial/Annual%20Report%202025.pdf#page=40"
      },
      {
        "label": "Annual report 2025 · retail brands, p. 2",
        "url": "https://www.iduna.se/files/financial/Annual%20Report%202025.pdf#page=2"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Guldfynd · Hallbergs Guld · Albrekts Guld · Lyxxa · Iduna",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Guldfynd",
          "Hallbergs Guld",
          "Albrekts Guld",
          "Lyxxa",
          "Iduna"
        ],
        "url": "https://www.iduna.se/files/financial/Annual%20Report%202025.pdf#page=2"
      }
    ]
  },
  {
    "name": "Dormy",
    "id": "dormy",
    "cat": "sport",
    "scope": "Dormy Corporation AB (publ) · group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Koncernens prospekt från september 2026 innehåller reviderade historiska finansiella rapporter för 2023–2025. Ingen mediankvot hittad i tillgänglig prospekttext. Noterat på First North Premier sedan 24 september 2026; följ kommande årsrapport.",
      "September 2026 prospectus contains audited historical consolidated financial statements for 2023–2025. No median ratio found in available prospectus text. Listed on First North Premier since 24 September 2026; review forthcoming annual report."
    ],
    "sources": [
      {
        "label": "FI · approved prospectus, September 2026",
        "url": "https://www.fi.se/sv/vara-register/fis-marknadsregister/prospekt/register/GetFile?id=26-19494"
      },
      {
        "label": "Nasdaq · listing notice",
        "url": "https://view.news.eu.nasdaq.com/view?id=bf2c64b97b72bb3a384fcc0d78f79a9e6&lang=en"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "MQ MarQet",
    "id": "mq-marqet",
    "cat": "fashion",
    "scope": "MQ MarQet AB · Swedish retail operations",
    "year": "2024/25",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Hållbarhetsrapport 2024/25 anges på bolagets webbplats. Ingen jämförbar mediankvot verifierad; fullständig rapportkontroll återstår.",
      "The company's website lists the 2024/25 sustainability report. No comparable median ratio verified; full report review pending."
    ],
    "sources": [
      {
        "label": "MQ · sustainability report 2024/25 and reporting",
        "url": "https://www.mq.se/vart-ansvar/"
      },
      {
        "label": "MQ · company history and ownership",
        "url": "https://www.mq.se/om-marqet/historia/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "NilsonGroup",
    "id": "nilsongroup",
    "cat": "fashion",
    "scope": "NilsonGroup AB · Sweden and Norway",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Lagstadgad hållbarhetsrapport 2025 enligt årsredovisningslagen. Ingen medianbaserad ersättningskvot hittad i tillgänglig rapporttext. Ägs av PAMN Red Holding AB.",
      "Statutory 2025 sustainability report under the Swedish Annual Accounts Act. No median-based remuneration ratio found in available report text. Owned by PAMN Red Holding AB."
    ],
    "sources": [
      {
        "label": "Sustainability report 2025 (PDF)",
        "url": "https://www.skopunkten.se/pub_docs/files/pdf/Hallbarhetsrapport_2025.pdf"
      },
      {
        "label": "NilsonGroup · retail brands",
        "url": "https://www.skopunkten.se/om-oss/nilsongroup"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "DinSko · Skopunkten",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "DinSko",
          "Skopunkten"
        ],
        "url": "https://www.skopunkten.se/om-oss/nilsongroup"
      }
    ]
  },
  {
    "name": "Plantasjen Group",
    "id": "plantagen",
    "cat": "home",
    "scope": "Plantasjen Group AS · Nordic retail group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Ingen jämförbar mediankvot för Plantasjen verifierad. Ratos meddelade 24 november 2026 avtal om försäljning till Accent Equity, med förväntat slutförande första kvartalet 2027. Ägarbytet är inte bekräftat som slutfört. Ingen Ratos-kvot tillskrivs Plantagen.",
      "No comparable Plantasjen median ratio verified. On 24 November 2026 Ratos announced an agreement to sell the group to Accent Equity, expected to close in Q1 2027. Completion has not been confirmed. No Ratos ratio attributed to Plantagen."
    ],
    "sources": [
      {
        "label": "Plantagen · company information and annual report lead",
        "url": "https://plantagen.se/om-oss"
      },
      {
        "label": "Ratos · 2025 annual report publication",
        "url": "https://www.ratosgroup.nu/en/news/ratos-publishes-annual-and-sustainability-report-2025/"
      },
      {
        "label": "Ratos · divestment announcement 24 Nov 2026",
        "url": "https://www.ratos.com/en/press-releases/ratos-divests-plantasjen-as-part-of-its-2030-strategy"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Plantagen",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Plantagen"
        ],
        "url": "https://plantagen.se/om-oss"
      }
    ]
  },
  {
    "name": "Nordic Garden Group",
    "id": "nordic-garden-group",
    "cat": "home",
    "scope": "Nordic Garden Group AB · Stena Adactum",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Blomsterlandet ingår sedan 2025 i Nordic Garden Group. Ingen mediankvot hittad i Blomsterlandets hållbarhetspresentation 2025. Ingen koncernkvot för Stena tillskrivs butikskedjan.",
      "Blomsterlandet has been part of Nordic Garden Group since 2025. No median ratio found in Blomsterlandet's 2025 sustainability presentation. No Stena group ratio attributed to the retail chain."
    ],
    "sources": [
      {
        "label": "Blomsterlandet · sustainability presentation 2025",
        "url": "https://www.blomsterlandet.se/globalassets/allmanna-pdf-dokument-media/hallbarhetsrapport-pdf/blomsterlandet_hallbarhetspresentation_2025.pdf"
      },
      {
        "label": "Blomsterlandet · corporate governance and ownership",
        "url": "https://www.blomsterlandet.se/om-blomsterlandet/bolagsstyrning"
      },
      {
        "label": "Stena AB · annual report archive",
        "url": "https://stena.com/news-and-reports/reports/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Blomsterlandet",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Blomsterlandet"
        ],
        "url": "https://www.blomsterlandet.se/om-blomsterlandet/bolagsstyrning"
      }
    ]
  },
  {
    "name": "Levi Strauss & Co.",
    "id": "levi-strauss",
    "cat": "fashion",
    "scope": "Levi Strauss & Co. · global group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Global VD/mediankvot enligt amerikanska SEC-regler finns i proxyrapporten; manuell kontroll återstår. Medianpersonen arbetade deltid i USA. Ingen färgklassning.",
      "Global CEO-to-median ratio under US SEC rules appears in the proxy statement; maintainer verification pending. The median employee worked part-time in the US. No colour rating."
    ],
    "sources": [
      {
        "label": "2026 proxy statement · pay-ratio information, p. 58",
        "url": "https://www.sec.gov/Archives/edgar/data/94845/000130817926000050/levi_courtesy-pdf.pdf#page=58"
      },
      {
        "label": "SEC filing · 2026 proxy statement",
        "url": "https://www.sec.gov/Archives/edgar/data/94845/000130817926000050/levi014917_def14a.htm"
      },
      {
        "label": "Levi's · Swedish store locator",
        "url": "https://locations.levi.com/sv-se/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Levi's",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Levi's"
        ],
        "url": "https://locations.levi.com/sv-se/"
      }
    ]
  }
]);

// Maintainer verified Levi Strauss; next consumer retail group batch.
Object.assign(data.find(r=>r.id==='levi-strauss'),{
  "type": "reported",
  "ratio": 1004,
  "ratingExcluded": true,
  "status": "incomparable",
  "note": [
    "Bolagsredovisad global VD/mediankvot enligt amerikanska SEC-regler: 1 004:1. VD 16 145 173 USD; medianperson 16 077 USD. Medianpersonen arbetade deltid i USA. Urvalet bygger på beskattningsbar lön för anställda den 1 september 2025; ingen generell heltidsomräkning anges. Ingen färgklassning på grund av metodskillnader.",
    "Company-reported global CEO-to-median ratio under US SEC rules: 1,004:1. CEO USD 16,145,173; median employee USD 16,077. The median employee worked part-time in the US. Selection used taxable wages of employees on 1 September 2025; no general full-time adjustment is stated. No colour rating because of methodology differences."
  ],
  "history": [
    {
      "year": "2025",
      "ratio": 1004
    }
  ],
  "comparable": false,
  "historyNote": null,
  "review": {
    "date": "2026-12-19",
    "page": "58 (pay ratio)",
    "method": "report-text",
    "url": "https://www.sec.gov/Archives/edgar/data/94845/000130817926000050/levi_courtesy-pdf.pdf#page=58"
  },
  "manualReview": {
    "date": "2026-12-19",
    "period": "2025",
    "ratio": 1004,
    "source": "https://www.sec.gov/Archives/edgar/data/94845/000130817926000050/levi_courtesy-pdf.pdf#page=58"
  }
});
Object.assign(data.find(r=>r.id==='mq-marqet'),{
  "note": [
    "Projektansvarig har granskat tillgänglig rapportering utan att hitta en mediankvot. Årsredovisningens genomsnittliga lön är inte medianlön. Ingen jämförbar kvot verifierad; fortsatt under granskning.",
    "The maintainer reviewed available reporting without finding a median ratio. Average salary in financial statements is not median pay. No comparable ratio verified; remains under review."
  ]
});
data.push(...[
  {
    "name": "Adlibris",
    "id": "adlibris",
    "cat": "books",
    "scope": "Adlibris AB · Bonnier-owned retail operations",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Ingår i Bonnier. Bonniers bredare koncern omfattar även media och andra verksamheter. Ingen jämförbar mediankvot för Adlibris verifierad.",
      "Part of Bonnier, whose wider group also includes media and other businesses. No comparable median ratio for Adlibris verified."
    ],
    "sources": [
      {
        "label": "Bonnier · financial reports 2025",
        "url": "https://www.bonnier.com/en/financials/"
      },
      {
        "label": "Bonnier · subsidiary sustainability work",
        "url": "https://www.bonnier.com/hallbarhetsarbetet-i-bonniers-dotterbolag/"
      },
      {
        "label": "Adlibris · climate reporting",
        "url": "https://www.adlibris.com/sv/om-adlibris/adlibris-klimatarbete"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Jollyroom",
    "id": "jollyroom",
    "cat": "home",
    "scope": "Jollyroom Group AB · Nordic retail",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Hållbarhetsrapport 2025 finns på bolagets webbplats men PDF-filen kunde inte läsas i denna granskning. Ingen jämförbar kvot verifierad.",
      "2025 sustainability report listed on the company website, but the PDF could not be accessed in this review. No comparable ratio verified."
    ],
    "sources": [
      {
        "label": "Jollyroom · sustainability reports",
        "url": "https://www.jollyroom.se/kundservice/vart-ansvar/hallbarhetsrapport"
      },
      {
        "label": "Jollyroom · retail operations",
        "url": "https://www.jollyroom.se/kundservice/om-oss"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Felleskjøpet Agri",
    "id": "felleskjopet-agri",
    "cat": "home",
    "scope": "Felleskjøpet Agri SA · group, including agricultural and consumer trade",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Granngården ingår i koncernen enligt årsrapporten s. 24. Sökning i tillgänglig rapporttext gav ingen träff på median; ingen jämförbar kvot verifierad.",
      "Granngården is part of the group according to the annual report p. 24. Available report text returned no match for median; no comparable ratio verified."
    ],
    "sources": [
      {
        "label": "Annual report 2025 · p. 24, group operations",
        "url": "https://fka.felleskjopet.no/globalassets/medlem/arsrapporter/aarsrapport_felleskjoepet_2025.pdf#page=24"
      },
      {
        "label": "Annual report 2025 (PDF)",
        "url": "https://fka.felleskjopet.no/globalassets/medlem/arsrapporter/aarsrapport_felleskjoepet_2025.pdf"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Granngården",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Granngården"
        ],
        "url": "https://fka.felleskjopet.no/globalassets/medlem/arsrapporter/aarsrapport_felleskjoepet_2025.pdf#page=24"
      }
    ]
  },
  {
    "name": "Inet",
    "id": "inet",
    "cat": "electronics",
    "scope": "Inet Group AB · Creades-owned retail operations",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Creades är huvudägare. Inets rapportarkiv innehåller hållbarhetsrapport 2024; ingen jämförbar aktuell mediankvot verifierad. Ingen investmentbolagskvot tillskrivs Inet.",
      "Creades is the majority owner. Inet's report archive contains the 2024 sustainability report; no comparable current median ratio verified. No investment-company ratio attributed to Inet."
    ],
    "sources": [
      {
        "label": "Inet · sustainability report archive",
        "url": "https://www.inet.se/info/741/hallbarhetsrapporter"
      },
      {
        "label": "Creades · Inet ownership and operations",
        "url": "https://www.creades.se/innehav/inet"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Oda Group",
    "id": "oda-group",
    "cat": "food",
    "scope": "Oda Group AS · Nordic online grocery group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Mathem ingår i Oda Group. Sökning i koncernens svenska hållbarhetsrapport 2025 gav ingen träff på median eller ersättningskvot; ingen jämförbar kvot verifierad.",
      "Mathem is part of Oda Group. Searches of the group's Swedish 2025 sustainability report returned no match for median or remuneration ratio; no comparable ratio verified."
    ],
    "sources": [
      {
        "label": "Oda Group · annual and sustainability reports 2025",
        "url": "https://oda.com/no/about/about-oda-group/"
      },
      {
        "label": "Sustainability report 2025 · Swedish version (PDF)",
        "url": "https://cdn.sanity.io/files/1teetjp9/production/251d5d114f66fafdab88de9a561b8cf15b4fd83a.pdf"
      },
      {
        "label": "Mathem · company and reports",
        "url": "https://www.mathem.se/se/about/vart-foretag/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Mathem",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Mathem"
        ],
        "url": "https://oda.com/no/about/about-oda-group/"
      }
    ]
  },
  {
    "name": "Søstrene Grene",
    "id": "sostrene-grene",
    "cat": "home",
    "scope": "Søstrene Grenes Holding ApS · group",
    "year": "2024/25",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Koncernrapporten 2024/25 omfattar inte alla franchisetagares verksamhet. Ingen jämförbar mediankvot verifierad; butikernas arbetsgivare kan vara fristående.",
      "The 2024/25 group report does not include all franchisees' operations. No comparable median ratio verified; stores may have separate employers."
    ],
    "sources": [
      {
        "label": "Annual report 2024/25 · Danish filing",
        "url": "https://regnskaber.cvrapi.dk/xhtml/82304153/amNsb3VkczovLzAzL2E2LzE2LzQ3LzljLzlkYWMtNGNiYS1hOWNjLTYzZjYyMTEzNWNhZg.pdf"
      },
      {
        "label": "Søstrene Grene · responsibility",
        "url": "https://sostrenegrene.com/en-gb/responsibility"
      },
      {
        "label": "Swedish store operations · company press release",
        "url": "https://press.sostrenegrene.com/en/corporate-news/soestrene-grene-opens-new-flagship-in-stockholm/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Flying Tiger Copenhagen",
    "id": "flying-tiger-copenhagen",
    "cat": "home",
    "scope": "Flying Tiger Copenhagen · retail group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Årsrapport och hållbarhetsrapport 2025 annonseras på bolagets webbplats. Ingen jämförbar mediankvot verifierad; fullständig rapportkontroll återstår.",
      "2025 annual and sustainability reports announced on the company website. No comparable median ratio verified; full report review pending."
    ],
    "sources": [
      {
        "label": "Annual report 2025 · company publication",
        "url": "https://flyingtiger.com/sv-se/blogs/news/annual-report-2025"
      },
      {
        "label": "Sustainability reports and policies",
        "url": "https://flyingtiger.com/en-se/pages/sustainability"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Deichmann",
    "id": "deichmann",
    "cat": "fashion",
    "scope": "Deichmann Group · footwear retail",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Svenska butiker och direktförsäljning online verifierade. Ingen jämförbar aktuell mediankvot eller fullständig aktuell koncernrapport verifierad.",
      "Swedish stores and direct online sales confirmed. No comparable current median ratio or full current group report verified."
    ],
    "sources": [
      {
        "label": "Deichmann · Swedish retail operations",
        "url": "https://www.deichmann-karriar.se/om-oss/"
      },
      {
        "label": "Deichmann · Swedish consumer terms",
        "url": "https://www.deichmann.com/sv-se/s/termsandconditions"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Hunkemöller",
    "id": "hunkemoller",
    "cat": "fashion",
    "scope": "Hunkemöller · retail group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Hållbarhetsrapport 2025 s. 87 innehåller en redovisad mediankvot under S1-15. Manuell kontroll av originaluppgift och ersättningsdefinition återstår.",
      "2025 sustainability report p. 87 contains a reported median ratio under S1-15. Human verification of original disclosure and remuneration definition pending."
    ],
    "sources": [
      {
        "label": "Sustainability report 2025 · S1-15, p. 87",
        "url": "https://eu-assets.contentstack.com/v3/assets/bltfd5061d1d103c767/blt9990699294481ad9/HKM-Sustainability-Report-2025.pdf#page=87"
      },
      {
        "label": "Hunkemöller · Swedish stores",
        "url": "https://www.hunkemoller.se/butik"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Polarn O. Pyret",
    "id": "polarn-o-pyret",
    "cat": "fashion",
    "scope": "Polarn O. Pyret AB · group",
    "year": "2024/25",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Hållbarhetsrapporten omfattar Polarn O. Pyret AB och dotterbolag. Ägs av Procuritas; ingen mediankvot hittad i tillgänglig rapporttext.",
      "Sustainability report covers Polarn O. Pyret AB and subsidiaries. Owned by Procuritas; no median ratio found in available report text."
    ],
    "sources": [
      {
        "label": "Sustainability report 2024/25 (PDF)",
        "url": "https://www.polarnopyret.se/siteassets/sustainability/reports-policys/pop_sustainability_report_a4_2024-2025_lowres.pdf"
      },
      {
        "label": "Procuritas · Polarn O. Pyret",
        "url": "https://www.procuritas.com/companies/polarn-o-pyret"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Maintainer verified Hunkemöller; further retail research.
Object.assign(data.find(r=>r.id==='hunkemoller'),{
  "type": "reported",
  "ratio": 2.4,
  "note": [
    "Högst betald / median total årsersättning för övriga anställda enligt S1-15. Bolaget anger 2,4 i hållbarhetsrapport 2025, s. 87–88. Tabellen/metodtexten anger inte uttryckligen alla ersättningskomponenter eller heltidsjustering. Rapporten diskuterar också könslönegapet på 6,2 %; kommentarerna om löneskillnader avser flera ersättningsmått.",
    "Highest paid / median annual total remuneration of all other employees under S1-15. The 2025 sustainability report, pp. 87–88, reports 2.4. The disclosure does not expressly specify all remuneration components or full-time adjustment. The report also discusses a 6.2% gender pay gap; its comments on inequality address multiple remuneration metrics."
  ],
  "history": [
    {
      "year": "2025",
      "ratio": 2.4
    }
  ],
  "comparable": false,
  "historyNote": null,
  "review": {
    "date": "2026-12-19",
    "page": "87–88",
    "method": "report-text",
    "url": "https://eu-assets.contentstack.com/v3/assets/bltfd5061d1d103c767/blt9990699294481ad9/HKM-Sustainability-Report-2025.pdf#page=87"
  },
  "manualReview": {
    "date": "2026-12-19",
    "period": "2025",
    "ratio": 2.4,
    "source": "https://eu-assets.contentstack.com/v3/assets/bltfd5061d1d103c767/blt9990699294481ad9/HKM-Sustainability-Report-2025.pdf#page=87"
  }
});
data.push(...[
  {
    "name": "Reitan Convenience Sweden",
    "id": "reitan-convenience-sweden",
    "cat": "food",
    "scope": "Reitan Convenience Sweden AB · Swedish franchise operator, not whole group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "GRI 2-21 redovisar en VD/mediankvot för det svenska bolaget. 378 av 379 försäljningsställen drevs inte med bolagets egen personal vid årets slut. Kvoten kan därför inte tillskrivas franchisetagarnas anställda. Manuell kontroll återstår.",
      "GRI 2-21 reports a CEO/median ratio for the Swedish company. At year-end 378 of 379 outlets were not operated with the company's own employees. The ratio therefore cannot be attributed to franchisees' employees. Human verification pending."
    ],
    "sources": [
      {
        "label": "Annual and sustainability report 2025 · GRI 2-21, printed p. 48",
        "url": "https://storage.googleapis.com/pressbyran-media-bucket-prod/public/30c46794-rcs_ars-och_hallbarhetsredovisning_uppslag_150_ppi.pdf#page=25"
      },
      {
        "label": "2025 report · franchise scope, printed p. 65",
        "url": "https://storage.googleapis.com/pressbyran-media-bucket-prod/public/30c46794-rcs_ars-och_hallbarhetsredovisning_uppslag_150_ppi.pdf#page=33"
      },
      {
        "label": "Reitan Retail · group reports",
        "url": "https://www.reitanretail.no/en/about/reports"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Pressbyrån · 7-Eleven · PBX",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Pressbyrån",
          "7-Eleven",
          "PBX"
        ],
        "url": "https://www.reitanconvenience.se/press/3442720"
      }
    ]
  },
  {
    "name": "Volvo Cars",
    "id": "volvo-cars",
    "cat": "auto",
    "scope": "Volvo Car AB · global manufacturing and retail group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Koncernen bedriver direkt konsumenthandel genom bland annat Volvo Car Retail. Årsrapporten innehåller en koncernmediankvot; manuell kontroll återstår. Fristående återförsäljare är egna arbetsgivare.",
      "The group conducts direct consumer retail through Volvo Car Retail, among others. The annual report contains a group median ratio; human verification pending. Independent dealers are separate employers."
    ],
    "sources": [
      {
        "label": "Annual and sustainability report 2025 · pp. 185–188",
        "url": "https://investors.volvocars.com/en/governance/general-meetings/annual-general-meeting-2026"
      },
      {
        "label": "Volvo Car Retail · group ownership and operations",
        "url": "https://www.volvocarretail.se/om-oss"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Volvo Car Retail",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Volvo Car Retail"
        ],
        "url": "https://www.volvocarretail.se/om-oss"
      }
    ]
  },
  {
    "name": "Alimentation Couche-Tard",
    "id": "couche-tard",
    "cat": "auto",
    "scope": "Alimentation Couche-Tard Inc. · global convenience and fuel group",
    "year": "2025/26",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Circle K och INGO ingår i koncernen. Ingen jämförbar aktuell mediankvot verifierad. Egna och fristående försäljningsställen kan ha olika arbetsgivare.",
      "Circle K and INGO are part of the group. No comparable current median ratio verified. Company-operated and independent sites may have different employers."
    ],
    "sources": [
      {
        "label": "2026 sustainability and GRI reports",
        "url": "https://corporate.couche-tard.com/reports-and-indexes"
      },
      {
        "label": "2026 annual information form · operations",
        "url": "https://filecache.investorroom.com/mr5ircnw_alimentationcouchetard/1494/2026%20AIF%20-%20April%2026%202026%20-%20EN.pdf#page=6"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Circle K · INGO",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Circle K",
          "INGO"
        ],
        "url": "https://filecache.investorroom.com/mr5ircnw_alimentationcouchetard/1494/2026%20AIF%20-%20April%2026%202026%20-%20EN.pdf#page=6"
      }
    ]
  },
  {
    "name": "OKQ8",
    "id": "okq8",
    "cat": "auto",
    "scope": "OK-Q8 AB · Scandinavian group",
    "year": "2025/26",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Koncernens hållbarhetsrapport 2025/26 listas på webbplatsen. Rapporten kunde inte öppnas i denna granskning; ingen jämförbar mediankvot verifierad.",
      "2025/26 group sustainability report listed on the company website. Could not open report in this review; no comparable median ratio verified."
    ],
    "sources": [
      {
        "label": "OKQ8 · sustainability reporting",
        "url": "https://www.okq8.se/om-okq8/mobilitet-med-lagre-klimatpaverkan/hallbarhetsredovisning/"
      },
      {
        "label": "OK · OKQ8 Scandinavia operations",
        "url": "https://www.ok.se/om-ok/vara-verksamheter/okq8-scandinavia"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Hedin Mobility Group",
    "id": "hedin-mobility-group",
    "cat": "auto",
    "scope": "Hedin Mobility Group AB · group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Årsrapport 2025 är koncernens första ESRS-rapport. PDF kunde inte öppnas i denna granskning. Ingen jämförbar mediankvot verifierad.",
      "2025 annual report is the group's first ESRS report. PDF could not be opened in this review. No comparable median ratio verified."
    ],
    "sources": [
      {
        "label": "Annual report and sustainability report 2025 · publication",
        "url": "https://hedinmobilitygroup.com/news-and-media/news/hedin-mobility-group-publishes-annual-report-and-sustainability-report-for-2025-3680A94745C996A0"
      },
      {
        "label": "Financial reports",
        "url": "https://hedinmobilitygroup.com/financial"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Maintainer verified Reitan's Swedish-entity ratio; exact Volvo Cars source located.
Object.assign(data.find(r=>r.id==='reitan-convenience-sweden'),{
  "type": "reported",
  "ratio": 4.3,
  "ratingExcluded": true,
  "note": [
    "GRI 2-21: VD:s ersättning jämfört med mediananställd i Reitan Convenience Sweden AB, 4,3 (2025). Endast ett av 379 försäljningsställen drevs med bolagets egen personal vid årets slut. Kvoten avser det svenska bolaget, inte hela Reitan Retail eller franchisetagarnas anställda. Ersättningskomponenter och heltidsjustering anges inte uttryckligen. Ingen färgklassning på grund av begränsad omfattning.",
    "GRI 2-21: CEO remuneration relative to median employee in Reitan Convenience Sweden AB, 4.3 (2025). Only one of 379 outlets was operated with the company's own staff at year-end. The ratio covers the Swedish company, not all Reitan Retail or franchisees' employees. Pay components and full-time adjustment are not expressly specified. No colour rating due to limited scope."
  ],
  "history": [
    {
      "year": "2023",
      "ratio": 4.2
    },
    {
      "year": "2024",
      "ratio": 4.2
    },
    {
      "year": "2025",
      "ratio": 4.3
    }
  ],
  "comparable": false,
  "historyNote": [
    "Äldre jämförelsetal enligt 2025 års rapport; separat metodkontroll återstår.",
    "Historical comparatives as reported in 2025; separate methodology review pending."
  ],
  "review": {
    "date": "2026-12-19",
    "page": "48 (PDF 25)",
    "method": "report-text",
    "url": "https://storage.googleapis.com/pressbyran-media-bucket-prod/public/30c46794-rcs_ars-och_hallbarhetsredovisning_uppslag_150_ppi.pdf#page=25"
  },
  "manualReview": {
    "date": "2026-12-19",
    "period": "2025",
    "ratio": 4.3,
    "source": "https://storage.googleapis.com/pressbyran-media-bucket-prod/public/30c46794-rcs_ars-och_hallbarhetsredovisning_uppslag_150_ppi.pdf#page=25"
  }
});
Object.assign(data.find(r=>r.id==='volvo-cars'),{
  "sources": [
    {
      "label": "Annual and sustainability report 2025 · remuneration metrics, p. 185",
      "url": "https://docs.publicnow.com/viewDoc?filename=3822%5CEXT%5C9D6236CCE2D3D2998B7A8E2910D398DB4E412204_4596DB6AFDAE23598FCD08944A37E81714899690.PDF#page=185"
    },
    {
      "label": "Annual and sustainability report 2025 · definitions, p. 188",
      "url": "https://docs.publicnow.com/viewDoc?filename=3822%5CEXT%5C9D6236CCE2D3D2998B7A8E2910D398DB4E412204_4596DB6AFDAE23598FCD08944A37E81714899690.PDF#page=188"
    },
    {
      "label": "Annual and sustainability report 2025 · pp. 185–188",
      "url": "https://investors.volvocars.com/en/governance/general-meetings/annual-general-meeting-2026"
    },
    {
      "label": "Volvo Car Retail · group ownership and operations",
      "url": "https://www.volvocarretail.se/om-oss"
    }
  ],
  "note": [
    "Koncernen bedriver direkt konsumenthandel genom bland annat Volvo Car Retail. Årsrapporten s. 185 redovisar en koncernmediankvot; definition s. 188. Manuell kontroll återstår. Fristående återförsäljare är egna arbetsgivare.",
    "The group conducts direct consumer retail through Volvo Car Retail, among others. Annual report p. 185 reports a group median ratio; definition on p. 188. Human verification pending. Independent dealers are separate employers."
  ]
});

// Maintainer verified Volvo Cars; two additional Swedish consumer retail groups.
Object.assign(data.find(r=>r.id==='volvo-cars'),{
  "type": "reported",
  "ratio": 96,
  "status": "reported",
  "note": [
    "Högst betald / median total årsersättning för övriga anställda i koncernen. Grundlön, fasta tillägg, rörliga ersättningar, förmåner, pensioner och incitament ingår enligt definitionen på s. 188. Heltidsjustering av just kvoten anges inte uttryckligen. Fristående återförsäljare är egna arbetsgivare.",
    "Highest paid / median annual total remuneration of other group employees. Includes base salary, fixed allowances, variable compensation, benefits, pensions and incentives under the definition on p. 188. Full-time adjustment of the ratio itself is not explicit. Independent dealers are separate employers."
  ],
  "history": [
    {
      "year": "2024",
      "ratio": 75
    },
    {
      "year": "2025",
      "ratio": 96
    }
  ],
  "comparable": false,
  "historyNote": [
    "2024 års jämförelsetal enligt 2025 års rapport; separat historisk metodkontroll återstår.",
    "2024 comparative as reported in 2025; separate historical methodology review pending."
  ],
  "review": {
    "date": "2026-12-19",
    "page": "185, 188",
    "method": "report-text",
    "url": "https://docs.publicnow.com/viewDoc?filename=3822%5CEXT%5C9D6236CCE2D3D2998B7A8E2910D398DB4E412204_4596DB6AFDAE23598FCD08944A37E81714899690.PDF#page=185"
  },
  "manualReview": {
    "date": "2026-12-19",
    "period": "2025",
    "ratio": 96,
    "source": "https://docs.publicnow.com/viewDoc?filename=3822%5CEXT%5C9D6236CCE2D3D2998B7A8E2910D398DB4E412204_4596DB6AFDAE23598FCD08944A37E81714899690.PDF#page=185"
  }
});
data.push(...[
  {
    "name": "Volkswagen Group",
    "id": "volkswagen-group",
    "alias": "Din Bil",
    "cat": "auto",
    "scope": "Volkswagen AG · global manufacturing and retail group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Koncernen bedriver svensk konsumenthandel genom Din Bil, via Porsche Holding Salzburg. Årsrapporten anger en ungefärlig koncernkvot enligt ESRS S1-16; medianen uppskattas med bolagens lönenivåer och lönefördelningar. Manuell kontroll och bedömning av jämförbarhet återstår. Fristående återförsäljare är egna arbetsgivare.",
      "The group conducts Swedish consumer retail through Din Bil, via Porsche Holding Salzburg. The annual report provides an approximate group ratio under ESRS S1-16; the median is estimated using company pay levels and distributions. Human verification and comparability review pending. Independent dealers are separate employers."
    ],
    "sources": [
      {
        "label": "Annual report 2025 · pay gaps and annual total gross remuneration",
        "url": "https://annualreport2025.volkswagen-group.com/sustainability-report/social-information/employees-and-non-employees.html"
      },
      {
        "label": "Din Bil · group ownership",
        "url": "https://dinbil.se/vilka-ar-dinbil"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Din Bil"
        ],
        "url": "https://dinbil.se/vilka-ar-dinbil"
      }
    ]
  },
  {
    "name": "VAROPreem",
    "id": "varopreem",
    "alias": "Preem",
    "cat": "auto",
    "scope": "VAROPreem · energy and retail group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "VARO slutförde förvärvet av Preem i januari 2026. Preems svenska stationsnät betjänar privat- och företagskunder. Många bemannade stationer drivs av fristående franchisetagare. Ingen jämförbar koncernmediankvot hittad i tillgänglig rapporttext för 2025; fortsatt under granskning.",
      "VARO completed its acquisition of Preem in January 2026. Preem's Swedish stations serve private and business customers. Many staffed stations are operated by independent franchisees. No comparable group median ratio found in available 2025 report text; remains under review."
    ],
    "sources": [
      {
        "label": "Annual corporate report 2025",
        "url": "https://www.varopreem.com/media/upudf50v/varopreem-annual-corporate-report-2025_navi.pdf"
      },
      {
        "label": "VAROPreem · brand portfolio",
        "url": "https://www.varopreem.com/en/about-us/our-brand-portfolio/"
      },
      {
        "label": "VAROPreem · acquisition completed",
        "url": "https://www.varopreem.com/en/news/articles/varo-completes-acquisition-of-preem-and-creates-varopreem-delivering-its-2022-transformation-strategy-ahead-of-schedule/"
      },
      {
        "label": "Preem · franchise structure, p. 1",
        "url": "https://www.varopreem.com/media/2fobbylg/preems-privacy-policy-private-customers.pdf#page=1"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Preem"
        ],
        "url": "https://www.varopreem.com/en/about-us/our-brand-portfolio/"
      }
    ]
  }
]);

// Maintainer verified both Volkswagen approximate ratios; no colour classification.
Object.assign(data.find(r=>r.id==='volkswagen-group'),{
  "type": "reported",
  "status": "incomparable",
  "ratio": 162,
  "ratingExcluded": true,
  "note": [
    "Koncernens rapporterade ungefärliga kvot enligt ESRS S1-16 är 162 (2025) respektive 195 (2024). Medianersättningen uppskattas med bolagens lönenivåer och lönefördelningar. Värdena är bolagets approximationer, inte Klyftans egna beräkningar. Ingen färgklassning på grund av beräkningsmetoden. Fristående återförsäljare är egna arbetsgivare.",
    "The group reports approximate ESRS S1-16 ratios of 162 (2025) and 195 (2024). Median remuneration is estimated using company-level pay levels and distributions. These are company-reported approximations, not Klyftan's own estimates. No colour classification due to the estimation method. Independent dealers are separate employers."
  ],
  "sources": [
    {
      "label": "Annual report 2025 · pay gaps and annual total gross remuneration",
      "url": "https://annualreport2025.volkswagen-group.com/sustainability-report/social-information/employees-and-non-employees.html"
    },
    {
      "label": "Annual report 2024 · employees and non-employees",
      "url": "https://annualreport2024.volkswagen-group.com/sustainability-report/social/employees-and-non-employees.html"
    },
    {
      "label": "Din Bil · group ownership",
      "url": "https://dinbil.se/vilka-ar-dinbil"
    }
  ],
  "history": [
    {
      "year": "2024",
      "ratio": 195
    },
    {
      "year": "2025",
      "ratio": 162
    }
  ],
  "comparable": false,
  "historyNote": [
    "Båda åren är ungefärliga värden enligt bolagets rapporter. Bolaget anger en minskning med 17 procent.",
    "Both years are approximate company-reported values. The company reports a 17% decrease."
  ],
  "review": {
    "date": "2026-12-19",
    "page": "Pay gaps and annual total gross remuneration (printed p. 368)",
    "method": "report-text",
    "url": "https://annualreport2025.volkswagen-group.com/sustainability-report/social-information/employees-and-non-employees.html"
  },
  "manualReview": {
    "date": "2026-12-19",
    "period": "2025",
    "ratio": 162,
    "source": "https://annualreport2025.volkswagen-group.com/sustainability-report/social-information/employees-and-non-employees.html"
  }
});

// Nine further Swedish consumer retail groups; no new numerical approvals.
data.push(...[
  {
    "name": "Somnigroup",
    "id": "somnigroup",
    "cat": "home",
    "scope": "Somnigroup International Inc. · global group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Koncernen omfattar SOVA i Sverige. VD/mediankvot enligt SEC-regler redovisas i proxyrapporten 2026, s. 62–63, inklusive en särskild engångstilldelning av optioner. Manuell kontroll och bedömning av jämförbarhet återstår.",
      "The group includes SOVA in Sweden. CEO-to-median ratio under SEC rules is disclosed in the 2026 proxy, pp. 62–63, including a special one-time option award. Human verification and comparability review pending."
    ],
    "sources": [
      {
        "label": "2026 proxy statement · CEO Pay Ratio, pp. 62–63",
        "url": "https://www.sec.gov/Archives/edgar/data/1206264/000120626426000035/sgi-20260330.htm"
      },
      {
        "label": "Somnigroup · retail brands",
        "url": "https://somnigroup.com/our-portfolio/retail-brands/default.aspx"
      },
      {
        "label": "SOVA · company history",
        "url": "https://www.sova.se/om-sova/allt-om-sova.html"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "SOVA",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "SOVA"
        ],
        "url": "https://somnigroup.com/our-portfolio/retail-brands/default.aspx"
      }
    ]
  },
  {
    "name": "Skechers",
    "id": "skechers",
    "cat": "fashion",
    "scope": "Skechers U.S.A., Inc. · global group before acquisition",
    "year": "2024",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Proxyrapport 2025 redovisar en global VD/mediankvot för 2024 enligt SEC-regler. Medianpersonen arbetade deltid i USA och urvalet från 2023 återanvändes. Skechers förvärvades av 3G Capital i september 2025. Historisk uppgift, manuell kontroll återstår; ingen färgklassning.",
      "The 2025 proxy discloses a global CEO-to-median ratio for 2024 under SEC rules. The median employee worked part-time in the US and the 2023 selection analysis was reused. 3G Capital acquired Skechers in September 2025. Historical disclosure, human verification pending; no colour rating."
    ],
    "sources": [
      {
        "label": "2025 proxy statement · CEO Pay Ratio, p. 39 (PDF 41)",
        "url": "https://investors.skechers.com/financial-data/all-sec-filings/content/0000950170-25-052070/0000950170-25-052070.pdf#page=41"
      },
      {
        "label": "Sports Connection · Nordic retail subsidiary",
        "url": "https://www.sportsconnection.dk/en/about/"
      },
      {
        "label": "Acquisition completed 12 September 2025",
        "url": "https://about.skechers.com/press-release/3g-capital-completes-acquisition-of-skechers"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Sports Connection",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Sports Connection"
        ],
        "url": "https://www.sportsconnection.dk/en/about/"
      }
    ]
  },
  {
    "name": "KungSängen",
    "id": "kungsangen",
    "cat": "home",
    "scope": "KungSängen · Swedish manufacturing and retail operations",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Bolaget har ett svenskt butiksnät och direktförsäljning. KungSängen Produktion AB redovisar verksamhet över urvalsgränsen. Ingen jämförbar mediankvot verifierad; rapportkontroll återstår.",
      "The company operates Swedish stores and direct sales. KungSängen Produktion AB reports operations above the inclusion threshold. No comparable median ratio verified; report review pending."
    ],
    "sources": [
      {
        "label": "KungSängen · retail stores",
        "url": "https://kungsangen.com/se/butiker"
      },
      {
        "label": "KungSängen Produktion AB · financial statements lead",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/kungs%C3%A4ngen%2Bproduktion%2Bab/5565538641"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Norrgavel",
    "id": "norrgavel",
    "cat": "home",
    "scope": "Norrgavel AB · Swedish retail operations",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Möbelhandel i butik och online. Bolagsuppgifter för 2025 visar att verksamheten uppfyller urvalsgränsen. Ingen jämförbar mediankvot verifierad.",
      "Furniture retail in stores and online. 2025 company data indicates the business meets the inclusion threshold. No comparable median ratio verified."
    ],
    "sources": [
      {
        "label": "Norrgavel · consumer retail",
        "url": "https://norrgavel.se/mobler"
      },
      {
        "label": "Norrgavel · environmental work",
        "url": "https://norrgavel.se/information/om-norrgavel/miljoarbete"
      },
      {
        "label": "Norrgavel AB · financial statements lead",
        "url": "https://www.allabolag.se/foretag/norrgavel-ab/malm%C3%B6/m%C3%B6bler/2K17EN9I5YGJV"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Lush",
    "id": "lush",
    "cat": "beauty",
    "scope": "Lush Cosmetics Ltd · international group",
    "year": "2024/25",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Svenska butiker ingår i den internationella verksamheten. Brittiska koncernredovisningen för året till 30 juni 2025 finns i Companies House; ingen jämförbar mediankvot verifierad. Fullständig rapportkontroll återstår.",
      "Swedish stores are part of the international operations. UK group accounts to 30 June 2025 are filed at Companies House; no comparable median ratio verified. Full report review pending."
    ],
    "sources": [
      {
        "label": "Companies House · group accounts filing history",
        "url": "https://find-and-update.company-information.service.gov.uk/company/04162033/filing-history"
      },
      {
        "label": "Lush · Swedish stores",
        "url": "https://www.lush.com/se/sv/places"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Burdock Outdoor Group",
    "id": "burdock-outdoor-group",
    "cat": "sport",
    "scope": "Burdock Outdoor Group AB · Nordic retail and franchise group",
    "year": "2024",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Jaktia och Interjakt förenades i koncernen 2023. Kedjans totala butiksomsättning är inte samma sak som koncernens egen nettoomsättning. Franchisetagare kan vara egna arbetsgivare. Ingen jämförbar mediankvot verifierad.",
      "Jaktia and Interjakt combined in 2023. Total chain store sales are not the same as the group's own net revenue. Franchisees may be separate employers. No comparable median ratio verified."
    ],
    "sources": [
      {
        "label": "Burdock · group formation and retail operations",
        "url": "https://www.burdockoutdoorgroup.com/se/nyheter/jaktia-och-interjakt-bildar-burdock-outdoor-group/"
      },
      {
        "label": "Burdock · company and consolidated accounts lead",
        "url": "https://www.ratsit.se/5593606899-Burdock_Outdoor_Group_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Jaktia · Interjakt",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Jaktia",
          "Interjakt"
        ],
        "url": "https://www.burdockoutdoorgroup.com/se/nyheter/jaktia-och-interjakt-bildar-burdock-outdoor-group/"
      }
    ]
  },
  {
    "name": "Møller Mobility Group",
    "id": "moller-mobility-group",
    "cat": "auto",
    "scope": "Møller Mobility Group · Nordic and Baltic group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Møller Bil Sverige ingår i den familjeägda koncernen, inte Volkswagen AG. Års- och hållbarhetsrapporten innehåller lönekartläggning men sökning i rapporttexten gav ingen träff på median eller S1-16. Ingen jämförbar kvot verifierad.",
      "Møller Bil Sweden belongs to the family-owned group, not Volkswagen AG. Annual and sustainability report includes pay mapping, but searches of the report text returned no match for median or S1-16. No comparable ratio verified."
    ],
    "sources": [
      {
        "label": "Annual and sustainability report 2025 · ownership, p. 4",
        "url": "https://mollergruppen.s3.eu-west-1.amazonaws.com/MMG-rapport-aars-og-baerekraft-2025.pdf#page=4"
      },
      {
        "label": "Annual and sustainability report 2025 · pay metrics, p. 91",
        "url": "https://mollergruppen.s3.eu-west-1.amazonaws.com/MMG-rapport-aars-og-baerekraft-2025.pdf#page=91"
      },
      {
        "label": "Møller Bil · ownership",
        "url": "https://mollerbil.se/om-oss"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Möller Bil",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Möller Bil"
        ],
        "url": "https://mollerbil.se/om-oss"
      }
    ]
  },
  {
    "name": "Holmgrens Bil",
    "id": "holmgrens-bil",
    "cat": "auto",
    "scope": "Holmgrens Bil AB · Swedish retail operations",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Familjeägd svensk bilhandel. Hållbarhetsrapport 2025 är publicerad på bolagets webbplats; ingen jämförbar mediankvot verifierad. Fullständig rapportkontroll återstår.",
      "Family-owned Swedish automotive retailer. 2025 sustainability report published on company website; no comparable median ratio verified. Full report review pending."
    ],
    "sources": [
      {
        "label": "Holmgrens Bil · sustainability report 2025",
        "url": "https://www.holmgrensbil.se/om-oss"
      },
      {
        "label": "Financial statements lead",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/holmgrens%2Bbil%20ab/5563136620"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Liljas Bil",
    "id": "liljas-bil",
    "cat": "auto",
    "scope": "Liljas Personbilar AB · Swedish automotive retail",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Svensk bilhandel som uppfyller urvalsgränsen. Hållbarhetsredovisning 2025 finns på bolagets webbplats; ingen jämförbar mediankvot verifierad. Fullständig rapportkontroll återstår.",
      "Swedish automotive retailer meeting the inclusion threshold. The 2025 sustainability report is listed on the company website; no comparable median ratio verified. Full report review pending."
    ],
    "sources": [
      {
        "label": "Liljas Bil · sustainability report 2025",
        "url": "https://www.liljasbil.se/hallbarhetsredovisning/"
      },
      {
        "label": "Financial statements lead",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/5560505082"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Maintainer verified Somnigroup; direct SEC source for Skechers.
Object.assign(data.find(r=>r.id==='somnigroup'),{
  "type": "reported",
  "ratio": 726,
  "status": "incomparable",
  "ratingExcluded": true,
  "note": [
    "Bolagsredovisad VD/mediankvot enligt amerikanska SEC-regler: 726:1 för 2025. Medianpersonen identifierades den 1 oktober 2025. Kvoten inkluderar en särskild engångstilldelning av optioner. Bolaget anger även 332:1 exklusive denna tilldelning; det är inte den officiella kvoten. Ingen färgklassning på grund av metodskillnader.",
    "Company-reported CEO-to-median ratio under US SEC rules: 726:1 for 2025. The median employee was identified as of October 1, 2025. The ratio includes a special one-time option award. The company also gives 332:1 excluding that award; this is not the official ratio. No colour classification due to methodology differences."
  ],
  "history": [
    {
      "year": "2025",
      "ratio": 726
    }
  ],
  "comparable": false,
  "historyNote": null,
  "review": {
    "date": "2026-12-19",
    "page": "CEO Pay Ratio, pp. 62–63",
    "method": "report-text",
    "url": "https://www.sec.gov/Archives/edgar/data/1206264/000120626426000035/sgi-20260330.htm"
  },
  "manualReview": {
    "date": "2026-12-19",
    "period": "2025",
    "ratio": 726,
    "source": "https://www.sec.gov/Archives/edgar/data/1206264/000120626426000035/sgi-20260330.htm"
  }
});
Object.assign(data.find(r=>r.id==='skechers'),{
  "sources": [
    {
      "label": "SEC · definitive proxy statement, 8 April 2025, CEO Pay Ratio",
      "url": "https://www.sec.gov/Archives/edgar/data/1065837/000095017025052070/skx-20250408.htm"
    },
    {
      "label": "2025 proxy statement · CEO Pay Ratio, p. 39 (PDF 41)",
      "url": "https://investors.skechers.com/financial-data/all-sec-filings/content/0000950170-25-052070/0000950170-25-052070.pdf#page=41"
    },
    {
      "label": "Sports Connection · Nordic retail subsidiary",
      "url": "https://www.sportsconnection.dk/en/about/"
    },
    {
      "label": "Acquisition completed 12 September 2025",
      "url": "https://about.skechers.com/press-release/3g-capital-completes-acquisition-of-skechers"
    }
  ]
});

// Maintainer verified Skechers FY2024 using SEC EDGAR.
Object.assign(data.find(r=>r.id==='skechers'),{
  "type": "reported",
  "ratio": 2155,
  "status": "incomparable",
  "ratingExcluded": true,
  "note": [
    "Historisk, bolagsredovisad global VD/mediankvot enligt amerikanska SEC-regler: 2 155:1 för 2024. VD 23 525 357 USD; medianperson 10 918 USD. Medianpersonen arbetade deltid i USA och urvalsanalysen från 2023 återanvändes. Skechers förvärvades av 3G Capital i september 2025; uppgiften avser tiden före förvärvet. Ingen färgklassning på grund av metodskillnader.",
    "Historical company-reported global CEO-to-median ratio under US SEC rules: 2,155:1 for 2024. CEO USD 23,525,357; median employee USD 10,918. The median employee worked part-time in the US and the 2023 selection analysis was reused. 3G Capital acquired Skechers in September 2025; this disclosure predates the acquisition. No colour classification due to methodology differences."
  ],
  "history": [
    {
      "year": "2024",
      "ratio": 2155
    }
  ],
  "comparable": false,
  "historyNote": null,
  "review": {
    "date": "2026-12-19",
    "page": "CEO Pay Ratio (printed p. 39)",
    "method": "report-text",
    "url": "https://www.sec.gov/Archives/edgar/data/1065837/000095017025052070/skx-20250408.htm"
  },
  "manualReview": {
    "date": "2026-12-19",
    "period": "2024",
    "ratio": 2155,
    "source": "https://www.sec.gov/Archives/edgar/data/1065837/000095017025052070/skx-20250408.htm"
  }
});

// Nine further large Swedish-market retailers; no unapproved ratios.
data.push(...[
  {
    "name": "Tesla",
    "id": "tesla",
    "cat": "auto",
    "scope": "Tesla, Inc. · global group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Global VD/mediankvot enligt SEC-regler redovisas i proxyrapporten 2026, s. 60. Ersättningen omfattar redovisningsvärden för villkorade aktieprogram, inte realiserad ersättning. Manuell kontroll återstår; ingen färgklassning.",
      "Global CEO-to-median ratio under SEC rules is disclosed in the 2026 proxy, p. 60. Compensation includes accounting valuations of conditional equity awards, not realized pay. Human verification pending; no colour classification."
    ],
    "sources": [
      {
        "label": "SEC · 2026 definitive proxy, 2025 Pay Ratio Disclosure, p. 60",
        "url": "https://www.sec.gov/Archives/edgar/data/1318605/000110465926116700/tm267596-1_def14a.htm"
      },
      {
        "label": "Tesla · direct Swedish consumer sales",
        "url": "https://www.tesla.com/sv_se/support/ordering-new-vehicle"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Electrolux",
    "id": "electrolux",
    "cat": "electronics",
    "scope": "AB Electrolux · global manufacturing and retail group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "S1-16 redovisas på s. 116 i årsrapporten. Måttet omfattar avtalsenlig grundlön och rörlig ersättning vid måluppfyllelse, men inte bland annat pensioner och andra förmåner. Manuell kontroll återstår; ingen färgklassning.",
      "S1-16 is disclosed on p. 116 of the annual report. The metric includes contractual base pay and variable pay at target, excluding pensions and other benefits among other items. Human verification pending; no colour classification."
    ],
    "sources": [
      {
        "label": "Annual report 2025 · total remuneration ratio, p. 116",
        "url": "https://www.electroluxgroup.com/wp-content/uploads/sites/2/2026/02/Annual-Report-2025-1.pdf#page=116"
      },
      {
        "label": "Electrolux · Swedish webshop terms",
        "url": "https://www.electrolux.se/local/shop-terms-and-conditions/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "EssilorLuxottica",
    "id": "essilorluxottica",
    "cat": "health",
    "scope": "EssilorLuxottica SA · global group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "incomparable",
    "note": [
      "Koncernens hållbarhetsrapport anger uttryckligen att ersättningskvoten beräknas för fransk personal enligt AFEP/MEDEF. Ingen jämförbar koncernövergripande mediankvot verifierad. Synoptik och Smarteyes ingår i koncernen.",
      "The sustainability report explicitly states that its remuneration ratio uses French employee scope under AFEP/MEDEF. No comparable group-wide median ratio verified. Synoptik and Smarteyes are part of the group."
    ],
    "sources": [
      {
        "label": "2025 Sustainability Report · total remuneration ratio, printed p. 79",
        "url": "https://www.essilorluxottica.com/api/getCapContent/?download=false&id=287842#page=81"
      },
      {
        "label": "Synoptik · ownership and Smarteyes",
        "url": "https://www.synoptik.se/om-synoptik/vad-vill-synoptik"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Synoptik · Smarteyes",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Synoptik",
          "Smarteyes"
        ],
        "url": "https://www.synoptik.se/om-synoptik/vad-vill-synoptik"
      }
    ]
  },
  {
    "name": "DCC Energy",
    "id": "dcc-energy",
    "cat": "auto",
    "scope": "DCC plc / DCC Energy · international group",
    "year": "2025/26",
    "type": "unknown",
    "ratio": null,
    "status": "incomparable",
    "note": [
      "Qstar ingår i DCC. Årsrapporten redovisar en VD/mediankvot för brittiska anställda och en genomsnittsbaserad koncernkvot. Ingen jämförbar koncernmediankvot verifierad.",
      "Qstar belongs to DCC. Its annual report discloses a CEO-to-median ratio for UK employees and a group mean-based ratio. No comparable group median ratio verified."
    ],
    "sources": [
      {
        "label": "Annual report 2026 · pay ratios, printed p. 119",
        "url": "https://www.dccenergy.com/~/media/Files/D/Dcc-Corp-v3/documents/investors/annual-and-sustainability-reports/2026/annual-report-2026.pdf#page=121"
      },
      {
        "label": "Qstar · DCC ownership and consumer retail",
        "url": "https://qstar.se/om-oss/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Qstar",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Qstar"
        ],
        "url": "https://qstar.se/om-oss/"
      }
    ]
  },
  {
    "name": "Riddermark Bil",
    "id": "riddermark-bil",
    "cat": "auto",
    "scope": "Riddermark Bil AB · Swedish automotive retail",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Svensk handel med begagnade bilar. Årsredovisning och hållbarhetsinformation lokaliserade, men ingen jämförbar mediankvot verifierad. Fullständig rapportkontroll återstår.",
      "Swedish used-car retail. Annual accounts and sustainability information located, but no comparable median ratio verified. Full report review pending."
    ],
    "sources": [
      {
        "label": "Riddermark · sustainability",
        "url": "https://www.riddermarkbil.se/hallbar-verksamhet/"
      },
      {
        "label": "Riddermark · direct consumer sales",
        "url": "https://www.riddermarkbil.se/om-oss/"
      },
      {
        "label": "2025 financial accounts lead",
        "url": "https://www.allabolag.se/foretag/riddermark-bil-ab/bromma/bilar/2K2R0FHI5YCZW"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Fazer Group",
    "id": "fazer-group",
    "cat": "food",
    "scope": "Oy Karl Fazer Ab · manufacturing and retail group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Koncernen bedriver direkt konsumenthandel i Sverige genom Gateau. Årsrapport 2025 lokaliserad men fullständig PDF kunde inte läsas i denna granskning. Ingen jämförbar mediankvot verifierad.",
      "The group conducts Swedish direct consumer retail through Gateau. The 2025 annual report was located, but the complete PDF could not be accessed in this review. No comparable median ratio verified."
    ],
    "sources": [
      {
        "label": "Fazer · annual reports and financial statements",
        "url": "https://www.fazergroup.com/financials/annual-reports-and-financial-statements/"
      },
      {
        "label": "Fazer · Gateau retail operations",
        "url": "https://www.fazergroup.com/about-us/business-areas/fazer-confectionery/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Gateau",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Gateau"
        ],
        "url": "https://www.fazergroup.com/about-us/business-areas/fazer-confectionery/"
      }
    ]
  },
  {
    "name": "Coop Östra",
    "id": "coop-ostra",
    "cat": "food",
    "scope": "Coop Östra · regional consumer cooperative group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Separat konsumentförening och arbetsgivarkoncern inom Coop. Coop Syd införlivades den 1 maj 2026, efter rapportperioden. Årsrapport 2025 lokaliserad men PDF kunde inte läsas i denna granskning. Ingen jämförbar mediankvot verifierad.",
      "Separate consumer cooperative and employer group within Coop. Coop Syd merged into Coop Östra on 1 May 2026, after the reporting period. The 2025 annual report was located but PDF could not be accessed in this review. No comparable median ratio verified."
    ],
    "sources": [
      {
        "label": "Coop Östra · annual reports and cooperative scope",
        "url": "https://coopostra.se/om-oss/"
      },
      {
        "label": "Coop Syd merger, 1 May 2026",
        "url": "https://coopostra.se/valkommen/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Coop Syd",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Coop Syd"
        ],
        "url": "https://coopostra.se/valkommen/"
      }
    ]
  },
  {
    "name": "Coop Väst",
    "id": "coop-vast",
    "cat": "food",
    "scope": "Coop Väst ekonomisk förening · regional cooperative group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Separat konsumentförening och arbetsgivarkoncern inom Coop. Årsredovisning 2025 lokaliserad. Ingen jämförbar mediankvot verifierad; fullständig rapportkontroll återstår.",
      "Separate consumer cooperative and employer group within Coop. The 2025 annual accounts were located. No comparable median ratio verified; full report review pending."
    ],
    "sources": [
      {
        "label": "Coop Väst · annual reports",
        "url": "https://www.coop.se/Globala-sidor/OmKF/Konsumentforeningar/Coop-Vast/Om-Coop-Vast/Verksamhetsberattelse--stadgar/"
      },
      {
        "label": "Annual report 2025",
        "url": "https://www.coop.se/contentassets/ce5f3d2799e74b7d8f6aae19345aace5/coop-vast-arsredovisning-2025.pdf"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Coop Mitt",
    "id": "coop-mitt",
    "cat": "food",
    "scope": "Coop Mitt · regional consumer cooperative group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Separat konsumentförening och arbetsgivarkoncern inom Coop. Årsrapport 2025 lokaliserad. Ingen jämförbar mediankvot verifierad; fullständig rapportkontroll återstår.",
      "Separate consumer cooperative and employer group within Coop. The 2025 annual report was located. No comparable median ratio verified; full report review pending."
    ],
    "sources": [
      {
        "label": "Coop Mitt · annual report 2025",
        "url": "https://www.coop.se/Globala-sidor/OmKF/Konsumentforeningar/coop-mitt/start/"
      },
      {
        "label": "Annual report 2025 (PDF)",
        "url": "https://www.coop.se/contentassets/462d8eb3b5a04f4791ef8ce8a5cf49ea/arsrapport-2025...pdf"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Maintainer verified Electrolux; Tesla presentation pending methodology decision.
Object.assign(data.find(r=>r.id==='electrolux'),{
  "type": "reported",
  "ratio": 98,
  "ratingExcluded": true,
  "status": "incomparable",
  "note": [
    "Bolagsredovisad koncernkvot enligt S1-16: 98:1 för 2025. Avtalsenlig årlig bruttogrundlön och rörlig ersättning vid måluppfyllelse används för både täljare och nämnare; uppgifter hämtas den 1 oktober. Pension, sjukvårdsförmåner, invaliditetsförmåner och tjänstebilar ingår inte. Måttet avser därmed inte nödvändigtvis utbetald totalersättning. Ingen färgklassning på grund av avgränsad ersättningsdefinition.",
    "Company-reported group ratio under S1-16: 98:1 for 2025. Annual contractual gross base pay and variable pay at target are used for both numerator and denominator; data extracted October 1. Pension, medical benefits, disability benefits and company cars are excluded. The measure therefore does not necessarily reflect actual total remuneration paid. No colour classification due to the restricted compensation definition."
  ],
  "sources": [
    {
      "label": "Annual report 2025 · total remuneration ratio, p. 116",
      "url": "https://www.electroluxgroup.com/wp-content/uploads/sites/2/2026/02/Annual-Report-2025.pdf#page=116"
    },
    {
      "label": "Electrolux · Swedish webshop terms",
      "url": "https://www.electrolux.se/local/shop-terms-and-conditions/"
    }
  ],
  "history": [
    {
      "year": "2025",
      "ratio": 98
    }
  ],
  "comparable": false,
  "historyNote": null,
  "review": {
    "date": "2026-12-19",
    "page": "116",
    "method": "report-text",
    "url": "https://www.electroluxgroup.com/wp-content/uploads/sites/2/2026/02/Annual-Report-2025.pdf#page=116"
  },
  "manualReview": {
    "date": "2026-12-19",
    "period": "2025",
    "ratio": 98,
    "source": "https://www.electroluxgroup.com/wp-content/uploads/sites/2/2026/02/Annual-Report-2025.pdf#page=116"
  }
});
Object.assign(data.find(r=>r.id==='tesla'),{
  "note": [
    "SEC:s rapporterade kvot omfattar redovisade värden för villkorade aktieprogram, inklusive en tilldelning som senare förverkades. Bolaget redovisar också ett alternativ baserat på VD:s realiserade ersättning, vilket inte är samma mått. Ingen numerisk huvudkvot eller färgklassning i avvaktan på metodbeslut.",
    "The reported SEC ratio includes accounting values for conditional equity awards, including an award subsequently forfeited. The company also gives an alternative based on realized CEO compensation, which is not the same measure. No primary numerical ratio or colour classification pending a methodology decision."
  ]
});

// Maintainer approved supplementary-only Tesla disclosure; intentionally no primary ratio.
Object.assign(data.find(r=>r.id==='tesla'),{
  "status": "incomparable",
  "note": [
    "Kompletterande, manuellt kontrollerade uppgifter för 2025: SEC-kvot 2 522 203:1; alternativ kvot baserad på VD:s realiserade ersättning 0:1. Redovisad VD-ersättning 158 359 009 867 USD, medianersättning 62 786 USD. Den redovisade VD-ersättningen består till övervägande del av värderingar av villkorade aktieprogram; inga aktier i 2025 års prestationsprogram hade intjänats vid inlämningen. Ett interimistiskt aktieprogram om cirka 26,1 miljarder USD förverkades i april 2026. Alternativet 0:1 använder realiserad VD-ersättning, inte en separat median av realiserad ersättning eller den högst betalda personens ersättning. Båda uppgifterna visas endast som kompletterande information, utan huvudkvot, rangordning eller färgklassning.",
    "Supplementary, manually verified disclosures for 2025: SEC ratio 2,522,203:1; alternative based on realized CEO compensation 0:1. Reported CEO compensation USD 158,359,009,867, median compensation USD 62,786. Reported CEO compensation consists predominantly of accounting valuations of conditional equity awards; no shares in the 2025 performance award had vested as of filing. An interim equity award valued at approximately USD 26.1 billion was forfeited in April 2026. The 0:1 alternative uses realized CEO compensation, not a separate realized-pay median or the highest-paid individual's pay. Both are supplementary only, with no primary ratio, ranking or colour classification."
  ],
  "supplementaryDisclosure": {
    "period": "2025",
    "reportedRatio": 2522203,
    "realizedCeoRatio": 0,
    "ceoReportedUsd": 158359009867,
    "medianReportedUsd": 62786,
    "source": "https://www.sec.gov/Archives/edgar/data/1318605/000110465926116700/tm267596-1_def14a.htm",
    "manualReview": {
      "date": "2026-12-19",
      "period": "2025",
      "source": "https://www.sec.gov/Archives/edgar/data/1318605/000110465926116700/tm267596-1_def14a.htm",
      "reportedRatio": 2522203,
      "realizedCeoRatio": 0
    }
  }
});

// Further large consumer retailers; no unapproved ratios.
data.push(...[
  {
    "name": "Fiskars Group",
    "id": "fiskars-group",
    "cat": "home",
    "scope": "Fiskars Oyj Abp · global group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Årsrapporten s. 102 definierar ersättningskvoten som grundlön dividerad med medianen för grundlön, inte totalersättning. Manuell kontroll av siffran återstår.",
      "Annual report p. 102 defines the remuneration ratio as base salary divided by median base salary, not total remuneration. Human verification of the figure pending."
    ],
    "sources": [
      {
        "label": "Annual report 2025 · remuneration ratio, p. 102",
        "url": "https://fiskarsgroup.com/wp-content/uploads/2026/02/FiskarsGroup_Annual_Report_2025.pdf#page=102"
      },
      {
        "label": "Iittala · Swedish stores",
        "url": "https://www.iittala.mom/sv-se/pages/butiker"
      },
      {
        "label": "Fiskars ownership",
        "url": "https://www.iittala.com/sv-se/footer/fiskars-group"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Fiskars · Iittala · Rörstrand",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Fiskars",
          "Iittala",
          "Rörstrand"
        ],
        "url": "https://www.iittala.mom/sv-se/pages/butiker"
      }
    ]
  },
  {
    "name": "PPG Industries",
    "id": "ppg-industries",
    "cat": "home",
    "scope": "PPG Industries, Inc. · global group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "ambiguous",
    "note": [
      "SEC:s proxyrapport s. 83 innehåller en rapporterad VD/mediankvot som inte går ihop med de angivna ersättningsbeloppen. Ingen jämförbar huvudkvot i avvaktan på manuell kontroll. Tikkurila säljer direkt till svenska konsumenter genom Alcro Studio; fristående partnerbutiker är egna arbetsgivare.",
      "SEC proxy p. 83 contains a reported CEO/median ratio that does not reconcile with the stated compensation amounts. No comparable primary ratio pending human verification. Tikkurila sells directly to Swedish consumers through Alcro Studio; independent partner stores are separate employers."
    ],
    "sources": [
      {
        "label": "SEC · 2026 proxy statement, pay ratio p. 83",
        "url": "https://www.sec.gov/Archives/edgar/data/79879/000007987926000088/ppg-20260304.htm"
      },
      {
        "label": "Alcro Studio · consumer sales terms",
        "url": "https://www.alcrostudio.se/sv-SE/kop-och-returvillkor"
      },
      {
        "label": "PPG · Tikkurila acquisition",
        "url": "https://investor.ppg.com/news/news-details/2021/PPG-Completes-its-Acquisition-of-Tikkurila-a-Leading-Nordic-Paint-and-Coatings-Company/default.aspx"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Tikkurila · Alcro Studio · Alcro · Beckers",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Tikkurila",
          "Alcro Studio",
          "Alcro",
          "Beckers"
        ],
        "url": "https://www.mynewsdesk.com/se/ppgsverige/pressreleases/ppg-launches-new-retail-chain-alcro-studio-3367678"
      }
    ]
  },
  {
    "name": "STARK Group",
    "id": "stark-group",
    "cat": "home",
    "scope": "STARK Group A/S · international building materials group",
    "year": "2025/26",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Beijer säljer byggmaterial även till privatpersoner. I ESRS-indexet i årsrapport 2026 anges ingen sida för reviderade S1-15 (ersättningsmått). Ingen mediankvot hittad i tillgänglig rapporttext.",
      "Beijer also sells construction materials to consumers. The 2026 annual report ESRS index lists no page for revised S1-15 remuneration metrics. No median ratio found in available report text."
    ],
    "sources": [
      {
        "label": "Annual report 2026 · ESRS index, p. 137",
        "url": "https://via.ritzau.dk/files/13560860/15306451/619319/en#page=137"
      },
      {
        "label": "Beijer · group and consumer operations",
        "url": "https://www.beijerbygg.se/privat/sv/var-affarside"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Beijer Byggmaterial",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Beijer Byggmaterial"
        ],
        "url": "https://www.beijerbygg.se/privat/sv/var-affarside"
      }
    ]
  },
  {
    "name": "Persson Invest",
    "id": "persson-invest",
    "cat": "auto",
    "scope": "AB Persson Invest · diversified Swedish group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Bilbolaget Nord ingår i Persson Invest. Bilinorr är en gemensamt ägd verksamhet, inte helägd. Ingen jämförbar mediankvot verifierad.",
      "Bilbolaget Nord belongs to Persson Invest. Bilinorr is jointly owned, not a wholly owned subsidiary. No comparable median ratio verified."
    ],
    "sources": [
      {
        "label": "Persson Invest · car business",
        "url": "https://www.perssoninvest.com/28966.bilar.html"
      },
      {
        "label": "Bilbolaget Nord · company information",
        "url": "https://www.bilbolaget.com/om-bilbolaget/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Bilbolaget Nord",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Bilbolaget Nord"
        ],
        "url": "https://www.perssoninvest.com/28966.bilar.html"
      }
    ]
  },
  {
    "name": "Bilbolaget Invest Sundsvall",
    "id": "bilbolaget-invest-sundsvall",
    "cat": "auto",
    "scope": "Bilbolaget Invest Sundsvall AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Separat koncern från Persson Invest. Bilinorr ägs till 51 procent av Bilbolaget Invest och 49 procent av Bilbolaget Nord enligt bolagets webbplats. Ingen jämförbar mediankvot verifierad.",
      "Separate group from Persson Invest. Bilinorr is 51% owned by Bilbolaget Invest and 49% by Bilbolaget Nord according to the company website. No comparable median ratio verified."
    ],
    "sources": [
      {
        "label": "Bilbolaget · group and ownership",
        "url": "https://bilbolaget.nu/om-oss/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Bilbolaget · Bilinorr",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Bilbolaget",
          "Bilinorr"
        ],
        "url": "https://bilbolaget.nu/om-oss/"
      }
    ]
  },
  {
    "name": "Atteviksgruppen",
    "id": "atteviksgruppen",
    "cat": "auto",
    "scope": "Atteviksgruppen AB · automotive group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Ingen jämförbar mediankvot verifierad. Fullständig rapportkontroll återstår.",
      "No comparable median ratio verified. Full report review pending."
    ],
    "sources": [
      {
        "label": "Atteviks · group and retail operations",
        "url": "https://www.atteviks.se/om-oss"
      },
      {
        "label": "Atteviks Bil · annual accounts lead",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/atteviks%2Bbil%20ab/5562104124"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Atteviks Bil",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Atteviks Bil"
        ],
        "url": "https://www.atteviks.se/om-oss"
      }
    ]
  },
  {
    "name": "Brandt Bil",
    "id": "brandt-bil",
    "cat": "auto",
    "scope": "Bröderna Brandt Bil AB · group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Hållbarhetsrapport 2025 är listad på bolagets webbplats men fullständig rapport kunde inte öppnas. Ingen jämförbar mediankvot verifierad.",
      "2025 sustainability report listed on company website, but the complete report could not be opened. No comparable median ratio verified."
    ],
    "sources": [
      {
        "label": "Brandt · sustainability report 2025",
        "url": "https://www.brandtbil.se/om-brandt/miljo-och-kvalitet/"
      },
      {
        "label": "Brandt · group operations",
        "url": "https://www.brandtbil.se/om-brandt/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Brandt Personbilar",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Brandt Personbilar"
        ],
        "url": "https://www.brandtbil.se/om-brandt/"
      }
    ]
  },
  {
    "name": "Bilmånsson",
    "id": "bilmansson",
    "cat": "auto",
    "scope": "Bilmånsson i Skåne AB · automotive retail",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Ingen jämförbar mediankvot verifierad. Fullständig rapportkontroll återstår.",
      "No comparable median ratio verified. Full report review pending."
    ],
    "sources": [
      {
        "label": "Bilmånsson · sustainability reporting",
        "url": "https://www.bilmansson.se/om-bilmansson/"
      },
      {
        "label": "2025 accounts lead",
        "url": "https://www.allabolag.se/foretag/bilm%C3%A5nsson-i-sk%C3%A5ne-ab/esl%C3%B6v/bilar/2JZT4WTI5YCZW"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Toveks Bil",
    "id": "toveks-bil",
    "cat": "auto",
    "scope": "G. Toveks Bil AB · automotive group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Koncernen omfattar både personbils- och lastbilshandel. Ingen jämförbar mediankvot verifierad; fullständig rapportkontroll återstår.",
      "Group includes passenger-car and truck sales. No comparable median ratio verified; full report review pending."
    ],
    "sources": [
      {
        "label": "Toveks Bil · group and operations",
        "url": "https://toveksbil.se/om-oss"
      },
      {
        "label": "G. Toveks Bil · accounts lead",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/g.%2Btoveks%20bil%20aktiebolag/5564618980"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Toveks Personbilar · Toveks Bil i Syd",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Toveks Personbilar",
          "Toveks Bil i Syd"
        ],
        "url": "https://toveksbil.se/om-oss"
      }
    ]
  },
  {
    "name": "Carla",
    "id": "carla",
    "cat": "auto",
    "scope": "Carla AB · Swedish online automotive retail",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Ingen jämförbar mediankvot verifierad. Fullständig rapportkontroll återstår.",
      "No comparable median ratio verified. Full report review pending."
    ],
    "sources": [
      {
        "label": "Carla · company operations",
        "url": "https://www.carla.se/om-oss"
      },
      {
        "label": "2025 results · company release",
        "url": "https://news.cision.com/se/carla-ab/r/carla-levererar-rekordar-och-starker-lonsamheten%2Cc4307618"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Kvd Group",
    "id": "kvd-group",
    "cat": "auto",
    "scope": "Kvd Group AB (publ) · vehicle marketplace and retail group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Ratos meddelade 15 november 2026 avtal om försäljning till Remman Mobility Group, med förväntat slutförande första kvartalet 2027. Ägarbytet är inte bekräftat som slutfört. Ingen jämförbar mediankvot verifierad.",
      "Ratos announced an agreement to sell to Remman Mobility Group on 15 November 2026, expected to close in Q1 2027. Completion has not been confirmed. No comparable median ratio verified."
    ],
    "sources": [
      {
        "label": "Ratos · disposal agreement and group scope",
        "url": "https://www.ratos.com/en/press-releases/ratos-divests-kvd-group-as-part-of-its-2030-strategy"
      },
      {
        "label": "Kvdbil · operations",
        "url": "https://www.kvd.se/om-kvd"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Kvdbil · Forsbergs Fritidscenter",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Kvdbil",
          "Forsbergs Fritidscenter"
        ],
        "url": "https://www.ratos.com/en/press-releases/ratos-divests-kvd-group-as-part-of-its-2030-strategy"
      }
    ]
  },
  {
    "name": "Gottebiten",
    "id": "gottebiten",
    "cat": "food",
    "scope": "Gottebiten En Gros AB · Orvelin Group retail operations",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Ingår i Orvelin Group. Bolaget driver tre butikskoncept. Ingen jämförbar mediankvot verifierad; ingen kvot för den bredare ägarkoncernen tillskrivs bolaget.",
      "Part of Orvelin Group. The company operates three store concepts. No comparable median ratio verified; no ratio for the wider owner group attributed to the company."
    ],
    "sources": [
      {
        "label": "Gottebiten · brands and ownership",
        "url": "https://jobba-hos-oss.gottebiten.se/departments/gottebiten"
      },
      {
        "label": "Annual accounts lead",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/gottebiten%2Ben%20gros%20ab/5562757236"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Godisfabriken · SBG",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Godisfabriken",
          "SBG"
        ],
        "url": "https://jobba-hos-oss.gottebiten.se/departments/gottebiten"
      }
    ]
  },
  {
    "name": "Grensemat",
    "id": "grensemat",
    "cat": "food",
    "scope": "Grensemat AB · cross-border grocery group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Nordby Supermarket, MaxiMat Nordby och MaxiMat Svinesund ingår i koncernen. Samägd av Coop Väst och norska Coop Öst enligt Coop Västs rapport. Ingen jämförbar mediankvot verifierad.",
      "Nordby Supermarket, MaxiMat Nordby and MaxiMat Svinesund are part of the group. Jointly owned by Coop Väst and Norwegian Coop Øst according to Coop Väst reporting. No comparable median ratio verified."
    ],
    "sources": [
      {
        "label": "Coop Väst · 2025 annual brochure, p. 7",
        "url": "https://www.coop.se/contentassets/ce5f3d2799e74b7d8f6aae19345aace5/coop-vast-arsbroschyr-2025.pdf#page=7"
      },
      {
        "label": "Coop Väst · 2024 annual brochure, ownership, p. 15",
        "url": "https://www.coop.se/contentassets/ce5f3d2799e74b7d8f6aae19345aace5/coop-vast-arsbroschyr-2024.pdf#page=15"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Nordby Supermarket · MaxiMat Nordby · MaxiMat Svinesund",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Nordby Supermarket",
          "MaxiMat Nordby",
          "MaxiMat Svinesund"
        ],
        "url": "https://www.coop.se/contentassets/ce5f3d2799e74b7d8f6aae19345aace5/coop-vast-arsbroschyr-2025.pdf#page=7"
      }
    ]
  },
  {
    "name": "Coop Värmland",
    "id": "coop-varmland",
    "cat": "food",
    "scope": "Coop Värmland ekonomisk förening · regional cooperative group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Separat konsumentförening. Pekås och Gränsköp Värmland (MaxiMat) ingår i koncernen. Sökning i årsrapportens text gav ingen träff på median; ingen jämförbar mediankvot verifierad.",
      "Separate consumer cooperative. Pekås and Gränsköp Värmland (MaxiMat) are part of the group. Annual accounts text search returned no match for median; no comparable median ratio verified."
    ],
    "sources": [
      {
        "label": "Annual accounts 2025 · group scope, p. 2",
        "url": "https://www.coop.se/contentassets/ef7ad65426324e8e955ae9b713ffa6b2/arsredovisning-coop-varmland-2025.pdf#page=2"
      },
      {
        "label": "Coop Värmland · operations",
        "url": "https://www.coop.se/Globala-sidor/OmKF/Konsumentforeningar/coop-varmland/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Pekås · MaxiMat · Gränsköp Värmland",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Pekås",
          "MaxiMat",
          "Gränsköp Värmland"
        ],
        "url": "https://www.coop.se/contentassets/ef7ad65426324e8e955ae9b713ffa6b2/arsredovisning-coop-varmland-2025.pdf#page=2"
      }
    ]
  }
]);

// Maintainer approvals: Fiskars and PPG; six additional retailers.
Object.assign(data.find(r=>r.id==='fiskars-group'),{
  "type": "reported",
  "status": "incomparable",
  "ratio": 33.4,
  "ratingExcluded": true,
  "note": [
    "Bolagsredovisad kvot enligt S1-16: 33,4 (2025). Rapporten definierar uttryckligen måttet som högst betalda personens grundlön dividerad med övriga anställdas median för grundlön. Inte totalersättning; ingen färgklassning.",
    "Company-reported S1-16 ratio: 33.4 (2025). The report expressly defines the measure as the highest-paid individual's base salary divided by other employees' median base salary. Not total remuneration; no colour classification."
  ],
  "history": [
    {
      "year": "2024",
      "ratio": 18.7
    },
    {
      "year": "2025",
      "ratio": 33.4
    }
  ],
  "comparable": false,
  "historyNote": [
    "2024 års jämförelsetal enligt 2025 års rapport; separat manuell historikkontroll återstår.",
    "2024 comparative as stated in the 2025 report; separate historical verification pending."
  ],
  "review": {
    "date": "2026-12-19",
    "page": "102",
    "method": "report-text",
    "url": "https://fiskarsgroup.com/wp-content/uploads/2026/02/FiskarsGroup_Annual_Report_2025.pdf#page=102"
  },
  "manualReview": {
    "date": "2026-12-19",
    "period": "2025",
    "ratio": 33.4,
    "source": "https://fiskarsgroup.com/wp-content/uploads/2026/02/FiskarsGroup_Annual_Report_2025.pdf#page=102"
  },
  "sources": [
    {
      "label": "Annual report 2025 · remuneration ratio, p. 102",
      "url": "https://fiskarsgroup.com/wp-content/uploads/2026/02/FiskarsGroup_Annual_Report_2025.pdf#page=102"
    },
    {
      "label": "Iittala · Swedish stores and retail brands",
      "url": "https://iittala.com/sv-se/pages/butiker"
    },
    {
      "label": "Iittala · Swedish consumer terms",
      "url": "https://iittala.com/sv-se/pages/forsaljningsvillkor"
    }
  ],
  "brandGroups": [
    {
      "label": [
        "Koncernens verksamheter (urval)",
        "Group businesses (selection)"
      ],
      "names": [
        "Fiskars",
        "Iittala",
        "Rörstrand"
      ],
      "url": "https://iittala.com/sv-se/pages/butiker"
    }
  ]
});
Object.assign(data.find(r=>r.id==='ppg-industries'),{
  "type": "reported",
  "status": "ambiguous",
  "ratio": 352,
  "ratingExcluded": true,
  "note": [
    "Bolagsredovisad VD/mediankvot enligt SEC-regler: 352:1 (2025). Rapporten anger VD-ersättning 14 885 022 USD och medianersättning 47 032 USD; dessa belopp ger cirka 316,48 vid division, inte 352. Klyftan återger bolagets publicerade kvot utan att korrigera den. Ingen färgklassning på grund av metodskillnader och den numeriska avvikelsen.",
    "Company-reported CEO-to-median ratio under SEC rules: 352:1 (2025). The filing states CEO compensation of USD 14,885,022 and median compensation of USD 47,032; division gives about 316.48, not 352. Klyftan preserves the issuer's published figure without correcting it. No colour classification due to methodology differences and the numerical discrepancy."
  ],
  "history": [
    {
      "year": "2025",
      "ratio": 352
    }
  ],
  "comparable": false,
  "historyNote": null,
  "review": {
    "date": "2026-12-19",
    "page": "83",
    "method": "report-text",
    "url": "https://www.sec.gov/Archives/edgar/data/79879/000007987926000088/ppg-20260304.htm"
  },
  "manualReview": {
    "date": "2026-12-19",
    "period": "2025",
    "ratio": 352,
    "source": "https://www.sec.gov/Archives/edgar/data/79879/000007987926000088/ppg-20260304.htm"
  }
});
data.push(...[
  {
    "name": "Haypp Group",
    "id": "haypp-group",
    "cat": "other",
    "scope": "Haypp Group AB (publ) · group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Årsrapporten och den separata hållbarhetsrapporten 2025 lokaliserade. Sökning i rapporttexterna gav ingen träff på median eller ersättningskvot; ingen jämförbar kvot verifierad.",
      "2025 annual report and separate sustainability report located. Report text searches did not locate a median remuneration ratio; no comparable ratio verified."
    ],
    "sources": [
      {
        "label": "Annual report 2025 · brands and operations, p. 25",
        "url": "https://storage.mfn.se/5735977e-d398-4af5-b7b3-9a1c876015ee/annual-report-2025-haypp-group-eng.pdf#page=25"
      },
      {
        "label": "Sustainability report 2025",
        "url": "https://storage.mfn.se/5775e5be-df55-4962-97b1-5743faae54d5/sustainability-report-2025-haypp-group-eng.pdf"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Snusbolaget · Snusvaruhuset · Northerner",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Snusbolaget",
          "Snusvaruhuset",
          "Northerner"
        ],
        "url": "https://storage.mfn.se/5735977e-d398-4af5-b7b3-9a1c876015ee/annual-report-2025-haypp-group-eng.pdf#page=25"
      }
    ]
  },
  {
    "name": "AllOffice",
    "id": "alloffice",
    "cat": "other",
    "scope": "AllOffice Nordic AB · Swedish retail and business supply",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Direktförsäljning till både privatpersoner och företag bekräftas i bolagets köpvillkor. Årsuppgifter för 2025 visar att bolaget uppfyller urvalsgränsen. Ingen jämförbar mediankvot verifierad.",
      "Direct sales to individuals and businesses confirmed in company terms. 2025 financial information indicates eligibility. No comparable median ratio verified."
    ],
    "sources": [
      {
        "label": "AllOffice · consumer and business sales",
        "url": "https://www.alloffice.se/kundsupport/vanliga-fragor"
      },
      {
        "label": "2025 accounts lead",
        "url": "https://www.bolagsfakta.se/5561859629-AllOffice_Nordic_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Börjessons Bil",
    "id": "borjessons-bil",
    "cat": "auto",
    "scope": "Börjessons · family-owned automotive group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Familjeägd koncern med personbils- och lastbilshandel. Bolagets webbplats anger cirka 3 miljarder kronor i omsättning och 460 anställda. Ingen jämförbar mediankvot verifierad.",
      "Family-owned group with passenger-car and truck retail. Company website states approximately SEK 3 billion in sales and 460 employees. No comparable median ratio verified."
    ],
    "sources": [
      {
        "label": "Börjessons · group operations and size",
        "url": "https://www.borjessonsbil.se/om-borjessons"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Curt Landrin Bil",
    "id": "landrins-bil",
    "cat": "auto",
    "scope": "Curt Landrin Bil AB · group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Hållbarhetsrapport 2025 omfattar moderbolag och dotterbolag. Ingen träff på median i tillgänglig rapporttext. Ingen jämförbar mediankvot verifierad.",
      "2025 sustainability report covers parent and subsidiaries. No match for median in available report text. No comparable median ratio verified."
    ],
    "sources": [
      {
        "label": "Sustainability report 2025",
        "url": "https://landrinsbil.se/app/uploads/2026/06/Hallbarhetsredovisning-Landrins-Bil-2025.pdf"
      },
      {
        "label": "Landrins Bil · operations",
        "url": "https://landrinsbil.se/om-oss/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Landrins Bil",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Landrins Bil"
        ],
        "url": "https://landrinsbil.se/app/uploads/2026/06/Hallbarhetsredovisning-Landrins-Bil-2025.pdf#page=3"
      }
    ]
  },
  {
    "name": "Helmia Bil",
    "id": "helmia-bil",
    "cat": "auto",
    "scope": "Helmia Bil AB · Helmia AB subsidiary",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Hållbarhetsrapport 2025 för bilhandelsbolaget anger cirka 1,52 miljarder kronor i omsättning och 223 anställda i genomsnitt. Ingen träff på median i tillgänglig rapporttext. Ingen koncernkvot tillskrivs bolaget.",
      "2025 sustainability report for the automotive subsidiary states approximately SEK 1.52 billion in sales and 223 average employees. No match for median in available report text. No parent-group ratio attributed to the subsidiary."
    ],
    "sources": [
      {
        "label": "Helmia Bil sustainability report 2025",
        "url": "https://helmia.se/H%C3%A5llbarhetsrapport%20Helmia%20Bil%20AB.pdf"
      },
      {
        "label": "Helmia · group scope",
        "url": "https://helmia.se/om-helmia/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Lindströms Bil",
    "id": "lindstroms-bil",
    "cat": "auto",
    "scope": "Lindströms Bil AB · Swedish automotive retail",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Ingen jämförbar mediankvot verifierad; fullständig rapportkontroll återstår.",
      "No comparable median ratio verified; full report review pending."
    ],
    "sources": [
      {
        "label": "Lindströms Bil · retail operations",
        "url": "https://www.lindstromsbil.se/vara-anlaggningar"
      },
      {
        "label": "2025 accounts lead",
        "url": "https://www.allabolag.se/foretag/lindstr%C3%B6ms-bil-aktiebolag/sk%C3%B6vde/bilreparationer/2JYLYL5I5YD2A"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Seven additional consumer retail groups; no unapproved numeric ratios.
data.push(...[
  {
    "name": "Villeroy & Boch",
    "id": "villeroy-boch",
    "cat": "home",
    "scope": "Villeroy & Boch AG · global group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Hållbarhetsrapporten redovisar en koncernkvot enligt ESRS S1-16 och AR 101c, baserad på avtalsenliga ersättningskomponenter. Manuell kontroll av siffran återstår. Direktförsäljning i Sverige via bolagets webbshop.",
      "Sustainability report discloses a group ratio under ESRS S1-16 and AR 101c, based on contractually agreed compensation components. Human verification of the figure pending. Direct Swedish consumer sales through its webshop."
    ],
    "sources": [
      {
        "label": "Sustainability report 2025 · S1-16, p. 99",
        "url": "https://www.villeroyboch-group.com/fileadmin/user_upload/images/Investor_Relations/Publikationen/Nachhaltigkeitsbericht/Villeroy___Boch_Sustainability_Report_2025__sec_.pdf#page=99"
      },
      {
        "label": "Official sustainability report archive",
        "url": "https://www.villeroyboch-group.com/en/investor-relations/publications/sustainability-reports.html"
      },
      {
        "label": "Swedish consumer sales terms",
        "url": "https://www.villeroy-boch.se/koepvillkor/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Nobia",
    "id": "nobia",
    "cat": "home",
    "scope": "Nobia AB (publ) · Nordic kitchen group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Årsrapporten s. 75 redovisar en kvot baserad på heltidsanställdas grundlöner och utesluter övrig ersättning. Manuell kontroll återstår. Franchisetagare kan vara separata arbetsgivare. Brittiska verksamheten avyttrades efter räkenskapsåret.",
      "Annual report p. 75 discloses a ratio based on full-time employees' base salaries, excluding other remuneration. Human verification pending. Franchisees may be separate employers. UK operations were divested after the financial year."
    ],
    "sources": [
      {
        "label": "Annual and sustainability report 2025 · p. 75",
        "url": "https://mb.cision.com/Public/5927/4330281/a01e609e5763afab.pdf#page=75"
      },
      {
        "label": "Annual report · own stores, franchise stores and brands",
        "url": "https://mb.cision.com/Public/5927/4330281/a01e609e5763afab.pdf#page=4"
      },
      {
        "label": "Nobia AGM 2026 · group brands",
        "url": "https://news.cision.com/se/nobia-ab/r/kommunike-fran-nobias-arsstamma-2026%2Cc4342279"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Marbodal · HTH · Superfront",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Marbodal",
          "HTH",
          "Superfront"
        ],
        "url": "https://news.cision.com/se/nobia-ab/r/kommunike-fran-nobias-arsstamma-2026%2Cc4342279"
      }
    ]
  },
  {
    "name": "Elon Group",
    "id": "elon-group",
    "cat": "electronics",
    "scope": "Elon AB (publ) · Nordic electronics group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Elon förvärvade den svenska Euronics-kedjan 2024. Handlarägda butiker är separata arbetsgivare. Sökning i årsrapporten 2025 gav ingen träff på median; ingen jämförbar kvot verifierad.",
      "Elon acquired the Swedish Euronics chain in 2024. Independently owned stores are separate employers. Searching the 2025 annual report for median yielded no matches; no comparable ratio verified."
    ],
    "sources": [
      {
        "label": "Annual and sustainability report 2025",
        "url": "https://www.elongroup.se/media/5zjbk4hp/elon_ar2025_linked.pdf"
      },
      {
        "label": "Annual report 2024 · Euronics acquisition",
        "url": "https://www.elongroup.se/media/l4cpf1tf/elon_ar2024_linked_250326.pdf#page=22"
      },
      {
        "label": "Elon · company history",
        "url": "https://www.elongroup.se/om-elon-group/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Elon · Euronics Sverige",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Elon",
          "Euronics Sverige"
        ],
        "url": "https://www.elongroup.se/om-elon-group/"
      }
    ]
  },
  {
    "name": "Samsung Electronics",
    "id": "samsung-electronics",
    "cat": "electronics",
    "scope": "Samsung Electronics Co., Ltd. · global group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "notDisclosed",
    "note": [
      "Koncernens hållbarhetsrapport 2026, s. 82, anger uttryckligen att GRI 2-21 (årlig totalersättningskvot) inte offentliggörs av ledningsskäl. Svenska direktköp sker via Samsung Electronics Nordic AB. Ingen jämförbar mediankvot verifierad.",
      "Group sustainability report 2026, p. 82, explicitly states that GRI 2-21 (annual total compensation ratio) is not disclosed for management purposes. Swedish direct sales are through Samsung Electronics Nordic AB. No comparable median ratio verified."
    ],
    "sources": [
      {
        "label": "Sustainability report 2026 · GRI 2-21, p. 82",
        "url": "https://images.samsung.com/is/content/samsung/assets/global/ir/docs/Samsung_Electronics_Sustainability_Report_2026_ENG.pdf#page=82"
      },
      {
        "label": "Swedish consumer sales terms",
        "url": "https://www.samsung.com/se/estore/static/link_terms_and_conditions_of_sale_p/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Saint-Gobain",
    "id": "saint-gobain",
    "cat": "home",
    "scope": "Compagnie de Saint-Gobain SA · global group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "notDisclosed",
    "note": [
      "Koncernen anger på s. 104 i årsrapporten att global mediankvot inte publiceras på grund av bristande jämförbarhet och datakvalitet. Optimera säljer även till privatpersoner i vissa butiker. Avtal om försäljning av Optimera-verksamheten till Mestergruppen offentliggjordes 10 december 2026; slutförande ej bekräftat.",
      "The group states on p. 104 of its annual report that the global median ratio is not published due to data quality and alignment issues. Some Optimera stores sell to consumers. Agreement to sell the Optimera distribution business to Mestergruppen announced 10 December 2026; completion not confirmed."
    ],
    "sources": [
      {
        "label": "Universal registration document 2025 · p. 104 (public register copy)",
        "url": "https://www.lobbyregister.bundestag.de/media/4f/f5/707165/Geschaeftsbericht-Saint-Gobain_2025_DEU_VA.pdf#page=106"
      },
      {
        "label": "Official report archive",
        "url": "https://www.saint-gobain.com/en/corporate-publication-archives"
      },
      {
        "label": "Optimera · consumer sales and ownership",
        "url": "https://www.optimera.se/kund-hos-oss/faqfragor"
      },
      {
        "label": "Disposal agreement · 10 December 2026",
        "url": "https://www.saint-gobain.com/sites/saint-gobain.com/files/media/document/20261210_Cession_Optimera_VA.pdf"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Optimera",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Optimera"
        ],
        "url": "https://www.optimera.se/kund-hos-oss/faqfragor"
      }
    ]
  },
  {
    "name": "Ballingslöv International",
    "id": "ballingslov-international",
    "cat": "home",
    "scope": "Ballingslöv International AB · kitchen and furniture group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Koncernen omfattar Ballingslöv och Kvik. Ballingslöv bedriver egen e-handel; Kvik har franchisetagare som kan vara separata arbetsgivare. Sökning i hållbarhetsrapportens text gav ingen träff på median eller remuneration. Ingen jämförbar mediankvot verifierad.",
      "Group includes Ballingslöv and Kvik. Ballingslöv operates its own webshop; Kvik franchisees may be separate employers. Sustainability report text searches for median and remuneration yielded no matches. No comparable median ratio verified."
    ],
    "sources": [
      {
        "label": "Sustainability report",
        "url": "https://ballingslovinternational.se/app/uploads/sites/4/2026/05/Sustainability_Report.pdf"
      },
      {
        "label": "Group businesses and size",
        "url": "https://ballingslovinternational.se/en/"
      },
      {
        "label": "Ballingslöv consumer sales terms",
        "url": "https://www.ballingslov.se/om-oss/support-e-handel/kopvillkor"
      },
      {
        "label": "Kvik franchise network",
        "url": "https://ballingslovinternational.se/en/businesses/kvik-a-s/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Ballingslöv · Kvik",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Ballingslöv",
          "Kvik"
        ],
        "url": "https://ballingslovinternational.se/en/"
      }
    ]
  },
  {
    "name": "MF Brands Group",
    "id": "mf-brands-group",
    "cat": "fashion",
    "scope": "MF Brands Group SA · international fashion group",
    "year": "2025",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "GANT ingår i MF Brands Group och säljer direkt till svenska konsumenter genom Gant Sweden AB. Ingen jämförbar koncernmediankvot verifierad; ytterligare rapportkontroll återstår.",
      "GANT belongs to MF Brands Group and sells directly to Swedish consumers through Gant Sweden AB. No comparable group median ratio verified; further report review pending."
    ],
    "sources": [
      {
        "label": "GANT · group ownership",
        "url": "https://career.gant.com/en"
      },
      {
        "label": "GANT · Swedish consumer sales terms",
        "url": "https://www.gant.se/support/kopvillkor"
      },
      {
        "label": "Gant Sweden AB · annual accounts lead",
        "url": "https://www.allabolag.se/bokslut/gant-sweden-aktiebolag/stockholm/kl%C3%A4der-skor/2K01X3BI63II2"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "GANT",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "GANT"
        ],
        "url": "https://career.gant.com/en"
      }
    ]
  }
]);

// Maintainer verified Villeroy & Boch and Nobia FY2025.
Object.assign(data.find(r=>r.id==='villeroy-boch'),{
  "type": "reported",
  "ratio": 64,
  "status": "reported",
  "ratingExcluded": false,
  "note": [
    "Koncernkvot enligt ESRS S1-16 och AR 101c: 64,0 (2025), jämfört med 66,4 (2024). Beräkningen baseras på avtalsenliga ersättningskomponenter. Arbetstimmar och totalersättning samlades in för sex månader och fördelades enligt rapportens kriterier. Koncernens kvot ska inte förväxlas med moderbolagets separata kvot.",
    "Group ratio under ESRS S1-16 and AR 101c: 64.0 (2025), compared with 66.4 (2024). Calculation uses contractually agreed remuneration components. Hours worked and total remuneration were collected for six months and allocated according to the report's criteria. The group ratio is distinct from the separate parent-company ratio."
  ],
  "history": [
    {
      "year": "2024",
      "ratio": 66.4
    },
    {
      "year": "2025",
      "ratio": 64
    }
  ],
  "comparable": false,
  "historyNote": [
    "2024 års jämförelsetal bekräftat i 2025 års rapport; separat historisk metodkontroll återstår.",
    "2024 comparative confirmed in the 2025 report; separate historical methodology review pending."
  ],
  "review": {
    "date": "2026-12-19",
    "page": "95 (German sustainability report)",
    "method": "report-text",
    "url": "https://www.villeroyboch-group.com/fileadmin/user_upload/images/Investor_Relations/Publikationen/Nachhaltigkeitsbericht/Villeroy_Boch_Nachhaltigkeitsbericht_2025_final__sec_.pdf#page=95"
  },
  "manualReview": {
    "date": "2026-12-19",
    "period": "2025",
    "ratio": 64,
    "source": "https://www.villeroyboch-group.com/fileadmin/user_upload/images/Investor_Relations/Publikationen/Nachhaltigkeitsbericht/Villeroy_Boch_Nachhaltigkeitsbericht_2025_final__sec_.pdf#page=95"
  },
  "sources": [
    {
      "label": "German sustainability report 2025 · S1-16, p. 95",
      "url": "https://www.villeroyboch-group.com/fileadmin/user_upload/images/Investor_Relations/Publikationen/Nachhaltigkeitsbericht/Villeroy_Boch_Nachhaltigkeitsbericht_2025_final__sec_.pdf#page=95"
    },
    {
      "label": "Sustainability report 2025 · S1-16, p. 99",
      "url": "https://www.villeroyboch-group.com/fileadmin/user_upload/images/Investor_Relations/Publikationen/Nachhaltigkeitsbericht/Villeroy___Boch_Sustainability_Report_2025__sec_.pdf#page=99"
    },
    {
      "label": "Official sustainability report archive",
      "url": "https://www.villeroyboch-group.com/en/investor-relations/publications/sustainability-reports.html"
    },
    {
      "label": "Swedish consumer sales terms",
      "url": "https://www.villeroy-boch.se/koepvillkor/"
    }
  ]
});
Object.assign(data.find(r=>r.id==='nobia'),{
  "type": "reported",
  "ratio": 15.46,
  "status": "incomparable",
  "ratingExcluded": true,
  "note": [
    "Bolagsredovisad kvot 15,46 (2025), baserad på heltidsanställdas grundlöner och utan övrig ersättning. Ingen färgklassning eftersom måttet avser grundlön, inte totalersättning. Franchisetagare kan vara separata arbetsgivare. Brittiska verksamheten avyttrades efter räkenskapsåret.",
    "Company-reported ratio of 15.46 (2025), based on full-time employees' base salaries, excluding other remuneration. No colour classification because the measure is base salary rather than total remuneration. Franchisees may be separate employers. UK operations were divested after the financial year."
  ],
  "history": [
    {
      "year": "2025",
      "ratio": 15.46
    }
  ],
  "comparable": false,
  "historyNote": null,
  "review": {
    "date": "2026-12-19",
    "page": "75",
    "method": "report-text",
    "url": "https://mb.cision.com/Public/5927/4330281/a01e609e5763afab.pdf#page=75"
  },
  "manualReview": {
    "date": "2026-12-19",
    "period": "2025",
    "ratio": 15.46,
    "source": "https://mb.cision.com/Public/5927/4330281/a01e609e5763afab.pdf#page=75"
  }
});

// SCB coverage-first review: verified group ownership and Swedish retail activity.
data.push({
  "name": "Global Auto Holdings",
  "id": "global-auto-holdings",
  "cat": "auto",
  "scope": "Global Auto Holdings Ltd. · Wismo Group",
  "year": "—",
  "type": "unknown",
  "ratio": null,
  "status": "review",
  "note": [
    "Wismo Group ingår i Global Auto Holdings och driver egna bilhandlare i Sverige. Ingen jämförbar koncernkvot verifierad; ersättningsgranskning återstår.",
    "Wismo Group belongs to Global Auto Holdings and operates its own Swedish car dealerships. No comparable group ratio verified; remuneration review pending."
  ],
  "sources": [
    {
      "label": "Wismo Group · Swedish dealer network",
      "url": "https://wismogroup.com/en/about-wismo/"
    },
    {
      "label": "Global Auto Holdings · acquisition and ownership",
      "url": "https://www.globalautoholdings.com/news/news-kw-bruun/"
    }
  ],
  "history": [],
  "comparable": false,
  "historyNote": null,
  "alias": "Wismo Group · J BIL",
  "brandGroups": [
    {
      "label": [
        "Koncernens verksamheter (urval)",
        "Group businesses (selection)"
      ],
      "names": [
        "Wismo Group",
        "J BIL"
      ],
      "url": "https://wismogroup.com/en/home/"
    }
  ]
});

// SCB coverage-first: additional Swedish automotive retail groups.
data.push(...[
  {
    "name": "Skobes Group",
    "id": "skobes-group",
    "cat": "auto",
    "scope": "Skobes Bil Support AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Bilhandelskoncern med konsumentförsäljning i Sverige. Storlekskravet uppfyllt enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Automotive retail group with consumer sales in Sweden. Meets size threshold according to public company information. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Company · retail and group information",
        "url": "https://www.skobes.se/om-skobes/organisation/"
      },
      {
        "label": "Public company information · size and group",
        "url": "https://www.allabolag.se/foretag/skobes-bil-ab/tran%C3%A5s/detaljhandel/2K1H0ZCI63ILU"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Skobes Bil",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Skobes Bil"
        ],
        "url": "https://www.skobes.se/om-skobes/organisation/"
      }
    ]
  },
  {
    "name": "Veho Group",
    "id": "veho-group",
    "cat": "auto",
    "scope": "Veho Oy Ab · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Bilhandelskoncern med konsumentförsäljning i Sverige. Storlekskravet uppfyllt enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Automotive retail group with consumer sales in Sweden. Meets size threshold according to public company information. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Company · retail and group information",
        "url": "https://www.vehobil.se/om-veho-bil/"
      },
      {
        "label": "Public company information · size and group",
        "url": "https://hedinmobilitygroup.com/news-and-media/news/hedin-mobility-group-and-veho-bil-have-agreed-on-the-sale-and-purchase-of-a-mercedes-benz-dealership-in-uppsala-DCDAF29786B3115A"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Veho Bil",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Veho Bil"
        ],
        "url": "https://www.vehobil.se/om-veho-bil/"
      }
    ]
  },
  {
    "name": "Borås Bil gruppen",
    "id": "boras-bil-gruppen",
    "cat": "auto",
    "scope": "Borås Bil Förvaltning AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Bilhandelskoncern med konsumentförsäljning i Sverige. Storlekskravet uppfyllt enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Automotive retail group with consumer sales in Sweden. Meets size threshold according to public company information. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Company · retail and group information",
        "url": "https://www.borasbil.com/om-oss"
      },
      {
        "label": "Public company information · size and group",
        "url": "https://www.allabolag.se/foretag/bor%C3%A5s-bil-personbilar-ab/bor%C3%A5s/bilar/2JYP94FI5YCZW"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Borås Bil Personbilar",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Borås Bil Personbilar"
        ],
        "url": "https://www.borasbil.com/om-oss"
      }
    ]
  },
  {
    "name": "Europeiska Motorbolagen",
    "id": "europeiska-motorbolagen",
    "cat": "auto",
    "scope": "Europeiska Motorbolagen AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Bilhandelskoncern med konsumentförsäljning i Sverige. Storlekskravet uppfyllt enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Automotive retail group with consumer sales in Sweden. Meets size threshold according to public company information. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Company · retail and group information",
        "url": "https://europeiskamotor.se/bolagsinformation"
      },
      {
        "label": "Public company information · size and group",
        "url": "https://www.allabolag.se/foretag/europeiska-motor-ab/sundbyberg/bilar/2K0P8DKI5YCZW"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Europeiska Motor",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Europeiska Motor"
        ],
        "url": "https://europeiskamotor.se/bolagsinformation"
      }
    ]
  },
  {
    "name": "Förenade Bil Gruppen",
    "id": "forenade-bil-gruppen",
    "cat": "auto",
    "scope": "Förenade Bil Gruppen",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Bilhandelskoncern med konsumentförsäljning i Sverige. Storlekskravet uppfyllt enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Automotive retail group with consumer sales in Sweden. Meets size threshold according to public company information. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Company · retail and group information",
        "url": "https://forenadebil.se/om-oss-forenade-bil-gruppen/"
      },
      {
        "label": "Public company information · size and group",
        "url": "https://www.allabolag.se/foretag/f%C3%B6renade-bil-aktiebolaget-i-malm%C3%B6/malm%C3%B6/bilar/2JYEACAI5YCZW"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Förenade Bil",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Förenade Bil"
        ],
        "url": "https://forenadebil.se/om-oss-forenade-bil-gruppen/"
      }
    ]
  },
  {
    "name": "Lecab Gruppen",
    "id": "lecab-gruppen",
    "cat": "auto",
    "scope": "Lecabgruppen AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Bilhandelskoncern med konsumentförsäljning i Sverige. Storlekskravet uppfyllt enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Automotive retail group with consumer sales in Sweden. Meets size threshold according to public company information. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Company · retail and group information",
        "url": "https://lecab.se/om-oss/historia/"
      },
      {
        "label": "Public company information · size and group",
        "url": "https://www.ratsit.se/5560629007-Lecab_Bilaktiebolag"
      },
      {
        "label": "Public company information · turnover",
        "url": "https://www.allabolag.se/foretag/lecab-bilaktiebolag/karlstad/bilar/2JYNKSVI5YCZW"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Lecab Bil",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Lecab Bil"
        ],
        "url": "https://lecab.se/om-oss/historia/"
      }
    ]
  }
]);

// Coverage review 2026-12-19: eligible new groups, no unapproved numeric ratios.
data.push(...[
  {
    "name": "Kamux",
    "id": "kamux",
    "cat": "auto",
    "scope": "Kamux Corporation · group",
    "year": "2025",
    "note": [
      "Bilhandelskoncern med försäljning i Sverige. Omsättning 875,9 miljoner euro och 820 heltids­ekvivalenter 2025. Ersättningsuppgiften i årsrapporten väntar på manuell kontroll.",
      "Automotive retail group operating in Sweden. Revenue EUR 875.9 million and 820 FTEs in 2025. Remuneration disclosure awaits manual review."
    ],
    "sources": [
      {
        "label": "Annual report 2025 publication and group size",
        "url": "https://www.kamux.com/en/releases-and-publications/releases/kamux-corporations-annual-report-2025-has-been-published-20260324-070000/"
      },
      {
        "label": "Annual report 2025 · S1-16, p. 55 (review pending)",
        "url": "https://www.kamux.com/media/yf2puejs/kamux-annual-report-2025.pdf#page=55"
      }
    ],
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Eduviva Group",
    "id": "eduviva-group",
    "cat": "other",
    "scope": "Eduviva Group AB · operational group",
    "year": "2025",
    "alias": "Panduro",
    "note": [
      "Panduro ingår i Eduviva Group och bedriver konsumenthandel. Ägaren uppgav cirka 5 miljarder kronor i koncernomsättning och 1 500 medarbetare vid namnbytet 2024. Panduros hållbarhetsrapport 2025 avser inte nödvändigtvis hela koncernen. Ersättningsgranskning återstår.",
      "Panduro is a consumer retailer within Eduviva Group. The owner reported approximately SEK 5 billion group revenue and 1,500 employees at the 2024 name change. Panduro's 2025 sustainability report does not necessarily cover the entire group. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Nalka · group size and name change",
        "url": "https://www.nalka.com/sv/news/lekolar-group-becomes-eduviva-group/"
      },
      {
        "label": "Eduviva · group companies",
        "url": "https://www.eduvivagroup.com/our-companies"
      },
      {
        "label": "Panduro sustainability report 2025 · Danish edition, p. 4",
        "url": "https://panduro.com/-/media/files/pdf/sustainability/2025/da_hallbarhetsredovisning_2025.ashx?hash=42E65348298D01BB04849ED7DDD738BB&rev=-1#page=4"
      }
    ],
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Panduro"
        ],
        "url": "https://www.eduvivagroup.com/our-companies"
      }
    ],
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Engelsons",
    "id": "engelsons",
    "cat": "sport",
    "scope": "Engelsons Holding AB · group",
    "year": "2025",
    "alias": "Engelsons",
    "note": [
      "Engelsons AB bedriver detaljhandel och ingår i Engelsons Holding AB. Rörelsebolaget omsatte 550,1 miljoner kronor 2025 enligt offentliga bolagsuppgifter. Ingen jämförbar ersättningskvot verifierad.",
      "Engelsons AB operates in retail and is part of Engelsons Holding AB. The operating company reported SEK 550.1 million turnover in 2025 according to public company records. No comparable remuneration ratio verified."
    ],
    "sources": [
      {
        "label": "Public company accounts · 2025 size and ownership",
        "url": "https://www.allabolag.se/foretag/engelsons-ab/falkenberg/detaljhandel/2K09O3NI63ILU"
      },
      {
        "label": "Retail operations and financial results",
        "url": "https://www.ehandel.se/svenska-jattens-pengaregn-mycket-framgangsrikt"
      }
    ],
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Scorett Group",
    "id": "scorett-group",
    "cat": "fashion",
    "scope": "Scorett Group AB · retail group",
    "year": "2025",
    "alias": "Scorett",
    "note": [
      "Scorett Footwear AB ingår i Scorett Group AB. Rörelsebolaget omsatte 733,9 miljoner kronor 2025. Gruppens hållbarhetsrapport 2024 beskriver butiker och e-handel. Ersättningsgranskning återstår.",
      "Scorett Footwear AB belongs to Scorett Group AB. The operating company reported SEK 733.9 million turnover in 2025. The group's 2024 sustainability report describes store and online retail. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company accounts · 2025 size and parent",
        "url": "https://www.allabolag.se/foretag/scorett-footwear-ab/varberg/kl%C3%A4der-skor/2K0DA1VI63II2"
      },
      {
        "label": "Scorett sustainability report 2024",
        "url": "https://www.scorett.se/pub_docs/files/H%C3%A5llbarhet/Scorett_Hallbarhetsrapport_2024-low-quality.pdf"
      },
      {
        "label": "Footbridge · ownership change August 2025",
        "url": "https://www.footbridgegroup.com/footbridge-justerar-sitt-agande-i-scorett-brunngard-och-scorett-forlanger-sitt-samarbete-genom-nya-langtidsavtal/"
      }
    ],
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);
Object.assign(data.find(r=>r.id==="skobes-group"),{
  "scope": "Skobes Support AB · group",
  "sources": [
    {
      "label": "Skobes · current parent name and retail operations",
      "url": "https://www.skobes.se/om-skobes/"
    },
    {
      "label": "Skobes · merger and parent name change",
      "url": "https://www.skobes.se/om-skobes/historia/"
    },
    {
      "label": "Public accounts · size and parent, 2025",
      "url": "https://www.allabolag.se/foretag/skobes-bil-ab/tran%C3%A5s/detaljhandel/2K1H0ZCI63ILU"
    }
  ]
});
Object.assign(data.find(r=>r.id==="veho-group"),{
  "scope": "Veho Group Oy Ab · group",
  "sources": [
    {
      "label": "Veho Bil · retail operations",
      "url": "https://www.vehobil.se/om-veho-bil/"
    },
    {
      "label": "Public accounts · 2025 size",
      "url": "https://www.allabolag.se/foretag/veho-bil-sverige-ab/segeltorp/bilar/2K2KQV6I5YCZW"
    },
    {
      "label": "Public company records · group ownership",
      "url": "https://www.hitta.se/f%C3%B6retagsinformation/veho%2Bbil%20sverige%20ab/5567215362"
    }
  ]
});
Object.assign(data.find(r=>r.id==="global-auto-holdings"),{
  "sources": [
    {
      "label": "Wismo Group · ownership and Swedish retail network",
      "url": "https://wismogroup.com/en/home/"
    },
    {
      "label": "J BIL · group ownership",
      "url": "https://www.jbil.se/gdpr/"
    },
    {
      "label": "Wismo Group annual statement 2024",
      "url": "https://wismogroup.com/wp-content/uploads/2025/07/Annual-statement-Wismo-group-2024-eng.pdf"
    }
  ]
});
Object.assign(data.find(r=>r.id==="forenade-bil-gruppen"),{
  "scope": "Förenade Bil · Swedish automotive operations; group boundary under review",
  "note": [
    "Förenade Bil Aktiebolaget i Malmö omsatte 1 737,2 miljoner kronor och hade 160 anställda 2025. Moderbolaget är GIPEJO Förvaltnings AB enligt offentliga bolagsuppgifter. Fullständig koncernavgränsning och ersättningsgranskning återstår.",
    "Förenade Bil Aktiebolaget i Malmö reported SEK 1,737.2 million turnover and 160 employees in 2025. Public company records name GIPEJO Förvaltnings AB as its parent. Full group boundary and remuneration review remain pending."
  ]
});

// Coverage-only additions; no remuneration figures.
data.push(...[
  {
    "name": "ICA Maxi Grafiska vägen",
    "id": "ica-maxi-grafiska-vagen",
    "cat": "food",
    "scope": "CHPH Livs AB · retail group",
    "alias": "Grafiska Vägen Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Detaljhandel genom Grafiska Vägen Livs AB. Offentliga bolagsuppgifter bekräftar storlekskrav och koncerntillhörighet. Ersättningsgranskning återstår.",
      "Retail operations through Grafiska Vägen Livs AB. Public company records support size eligibility and group ownership. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company records · retail, size and ownership",
        "url": "https://www.allabolag.se/foretag/grafiska-v%C3%A4gen-livs-aktiebolag/g%C3%B6teborg/livsmedel/2JZVUMBI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Maxi Hälla",
    "id": "ica-maxi-halla",
    "cat": "food",
    "scope": "Morviken Förvaltning AB · retail group",
    "alias": "Hälla Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Detaljhandel genom Hälla Stormarknad AB. Offentliga bolagsuppgifter bekräftar storlekskrav och koncerntillhörighet. Ersättningsgranskning återstår.",
      "Retail operations through Hälla Stormarknad AB. Public company records support size eligibility and group ownership. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company records · retail, size and ownership",
        "url": "https://www.allabolag.se/foretag/h%C3%A4lla-stormarknad-aktiebolag/v%C3%A4ster%C3%A5s/livsmedel/2K1UXFQI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Maxi Högsbo",
    "id": "ica-maxi-hogsbo",
    "cat": "food",
    "scope": "Högsbo Matmarknad AB · retail group",
    "alias": "Högsbo Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Detaljhandel genom Högsbo Stormarknad AB. Offentliga bolagsuppgifter bekräftar storlekskrav och koncerntillhörighet. Ersättningsgranskning återstår.",
      "Retail operations through Högsbo Stormarknad AB. Public company records support size eligibility and group ownership. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company records · retail, size and ownership",
        "url": "https://www.allabolag.se/foretag/h%C3%B6gsbo-stormarknad-ab/v%C3%A4stra-fr%C3%B6lunda/livsmedel/2K2D3V8I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Maxi Jönköping",
    "id": "ica-maxi-jonkoping",
    "cat": "food",
    "scope": "Enebro Sverige AB · retail group",
    "alias": "Jönköpings Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Detaljhandel genom Jönköpings Stormarknad AB. Offentliga bolagsuppgifter bekräftar storlekskrav och koncerntillhörighet. Ersättningsgranskning återstår.",
      "Retail operations through Jönköpings Stormarknad AB. Public company records support size eligibility and group ownership. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company records · retail, size and ownership",
        "url": "https://www.allabolag.se/foretag/j%C3%B6nk%C3%B6pings-stormarknad-ab/j%C3%B6nk%C3%B6ping/livsmedel/2K1XKT4I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Maxi Häggvik",
    "id": "ica-maxi-haggvik",
    "cat": "food",
    "scope": "Angel Fall AB · retail group",
    "alias": "Storbutiken i Häggvik AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Detaljhandel genom Storbutiken i Häggvik AB. Offentliga bolagsuppgifter bekräftar storlekskrav och koncerntillhörighet. Ersättningsgranskning återstår.",
      "Retail operations through Storbutiken i Häggvik AB. Public company records support size eligibility and group ownership. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company records · retail, size and ownership",
        "url": "https://www.allabolag.se/foretag/storbutiken-i-h%C3%A4ggvik-ab/sollentuna/livsmedel/2K2BQ5OI5YFWD"
      },
      {
        "label": "Public company records · parent",
        "url": "https://www.ratsit.se/5566794540-Storbutiken_i_Haggvik_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Söderbyleden Stormarknad",
    "id": "soderbyleden-stormarknad",
    "cat": "food",
    "scope": "GA Förvaltning i Söderby AB · retail group",
    "alias": "Söderbyleden Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Detaljhandel genom Söderbyleden Stormarknad AB. Offentliga bolagsuppgifter bekräftar storlekskrav och koncerntillhörighet. Ersättningsgranskning återstår.",
      "Retail operations through Söderbyleden Stormarknad AB. Public company records support size eligibility and group ownership. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company records · retail, size and ownership",
        "url": "https://www.allabolag.se/foretag/s%C3%B6derbyleden-stormarknad-ab/s%C3%B6derby/livsmedel-tillverkning/2JYV6SXI63IIO"
      },
      {
        "label": "Public company records · parent",
        "url": "https://www.ratsit.se/5560984113-Soderbyleden_Stormarknad_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Tornby Stormarknad",
    "id": "tornby-stormarknad",
    "cat": "food",
    "scope": "Lundvalls Livs AB · retail group",
    "alias": "Tornby Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Detaljhandel genom Tornby Stormarknad AB. Offentliga bolagsuppgifter bekräftar storlekskrav och koncerntillhörighet. Ersättningsgranskning återstår.",
      "Retail operations through Tornby Stormarknad AB. Public company records support size eligibility and group ownership. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company records · retail, size and ownership",
        "url": "https://www.allabolag.se/foretag/tornby-stormarknad-ab/link%C3%B6ping/livsmedel/2K1VZ3ZI5YFWD"
      },
      {
        "label": "Public company records · parent",
        "url": "https://www.ratsit.se/5566059647-Tornby_Stormarknad_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Alingsås Stormarknad",
    "id": "alingsas-stormarknad",
    "cat": "food",
    "scope": "Nolgården Förvaltning AB · retail group",
    "alias": "Alingsås Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Detaljhandel genom Alingsås Stormarknad AB. Offentliga bolagsuppgifter bekräftar storlekskrav och koncerntillhörighet. Ersättningsgranskning återstår.",
      "Retail operations through Alingsås Stormarknad AB. Public company records support size eligibility and group ownership. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company records · retail, size and ownership",
        "url": "https://www.allabolag.se/foretag/alings%C3%A5s-stormarknad-ab/alings%C3%A5s/livsmedel/2K3R1E7I5YFWD"
      },
      {
        "label": "Public company records · parent",
        "url": "https://www.ratsit.se/5569188559-Alingsas_Stormarknad_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Borås Stormarknad",
    "id": "boras-stormarknad",
    "cat": "food",
    "scope": "Borås Livs AB · retail group",
    "alias": "Borås Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Detaljhandel genom Borås Stormarknad AB. Offentliga bolagsuppgifter bekräftar storlekskrav och koncerntillhörighet. Ersättningsgranskning återstår.",
      "Retail operations through Borås Stormarknad AB. Public company records support size eligibility and group ownership. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company records · retail, size and ownership",
        "url": "https://www.allabolag.se/foretag/bor%C3%A5s-stormarknad-ab/bor%C3%A5s/livsmedel/2K2MGIHI5YFWD"
      },
      {
        "label": "Public company records · parent",
        "url": "https://www.ratsit.se/5567295257-Boras_Stormarknad_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Chroma Livs",
    "id": "chroma-livs",
    "cat": "food",
    "scope": "Valernico AB · retail group",
    "alias": "Chroma Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Detaljhandel genom Chroma Livs AB. Offentliga bolagsuppgifter bekräftar storlekskrav och koncerntillhörighet. Ersättningsgranskning återstår.",
      "Retail operations through Chroma Livs AB. Public company records support size eligibility and group ownership. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company records · retail, size and ownership",
        "url": "https://www.allabolag.se/foretag/chroma-livs-ab/%C3%B6rebro/livsmedel/2K1SGSEI5YFWD"
      },
      {
        "label": "Public company records · parent",
        "url": "https://www.ratsit.se/5565895934-Chroma_Livs_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "City Sparköp",
    "id": "city-sparkop",
    "cat": "food",
    "scope": "Knapen AB · retail group",
    "alias": "City Sparköp Knalleland AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Detaljhandel genom City Sparköp Knalleland AB. Offentliga bolagsuppgifter bekräftar storlekskrav och koncerntillhörighet. Ersättningsgranskning återstår.",
      "Retail operations through City Sparköp Knalleland AB. Public company records support size eligibility and group ownership. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company records · retail, size and ownership",
        "url": "https://www.allabolag.se/foretag/city-spark%C3%B6p-knalleland-ab/bor%C3%A5s/livsmedel/2JZ2K5XI5YFWD"
      },
      {
        "label": "Public company records · parent",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/city%2Bspark%C3%B6p%2Bknalleland%2Bab/5561328021"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Carlssons Livs i Helsingborg",
    "id": "carlssons-livs-helsingborg",
    "cat": "food",
    "scope": "J & C Holding AB · retail group",
    "alias": "Carlssons Livs i Helsingborg AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Detaljhandel genom Carlssons Livs i Helsingborg AB. Offentliga bolagsuppgifter bekräftar storlekskrav och koncerntillhörighet. Ersättningsgranskning återstår.",
      "Retail operations through Carlssons Livs i Helsingborg AB. Public company records support size eligibility and group ownership. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company records · retail, size and ownership",
        "url": "https://www.allabolag.se/foretag/carlssons-livs-i-helsingborg-ab/helsingborg/livsmedel/2K3P67ZI5YFWD"
      },
      {
        "label": "Public company records · parent",
        "url": "https://www.ratsit.se/5569101503-Carlssons_Livs_i_Helsingborg_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Coverage-only additions (2026-12-19); no remuneration figures.
data.push(...[
  {
    "name": "Hufvudstaden",
    "id": "hufvudstaden",
    "cat": "fashion",
    "scope": "Hufvudstaden AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "NK Retail AB: 306 anställda 2025. Ersättningsgranskning återstår.",
      "NK Retail AB: 306 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Retail activity and ownership",
        "url": "https://hufvudstaden.se/om-oss/vara-affarsomraden/"
      },
      {
        "label": "Public size and group evidence",
        "url": "https://www.allabolag.se/foretag/nk-retail-ab/stockholm/kl%C3%A4der-skor/2KHQMO7I63II2"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "NK Retail",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "NK Retail"
        ],
        "url": "https://hufvudstaden.se/om-oss/vara-affarsomraden/"
      }
    ]
  },
  {
    "name": "WS WeSports Group",
    "id": "ws-wesports-group",
    "cat": "sport",
    "scope": "WS WeSports Group AB (publ) · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Spobik hade 108 anställda 2024. Avtal om förvärv av HSNG har offentliggjorts; tillträde ej bekräftat. Ersättningsgranskning återstår.",
      "Spobik had 108 employees in 2024. An agreement to acquire HSNG has been announced; closing not confirmed. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Retail activity and ownership",
        "url": "https://careers.spobik.se/pages/valkommen-till-spobik-ab"
      },
      {
        "label": "Public size and group evidence",
        "url": "https://www.allabolag.se/foretag/spobik-ab/j%C3%B6nk%C3%B6ping/detaljhandel/2KH2GPLI63ILU"
      },
      {
        "label": "HSNG proposed acquisition, 27 November 2026",
        "url": "https://view.news.eu.nasdaq.com/view?id=b0c6790ac9fabf7867c37f5367723ee6c&lang=en&src=listed"
      },
      {
        "label": "Spobik retail destinations",
        "url": "https://www.mfn.se/a/ws-we-sports-group/wesports-group-rekordomsattning-for-nordens-storsta-cykelspecialist-det-egna-varumarket-made-okade-med-159-procent.iframe"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Spobik · Bikester · Cykelkraft",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Spobik"
        ],
        "url": "https://careers.spobik.se/pages/valkommen-till-spobik-ab"
      }
    ]
  },
  {
    "name": "Pet Pawr Group",
    "id": "pet-pawr-group",
    "cat": "other",
    "scope": "Pet Pawr Group AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Koncern med fysiska zoobutiker och e-handel; rörelsebolaget har över 50 anställda. Ersättningsgranskning återstår.",
      "Pet retail group with physical shops and online sales; operating company has more than 50 employees. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Retail activity and ownership",
        "url": "https://zoo.attract.reachmee.com/"
      },
      {
        "label": "Public size and group evidence",
        "url": "https://www.ratsit.se/5563763332-Pet_Pawr_Group_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "ZOO.se · Tinybuddy · Pritax · PetXL · Dyrekassen",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "ZOO.se",
          "Tinybuddy",
          "Pritax",
          "PetXL",
          "Dyrekassen"
        ],
        "url": "https://zoo.attract.reachmee.com/"
      }
    ]
  },
  {
    "name": "Swedemount",
    "id": "swedemount",
    "cat": "sport",
    "scope": "Swedemount Holding AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Swedemount Sportswear & Fashion AB hade 208 anställda 2025. Ersättningsgranskning återstår.",
      "Swedemount Sportswear & Fashion AB had 208 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Retail activity and ownership",
        "url": "https://sportshopen.varbi.com/se/what%3Ajob/jobID%3A996245/iframeEmbedded%3A0/where%3A4"
      },
      {
        "label": "Public size and group evidence",
        "url": "https://www.allabolag.se/foretag/swedemount-sportswear-fashion-ab/grebbestad/sport/2K0VTBDI5YHR6"
      },
      {
        "label": "Group parent",
        "url": "https://www.ratsit.se/5568830813-Swedemount_Holding_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Sportshopen · Bazar",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Sportshopen",
          "Bazar"
        ],
        "url": "https://sportshopen.varbi.com/se/what%3Ajob/jobID%3A996245/iframeEmbedded%3A0/where%3A4"
      }
    ]
  },
  {
    "name": "KGK Holding",
    "id": "kgk-holding",
    "cat": "auto",
    "scope": "KGK Holding AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Autoexperten Detaljist i Sverige AB hade 246 anställda 2025. Fristående verkstäder kan vara egna arbetsgivare. Ersättningsgranskning återstår.",
      "Autoexperten Detaljist i Sverige AB had 246 employees in 2025. Independent workshops may be separate employers. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Retail activity and ownership",
        "url": "https://www.autoexperten.se/om-autoexperten/autoexperten-butik/"
      },
      {
        "label": "Public size and group evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/autoexperten%2Bdetaljist%20i%20sverige%20ab/5560788522"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Autoexperten",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Autoexperten"
        ],
        "url": "https://www.autoexperten.se/om-autoexperten/autoexperten-butik/"
      }
    ]
  },
  {
    "name": "Whiteaway Group",
    "id": "whiteaway-group",
    "cat": "home",
    "scope": "Whiteaway Group A/S · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Koncernen uppger över 370 medarbetare och bedriver konsumenthandel i Sverige. Ersättningsgranskning återstår.",
      "The group states it has over 370 employees and operates consumer retail in Sweden. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Retail activity and ownership",
        "url": "https://whiteawaygroup.com/about/"
      },
      {
        "label": "Public size and group evidence",
        "url": "https://whiteawaygroup.com/about/story-of-whiteaway-group/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Tretti · Skousen · Whiteaway",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Tretti",
          "Skousen",
          "Whiteaway"
        ],
        "url": "https://whiteawaygroup.com/about/"
      }
    ]
  },
  {
    "name": "Ahlsell Group",
    "id": "ahlsell-group",
    "cat": "home",
    "scope": "Ahlsell Group · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Kvalificerar genom helägda Proffsmagasinet som säljer till privatkunder och hade 68 anställda 2025. Ahlsells ordinarie butiker är företagsinriktade. Ersättningsgranskning återstår.",
      "Qualifies through wholly owned Proffsmagasinet, which sells to consumers and had 68 employees in 2025. Ahlsell's ordinary stores serve business customers. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Retail activity and ownership",
        "url": "https://news.cision.com/se/proffsmagasinet/om"
      },
      {
        "label": "Public size and group evidence",
        "url": "https://www.allabolag.se/foretag/proffsmagasinet-svenska-ab/stockholm/j%C3%A4rnvaror/2K2M7PTI5YEU5"
      },
      {
        "label": "Consumer purchase terms",
        "url": "https://www.proffsmagasinet.se/kop-och-leveransvillkor"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Proffsmagasinet",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Proffsmagasinet"
        ],
        "url": "https://news.cision.com/se/proffsmagasinet/om"
      }
    ]
  },
  {
    "name": "ICA Maxi Råå",
    "id": "ica-maxi-raa",
    "cat": "food",
    "scope": "Jagolix AB · Helsingborgs Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Fristående ICA-handlare; rörelsebolaget har 157 anställda. Ersättningsgranskning återstår.",
      "Independent ICA retailer; operating company has 157 employees. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Retail activity and ownership",
        "url": "https://tillstandsenheten.helsingborg.se/ol2webbforms/Shops/Show/529"
      },
      {
        "label": "Public size and group evidence",
        "url": "https://www.allabolag.se/foretag/helsingborgs-stormarknad-ab/helsingborg/livsmedel/2K2M4BNI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "ICA Maxi Råå",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "ICA Maxi Råå"
        ],
        "url": "https://tillstandsenheten.helsingborg.se/ol2webbforms/Shops/Show/529"
      }
    ]
  },
  {
    "name": "Kungälvs Livs",
    "id": "kungalvs-livs",
    "cat": "food",
    "scope": "Klingson Livs AB · Kungälvs Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Fristående livsmedelshandlare; 118 anställda 2025. Ersättningsgranskning återstår.",
      "Independent grocery retailer; 118 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Retail activity and ownership",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/kung%C3%A4lvs%2Blivs%20aktiebolag/5561976365"
      },
      {
        "label": "Public size and group evidence",
        "url": "https://www.allabolag.se/foretag/kung%C3%A4lvs-livs-aktiebolag/kung%C3%A4lv/livsmedel/2JZGGFHI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Maxi Nacka",
    "id": "ica-maxi-nacka",
    "cat": "food",
    "scope": "Mevak Invest AB · Nacka Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Fristående ICA-handlare; 159 anställda enligt bolagsuppgifter. Ersättningsgranskning återstår.",
      "Independent ICA retailer; 159 employees according to public company records. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Retail activity and ownership",
        "url": "https://maxinackacatering.se/pages/kopvillkor"
      },
      {
        "label": "Public size and group evidence",
        "url": "https://www.allabolag.se/foretag/nacka-stormarknad-ab/nacka/livsmedel/2K1WEH5I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "ICA Maxi Nacka",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "ICA Maxi Nacka"
        ],
        "url": "https://maxinackacatering.se/pages/kopvillkor"
      }
    ]
  },
  {
    "name": "Sparköp i Lerum",
    "id": "sparkop-i-lerum",
    "cat": "food",
    "scope": "Promittens AB · Rosica Livs AB · Sparköp i Lerum AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Fristående livsmedelshandlare; 124 anställda 2025. Ersättningsgranskning återstår.",
      "Independent grocery retailer; 124 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Retail activity and ownership",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/spark%C3%B6p%2Bi%20lerum%20ab/5561832279"
      },
      {
        "label": "Public size and group evidence",
        "url": "https://www.allabolag.se/foretag/spark%C3%B6p-i-lerum-ab/lerum/livsmedel/2JZDD93I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Maxi Barkarby",
    "id": "ica-maxi-barkarby",
    "cat": "food",
    "scope": "Hagnesta Hill AB · Storbutiken i Barkarby AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Fristående ICA-handlare; 135 anställda enligt bolagsuppgifter. Ersättningsgranskning återstår.",
      "Independent ICA retailer; 135 employees according to public company records. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Retail activity and ownership",
        "url": "https://www.ratsit.se/5568994049-Storbutiken_i_Barkarby_AB"
      },
      {
        "label": "Public size and group evidence",
        "url": "https://www.allabolag.se/foretag/storbutiken-i-barkarby-ab/j%C3%A4rf%C3%A4lla/detaljhandel/2K3MVB5I63ILU"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "ICA Maxi Barkarby",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "ICA Maxi Barkarby"
        ],
        "url": "https://www.ratsit.se/5568994049-Storbutiken_i_Barkarby_AB"
      }
    ]
  },
  {
    "name": "Stormarknaden i Jämtland",
    "id": "stormarknaden-i-jamtland",
    "cat": "food",
    "scope": "Bangårdsgatans Lågpris i Östersund AB · Stormarknaden i Jämtland AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Fristående ICA-handlare; 113 anställda 2025. Ersättningsgranskning återstår.",
      "Independent ICA retailer; 113 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Retail activity and ownership",
        "url": "https://www.ratsit.se/5567633242-Stormarknaden_i_Jamtland_AB"
      },
      {
        "label": "Public size and group evidence",
        "url": "https://www.allabolag.se/foretag/stormarknaden-i-j%C3%A4mtland-ab/%C3%B6stersund/livsmedel/2K2TPAYI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

{const r=data.find(x=>x.name==="BHG Group"); if(!r)throw Error('Missing group'); r.alias=[r.alias,...["Golvpoolen","Home Furnishing Nordic"]].filter(Boolean).join(' · ');r.brandGroups=[...(r.brandGroups||[]),...[{"label":["Koncernens verksamheter (urval)","Group businesses (selection)"],"names":["Golvpoolen"],"url":"https://web3.golvpoolen.se/om-golvpoolen/integritetspolicy/"},{"label":["Koncernens verksamheter (urval)","Group businesses (selection)"],"names":["Home Furnishing Nordic"],"url":"https://homefurnishingnordic.teamtailor.com/pages/om-hfn"}]];}

{const r=data.find(x=>x.name==="EssilorLuxottica"); if(!r)throw Error('Missing group'); r.alias=[r.alias,...["Lensway"]].filter(Boolean).join(' · ');r.brandGroups=[...(r.brandGroups||[]),...[{"label":["Koncernens verksamheter (urval)","Group businesses (selection)"],"names":["Lensway"],"url":"https://www.lensway.se/about"}]];}

{const r=data.find(x=>x.name==="Møller Mobility Group"); if(!r)throw Error('Missing group'); r.alias=[r.alias,...["Möller Sportbilar"]].filter(Boolean).join(' · ');r.brandGroups=[...(r.brandGroups||[]),...[{"label":["Koncernens verksamheter (urval)","Group businesses (selection)"],"names":["Möller Sportbilar"],"url":"https://mollersportbilar.se/om-oss/"}]];}

// Broaden the existing grey Gottebiten profile to its parent; retain stable id.
Object.assign(data.find(r=>r.id==='gottebiten'),{
  "name": "Orvelin Group",
  "scope": "Orvelin Group Holding AB · group",
  "year": "—",
  "alias": "Gottebiten · Godisfabriken · SBG · Hypermat · Bodypower · Sportkost",
  "note": [
    "Gottebiten och Hypermat ingår i Orvelin Group. Hypermat förvärvades helt 2024 och hade cirka 150 anställda enligt koncernen. Ingen koncernkvot verifierad.",
    "Gottebiten and Hypermat belong to Orvelin Group. Hypermat was fully acquired in 2024 and had around 150 employees according to the group. No group remuneration ratio verified."
  ],
  "sources": [
    {
      "label": "Group operations",
      "url": "https://orvelin.se/en"
    },
    {
      "label": "Hypermat acquisition and size",
      "url": "https://orvelin.se/en/news/article"
    },
    {
      "label": "Gottebiten ownership",
      "url": "https://orvelin.se/en/businesses/gottebiten-en-gros-ab"
    }
  ],
  "brandGroups": [
    {
      "label": [
        "Koncernens verksamheter (urval)",
        "Group businesses (selection)"
      ],
      "names": [
        "Gottebiten",
        "Godisfabriken",
        "SBG",
        "Hypermat",
        "Bodypower",
        "Sportkost"
      ],
      "url": "https://orvelin.se/en"
    }
  ]
});

// Coverage-only additions — 2026-12-19.
data.push(...[
  {
    "name": "Björkmans Bil",
    "id": "bjorkmans-bil",
    "cat": "auto",
    "scope": "Carl Björkman AB · Bertil Björkman Bil AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget hade 226 anställda enligt bolagsuppgifter (2025). Ersättningsgranskning återstår.",
      "The operating company had 226 employees according to public company records (2025). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.allabolag.se/foretag/bertil-bj%C3%B6rkman-bil-ab/v%C3%A4ster%C3%A5s/bilar/2K08NO6I5YCZW"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://www.bjorkmansbil.se/om-oss/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Björkmans Bil",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Björkmans Bil"
        ],
        "url": "https://www.bjorkmansbil.se/om-oss/"
      }
    ]
  },
  {
    "name": "Nybergs Bil",
    "id": "nybergs-bil",
    "cat": "auto",
    "scope": "Mats Nyberg Projekt AB · Nybergs Bil AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget hade 144 anställda enligt bolagsuppgifter (2025). Ersättningsgranskning återstår.",
      "The operating company had 144 employees according to public company records (2025). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.allabolag.se/foretag/nybergs-bil-ab/j%C3%B6nk%C3%B6ping/bilar/2JYM2WQI5YCZW"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://nybergsbil.se/om-oss"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Nybergs Bil",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Nybergs Bil"
        ],
        "url": "https://nybergsbil.se/om-oss"
      }
    ]
  },
  {
    "name": "Askling Bil",
    "id": "askling-bil",
    "cat": "auto",
    "scope": "Askling Holding AB · Askling Bil AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Omsättning i redovisad verksamhet 1161,6 miljoner kronor (2025). Ersättningsgranskning återstår.",
      "Revenue in the reported business was SEK 1161.6 million (2025). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/askling%2Bbil%2Bab/5564982311"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Aftén Group",
    "id": "aften-group",
    "cat": "auto",
    "scope": "Aftén Group AB · Aftén Mobility AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget hade 88 anställda enligt bolagsuppgifter (2025). Ersättningsgranskning återstår.",
      "The operating company had 88 employees according to public company records (2025). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.allabolag.se/foretag/aft%C3%A9n-bilcenter-ab/%C3%A5kersberga/bilar/2KH4NBKI5YCZW"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://www.ratsit.se/5591902357-Aften_Mobility_AB"
      },
      {
        "label": "Aftén Bil size and common ownership",
        "url": "https://www.allabolag.se/foretag/aft%C3%A9n-bil-ab/%C3%A5kersberga/bilar/2K2QH2OI5YCZW"
      },
      {
        "label": "Aftén Bilcentrum ownership",
        "url": "https://www.ratsit.se/5560301268-Aften_Bilcentrum_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Aftén Bil · Aftén Bilcenter · Aftén Bilcentrum · Aftén Bil Outlet",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Aftén Bil",
          "Aftén Bilcenter",
          "Aftén Bilcentrum",
          "Aftén Bil Outlet"
        ],
        "url": "https://www.ratsit.se/5591902357-Aften_Mobility_AB"
      }
    ]
  },
  {
    "name": "Bendt Bil",
    "id": "bendt-bil",
    "cat": "auto",
    "scope": "BEJ i Halmstad AB · Bendt Bil AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget hade 100 anställda enligt bolagsuppgifter (2025). Ersättningsgranskning återstår.",
      "The operating company had 100 employees according to public company records (2025). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.allabolag.se/foretag/bendt-bil-ab/halmstad/bilar/2JZ1N9FI5YCZW"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Liljedahl Group",
    "id": "liljedahl-group",
    "cat": "auto",
    "scope": "Liljedahl Group AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Omsättning i redovisad verksamhet 3800 miljoner kronor (2025). Ersättningsgranskning återstår.",
      "Revenue in the reported business was SEK 3800 million (2025). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://finnvedensbil.se/om-oss/"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://liljedahlgroup.se/innehav/tage-rejmes-bil-o-finnvedens-bil"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Finnvedens Bil · Tage Rejmes Bil",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Finnvedens Bil",
          "Tage Rejmes Bil"
        ],
        "url": "https://liljedahlgroup.se/innehav/tage-rejmes-bil-o-finnvedens-bil"
      }
    ]
  },
  {
    "name": "Engströms Bil",
    "id": "engstroms-bil",
    "cat": "auto",
    "scope": "Bil AB Josef Engström · Engströms Bil AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget hade 220 anställda enligt bolagsuppgifter (2025). Ersättningsgranskning återstår.",
      "The operating company had 220 employees according to public company records (2025). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.allabolag.se/foretag/engstr%C3%B6ms-bil-ab/v%C3%A4stervik/bilar/2JYQEISI5YCZW"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Norrlands Bil",
    "id": "norrlands-bil",
    "cat": "auto",
    "scope": "HAX Förvaltning AB · Skellefteå Bil Holding AB · Norrlands Bil Sverige AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget hade 253 anställda enligt bolagsuppgifter (2025). Ersättningsgranskning återstår.",
      "The operating company had 253 employees according to public company records (2025). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.allabolag.se/foretag/norrlands-bil-sverige-ab/skellefte%C3%A5/detaljhandel/2JYXXC7I63ILU"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/norrlands%2Bbil%20sverige%20ab/5561111815"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Norrlands Bil",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Norrlands Bil"
        ],
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/norrlands%2Bbil%20sverige%20ab/5561111815"
      }
    ]
  },
  {
    "name": "ICA Maxi Flygstaden",
    "id": "ica-maxi-flygstaden",
    "cat": "food",
    "scope": "HaSö Butiks AB · Söndrum Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget hade 129 anställda enligt bolagsuppgifter (2025). Ersättningsgranskning återstår.",
      "The operating company had 129 employees according to public company records (2025). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.allabolag.se/foretag/s%C3%B6ndrum-stormarknad-ab/halmstad/livsmedel/2K29TXEI5YFWD"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://www.largestcompanies.se/foretag/Sondrum-Stormarknad-AB-224000"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "ICA Maxi Flygstaden",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "ICA Maxi Flygstaden"
        ],
        "url": "https://www.largestcompanies.se/foretag/Sondrum-Stormarknad-AB-224000"
      }
    ]
  },
  {
    "name": "ICA Kvantum Flygfyren",
    "id": "ica-kvantum-flygfyren",
    "cat": "food",
    "scope": "Sycava AB · Varuhuset Flygfyren AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget hade 126 anställda enligt bolagsuppgifter (2025). Ersättningsgranskning återstår.",
      "The operating company had 126 employees according to public company records (2025). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.allabolag.se/foretag/varuhuset-flygfyren-aktiebolag/norrt%C3%A4lje/detaljhandel/2K1GLRVI63ILU"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://srmh.taby.se/OL2Webbforms/Shops/Show/98"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "ICA Kvantum Flygfyren",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "ICA Kvantum Flygfyren"
        ],
        "url": "https://srmh.taby.se/OL2Webbforms/Shops/Show/98"
      }
    ]
  },
  {
    "name": "ICA Kvantum BEA",
    "id": "ica-kvantum-bea",
    "cat": "food",
    "scope": "Arne, Lennart & Inger Andersson Invest AB · Bea Livsmedel AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Omsättning i redovisad verksamhet 497,9 miljoner kronor (2025). Ersättningsgranskning återstår.",
      "Revenue in the reported business was SEK 497.9 million (2025). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.allabolag.se/foretag/bea-livsmedel-aktiebolag/enskede/butikshandel/2JYLOACI63ILL"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://www.lakemedelsverket.se/sv/handel-med-lakemedel/foretag-som-saljer-lakemedel-via-e-handel/sok-foretag-med-e-handel/e-handlare/z00353/bea-livsmedel-aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "ICA Kvantum BEA Livsmedel",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "ICA Kvantum BEA Livsmedel"
        ],
        "url": "https://www.lakemedelsverket.se/sv/handel-med-lakemedel/foretag-som-saljer-lakemedel-via-e-handel/sok-foretag-med-e-handel/e-handlare/z00353/bea-livsmedel-aktiebolag"
      }
    ]
  },
  {
    "name": "Biltrean",
    "id": "biltrean",
    "cat": "auto",
    "scope": "Bil Trean i Uppsala AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Omsättning i redovisad verksamhet 850 miljoner kronor (2025). Ersättningsgranskning återstår.",
      "Revenue in the reported business was SEK 850 million (2025). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.allabolag.se/foretag/bil-trean-i-uppsala-aktiebolag/uppsala/bilar/2JZBHJ8I5YCZW"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://www.biltrean.se/bolagsinformation"
      },
      {
        "label": "Group structure",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/bil%2Btrean%20i%20uppsala%20aktiebolag/5561744516"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Biltrean",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Biltrean"
        ],
        "url": "https://www.biltrean.se/bolagsinformation"
      }
    ]
  },
  {
    "name": "Bildeve",
    "id": "bildeve",
    "cat": "auto",
    "scope": "Sundsporten AB · Bildeve AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Omsättning i redovisad verksamhet 926,1 miljoner kronor (2024). Ersättningsgranskning återstår.",
      "Revenue in the reported business was SEK 926.1 million (2024). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.allabolag.se/foretag/bildeve-aktiebolag/helsingborg/bilar/2JYS297I5YCZW"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://www.bildeve.se/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Bildeve",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Bildeve"
        ],
        "url": "https://www.bildeve.se/"
      }
    ]
  },
  {
    "name": "ICA Maxi Visby",
    "id": "ica-maxi-visby",
    "cat": "food",
    "scope": "Brukets Livs AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget hade 79 anställda enligt bolagsuppgifter (2025). Ersättningsgranskning återstår.",
      "The operating company had 79 employees according to public company records (2025). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.allabolag.se/foretag/brukets-livs-aktiebolag/visby/livsmedel/2K1DVP2I5YFWD"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://maxivisbycatering.se/pages/kopvillkor"
      },
      {
        "label": "Independent ownership",
        "url": "https://www.ratsit.se/5565215414-Brukets_Livs_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "ICA Maxi Visby",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "ICA Maxi Visby"
        ],
        "url": "https://maxivisbycatering.se/pages/kopvillkor"
      }
    ]
  },
  {
    "name": "Bilkompaniet Dalarna",
    "id": "bilkompaniet-dalarna",
    "cat": "auto",
    "scope": "Finnbäcken Invest AB · Bilkompaniet Dalarna AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget hade 125 anställda enligt bolagsuppgifter (2025). Ersättningsgranskning återstår.",
      "The operating company had 125 employees according to public company records (2025). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.allabolag.se/foretag/bilkompaniet-dalarna-ab/mora/bilar/2JYIQWYI5YCZW"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://bilkompaniet.se/bilforsaljning/bilkompaniet-dalarna-ab/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Bilkompaniet Dalarna",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Bilkompaniet Dalarna"
        ],
        "url": "https://bilkompaniet.se/bilforsaljning/bilkompaniet-dalarna-ab/"
      }
    ]
  },
  {
    "name": "ICA Maxi Motala",
    "id": "ica-maxi-motala",
    "cat": "food",
    "scope": "UPB Invest AB · Borgs Specerier AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget hade 74 anställda enligt bolagsuppgifter (2025). Ersättningsgranskning återstår.",
      "The operating company had 74 employees according to public company records (2025). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.allabolag.se/foretag/borgs-specerier-ab/motala/butikshandel/2KHT106I63ILL"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://www.ica.se/butiker/maxi/motala/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "ICA Maxi Motala",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "ICA Maxi Motala"
        ],
        "url": "https://www.ica.se/butiker/maxi/motala/"
      }
    ]
  },
  {
    "name": "ICA Maxi Borlänge",
    "id": "ica-maxi-borlange",
    "cat": "food",
    "scope": "Dalarnas Stormarknads Invest AB · Dalarnas Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget hade 94 anställda enligt bolagsuppgifter (2025). Ersättningsgranskning återstår.",
      "The operating company had 94 employees according to public company records (2025). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.allabolag.se/foretag/dalarnas-stormarknad-ab/borl%C3%A4nge/livsmedel/2K2FIVQI5YFWD"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://se.linkedin.com/jobs/view/butiksmedarbetare-ica-maxi-borl%C3%A4nge-at-dalarnas-stormarknad-ab-4478640566"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "ICA Maxi Borlänge",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "ICA Maxi Borlänge"
        ],
        "url": "https://se.linkedin.com/jobs/view/butiksmedarbetare-ica-maxi-borl%C3%A4nge-at-dalarnas-stormarknad-ab-4478640566"
      }
    ]
  },
  {
    "name": "ICA Maxi Kungsbacka",
    "id": "ica-maxi-kungsbacka",
    "cat": "food",
    "scope": "Mullsjö Järn AB · Forsheda Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget hade 137 anställda enligt bolagsuppgifter (2026). Ersättningsgranskning återstår.",
      "The operating company had 137 employees according to public company records (2026). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.allabolag.se/foretag/forsheda-livs-aktiebolag/kungsbacka/livsmedel/2K0YU6BI5YFWD"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/forsheda%2Blivs%2Bab/5564513603"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "ICA Maxi Kungsbacka · ICA To Go Onsala",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "ICA Maxi Kungsbacka",
          "ICA To Go Onsala"
        ],
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/forsheda%2Blivs%2Bab/5564513603"
      }
    ]
  },
  {
    "name": "ICA Kvantum Hjertberg",
    "id": "ica-kvantum-hjertberg",
    "cat": "food",
    "scope": "FDA Retail AB · Framnäs Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget hade 77 anställda enligt bolagsuppgifter (2025). Ersättningsgranskning återstår.",
      "The operating company had 77 employees according to public company records (2025). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.allabolag.se/foretag/framn%C3%A4s-livs-ab/lidk%C3%B6ping/livsmedel/2JYR8SDI5YFWD"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/framn%C3%A4s%2Blivs%2Bab/5560800061"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "ICA Kvantum Hjertberg",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "ICA Kvantum Hjertberg"
        ],
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/framn%C3%A4s%2Blivs%2Bab/5560800061"
      }
    ]
  },
  {
    "name": "ICA Kvantum Gränby",
    "id": "ica-kvantum-granby",
    "cat": "food",
    "scope": "CERGAB AB · Gränby Storbutik Gunnar Carlson AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget hade 108 anställda enligt bolagsuppgifter (2025). Ersättningsgranskning återstår.",
      "The operating company had 108 employees according to public company records (2025). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.allabolag.se/foretag/gr%C3%A4nby-storbutik-gunnar-carlson-aktiebolag/uppsala/livsmedel/2JZYM7DI5YFWD"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://www.hitta.se/verksamhet/ica-kvantum-granby-cgvdjacmn"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "ICA Kvantum Gränby",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "ICA Kvantum Gränby"
        ],
        "url": "https://www.hitta.se/verksamhet/ica-kvantum-granby-cgvdjacmn"
      }
    ]
  },
  {
    "name": "Matsmart",
    "id": "matsmart",
    "cat": "food",
    "scope": "Matsmart in Scandinavia AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget hade 131 anställda enligt bolagsuppgifter (2025). Ersättningsgranskning återstår.",
      "The operating company had 131 employees according to public company records (2025). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.hitta.se/verksamhet/matsmart-in-scandinavia-ab-klsdapxj"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://people.matsmart.se/"
      },
      {
        "label": "Group structure",
        "url": "https://www.ratsit.se/5569016354-Matsmart_in_Scandinavia_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Matsmart · Motatos",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Matsmart",
          "Motatos"
        ],
        "url": "https://people.matsmart.se/"
      }
    ]
  }
]);

// Coverage-only additions — 2026-12-19.
data.push(...[
  {
    "name": "Framtidens Stormarknad",
    "id": "framtidens-stormarknad",
    "cat": "food",
    "scope": "Ramus Holding AB · Framtidens Stormarknad i Västerås AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har 117 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show 117 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.ratsit.se/5563658557-Framtidens_Stormarknad_i_Vasteras_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Maxi Gävle",
    "id": "ica-maxi-gavle",
    "cat": "food",
    "scope": "Johan Karlsson Livsmedel AB · JEMA Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har 85 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show 85 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/jema%2Blivs%2Bab/5591176010"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://www.lakemedelsverket.se/sv/handel-med-lakemedel/foretag-som-saljer-lakemedel-via-e-handel/sok-foretag-med-e-handel/e-handlare/z00300/jema-livs-ab"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "ICA Maxi Gävle",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "ICA Maxi Gävle"
        ],
        "url": "https://www.lakemedelsverket.se/sv/handel-med-lakemedel/foretag-som-saljer-lakemedel-via-e-handel/sok-foretag-med-e-handel/e-handlare/z00300/jema-livs-ab"
      }
    ]
  },
  {
    "name": "Ahlberg Bil",
    "id": "ahlberg-bil",
    "cat": "auto",
    "scope": "Autivex Gruppen AB · Johan Ahlberg Bil AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har 91 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show 91 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/johan%2Bahlberg%2Bbil%2Bab/5560575598"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://www.ahlbergbil.se/om-oss"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Ahlberg Bil",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Ahlberg Bil"
        ],
        "url": "https://www.ahlbergbil.se/om-oss"
      }
    ]
  },
  {
    "name": "KTB Stormarknad",
    "id": "ktb-stormarknad",
    "cat": "food",
    "scope": "TBJ Stormarknad AB · KTB Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har 113 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show 113 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.allabolag.se/foretag/ktb-stormarknad-ab/l%C3%B6ddek%C3%B6pinge/livsmedel/2KG8UVII5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Maxi Karlskrona",
    "id": "ica-maxi-karlskrona",
    "cat": "food",
    "scope": "Melins Livs AB · Karlskrona Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har 81 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show 81 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/karlskrona%2Bstormarknad%20ab/5591284491"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://www.lakemedelsverket.se/sv/handel-med-lakemedel/foretag-som-saljer-lakemedel-via-e-handel/sok-foretag-med-e-handel/e-handlare/z00303/karlskrona-stormarknad-ab"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "ICA Maxi Karlskrona",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "ICA Maxi Karlskrona"
        ],
        "url": "https://www.lakemedelsverket.se/sv/handel-med-lakemedel/foretag-som-saljer-lakemedel-via-e-handel/sok-foretag-med-e-handel/e-handlare/z00303/karlskrona-stormarknad-ab"
      }
    ]
  },
  {
    "name": "ICA Maxi Kristianstad",
    "id": "ica-maxi-kristianstad",
    "cat": "food",
    "scope": "Rosengren i Kristianstad AB · Kristianstad Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har 136 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show 136 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/kristianstad%2Bstormarknad%20ab/5564958949"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://www.ratsit.se/5564958949-Kristianstad_Stormarknad_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "ICA Maxi Kristianstad",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "ICA Maxi Kristianstad"
        ],
        "url": "https://www.ratsit.se/5564958949-Kristianstad_Stormarknad_AB"
      }
    ]
  },
  {
    "name": "Bilcentrumgruppen",
    "id": "bilcentrumgruppen",
    "cat": "auto",
    "scope": "Bilcentrumgruppen i Sverige AB · Kristianstads Bilcentrum AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har 109 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show 109 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.allabolag.se/foretag/kristianstads-bilcentrum-ab/kristianstad/detaljhandel/2JYP7A8I63ILU"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://www.allabolag.se/organisation/kristianstads-bilcentrum-ab/kristianstad/detaljhandel/2JYP7A8I63ILU"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Kristianstads Bilcentrum",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Kristianstads Bilcentrum"
        ],
        "url": "https://www.allabolag.se/organisation/kristianstads-bilcentrum-ab/kristianstad/detaljhandel/2JYP7A8I63ILU"
      }
    ]
  },
  {
    "name": "Kronhallen",
    "id": "kronhallen",
    "cat": "food",
    "scope": "Kronhallen Invest AB · Kronhallen Butik AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har 75 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show 75 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.allabolag.se/foretag/kronhallen-butik-ab/karlskoga/livsmedel/2K2XUBII5YFWD"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/kronhallen%2Bbutik%2Bab/5567826366"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Kronhallen Butik",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Kronhallen Butik"
        ],
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/kronhallen%2Bbutik%2Bab/5567826366"
      }
    ]
  },
  {
    "name": "ICA Maxi Vetlanda",
    "id": "ica-maxi-vetlanda",
    "cat": "food",
    "scope": "Klosterkungens Livs AB · LGC Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har 92 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show 92 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.allabolag.se/foretag/lgc-stormarknad-ab/vetlanda/livsmedel/2KH2L3II5YFWD"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://www.av.se/om-oss/diarium-och-allmanna-handlingar/bestall-handlingar/Company/?orgnr=5591562318"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "ICA Maxi Vetlanda",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "ICA Maxi Vetlanda"
        ],
        "url": "https://www.av.se/om-oss/diarium-och-allmanna-handlingar/bestall-handlingar/Company/?orgnr=5591562318"
      }
    ]
  },
  {
    "name": "Matbolaget i Eskilstuna",
    "id": "matbolaget-i-eskilstuna",
    "cat": "food",
    "scope": "Matbolaget i Eskilstuna AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Bolaget redovisade cirka 627,7 miljoner kronor i omsättning 2026 enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show approximately SEK 627.7 million revenue in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.bolagsfakta.se/5566321682-Matbolaget_i_Eskilstuna_AB"
      },
      {
        "label": "Group ownership",
        "url": "https://www.ratsit.se/5566321682-Matbolaget_i_Eskilstuna_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Motorcentralen",
    "id": "motorcentralen",
    "cat": "auto",
    "scope": "AB Live To Drive · Motorcentralen Förvaltning i Umeå AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har 119 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show 119 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.allabolag.se/foretag/motorcentralen-i-ume%C3%A5-aktiebolag/ume%C3%A5/bilar/2JYJO9DI5YCZW"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/motorcentralen%2Bi%2Bume%C3%A5%2Baktiebolag/5560446865"
      },
      {
        "label": "Retail operations",
        "url": "https://motorcentralen.se/om-oss/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Motorcentralen i Umeå",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Motorcentralen i Umeå"
        ],
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/motorcentralen%2Bi%2Bume%C3%A5%2Baktiebolag/5560446865"
      }
    ]
  },
  {
    "name": "ICA Kvantum Täby C",
    "id": "ica-kvantum-taby-c",
    "cat": "food",
    "scope": "Porsgården AB · Metroica AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har 173 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show 173 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/metroica%2Bab/5569175325"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://srmh.taby.se/OL2webbforms/Shops/Show/133"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "ICA Kvantum Täby C",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "ICA Kvantum Täby C"
        ],
        "url": "https://srmh.taby.se/OL2webbforms/Shops/Show/133"
      }
    ]
  },
  {
    "name": "Nya Stormarknaden i Kristinehamn",
    "id": "nya-stormarknaden-kristinehamn",
    "cat": "food",
    "scope": "REP i Kristinehamn AB · Nya Stormarknaden i Kristinehamn AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har 58 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show 58 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.allabolag.se/foretag/nya-stormarknaden-i-kristinehamn-ab/kristinehamn/livsmedel/2K3K50SI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Nyköping Stormarknad",
    "id": "nykoping-stormarknad",
    "cat": "food",
    "scope": "Storbutiken i Nyköping AB · Nyköping Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har 85 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show 85 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.allabolag.se/foretag/nyk%C3%B6ping-stormarknad-ab/nyk%C3%B6ping/livsmedel/2K2OXAEI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Rolf Ericson Bil",
    "id": "rolf-ericson-bil",
    "cat": "auto",
    "scope": "Rolf Ericson Bil i Falun AB · Rolf Ericson Bil Företagen",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har 178 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show 178 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.allabolag.se/foretag/rolf-ericson-bil-i-dalarna-ab/falun/detaljhandel/2K1U91LI63ILU"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://rebil.se/om-oss/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Rolf Ericson Bil i Dalarna",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Rolf Ericson Bil i Dalarna"
        ],
        "url": "https://rebil.se/om-oss/"
      }
    ]
  },
  {
    "name": "Småländska Bil",
    "id": "smalandska-bil",
    "cat": "auto",
    "scope": "Småländska Bil Holding AB · Småländska bilaktiebolaget",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har 99 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show 99 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.allabolag.se/foretag/sm%C3%A5l%C3%A4ndska-bilaktiebolaget/v%C3%A4xj%C3%B6/bilar/2JYLPPFI5YCZW"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Svenstigs Bil",
    "id": "svenstigs-bil",
    "cat": "auto",
    "scope": "Wilhelm Svenstig AB · Svenstigs Bil AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har 117 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show 117 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.allabolag.se/foretag/svenstigs-bil-ab/v%C3%A4rnamo/detaljhandel/2K0T9B7I63ILU"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://svenstigs.se/om-svenstigs/historia/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Svenstigs Bil",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Svenstigs Bil"
        ],
        "url": "https://svenstigs.se/om-svenstigs/historia/"
      }
    ]
  },
  {
    "name": "ICA Maxi Falun",
    "id": "ica-maxi-falun",
    "cat": "food",
    "scope": "JD Detaljhandel AB · Storbutiken i Falun AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har 109 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show 109 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.allabolag.se/foretag/storbutiken-i-falun-ab/falun/livsmedel/2K2BQ65I5YFWD"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://alkt.falun.se/OL2Webbforms/Shops/Show/18"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "ICA Maxi Falun",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "ICA Maxi Falun"
        ],
        "url": "https://alkt.falun.se/OL2Webbforms/Shops/Show/18"
      }
    ]
  },
  {
    "name": "ICA Maxi Lindhagen",
    "id": "ica-maxi-lindhagen",
    "cat": "food",
    "scope": "Larister Invest AB · Larister Management AB · Storbutiken i Lindhagen AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har 89 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show 89 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/storbutiken%2Bi%20lindhagen%20ab/5567440077"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://www.allabolag.se/foretag/storbutiken-i-lindhagen-ab/stockholm/livsmedel/2K2PK99I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "ICA Maxi Lindhagen",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "ICA Maxi Lindhagen"
        ],
        "url": "https://www.allabolag.se/foretag/storbutiken-i-lindhagen-ab/stockholm/livsmedel/2K2PK99I5YFWD"
      }
    ]
  },
  {
    "name": "ICA Maxi Sundsvall",
    "id": "ica-maxi-sundsvall",
    "cat": "food",
    "scope": "T.E Invest AB · Storbutiken i Sundsvall AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har 100 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show 100 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/storbutiken%2Bi%2Bsundsvall%2Bab/5566971668"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://www.av.se/om-oss/diarium-och-allmanna-handlingar/bestall-handlingar/Case/?id=2022%2F061256"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "ICA Maxi Sundsvall",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "ICA Maxi Sundsvall"
        ],
        "url": "https://www.av.se/om-oss/diarium-och-allmanna-handlingar/bestall-handlingar/Case/?id=2022%2F061256"
      }
    ]
  },
  {
    "name": "ICA Maxi Värmdö",
    "id": "ica-maxi-varmdo",
    "cat": "food",
    "scope": "Pepgo AB · Storbutiken i Värmdö AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har 87 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show 87 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/storbutiken%2Bi%20v%C3%A4rmd%C3%B6%20ab/5568620586"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://www.cancerfonden.se/insamlingar/ica-maxi-varmdo"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "ICA Maxi Värmdö",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "ICA Maxi Värmdö"
        ],
        "url": "https://www.cancerfonden.se/insamlingar/ica-maxi-varmdo"
      }
    ]
  },
  {
    "name": "ICA Maxi Moraberg",
    "id": "ica-maxi-moraberg",
    "cat": "food",
    "scope": "MPL Holding AB · Stormarknaden Moraberg AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har 72 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show 72 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/stormarknaden%2Bmoraberg%2Bab/5590270764"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://www.ica.se/butiker/maxi/sodertalje/maxi-ica-stormarknad-moraberg-1003735/om-oss/for-leverantorer/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "ICA Maxi Moraberg",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "ICA Maxi Moraberg"
        ],
        "url": "https://www.ica.se/butiker/maxi/sodertalje/maxi-ica-stormarknad-moraberg-1003735/om-oss/for-leverantorer/"
      }
    ]
  },
  {
    "name": "ICA Maxi Bromma",
    "id": "ica-maxi-bromma",
    "cat": "food",
    "scope": "Ruccola AB · Stormarknaden i Bromma AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har 88 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show 88 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.allabolag.se/foretag/stormarknaden-i-bromma-ab/bromma/detaljhandel/2KGWJOLI63ILU"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://www.allabolag.se/foretag/stormarknaden-i-bromma-ab/bromma/detaljhandel/2KGWJOLI63ILU"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "ICA Maxi Bromma",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "ICA Maxi Bromma"
        ],
        "url": "https://www.allabolag.se/foretag/stormarknaden-i-bromma-ab/bromma/detaljhandel/2KGWJOLI63ILU"
      }
    ]
  },
  {
    "name": "ICA Maxi Flemingsberg",
    "id": "ica-maxi-flemingsberg",
    "cat": "food",
    "scope": "Mat på Linggatan AB · Stormarknaden i Flemingsberg AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har 77 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show 77 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.allabolag.se/foretag/stormarknaden-i-flemingsberg-ab/huddinge/livsmedel/2KGAP9RI5YFWD"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://alkt.huddinge.se/OL2Webbforms/Shops/Show/610"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "ICA Maxi Flemingsberg",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "ICA Maxi Flemingsberg"
        ],
        "url": "https://alkt.huddinge.se/OL2Webbforms/Shops/Show/610"
      }
    ]
  },
  {
    "name": "ICA Maxi Gnista",
    "id": "ica-maxi-gnista",
    "cat": "food",
    "scope": "Förvaltning i Gnista AB · Stormarknaden i Gnista AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har 60 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show 60 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.allabolag.se/foretag/stormarknaden-i-gnista-ab/uppsala/livsmedel/2K34RWYI5YFWD"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://www.ratsit.se/5568149842-Stormarknaden_i_Gnista_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "ICA Maxi Gnista",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "ICA Maxi Gnista"
        ],
        "url": "https://www.ratsit.se/5568149842-Stormarknaden_i_Gnista_AB"
      }
    ]
  },
  {
    "name": "Toyota Motor Corporation",
    "id": "toyota-motor-corporation",
    "cat": "auto",
    "scope": "Toyota Motor Corporation · group (Swedish direct retail through Toyota Center Göteborg)",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Toyota Center Göteborg är en egen återförsäljarverksamhet inom Toyota och har 100–199 anställda enligt offentliga bolagsuppgifter. Oberoende återförsäljare är separata arbetsgivare.",
      "Toyota Center Göteborg is a group-owned retailer with 100–199 employees according to public company records. Independent dealers are separate employers."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.allabolag.se/foretag/toyota-center-g%C3%B6teborg-aktiebolag/m%C3%B6lndal/bilar/2K0AE3LI5YCZW"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://jobb.toyotagoteborg.se/"
      },
      {
        "label": "Toyota Motor Corporation ownership of dealer (company profile)",
        "url": "https://se.linkedin.com/company/toyota-center-g%C3%B6teborg-ab"
      },
      {
        "label": "Dealer corporate information",
        "url": "https://www.toyotagoteborg.se/bolagsinformation"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Toyota Center Göteborg",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Toyota Center Göteborg"
        ],
        "url": "https://jobb.toyotagoteborg.se/"
      }
    ]
  },
  {
    "name": "Nymans Ur 1851",
    "id": "nymans-ur-1851",
    "cat": "fashion",
    "scope": "Leoett Holding AB · AB Nymans Ur 1851",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har 66 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show 66 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company size and ownership evidence",
        "url": "https://www.allabolag.se/foretag/ab-nymans-ur-1851/stockholm/urmakare/2K1QPZUI63IL5"
      },
      {
        "label": "Retail activity / brand relationship",
        "url": "https://nymansur.com/forsaljningsvillkor/"
      },
      {
        "label": "Group ownership",
        "url": "https://www.ratsit.se/5565814554-AB_Nymans_Ur_1851"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Nymans Ur 1851",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Nymans Ur 1851"
        ],
        "url": "https://nymansur.com/forsaljningsvillkor/"
      }
    ]
  }
]);

// Coverage-only registrations — 2026-12-19.
data.push(...[
  {
    "name": "Storbutiken i Liljeholmen",
    "id": "storbutiken-i-liljeholmen",
    "cat": "food",
    "scope": "Scheibler Aktiebolag · Storbutiken i Liljeholmen AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/storbutiken-i-liljeholmen-ab/stockholm/livsmedel/2K2TPAQI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Stormarknaden i Norrköping",
    "id": "stormarknaden-i-norrkoping",
    "cat": "food",
    "scope": "Odin Andersson En God idé AB · Stormarknaden i Norrköping AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/stormarknaden-i-norrk%C3%B6ping-ab/norrk%C3%B6ping/livsmedel/2KIJ7X7I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Stormarknaden på Tybble",
    "id": "stormarknaden-pa-tybble",
    "cat": "food",
    "scope": "ZANDIA AB · Stormarknaden på Tybble AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/stormarknaden-p%C3%A5-tybble-ab/%C3%B6rebro/livsmedel/2K3T48PI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Torslanda Stormarknad",
    "id": "torslanda-stormarknad",
    "cat": "food",
    "scope": "Stika AB · Torslanda Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/torslanda-stormarknad-ab/torslanda/livsmedel/2JZE4GTI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Traktören i Umeå",
    "id": "traktoren-i-umea",
    "cat": "food",
    "scope": "Liac Invest AB · Traktören i Umeå AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/trakt%C3%B6ren-i-ume%C3%A5-ab/ume%C3%A5/livsmedel/2JYU2MUI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Toftanäs Stormarknad",
    "id": "toftanas-stormarknad",
    "cat": "food",
    "scope": "Havefun Toftanäs AB · Toftanäs Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/toftan%C3%A4s-stormarknad-ab/malm%C3%B6/butikshandel/2K2D3WKI63ILL"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Vicmand",
    "id": "vicmand",
    "cat": "food",
    "scope": "Hajtum AB · Vicmand AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/vicmand-aktiebolag/varberg/livsmedel/2K186T4I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Växjö Stormarknad",
    "id": "vaxjo-stormarknad",
    "cat": "food",
    "scope": "Alpgatans Förvaltning AB · Växjö Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/v%C3%A4xj%C3%B6-stormarknad-ab/v%C3%A4xj%C3%B6/detaljhandel/2K0NF4UI63ILU"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Västerviks Stormarknad",
    "id": "vasterviks-stormarknad",
    "cat": "food",
    "scope": "Fast Walk Förvaltning AB · Västerviks Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/v%C3%A4sterviks-stormarknad-ab/v%C3%A4stervik/livsmedel/2K34RKKI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Västra Varvsgatans Stormarknad",
    "id": "vastra-varvsgatans-stormarknad",
    "cat": "food",
    "scope": "Västra Varvsgatans Stormarknad Holding AB · Västra Varvsgatans Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/v%C3%A4stra-varvsgatans-stormarknad-ab/malm%C3%B6/butikshandel/2K29HUII63ILL"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Ängelholms Stormarknad",
    "id": "angelholms-stormarknad",
    "cat": "food",
    "scope": "MIDAM i Bjuv AB · Ängelholms Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/%C3%A4ngelholms-stormarknad-ab/%C3%A4ngelholm/butikshandel/2K1YQV1I63ILL"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Överby Stormarknad",
    "id": "overby-stormarknad",
    "cat": "food",
    "scope": "Direkt Förvaltning i Trollhättan AB · Överby Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/%C3%B6verby-stormarknad-ab/trollh%C3%A4ttan/livsmedel/2K270P2I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Bilbörsen",
    "id": "bilborsen",
    "cat": "auto",
    "scope": "Max Hansson AB · Bilbörsen i Linköping AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/bilb%C3%B6rsen-i-link%C3%B6ping-ab/link%C3%B6ping/bilar/2K1GLLFI5YCZW"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Bilkompani Kalmar",
    "id": "bilkompani-kalmar",
    "cat": "auto",
    "scope": "TheTeKa Automotive i Kalmar AB · Bilkompani Kalmar AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/bilkompani-kalmar-ab/kalmar/bilar/2K23R7II5YCZW"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "NordicFeel Group",
    "id": "nordicfeel-group",
    "cat": "beauty",
    "scope": "Nordicfeel Group Holding AB · Nordic Feel Group AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/nordic%2Bfeel%20group%20ab/5567468904"
      },
      {
        "label": "Brand and group relationship",
        "url": "https://eleven.se/om-eleven"
      },
      {
        "label": "Additional eligibility or ownership evidence",
        "url": "https://www.hitta.se/verksamhet/nordic-feel-group-ab-ccptdiacr"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "NordicFeel · Eleven · Blush",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "NordicFeel",
          "Eleven",
          "Blush"
        ],
        "url": "https://eleven.se/om-eleven"
      }
    ]
  },
  {
    "name": "Ridestore",
    "id": "ridestore",
    "cat": "fashion",
    "scope": "Ridestore Holding AB · Ridestore AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/ridestore-ab/g%C3%B6teborg/postordere-handel/2K2HFXYI5YFIB"
      },
      {
        "label": "Additional eligibility or ownership evidence",
        "url": "https://www.allabolag.se/foretag/ridestore-ab/g%C3%B6teborg/kl%C3%A4der-skor/2K2HFXYI63II2"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Ur & Penn",
    "id": "ur-penn",
    "cat": "fashion",
    "scope": "Osama S AB · Ur & Penn AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/ur-penn-ab/stockholm/urmakare/2K0W4G6I63IL5"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "PWT Group",
    "id": "pwt-group",
    "cat": "fashion",
    "scope": "PWT Group A/S · Brothers AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.hitta.se/verksamhet/brothers-ab-brothers-kopxapbbx"
      },
      {
        "label": "Brand and group relationship",
        "url": "https://pwt-group.com/2026/01/13/press-release-pwt-group-acquires-full-ownership-of-brothers-in-sweden/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Brothers",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Brothers"
        ],
        "url": "https://pwt-group.com/2026/01/13/press-release-pwt-group-acquires-full-ownership-of-brothers-in-sweden/"
      }
    ]
  },
  {
    "name": "Hemmakväll",
    "id": "hemmakvall",
    "cat": "food",
    "scope": "Strandsundbo AB · Hemmakväll AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/hemmakv%C3%A4ll-ab/landskrona/livsmedel/2K0BXL1I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Indiska",
    "id": "indiska",
    "cat": "fashion",
    "scope": "Färna Invest AB · Indiska 1901 AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/indiska-1901-ab/stockholm/m%C3%B6bler-inredning-k%C3%B6k-och-belysningsutrustning/2KIHTI9I63IJH"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Lagerhaus",
    "id": "lagerhaus",
    "cat": "home",
    "scope": "Goodfellows Group AB · Goodjeran AB · Lagerhaus AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/lagerhaus%2Bab/5566628730"
      },
      {
        "label": "Brand and group relationship",
        "url": "https://www.lagerhaus.se/lagerhaus/om-lagerhaus//"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Lagerhaus",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Lagerhaus"
        ],
        "url": "https://www.lagerhaus.se/lagerhaus/om-lagerhaus//"
      }
    ]
  },
  {
    "name": "Broman Group",
    "id": "broman-group",
    "cat": "auto",
    "scope": "Broman Group Oy · Motonet AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/motonet%2Bab/5568019284"
      },
      {
        "label": "Brand and group relationship",
        "url": "https://www.motonet.se/om-motonet"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Motonet",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Motonet"
        ],
        "url": "https://www.motonet.se/om-motonet"
      }
    ]
  },
  {
    "name": "NA-KD",
    "id": "na-kd",
    "cat": "fashion",
    "scope": "Nakdcom One World AB · operating group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/nakdcom%2Bone%20world%20ab/5569712002"
      },
      {
        "label": "Brand and group relationship",
        "url": "https://www.na-kd.com/en/corporate-info"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "NA-KD",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "NA-KD"
        ],
        "url": "https://www.na-kd.com/en/corporate-info"
      }
    ]
  },
  {
    "name": "T. Hansen Gruppen",
    "id": "t-hansen-gruppen",
    "cat": "auto",
    "scope": "T. Hansen Gruppen A/S · Swedish and international retail",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Koncernen uppger drygt 1 800 anställda och driver butiker i Sverige. Ersättningsgranskning återstår.",
      "The group states it has more than 1,800 employees and operates Swedish shops. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://jobb.thansen.se/om-thansen/"
      },
      {
        "label": "Brand and group relationship",
        "url": "https://jobb.thansen.se/om-thansen/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "thansen",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "thansen"
        ],
        "url": "https://jobb.thansen.se/om-thansen/"
      }
    ]
  },
  {
    "name": "Cheffelo",
    "id": "cheffelo",
    "cat": "food",
    "scope": "Cheffelo AB (publ) · Cheffelo NewCo AB · Cheffelo Sweden AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/cheffelo-sweden-ab/sundbyberg/livsmedel/2K2W4DXI5YFWD"
      },
      {
        "label": "Additional eligibility or ownership evidence",
        "url": "https://www.allabolag.se/foretag/cheffelo-newco-ab/sundbyberg/kontorstj%C3%A4nster/2KG9FVSI63II9"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Dogman",
    "id": "dogman",
    "cat": "other",
    "scope": "BrA Invest CKS AB · AB Dogman · Dogman Butiker AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/dogman-butiker-ab/%C3%A5storp/levande-djur/2KGXEHHI63IIL"
      },
      {
        "label": "Brand and group relationship",
        "url": "https://www.allabolag.se/foretag/ab-dogman/%C3%A5storp/kl%C3%A4der/2K17YTBI5YEZD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Dogman",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Dogman"
        ],
        "url": "https://www.allabolag.se/foretag/ab-dogman/%C3%A5storp/kl%C3%A4der/2K17YTBI5YEZD"
      }
    ]
  },
  {
    "name": "Edblad",
    "id": "edblad",
    "cat": "fashion",
    "scope": "Edblad Intressenter AB · Edblad & Co AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/edblad-co-ab/stockholm/klockor-ur/2K2AWNPI5YEZ0"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Hatstore",
    "id": "hatstore",
    "cat": "fashion",
    "scope": "KIKKO AB · Hatstore World AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/hatstore-world-ab/kalmar/konfektion/2K3PWEKI63II4"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Oscar Jacobson",
    "id": "oscar-jacobson",
    "cat": "fashion",
    "scope": "Scandinavian Heritage AB · Oscar Jacobson AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/oscar-jacobson-aktiebolag/bor%C3%A5s/kl%C3%A4der/2JYOEYGI5YEZD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Rugvista Group",
    "id": "rugvista-group",
    "cat": "home",
    "scope": "Rugvista Group AB (publ) · Rugvista AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/rugvista-ab/malm%C3%B6/detaljhandel/2K10GIFI63ILU"
      },
      {
        "label": "Brand and group relationship",
        "url": "https://www.allabolag.se/organisation/rugvista-ab/malm%C3%B6/detaljhandel/2K10GIFI63ILU"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Rugvista",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Rugvista"
        ],
        "url": "https://www.allabolag.se/organisation/rugvista-ab/malm%C3%B6/detaljhandel/2K10GIFI63ILU"
      }
    ]
  },
  {
    "name": "Svenskt Tenn",
    "id": "svenskt-tenn",
    "cat": "home",
    "scope": "Kjell och Märta Beijer AB · Svenskt Tenn AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/svenskt-tenn-aktiebolag/stockholm/m%C3%B6bler/2JYGYNRI5YGJV"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

{const r=data.find(x=>x.name==='Bergendahls');r.alias=[r.alias,'Glitter','Safira'].filter(Boolean).join(' · ');r.brandGroups=[...(r.brandGroups||[]),{"label":["Koncernens verksamheter (urval)","Group businesses (selection)"],"names":["Glitter"],"url":"https://bergendahls.se/"},{"label":["Koncernens verksamheter (urval)","Group businesses (selection)"],"names":["Safira"],"url":"https://www.mannheimerswartling.se/uppdrag/glitter-international-ab-forvarvar-safira-group-ab/"}];}

// Coverage-only registrations — 2026-12-19.
data.push(...[
  {
    "name": "Motor Trend",
    "id": "motor-trend",
    "cat": "auto",
    "scope": "Nordiska Motor Förvaltnings AB · Motor Trend AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/motor%2Btrend%2Baktiebolag/5563466969"
      },
      {
        "label": "Group or retail evidence",
        "url": "https://www.ratsit.se/5563466969-Motor_Trend_Aktiebolag"
      },
      {
        "label": "Brand and group relationship",
        "url": "https://www.motortrend.se/bolagsinformation"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Motor Trend",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Motor Trend"
        ],
        "url": "https://www.motortrend.se/bolagsinformation"
      }
    ]
  },
  {
    "name": "Östenssons",
    "id": "ostenssons",
    "cat": "food",
    "scope": "HK Lindblads Holding AB · Östenssons Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/%C3%B6stenssons-livs-aktiebolag/motala/livsmedel/2JYTFF4I5YFWD"
      },
      {
        "label": "Brand and group relationship",
        "url": "https://ostenssons.se/pages/historik"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Östenssons",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Östenssons"
        ],
        "url": "https://ostenssons.se/pages/historik"
      }
    ]
  },
  {
    "name": "Höllviken Livs",
    "id": "hollviken-livs",
    "cat": "food",
    "scope": "Höllviken Livs AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/h%C3%B6llviken-livs-ab/h%C3%B6llviken/livsmedel/2K036HOI5YFWD"
      },
      {
        "label": "Group or retail evidence",
        "url": "https://www.bolagsfakta.se/5563036572-Hollviken_Livs_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Lekledaren",
    "id": "lekledaren",
    "cat": "other",
    "scope": "DAFEJ Invest AB · Lekledaren i Sverige AB · Lekbolaget i Hyllie AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/lekbolaget-i-hyllie-ab/malm%C3%B6/detaljhandel/2KH2RLHI63ILU"
      },
      {
        "label": "Group or retail evidence",
        "url": "https://www.ratsit.se/5591570741-Lekbolaget_i_Hyllie_AB"
      },
      {
        "label": "Brand and group relationship",
        "url": "https://www.dagenshandel.se/article/view/1149969/konkursboet_uppkopt_sju_av_atta_lekiabutiker_raddas"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Lekia (egna butiker)",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Lekia (egna butiker)"
        ],
        "url": "https://www.dagenshandel.se/article/view/1149969/konkursboet_uppkopt_sju_av_atta_lekiabutiker_raddas"
      }
    ]
  },
  {
    "name": "Alacant Stormarknad",
    "id": "alacant-stormarknad",
    "cat": "food",
    "scope": "Winges Alacant AB · Alacant Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/alacant-stormarknad-ab/kumla/livsmedel/2KHUYW7I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "BabySam",
    "id": "babysam",
    "cat": "other",
    "scope": "BabySam A/S · Swedish retail subsidiary BabySam AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/babysam-ab/kungens-kurva/butikshandel-%C3%B6vrigt/2K457ZDI63ILM"
      },
      {
        "label": "Group or retail evidence",
        "url": "https://www.babysam.se/om-babysam"
      },
      {
        "label": "Brand and group relationship",
        "url": "https://www.babysam.se/babyworld-ar-nu-babysam"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "BabySam · BabyWorld (tidigare namn)",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "BabySam",
          "BabyWorld (tidigare namn)"
        ],
        "url": "https://www.babysam.se/babyworld-ar-nu-babysam"
      }
    ]
  },
  {
    "name": "Börjes Tingsryd",
    "id": "borjes-tingsryd",
    "cat": "home",
    "scope": "Börjes Tingsryd AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/b%C3%B6rjes-tingsryd-aktiebolag/tingsryd/livsmedel/2JYQ5I7I5YFWD"
      },
      {
        "label": "Group or retail evidence",
        "url": "https://www.ratsit.se/5560749151-Borjes_Tingsryd_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Oniverse",
    "id": "oniverse",
    "cat": "fashion",
    "scope": "Calzedonia Holding SpA (Oniverse) · Swedish subsidiary Calzedonia Sverige AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/calzedonia%2Bsverige%2Bab/5569368995"
      },
      {
        "label": "Group or retail evidence",
        "url": "https://www.affarsvarlden.se/artikel/calzedonia-dubblar-vinsten-trots-trog-forsaljning"
      },
      {
        "label": "Brand and group relationship",
        "url": "https://www.oniverse.it/en/the-group/who-we-are."
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Calzedonia · Intimissimi",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Calzedonia",
          "Intimissimi"
        ],
        "url": "https://www.oniverse.it/en/the-group/who-we-are."
      }
    ]
  },
  {
    "name": "Cityhallen i Ljungby",
    "id": "cityhallen-i-ljungby",
    "cat": "food",
    "scope": "IDKA Förvaltning i Ljungby AB · Cityhallen i Ljungby AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/cityhallen-i-ljungby-aktiebolag/ljungby/livsmedel/2JZ1L98I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Caco Stormarknad",
    "id": "caco-stormarknad",
    "cat": "food",
    "scope": "Caco Holding AB · Caco Stormarknad i Skövde AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/caco-stormarknad-i-sk%C3%B6vde-ab/sk%C3%B6vde/livsmedel/2KG59SGI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Cassels",
    "id": "cassels",
    "cat": "fashion",
    "scope": "EMJM AB · Cassels i Kungsbacka AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/cassels-i-kungsbacka-ab/kungsbacka/konfektion/2K1BYG6I63II4"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Eurosko",
    "id": "eurosko",
    "cat": "fashion",
    "scope": "Euro Sko Group Sverige AB · Swedish operating group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/euro-sko-group-sverige-ab/g%C3%B6teborg/skor-detaljister/2K1JUSFI63IKK"
      },
      {
        "label": "Group or retail evidence",
        "url": "https://www.ratsit.se/5565494175-Euro_Sko_Group_Sverige_AB"
      },
      {
        "label": "Brand and group relationship",
        "url": "https://www.eurosko.com/sv/om-oss"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Eurosko",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Eurosko"
        ],
        "url": "https://www.eurosko.com/sv/om-oss"
      }
    ]
  },
  {
    "name": "Falkenbergs Stormarknad",
    "id": "falkenbergs-stormarknad",
    "cat": "food",
    "scope": "Falkenbergs Matmarknad AB · Falkenbergs Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/falkenbergs-stormarknad-ab/falkenberg/livsmedel/2JYSBXDI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Göran Ed Livsmedel",
    "id": "goran-ed-livsmedel",
    "cat": "food",
    "scope": "Göran Ed Livsmedel AB · operating company",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/g%C3%B6ran-ed-livsmedel-ab/nybro/livsmedel/2K1H442I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Hedbacken Handel",
    "id": "hedbacken-handel",
    "cat": "food",
    "scope": "ÅLEO AB · Hedbacken Handel AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/hedbacken-handel-ab/skellefte%C3%A5/livsmedel/2K3HF7VI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Hillarps Livs",
    "id": "hillarps-livs",
    "cat": "food",
    "scope": "Hillarps Livs AB · operating company",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/hillarps-livs-ab/halmstad/livsmedel/2K1SM3HI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Katrineholms Stormarknad",
    "id": "katrineholms-stormarknad",
    "cat": "food",
    "scope": "Tremat & mer AB · Katrineholms Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/katrineholms-stormarknad-ab/katrineholm/livsmedel/2K2ZFD2I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Luleå Stormarknad",
    "id": "lulea-stormarknad",
    "cat": "food",
    "scope": "Luleå Stormarknad AB · operating group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/lule%C3%A5-stormarknad-ab/lule%C3%A5/livsmedel/2K1OSUOI5YFWD"
      },
      {
        "label": "Group or retail evidence",
        "url": "https://www.allabolag.se/foretag/anderon-fastigheter-ab/lule%C3%A5/fastighetsbolag-lokaler/2K2S16YI5YDUJ"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Niemi Bil",
    "id": "niemi-bil",
    "cat": "auto",
    "scope": "R Niemi Holding AB · Niemi Bil Holding AB · Niemi Bil 2 AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/niemi%2Bbil%202%20ab/5592506157"
      },
      {
        "label": "Group or retail evidence",
        "url": "https://www.allabolag.se/foretag/niemi-bil-2-ab/lule%C3%A5/bilar/2KHMTD9I5YCZW"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Ohlssons Tyger",
    "id": "ohlssons-tyger",
    "cat": "home",
    "scope": "Stuvar AB · Ohlssons Tyger & Stuvar AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget redovisade cirka 110,1 miljoner kronor i omsättning 2025. Ersättningsgranskning återstår.",
      "The operating company reported approximately SEK 110.1 million in revenue in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/ohlssons-tyger-stuvar-aktiebolag/ume%C3%A5/textilier-partihandel/2JZLFASI63IKY"
      },
      {
        "label": "Group or retail evidence",
        "url": "https://www.ohlssonstyger.se/sv/101-om-oss"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "PVH Corp.",
    "id": "pvh-corp",
    "cat": "fashion",
    "scope": "PVH Corp. · Swedish retail subsidiary PVH Brands Sweden AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/pvh-brands-sweden-ab/sundsvall/konfektion/2K2SSWAI63II4"
      },
      {
        "label": "Group or retail evidence",
        "url": "https://pvh.gcs-web.com/static-files/c3e53c54-1a90-417d-acd0-7fe15d13570e#page=173"
      },
      {
        "label": "Brand and group relationship",
        "url": "https://www.pvh.com/company/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Calvin Klein · Tommy Hilfiger",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Calvin Klein",
          "Tommy Hilfiger"
        ],
        "url": "https://www.pvh.com/company/"
      }
    ]
  },
  {
    "name": "Storbutiken i Falköping",
    "id": "storbutiken-i-falkoping",
    "cat": "food",
    "scope": "Nya Ulfmag AB · Storbutiken i Falköping AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/storbutiken-i-falk%C3%B6ping-ab/falk%C3%B6ping/livsmedel/2K3E8SDI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Storbutiken i Hudiksvall",
    "id": "storbutiken-i-hudiksvall",
    "cat": "food",
    "scope": "Pebe i Hudiksvall AB · Storbutiken i Hudiksvall AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/storbutiken-i-hudiksvall-ab/hudiksvall/butikshandel/2K2TPBVI63ILL"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Storbutiken i Knivsta",
    "id": "storbutiken-i-knivsta",
    "cat": "food",
    "scope": "Stöckeby handel AB · Storbutiken i Knivsta AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/storbutiken-i-knivsta-ab/knivsta/livsmedel/2K3EBEII5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Stormarknaden i Bålsta",
    "id": "stormarknaden-i-balsta",
    "cat": "food",
    "scope": "Krister Nilsson Livs AB · Stormarknaden i Bålsta AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/stormarknaden-i-b%C3%A5lsta-ab/b%C3%A5lsta/livsmedel/2KHE6T6I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Välsviken Stormarknad",
    "id": "valsviken-stormarknad",
    "cat": "food",
    "scope": "Välsviken Holding AB · Välsviken Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har minst 50 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Public company records show at least 50 employees in the operating company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility evidence",
        "url": "https://www.allabolag.se/foretag/v%C3%A4lsviken-stormarknad-ab/karlstad/detaljhandel-annat/2KGGPSMI63ILV"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

{const r=data.find(x=>x.name==="ICA Gruppen");r.alias=[r.alias,...["Stormarknaden i Arninge AB"]].filter(Boolean).join(' · ');r.brandGroups=[...(r.brandGroups||[]),{"label":["Koncernens verksamheter (urval)","Group businesses (selection)"],"names":["Stormarknaden i Arninge AB"],"url":"https://www.allabolag.se/foretag/stormarknaden-i-arninge-ab/t%C3%A4by/butikshandel/2KI61VNI63ILL"}];}

{const r=data.find(x=>x.name==="ICA Gruppen");r.alias=[r.alias,...["Stormarknaden i Gunnesbo AB"]].filter(Boolean).join(' · ');r.brandGroups=[...(r.brandGroups||[]),{"label":["Koncernens verksamheter (urval)","Group businesses (selection)"],"names":["Stormarknaden i Gunnesbo AB"],"url":"https://www.allabolag.se/foretag/stormarknaden-i-gunnesbo-ab/lund/livsmedel/2K3MVCQI5YFWD"}];}

{const r=data.find(x=>x.name==="INTERSPORT");r.alias=[r.alias,...["Löplabbet"]].filter(Boolean).join(' · ');r.brandGroups=[...(r.brandGroups||[]),{"label":["Koncernens verksamheter (urval)","Group businesses (selection)"],"names":["Löplabbet"],"url":"https://www.allabolag.se/foretag/l%C3%B6plabbetgruppen-ab/m%C3%B6lndal/postordere-handel/2K2T1JOI5YFIB"}];}

// Coverage-only additions — 2026-12-19.
data.push(...[
  {
    "name": "Autoropa",
    "id": "autoropa",
    "cat": "auto",
    "scope": "Formula Holding 2017 A/S · Autoropa AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Autoropa AB: 56 anställda. Ersättningsgranskning återstår.",
      "Autoropa AB: 56 employees. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility and ownership evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/autoropa%2Bab/5560332024"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Rejmes Bil (Halmstad)",
    "id": "rejmes-bil-halmstad",
    "cat": "auto",
    "scope": "Rejmes Bilaktiebolag · Rejmes Personvagnar AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget omsatte 914,5 mkr 2025. Skilt från Tage Rejmes Bil. Ersättningsgranskning återstår.",
      "Operating company revenue SEK 914.5m in 2025. Separate from Tage Rejmes Bil. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility and ownership evidence",
        "url": "https://www.allabolag.se/foretag/rejmes-personvagnar-aktiebolag/halmstad/bilar/2JYTC7MI5YCZW"
      },
      {
        "label": "Group or retail evidence",
        "url": "https://www.rejmesbil.se/foretaget"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Upplands Bilforum",
    "id": "upplands-bilforum",
    "cat": "auto",
    "scope": "Upplands Bilforum Holding AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget omsatte 588,6 mkr 2024. Ersättningsgranskning återstår.",
      "Operating company revenue SEK 588.6m in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility and ownership evidence",
        "url": "https://www.allabolag.se/foretag/upplands-bilforum-ab/uppsala/bilar/2K1XHLLI5YCZW"
      },
      {
        "label": "Group or retail evidence",
        "url": "https://www.upplandsbilforum.se/om-oss/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Autowåx Bil",
    "id": "autowax-bil",
    "cat": "auto",
    "scope": "Consensio Invest AB · Autowåx Bil AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget omsatte 631,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company revenue SEK 631.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility and ownership evidence",
        "url": "https://www.allabolag.se/foretag/autow%C3%A5x-bil-aktiebolag/karlstad/bilar/2K1FBZ0I5YCZW"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Torvalla Bil",
    "id": "torvalla-bil",
    "cat": "auto",
    "scope": "JTJ Holding AB · Torvalla Bil Haninge AB · Torvalla Bil AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget omsatte 737,2 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company revenue SEK 737.2m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility and ownership evidence",
        "url": "https://www.allabolag.se/foretag/torvalla-bil-ab/%C3%B6sterhaninge/bilar/2KH636LI5YCZW"
      },
      {
        "label": "Group or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/torvalla%2Bbil%2Bab/5591725725"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "CHANGE Lingerie",
    "id": "change-lingerie",
    "cat": "fashion",
    "scope": "Change of Scandinavia Holding A/S · Twilfit AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Twilfit AB hade 345 anställda. Ersättningsgranskning återstår.",
      "Twilfit AB had 345 employees. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility and ownership evidence",
        "url": "https://www.allabolag.se/foretag/twilfit-ab/nacka/konfektion/2K24JUBI63II4"
      },
      {
        "label": "Group or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/twilfit%2Bab/5566459763"
      },
      {
        "label": "Brand and group relationship",
        "url": "https://twilfit.zendesk.com/hc/sv/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Twilfit · Twilfit by CHANGE Lingerie",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Twilfit",
          "Twilfit by CHANGE Lingerie"
        ],
        "url": "https://twilfit.zendesk.com/hc/sv/"
      }
    ]
  },
  {
    "name": "Acne Studios",
    "id": "acne-studios",
    "cat": "fashion",
    "scope": "Acne Studios Holding AB · Acne Retail AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Acne Retail AB omsatte 155,4 mkr 2025. Ersättningsgranskning återstår.",
      "Acne Retail AB revenue SEK 155.4m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility and ownership evidence",
        "url": "https://www.allabolag.se/foretag/acne-retail-ab/stockholm/konfektion/2K23WMRI63II4"
      },
      {
        "label": "Group or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/acne%2Bretail%20ab/5566429683"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "aim'n",
    "id": "aim-n",
    "cat": "fashion",
    "scope": "Aim Apparel AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Aim Apparel AB hade 72 anställda 2025. Ersättningsgranskning återstår.",
      "Aim Apparel AB had 72 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility and ownership evidence",
        "url": "https://www.allabolag.se/foretag/aim-apparel-ab/getinge/konfektion/2K3ZH4VI63II4"
      },
      {
        "label": "Group or retail evidence",
        "url": "https://ehandel.com/aimn-official-annual-report-doubles-profit-and-explodes-cash-balance/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Axel Arigato",
    "id": "axel-arigato",
    "cat": "fashion",
    "scope": "Axel Arigato Holding AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Axel Arigato AB hade 54 anställda 2025. Ersättningsgranskning återstår.",
      "Axel Arigato AB had 54 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility and ownership evidence",
        "url": "https://www.allabolag.se/foretag/axel-arigato-ab/g%C3%B6teborg/skor-detaljister/2K3YD6UI63IKK"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Care of Carl",
    "id": "care-of-carl",
    "cat": "fashion",
    "scope": "Care of Carl Holding AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Care of Carl AB hade 65 anställda 2025. Ersättningsgranskning återstår.",
      "Care of Carl AB had 65 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility and ownership evidence",
        "url": "https://www.allabolag.se/foretag/care-of-carl-ab/bor%C3%A5s/konfektion/2K31OQ3I63II4"
      },
      {
        "label": "Group or retail evidence",
        "url": "https://www.careofcarl.se/sv/om-care-of-carl"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Chanel",
    "id": "chanel",
    "cat": "fashion",
    "scope": "Chanel Ltd · Chanel Sweden AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Chanel Sweden AB hade 79 anställda 2025. Ersättningsgranskning återstår.",
      "Chanel Sweden AB had 79 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility and ownership evidence",
        "url": "https://www.allabolag.se/foretag/chanel-sweden-ab/stockholm/konfektion/2KG6WI4I63II4"
      },
      {
        "label": "Group or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/chanel%2Bsweden%20ab/5590084108"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "DK Company",
    "id": "dk-company",
    "cat": "fashion",
    "scope": "Jens Paulsen Holding ApS · DK Company group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "DK Company Sweden AB hade 50 anställda 2024. Ersättningsgranskning återstår.",
      "DK Company Sweden AB had 50 employees in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility and ownership evidence",
        "url": "https://www.allabolag.se/foretag/dk-company-sweden-ab/nacka-strand/konfektion/2K0XIMYI63II4"
      },
      {
        "label": "Group or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/dk%2Bcompany%20sweden%20ab/5564451994"
      },
      {
        "label": "Brand and group relationship",
        "url": "https://www.ehandel.se/tvasiffrigt-tapp-for-danska-modekoncernen-i-sverige"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Part Two · B.young · Gestuz · Kaffe",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Part Two",
          "B.young",
          "Gestuz",
          "Kaffe"
        ],
        "url": "https://www.ehandel.se/tvasiffrigt-tapp-for-danska-modekoncernen-i-sverige"
      }
    ]
  },
  {
    "name": "Daniel Wellington",
    "id": "daniel-wellington",
    "cat": "fashion",
    "scope": "JFT Holding AB · Daniel Wellington AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Daniel Wellington AB hade 70 anställda 2025. Ersättningsgranskning återstår.",
      "Daniel Wellington AB had 70 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public eligibility and ownership evidence",
        "url": "https://www.allabolag.se/foretag/daniel-wellington-ab/stockholm/klockor-ur/2K3HRKXI5YEZ0"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

{const r=data.find(x=>x.name==='Hedin Mobility Group');r.alias=[r.alias,'Carstore'].filter(Boolean).join(' · ');r.brandGroups=[...(r.brandGroups||[]),{"label":["Koncernens verksamheter (urval)","Group businesses (selection)"],"names":["Carstore"],"url":"https://carstore.se/om-carstore/om-oss"}];}

// Coverage-only additions — 2026-12-19.
data.push(...[
  {
    "name": "Nordiska Galleriet Group",
    "id": "nordiska-galleriet-group",
    "cat": "home",
    "scope": "NO GA Group AB · NO GA Commerce AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget hade 94 anställda (2024). Ersättningsgranskning återstår.",
      "Operating company had 94 employees (2024). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/no-ga-commerce-ab/stockholm/detaljhandel-annat/2KHXAZ9I63ILV"
      },
      {
        "label": "Group and brand evidence",
        "url": "https://www.nglm.com/companies"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Nordiska Galleriet · Länna Möbler · Dusty Deco",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Nordiska Galleriet",
          "Länna Möbler",
          "Dusty Deco"
        ],
        "url": "https://www.nglm.com/companies"
      }
    ]
  },
  {
    "name": "Mobivia",
    "id": "mobivia",
    "cat": "auto",
    "scope": "Mobivia · Nordic automotive retail operations",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget redovisade cirka 772,959 mkr i omsättning (2025). Ersättningsgranskning återstår.",
      "Operating company reported approximately SEK 772.959m revenue (2025). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/ab-skruvat-reservdelar/stockholm/detaljhandel/2K1VXBSI63ILU"
      },
      {
        "label": "Group and brand evidence",
        "url": "https://www.mobivia.com/en/beliefs/history/"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.skruvat.se/about"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Skruvat · Bythjul · Däckskiftarna",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Skruvat",
          "Bythjul",
          "Däckskiftarna"
        ],
        "url": "https://www.mobivia.com/en/beliefs/history/"
      }
    ]
  },
  {
    "name": "Groupe SEB",
    "id": "groupe-seb",
    "cat": "home",
    "scope": "Groupe SEB · Tefal - OBH Nordica Group AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget hade 117 anställda (2024). Ersättningsgranskning återstår.",
      "Operating company had 117 employees (2024). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/tefal-obh-nordica-group-ab/sundbyberg/hush%C3%A5llsutrustningar-vitvaror/2JZY8OCI5YF83"
      },
      {
        "label": "Group and brand evidence",
        "url": "https://www.obhnordica.com/about-obh-nordica"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.obhnordica.se/kopvillkor"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "OBH Nordica · Tefal",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "OBH Nordica",
          "Tefal"
        ],
        "url": "https://www.obhnordica.com/about-obh-nordica"
      }
    ]
  },
  {
    "name": "Dyson",
    "id": "dyson",
    "cat": "electronics",
    "scope": "Dyson Home Technologies Pte Ltd · Dyson Sweden AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget redovisade cirka 804,088 mkr i omsättning (2024). Ersättningsgranskning återstår.",
      "Operating company reported approximately SEK 804.088m revenue (2024). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/dyson-sweden-ab/stockholm/detaljhandel/2KGJWUCI63ILU"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/dyson%2Bsweden%2Bab/5590691076"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.dyson.se/om-dyson/villkor/villkor-och-foreskrifter"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "FlinksBilar",
    "id": "flinksbilar",
    "cat": "auto",
    "scope": "FlinksBilar AB · independent company",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget redovisade cirka 745,175 mkr i omsättning (2025). Ersättningsgranskning återstår.",
      "Operating company reported approximately SEK 745.175m revenue (2025). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/flinksbilar-ab/arlandastad/bilar/2K3U5FZI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5569333775-FlinksBilar_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://flinksbilar.se/om-oss/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "X:-tra (Lågpris i Sverige)",
    "id": "x-tra-lagpris-i-sverige",
    "cat": "food",
    "scope": "Lågpris i Sverige AB · jointly owned by Coop Östra and Coop Väst",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget redovisade cirka 298,993 mkr i omsättning (2025). Ersättningsgranskning återstår.",
      "Operating company reported approximately SEK 298.993m revenue (2025). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/l%C3%A5gpris-i-sverige-ab/uddevalla/livsmedel/2JZPE7GI5YFWD"
      },
      {
        "label": "Group and brand evidence",
        "url": "https://www.hitta.se/verksamhet/lagpris-i-sverige-ab-x-tra-boras-aklgbxze"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://news.cision.com/se/coop-ostra/r/jan-richter-blir-vd-for-lagpris-i-sverige-ab%2Cc4435534"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "X:-tra",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "X:-tra"
        ],
        "url": "https://www.hitta.se/verksamhet/lagpris-i-sverige-ab-x-tra-boras-aklgbxze"
      }
    ]
  },
  {
    "name": "Fru Bär",
    "id": "fru-bar",
    "cat": "food",
    "scope": "Sibbesson Holding AB · Fru Bär AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget hade 56 anställda (2025). Ersättningsgranskning återstår.",
      "Operating company had 56 employees (2025). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/fru-b%C3%A4r-ab/n%C3%A4sum/livsmedel/2K2B6PZI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://frubar.se/om-oss/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "NA Svensson",
    "id": "na-svensson",
    "cat": "home",
    "scope": "AB NA Svensson Holding · AB NA Svensson",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget hade 70 anställda (2024). Ersättningsgranskning återstår.",
      "Operating company had 70 employees (2024). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/ab-na-svensson/nyk%C3%B6ping/j%C3%A4rnvaror/2JYD5ZSI5YEU5"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Ahlms Livsmedel",
    "id": "ahlms-livsmedel",
    "cat": "food",
    "scope": "A & S Holding AB · Ahlms Livsmedel i Trelleborg AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget hade 73 anställda (2025). Ersättningsgranskning återstår.",
      "Operating company had 73 employees (2025). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/ahlms-livsmedel-i-trelleborg-ab/trelleborg/butikshandel/2K1R8UFI63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565838983-Ahlms_Livsmedel_i_Trelleborg_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Anders Eklöf Livs",
    "id": "anders-eklof-livs",
    "cat": "food",
    "scope": "A. E. Förvaltning AB · Anders Eklöf Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget redovisade cirka 315,833 mkr i omsättning (2025). Ersättningsgranskning återstår.",
      "Operating company reported approximately SEK 315.833m revenue (2025). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/anders-ekl%C3%B6f-livs-ab/f%C3%A4rjestaden/livsmedel/2K10DBSI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Carstedts Bil",
    "id": "carstedts-bil",
    "cat": "auto",
    "scope": "Ecosystem i Scandinavien AB · Carstedts Holding AB · Carstedts Bil AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget hade 102 anställda (2024). Ersättningsgranskning återstår.",
      "Operating company had 102 employees (2024). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/carstedts-bil-aktiebolag/%C3%B6rnsk%C3%B6ldsvik/bilar/2JYNGYOI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/carstedts%2Bbil%20aktiebolag/5560624032"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Hem Livs i Kungsbacka",
    "id": "hem-livs-i-kungsbacka",
    "cat": "food",
    "scope": "Hem Livs Holding AB · Hem Livs i Kungsbacka AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget hade 74 anställda (2025). Ersättningsgranskning återstår.",
      "Operating company had 74 employees (2025). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/hem-livs-i-kungsbacka-ab/kungsbacka/livsmedel/2K1F2S2I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Håkan Lönnberg",
    "id": "hakan-lonnberg",
    "cat": "food",
    "scope": "Håkan Lönnberg Invest AB · Håkan Lönnberg AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget hade 61 anställda (2025). Ersättningsgranskning återstår.",
      "Operating company had 61 employees (2025). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/h%C3%A5kan-l%C3%B6nnberg-ab/stockholm/livsmedel/2K12175I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Jobrom Matmarknad",
    "id": "jobrom-matmarknad",
    "cat": "food",
    "scope": "Jonssons Livsmedel i Kåge AB · Jobrom Matmarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget hade 85 anställda (2025). Ersättningsgranskning återstår.",
      "Operating company had 85 employees (2025). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/jobrom-matmarknad-ab/skellefte%C3%A5/livsmedel/2K3JE7SI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "K. Kjellgren Livs",
    "id": "k-kjellgren-livs",
    "cat": "food",
    "scope": "KMM Kjellgren AB · K. Kjellgren Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget redovisade cirka 285,6 mkr i omsättning (2025). Ersättningsgranskning återstår.",
      "Operating company reported approximately SEK 285.6m revenue (2025). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/k.-kjellgren-livs-aktiebolag/stockholm/livsmedel/2K11IQSI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Livsmedelshallen Trossen",
    "id": "livsmedelshallen-trossen",
    "cat": "food",
    "scope": "Lunasfer AB · Livsmedelshallen Trossen i Trosa AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget redovisade cirka 328,123 mkr i omsättning (2025). Ersättningsgranskning återstår.",
      "Operating company reported approximately SEK 328.123m revenue (2025). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/livsmedelshallen-trossen-i-trosa-aktiebolag/trosa/livsmedel/2JYSMVKI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5560864976-Livsmedelshallen_Trossen_i_Trosa_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Luthagens Livs",
    "id": "luthagens-livs",
    "cat": "food",
    "scope": "Brunnbergs Förvaltning AB · Luthagens Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget hade 74 anställda (2025). Ersättningsgranskning återstår.",
      "Operating company had 74 employees (2025). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/luthagens-livs-ab/uppsala/livsmedel/2K1F11ZI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matpuls i Umeå",
    "id": "matpuls-i-umea",
    "cat": "food",
    "scope": "Högbom Holding AB · Matpuls i Umeå AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget redovisade cirka 434,277 mkr i omsättning (2025). Ersättningsgranskning återstår.",
      "Operating company reported approximately SEK 434.277m revenue (2025). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matpuls-i-ume%C3%A5-aktiebolag/ume%C3%A5/livsmedel/2K13B1LI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5564722089-Matpuls_i_Umea_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Mega i Gårda",
    "id": "mega-i-garda",
    "cat": "food",
    "scope": "Improve AB · Mega i Gårda AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget redovisade cirka 341,674 mkr i omsättning (2025). Ersättningsgranskning återstår.",
      "Operating company reported approximately SEK 341.674m revenue (2025). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/mega-i-g%C3%A5rda-aktiebolag/g%C3%B6teborg/livsmedel/2JZVNQSI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

{const r=data.find(x=>x.name==="STARK Group");r.alias=[r.alias,...["Centro Kakel & Klinker","Kakeldaxgruppen (tidigare namn)"]].filter(Boolean).join(' · ');r.brandGroups=[...(r.brandGroups||[]),{"label":["Koncernens verksamheter (urval)","Group businesses (selection)"],"names":["Centro Kakel & Klinker","Kakeldaxgruppen (tidigare namn)"],"url":"https://kakeldaxgruppen.se/kakeldaxgruppen-blir-en-del-av-centro-kakel-klinker"}];}

{const r=data.find(x=>x.name==="Ahlberg Bil");r.alias=[r.alias,...["Toyota Sydost"]].filter(Boolean).join(' · ');r.brandGroups=[...(r.brandGroups||[]),{"label":["Koncernens verksamheter (urval)","Group businesses (selection)"],"names":["Toyota Sydost"],"url":"https://toyotasydost.se/bolagsinformation"}];}

{const r=data.find(x=>x.name==="Varner");r.alias=[r.alias,...["Poco Loco Svenska AB"]].filter(Boolean).join(' · ');r.brandGroups=[...(r.brandGroups||[]),{"label":["Koncernens verksamheter (urval)","Group businesses (selection)"],"names":["Poco Loco Svenska AB"],"url":"https://www.hitta.se/f%C3%B6retagsinformation/poco%2Bloco%2Bsvenska%2Bab/5565318325"}];}

{const r=data.find(x=>x.name==="Flying Tiger Copenhagen");r.alias=[r.alias,...["TZ-shops South Sweden AB"]].filter(Boolean).join(' · ');r.brandGroups=[...(r.brandGroups||[]),{"label":["Koncernens verksamheter (urval)","Group businesses (selection)"],"names":["TZ-shops South Sweden AB"],"url":"https://www.hitta.se/f%C3%B6retagsinformation/tz%2Bshops%2Bsouth%2Bsweden%2Bab/5567530539"}];}

{const r=data.find(x=>x.name==='Ahlberg Bil');r.sources.push({"label":"Toyota Sydost legal parent (former name)","url":"https://www.hitta.se/f%C3%B6retagsinformation/bil%2Boch%2Bmotor%2Bi%2Bsydost%2Bab/5569999351"},{"label":"Autivex parent name change","url":"https://boolag.se/bolag/Johan%20Ahlberg%20Holding%20AB/5568195688/f3d9c7c9-4c4a-4612-9fd6-25652e0aa711"});}

// Coverage-only additions — 2026-12-19.
data.push(...[
  {
    "name": "Zinzino",
    "id": "zinzino",
    "cat": "health",
    "scope": "Zinzino AB (publ) · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Zinzino Operations AB: 141 anställda 2025. Fristående distributörer är inte koncernanställda. Ersättningsgranskning återstår.",
      "Zinzino Operations AB: 141 employees in 2025. Independent distributors are not group employees. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.ratsit.se/5566552658-Zinzino_Operations_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.allabolag.se/foretag/zinzino-sverige-ab/v%C3%A4stra-fr%C3%B6lunda/livsmedel/2K24OJXI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.zinzino.com/site/is/en-gb/partnerweb"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Zinzino Operations · Zinzino Sverige",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Zinzino Operations",
          "Zinzino Sverige"
        ],
        "url": "https://www.ratsit.se/5566552658-Zinzino_Operations_AB"
      }
    ]
  },
  {
    "name": "Vacker",
    "id": "vacker",
    "cat": "beauty",
    "scope": "Agapimo AB · Vacker Moder AB · Vacker Sverige AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Vacker Sverige AB hade 156 anställda och omsatte 142,8 mkr 2025. Butiker säljer hårvårdsprodukter och erbjuder salongstjänster. Ersättningsgranskning återstår.",
      "Vacker Sverige AB had 156 employees and SEK 142.8m revenue in 2025. Shops sell hair care products and offer salon services. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/vacker%2Bsverige%2Bab/5568065857"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.allabolag.se/foretag/vacker-sverige-ab/helsingborg/kosmetik-parfym-och-fris%C3%B6rartiklar/2K32Z41I63IIB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://vacker.se/pages/om-oss"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Stalands Möbler",
    "id": "stalands-mobler",
    "cat": "home",
    "scope": "Formannen AB · AB Stalands Möbler",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "104 anställda 2025. Medlem i Svenska Hem; ingen ägarrelation till övriga medlemsbutiker antas. Ersättningsgranskning återstår.",
      "104 employees in 2025. Member of Svenska Hem; no ownership of other member stores inferred. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/ab%2Bstalands%2Bm%C3%B6bler/5562448356"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://stalands.se/om-oss/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Klädkällaren",
    "id": "kladkallaren",
    "cat": "fashion",
    "scope": "Lindberg Blohm Holding AB · AB Klädkällaren i Göteborg",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget redovisade cirka 156,4 mkr i omsättning enligt senast tillgängliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Operating company reported approximately SEK 156.4m revenue in the latest available public company records. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/aktiebolag%2Bkl%C3%A4dk%C3%A4llaren%20i%20g%C3%B6teborg/5564056249"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Gudrun Sjödén",
    "id": "gudrun-sjoden",
    "cat": "fashion",
    "scope": "Gudrun Sjoden Group AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Gudrun Sjödén Sverige AB omsatte 280,8 mkr 2025. Ersättningsgranskning återstår.",
      "Gudrun Sjödén Sverige AB reported SEK 280.8m revenue in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.ratsit.se/5561938233-Gudrun_Sjoden_Sverige_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.bolagsfakta.se/5561938233-Gudrun_Sjoden_Sverige_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.gudrunsjoden.com/sv-se/kundservice/om-foretaget"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "AudioNord Group",
    "id": "audionord-group",
    "cat": "electronics",
    "scope": "AudioNord Group · Hi-Fi Klubben Sverige AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Hi-Fi Klubben Sverige AB hade 56 anställda 2025. Ersättningsgranskning återstår.",
      "Hi-Fi Klubben Sverige AB had 56 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.hitta.se/verksamhet/hi-fi-klubben-sverige-ab-ntdhiicq"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://elek-data.dk/artikel/branche-og-teknologi/hifi-klubben-god-lyd-er-tilbage-i-stuerne"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Hi-Fi Klubben · Nordic Hi-Fi",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Hi-Fi Klubben",
          "Nordic Hi-Fi"
        ],
        "url": "https://elek-data.dk/artikel/branche-og-teknologi/hifi-klubben-god-lyd-er-tilbage-i-stuerne"
      }
    ]
  },
  {
    "name": "John Henric",
    "id": "john-henric",
    "cat": "fashion",
    "scope": "JH Holding AB · John Henric AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget hade 51 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Operating company had 51 employees according to public company records. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/john-henric-ab/malm%C3%B6/konfektion/2K2UZCTI63II4"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Jordanes",
    "id": "jordanes",
    "cat": "health",
    "scope": "Jordanes Invest · The Feelgood Company · MMSports AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "MMSports AB hade 84 anställda 2024. The Feelgood Company förvärvade bolaget 2025. Ersättningsgranskning återstår.",
      "MMSports AB had 84 employees in 2024. The Feelgood Company acquired the business in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5568410343-MMSports_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://capman.com/articles/capman-buyout-exits-mm-sports-to-the-feelgood-company/"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://ehandel.com/mm-sports-management-on-the-turnaround-stronger-purchasing-power-and-nordic-expansion/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "MM Sports · The Feelgood Company",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "MM Sports",
          "The Feelgood Company"
        ],
        "url": "https://ehandel.com/mm-sports-management-on-the-turnaround-stronger-purchasing-power-and-nordic-expansion/"
      }
    ]
  },
  {
    "name": "Mini Rodini",
    "id": "mini-rodini",
    "cat": "fashion",
    "scope": "Mini Rodini AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolaget har 55 anställda enligt aktuella bolagsuppgifter. Ersättningsgranskning återstår.",
      "Operating company has 55 employees according to current public company records. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/mini-rodini-ab/stockholm/konfektion/2K2X8EJI63II4"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567797963-Mini_Rodini_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Bubbleroom",
    "id": "bubbleroom",
    "cat": "fashion",
    "scope": "New Bubbleroom Sweden AB (publ)",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "67 anställda och 426,4 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "67 employees and SEK 426.4m revenue in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/new-bubbleroom-sweden-ab/bor%C3%A5s/konfektion/2K2G432I63II4"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566999214-New_Bubbleroom_Sweden_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Partyking",
    "id": "partyking",
    "cat": "other",
    "scope": "Fight Boredom AB · Partyking AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "73 anställda och 284,4 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "73 employees and SEK 284.4m revenue in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/partyking-ab/g%C3%A4vle/detaljhandel-annat/2K2JWZAI63ILV"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Egmont LivingNordic",
    "id": "egmont-livingnordic",
    "cat": "home",
    "scope": "Egmont · Story House Egmont · LivingNordic retail group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Royal Design Group AB har 97 anställda enligt aktuella bolagsuppgifter. Egmont LivingNordic omfattar fyra nordiska e-handelsverksamheter. Ersättningsgranskning återstår.",
      "Royal Design Group AB has 97 employees according to current public company records. Egmont LivingNordic encompasses four Nordic online retail businesses. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/royal-design-group-ab/nybro/m%C3%B6bler-inredning-k%C3%B6k-och-belysningsutrustning/2K1OYMII63IJH"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.mynewsdesk.com/se/egmont-publishing/pressreleases/egmont-livingnordic-lanserar-ny-koncernorganisation-och-etablerar-huvudkontor-foer-royal-design-i-goeteborg-3426674"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Royal Design · Rum21 · Bagaren och Kocken · AndLight",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Royal Design",
          "Rum21",
          "Bagaren och Kocken",
          "AndLight"
        ],
        "url": "https://www.mynewsdesk.com/se/egmont-publishing/pressreleases/egmont-livingnordic-lanserar-ny-koncernorganisation-och-etablerar-huvudkontor-foer-royal-design-i-goeteborg-3426674"
      }
    ]
  },
  {
    "name": "C Malmborg",
    "id": "c-malmborg",
    "cat": "food",
    "scope": "C Malmborg AB · independent grocery retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "70 anställda och 367,0 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "70 employees and SEK 367.0m revenue in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/c-malmborg-ab/limhamn/butikshandel/2K2PWW5I63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567456453-C_Malmborg_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Gullex Livs",
    "id": "gullex-livs",
    "cat": "food",
    "scope": "Corinne Holding AB · Gullex Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "52 anställda 2025. Ersättningsgranskning återstår.",
      "52 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5566700364-Gullex_Livs_Aktiebolag"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566700364-Gullex_Livs_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Kurvans Matmarknad",
    "id": "kurvans-matmarknad",
    "cat": "food",
    "scope": "Kurvans Matmarknad AB · independent grocery retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "67 anställda och 475,4 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "67 employees and SEK 475.4m revenue in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/kurvans-matmarknad-ab/kungens-kurva/livsmedel/2K1RHJFI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.boolag.se/bolag/Kurvans%20Matmarknad%20AB/5565850251/ac13ec4d-44bc-42e9-b4b4-bb223853dd97"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Lars Andersson i Fokus",
    "id": "lars-andersson-i-fokus",
    "cat": "food",
    "scope": "Lund i Fokus AB · Lars Andersson i Fokus AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "73 anställda och 365,0 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "73 employees and SEK 365.0m revenue in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/lars-andersson-i-fokus-aktiebolag/lund/livsmedel/2JZA93NI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Livsmakarna",
    "id": "livsmakarna",
    "cat": "food",
    "scope": "Fridica AB · Livsmakarna AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "56 anställda och 418,9 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "56 employees and SEK 418.9m revenue in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/livsmakarna-ab/liding%C3%B6/livsmedel/2K34RL0I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

{const r=data.find(x=>x.name==='Adlibris');r.alias=[r.alias,'Pocket Shop'].filter(Boolean).join(' · ');r.brandGroups=[...(r.brandGroups||[]),{"label":["Koncernens verksamheter (urval)","Group businesses (selection)"],"names":["Pocket Shop"],"url":"https://www.adlibris.com/sv/pressmeddelanden/adlibris-forvarvar-pocket-shop-starker-narvaro-i-fysiska-butiker"}];}

{const r=data.find(x=>x.name==='Vicmand');if(r.type!=='unknown'||r.ratio!==null)throw Error('Vicmand ratio');r.scope='Vicinity Invest AB · Hajtum AB · grocery operations';r.alias=[r.alias,'Vicmand','Magnus Andersson Livsmedel'].filter(Boolean).join(' · ');r.sources.push({"label":"Common parent of Vicmand","url":"https://www.hitta.se/f%C3%B6retagsinformation/vicmand%2Bab/5564949880"},{"label":"Magnus Andersson Livsmedel ownership and size","url":"https://www.hitta.se/f%C3%B6retagsinformation/magnus%2Bandersson%2Blivsmedel%2Baktiebolag/5560847344"});r.brandGroups=[...(r.brandGroups||[]),{"label":["Koncernens verksamheter (urval)","Group businesses (selection)"],"names":["Vicmand","Magnus Andersson Livsmedel"],"url":"https://www.hitta.se/f%C3%B6retagsinformation/magnus%2Bandersson%2Blivsmedel%2Baktiebolag/5560847344"}];r.note=['Vicmand AB och Magnus Andersson Livsmedel AB har gemensamt moderbolag Hajtum AB, inom Vicinity Invest AB. Ersättningsgranskning återstår.','Vicmand AB and Magnus Andersson Livsmedel AB share parent Hajtum AB, within Vicinity Invest AB. Remuneration review pending.'];}

// Coverage-only additions — 2026-12-20.
data.push(...[
  {
    "name": "Malmö Stormarknad",
    "id": "malmo-stormarknad",
    "cat": "food",
    "scope": "Lommagruppen Holding AB · Malmö Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Offentliga bolagsuppgifter: 81 anställda. Ersättningsgranskning återstår.",
      "Public company records: 81 employees. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/malm%C3%B6-stormarknad-ab/malm%C3%B6/livsmedel/2K1S4P6I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matbutiken Sommarvägen",
    "id": "matbutiken-sommarvagen",
    "cat": "food",
    "scope": "Stellabo Holding AB · Matbutiken Sommarvägen AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Offentliga bolagsuppgifter: 63 anställda. Ersättningsgranskning återstår.",
      "Public company records: 63 employees. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matbutiken-sommarv%C3%A4gen-ab/g%C3%A4llivare/livsmedel/2KGGQUFI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matbutiken i Mora",
    "id": "matbutiken-i-mora",
    "cat": "food",
    "scope": "Matbutiken i Mora AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Offentliga bolagsuppgifter: 78 anställda. Ersättningsgranskning återstår.",
      "Public company records: 78 employees. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matbutiken-i-mora-ab/mora/livsmedel/2KJ0SAOI5YFWD"
      },
      {
        "label": "Group or retail evidence",
        "url": "https://www.bolagsfakta.se/5594837568-Matbutiken_i_Mora_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matmarknaden på Rumlaborgsgatan",
    "id": "matmarknaden-pa-rumlaborgsgatan",
    "cat": "food",
    "scope": "Silfverhjelm Livs AB · Matmarknaden på Rumlaborgsgatan AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Offentliga bolagsuppgifter: 59 anställda. Ersättningsgranskning återstår.",
      "Public company records: 59 employees. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matmarknaden-p%C3%A5-rumlaborgsgatan-ab/huskvarna/livsmedel/2KGAPF9I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matmetropolen i Jämtland",
    "id": "matmetropolen-i-jamtland",
    "cat": "food",
    "scope": "Cateji Invest AB · Matmetropolen i Jämtland AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Offentliga bolagsuppgifter: 73 anställda. Ersättningsgranskning återstår.",
      "Public company records: 73 employees. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matmetropolen-i-j%C3%A4mtland-ab/%C3%B6stersund/detaljhandel-annat/2K3EUWFI63ILV"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "MotorHalland",
    "id": "motorhalland",
    "cat": "auto",
    "scope": "HABITUS AB · Motor Aktiebolaget Halland",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Offentliga bolagsuppgifter: 96 anställda. Ersättningsgranskning återstår.",
      "Public company records: 96 employees. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/motor-aktiebolaget-halland/halmstad/bilar/2JYMBP9I5YCZW"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Mäster Mat i Uddevalla",
    "id": "master-mat-i-uddevalla",
    "cat": "food",
    "scope": "Tormo AB · Mäster Mat i Uddevalla AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Offentliga bolagsuppgifter: 67 anställda. Ersättningsgranskning återstår.",
      "Public company records: 67 employees. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/m%C3%A4ster-mat-i-uddevalla-aktiebolag/uddevalla/livsmedel/2JZAYDEI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Norra Älvstrandens Stormarknad",
    "id": "norra-alvstrandens-stormarknad",
    "cat": "food",
    "scope": "Grabbing Hands AB · Norra Älvstrandens Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Offentliga bolagsuppgifter: 73 anställda. Ersättningsgranskning återstår.",
      "Public company records: 73 employees. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/norra-%C3%A4lvstrandens-stormarknad-ab/g%C3%B6teborg/livsmedel/2K2ZDG5I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Partille Stormarknad",
    "id": "partille-stormarknad",
    "cat": "food",
    "scope": "TGS Marknad AB · Partille Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Offentliga bolagsuppgifter: 79 anställda. Ersättningsgranskning återstår.",
      "Public company records: 79 employees. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/partille-stormarknad-ab/partille/livsmedel/2JZLWS6I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Richard Teern Livs",
    "id": "richard-teern-livs",
    "cat": "food",
    "scope": "Richard Teern Livs AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Offentliga bolagsuppgifter: omsättning 210,8 mkr 2025. Ersättningsgranskning återstår.",
      "Public company records: SEK 210.8m revenue in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5561663765-Richard_Teern_Livs_AB"
      },
      {
        "label": "Group or retail evidence",
        "url": "https://www.ratsit.se/5561663765-Richard_Teern_Livs_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Signalens Livs i Ekholmen",
    "id": "signalens-livs-i-ekholmen",
    "cat": "food",
    "scope": "Ekholmens Livs AB · Signalens Livs i Ekholmen AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Offentliga bolagsuppgifter: 73 anställda. Ersättningsgranskning återstår.",
      "Public company records: 73 employees. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/signalens-livs-i-ekholmen-ab/link%C3%B6ping/livsmedel/2K0ADYDI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Stavre Center Livs",
    "id": "stavre-center-livs",
    "cat": "food",
    "scope": "Nyqvist Livs AB · Stavre Center Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Offentliga bolagsuppgifter: 70 anställda. Ersättningsgranskning återstår.",
      "Public company records: 70 employees. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/stavre-center-livs-aktiebolag/trollh%C3%A4ttan/livsmedel/2JZXKVRI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Strömstads Matmarknad",
    "id": "stromstads-matmarknad",
    "cat": "food",
    "scope": "JR Livs AB · Strömstads Matmarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Offentliga bolagsuppgifter: 53 anställda. Ersättningsgranskning återstår.",
      "Public company records: 53 employees. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/str%C3%B6mstads-matmarknad-ab/str%C3%B6mstad/livsmedel/2K3EBCII5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Vijvägen Livs",
    "id": "vijvagen-livs",
    "cat": "food",
    "scope": "Vijvägen Livs AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Offentliga bolagsuppgifter: 68 anställda. Ersättningsgranskning återstår.",
      "Public company records: 68 employees. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/vijv%C3%A4gen-livs-ab/h%C3%A4ssleholm/livsmedel/2K369LPI5YFWD"
      },
      {
        "label": "Group or retail evidence",
        "url": "https://www.ratsit.se/5568219421-Vijvagen_Livs_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Väddö Kassen",
    "id": "vaddo-kassen",
    "cat": "food",
    "scope": "Väddö Kassen AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Offentliga bolagsuppgifter: omsättning 200,5 mkr 2025. Ersättningsgranskning återstår.",
      "Public company records: SEK 200.5m revenue in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/v%C3%A4dd%C3%B6-kassen-aktiebolag/v%C3%A4dd%C3%B6/livsmedel/2K01PM9I5YFWD"
      },
      {
        "label": "Group or retail evidence",
        "url": "https://www.ratsit.se/5562968049-Vaddo_Kassen_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Ystad Varumarknad",
    "id": "ystad-varumarknad",
    "cat": "food",
    "scope": "C O Livs AB · Ystad Varumarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Offentliga bolagsuppgifter: omsättning 366,4 mkr 2025. Ersättningsgranskning återstår.",
      "Public company records: SEK 366.4m revenue in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/ystad-varumarknad-aktiebolag/ystad/livsmedel/2JZJ06OI5YFWD"
      },
      {
        "label": "Group or retail evidence",
        "url": "https://www.hitta.se/verksamhet/ystad-varumarknad-ab-iilcpxdkl"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "nexeye",
    "id": "nexeye",
    "cat": "health",
    "scope": "nexeye · Direkt Optik AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Offentliga bolagsuppgifter: 58 anställda i Direkt Optik AB. Ersättningsgranskning återstår.",
      "Public company records: 58 employees at Direkt Optik AB. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/direkt-optik-aktiebolag/stockholm/optik-och-optisk-utrustning/2K0YKPYI63IJR"
      },
      {
        "label": "Group or retail evidence",
        "url": "https://www.direktoptik.se/om-direkt-optik/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Direkt Optik",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Direkt Optik"
        ],
        "url": "https://www.direktoptik.se/om-direkt-optik/"
      }
    ]
  },
  {
    "name": "ECCO",
    "id": "ecco",
    "cat": "fashion",
    "scope": "ECCO Sko A/S · ECCO (Sweden) AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Offentliga bolagsuppgifter: omsättning 253,4 mkr 2024 i svenska bolaget. Ersättningsgranskning återstår.",
      "Public company records: SEK 253.4m revenue in 2024 at Swedish subsidiary. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/ecco-sweden-ab/j%C3%A4rf%C3%A4lla/kl%C3%A4der-skor/2K45SCII63II2"
      },
      {
        "label": "Group or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/ecco%2B%28sweden%29%20ab/5569876674"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Efva Attling",
    "id": "efva-attling",
    "cat": "fashion",
    "scope": "Efva Attling Strategi AB · Attling Holding AB · Efva Attling Stockholm AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Offentliga bolagsuppgifter: omsättning 101,0 mkr 2025. Ersättningsgranskning återstår.",
      "Public company records: SEK 101.0m revenue in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/efva-attling-stockholm-aktiebolag/stockholm/guld-silver-%C3%A4delstenar/2K1R3XII5YEJN"
      },
      {
        "label": "Group or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/efva%2Battling%2Bstockholm%2Bab/5565832614"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);
{const r=data.find(x=>x.name==='Volkswagen Group');r.alias=[r.alias,'Volkswagen Service Sverige AB','Volkswagen Financial Services'].filter(Boolean).join(' · ');r.brandGroups=[...(r.brandGroups||[]),{"label":["Koncernens verksamheter (urval)","Group businesses (selection)"],"names":["Volkswagen Service Sverige AB","Volkswagen Financial Services"],"url":"https://www.vwfs.se/om-oss/bolagsstyrning/agarstruktur.html"}];}

// Coverage-only additions — 2026-12-20.
data.push(...[
  {
    "name": "Auctionet",
    "id": "auctionet",
    "cat": "other",
    "scope": "Auctionet · Stockholms Auktionsverk AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "106 anställda i Stockholms Auktionsverk 2025. Ersättningsgranskning återstår.",
      "106 employees at Stockholms Auktionsverk in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5560303017-Aktiebolaget_Stockholms_Auktionsverk"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://stockholmsauktionsverk.com/en/about-us/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Stockholms Auktionsverk · Uppsala Auktionskammare",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Stockholms Auktionsverk",
          "Uppsala Auktionskammare"
        ],
        "url": "https://stockholmsauktionsverk.com/en/about-us/"
      }
    ]
  },
  {
    "name": "Bonhams",
    "id": "bonhams",
    "cat": "other",
    "scope": "Bonhams 1793 Ltd · Bukowski Auktioner AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "87 anställda i Bukowski Auktioner AB enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "87 employees at Bukowski Auktioner AB according to public company records. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/bukowski%2Bauktioner%2Baktiebolag/5564341369"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://via.tt.se/pressmeddelande/4242143/bukowskis-flyttar-sitt-huvudkontor-till-anrik-byggnad?lang=sv&publisherId=3236798"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Bukowskis",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Bukowskis"
        ],
        "url": "https://via.tt.se/pressmeddelande/4242143/bukowskis-flyttar-sitt-huvudkontor-till-anrik-byggnad?lang=sv&publisherId=3236798"
      }
    ]
  },
  {
    "name": "Airport Retail Group",
    "id": "airport-retail-group",
    "cat": "travel",
    "scope": "Airport Retail Group AS · Airport Retail Sweden AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Svenska rörelsebolaget omsatte 103,9 mkr 2024. Ersättningsgranskning återstår.",
      "Swedish operating company reported SEK 103.9m revenue in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/airport-retail-sweden-ab/h%C3%A4rryda/kl%C3%A4der-skor/2JYLLE3I63II2"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/airport%2Bretail%2Bsweden%2Bab/5560536459"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.argcorporate.no/about"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Airport Retail Sweden",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Airport Retail Sweden"
        ],
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/airport%2Bretail%2Bsweden%2Bab/5560536459"
      }
    ]
  },
  {
    "name": "Bergqvist Skor",
    "id": "bergqvist-skor",
    "cat": "fashion",
    "scope": "Foot News i Sverige AB · Bergqvist Skor AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "56 anställda 2025. Ersättningsgranskning återstår.",
      "56 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/bergqvist%2Bskor%20aktiebolag/5563279750"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://bergqvistskor.se/om-foretaget"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Bo Ohlsson",
    "id": "bo-ohlsson",
    "cat": "other",
    "scope": "Erik A i Malmö AB · Bo Ohlsson i Tomelilla AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "65 anställda och 197,0 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "65 employees and SEK 197.0m revenue in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/bo-ohlsson-i-tomelilla-aktiebolag/tomelilla/detaljhandel-annat/2JZHYL1I63ILV"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5562046549-Bo_Ohlsson_i_Tomelilla_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "BilByter",
    "id": "bilbyter",
    "cat": "auto",
    "scope": "Paganini Holding AB · BilByter Fordon Holding AB · BilByter AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "73 anställda 2025. Ersättningsgranskning återstår.",
      "73 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/bilbyter-ab/link%C3%B6ping/bilar/2K2LKV3I5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.alltombolag.se/foretag/bilbyter-ab-5567254239"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Erlandsons Brygga",
    "id": "erlandsons-brygga",
    "cat": "sport",
    "scope": "Josefsson Konsult AB · Erlandsons Brygga AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Omsättning över 100 mkr enligt senaste offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Revenue above SEK 100m according to latest public company records. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/erlandsons%2Bbrygga%2Bab/5564504180"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.allabolag.se/foretag/erlandsons-brygga-aktiebolag/solna/fritidsb%C3%A5tar-och-utrustning/2K0YMWKI63IGA"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Göinge Bil",
    "id": "goinge-bil",
    "cat": "auto",
    "scope": "Göinge Bil Invest AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Koncernen uppger cirka 250 medarbetare och cirka 2 miljarder kronor i omsättning. Ersättningsgranskning återstår.",
      "The group reports approximately 250 employees and SEK 2bn revenue. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://goingebil.se/kontakt/om-oss"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/kinch%2Bbil%2Bab/5565430070"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/g%C3%B6inge%2Bbil%20aktiebolag/5562689181"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Göinge Bil Väst",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Göinge Bil Väst"
        ],
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/kinch%2Bbil%2Bab/5565430070"
      }
    ]
  },
  {
    "name": "HYMA Skog & Trädgård",
    "id": "hyma-skog-tradgard",
    "cat": "other",
    "scope": "HYMA Skog & Trädgård AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Hylte Jakt & Lantman AB omsatte 596,7 mkr 2025. Ersättningsgranskning återstår.",
      "Hylte Jakt & Lantman AB reported SEK 596.7m revenue in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/hylte-jakt-lantman-ab/hyltebruk/detaljhandel-annat/2K3YRH2I63ILV"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://hyma.se/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Hylte Jakt & Lantman · Maskinklippet",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Hylte Jakt & Lantman",
          "Maskinklippet"
        ],
        "url": "https://hyma.se/"
      }
    ]
  },
  {
    "name": "Growers Group",
    "id": "growers-group",
    "cat": "other",
    "scope": "Growers Group Holding AB · Impecta Fröhandel AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Impecta Fröhandel AB omsatte 145,2 mkr 2025. Ersättningsgranskning återstår.",
      "Impecta Fröhandel AB reported SEK 145.2m revenue in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/impecta-fr%C3%B6handel-ab/julita/blommor-v%C3%A4xter-och-tillbeh%C3%B6r/2JZG6KJI63IUK"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5561963587-Impecta_Frohandel_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.allabolag.se/organisation/impecta-fr%C3%B6handel-ab/julita/butikshandel/2JZG6KJI63ILL"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Impecta Fröhandel",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Impecta Fröhandel"
        ],
        "url": "https://www.ratsit.se/5561963587-Impecta_Frohandel_AB"
      }
    ]
  },
  {
    "name": "Länna Sport",
    "id": "lanna-sport",
    "cat": "sport",
    "scope": "Länna Sport Holding AB · Länna Sport AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "50 anställda och 170,0 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "50 employees and SEK 170.0m revenue in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/l%C3%A4nna-sport-ab/skog%C3%A5s/sport/2JZZS8BI5YHR6"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/l%C3%A4nna%2Bsport%20ab/5562878123"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.lannasport.se/sv/om-oss-pa-lanna-sport"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Mango",
    "id": "mango",
    "cat": "fashion",
    "scope": "Mango MNG S.A. · MANGO Sverige AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "59 anställda i MANGO Sverige AB 2025. Ersättningsgranskning återstår.",
      "59 employees at MANGO Sverige AB in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/mango-sverige-ab/stockholm/konfektion/2K27M45I63II4"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://shop.mango.com/se/sv/privacy-policy"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Najell",
    "id": "najell",
    "cat": "other",
    "scope": "Najell AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Koncernen uppger nettoomsättning 191,8 mkr 2025. Ersättningsgranskning återstår.",
      "The group reports net revenue of SEK 191.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://najell.com/sv-fi/press/najell-okar-omsattningen-30-procent"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5568197494-Najell_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Nordic Knots",
    "id": "nordic-knots",
    "cat": "home",
    "scope": "Nordic Knots AB · founder-controlled business",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Investeraren Creades uppgav cirka 670 mkr i rullande tolvmånadersomsättning 2026 och att grundarna kvarstår som majoritetsägare. Ersättningsgranskning återstår.",
      "Investor Creades reported approximately SEK 670m trailing twelve-month revenue in 2026 and continued founder majority ownership. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.creades.se/pressmeddelanden/pressmeddelanden/2026/creades-investerar-i-nordic-knots/"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5590841317-Nordic_Knots_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Samsonite",
    "id": "samsonite",
    "cat": "fashion",
    "scope": "Samsonite group · Samsonite Europe N.V. · Swedish subsidiary",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "51 anställda i Samsonite AB 2025. Ersättningsgranskning återstår.",
      "51 employees at Samsonite AB in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/samsonite%2Baktiebolag/5564255510"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.allabolag.se/foretag/samsonite-aktiebolag/g%C3%B6teborg/l%C3%A4der-och-l%C3%A4dervaror/2K0TB12I63IIQ"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Stendahls Bil",
    "id": "stendahls-bil",
    "cat": "auto",
    "scope": "Familjen Stendahl Holding AB · Stendahls Bil AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "83 anställda 2025. Ersättningsgranskning återstår.",
      "83 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/stendahls-bil-ab/lilla-edet/bilar/2JYNHA6I5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.alltombolag.se/foretag/stendahls-bil-ab-556062-4446"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Vision Healthcare",
    "id": "vision-healthcare",
    "cat": "health",
    "scope": "Vision Healthcare · Vision Healthcare Nordic AB · Svenskt Kosttillskott AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Svenskt Kosttillskott AB hade 61 anställda 2025. Vision Healthcare bekräftade förvärvet i november 2025. Ersättningsgranskning återstår.",
      "Svenskt Kosttillskott AB had 61 employees in 2025. Vision Healthcare confirmed the acquisition in November 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/svenskt-kosttillskott-ab/kungs%C3%A4ngen/h%C3%A4lsokost-naturl%C3%A4kemedel/2K2WNAEI5YF9E"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.avistahealthcare.com/news_item/vision-healthcare-acquires-svenskt-and-new-care-leading-providers-of-high-quality-supplements-in-sweden-and-the-netherlands/"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.svenskhalsokost.se/information/historia"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Svenskt Kosttillskott · Svensk Hälsokost",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Svenskt Kosttillskott",
          "Svensk Hälsokost"
        ],
        "url": "https://www.svenskhalsokost.se/information/historia"
      }
    ]
  },
  {
    "name": "Söder Sportfiske",
    "id": "soder-sportfiske",
    "cat": "sport",
    "scope": "Cecbra Invest AB · Söder Sportfiske AB (publ)",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Offentliga bolagsuppgifter anger omsättning 245 mkr 2025. Ersättningsgranskning återstår.",
      "Public company records show SEK 245m revenue in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/s%C3%B6der-sportfiske-ab/stockholm/sport/2K26WH3I5YHR6"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/s%C3%B6der%2Bsportfiske%20ab/5566569447"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.sodersportfiske.se/om/om-sodersportfiske/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Sportfishtackle · Fishline",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Sportfishtackle",
          "Fishline"
        ],
        "url": "https://www.sodersportfiske.se/om/om-sodersportfiske/"
      }
    ]
  },
  {
    "name": "Malövikens Mat",
    "id": "malovikens-mat",
    "cat": "food",
    "scope": "Malövikens Mat AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "63 anställda och 407,0 mkr i omsättning 2026. Ingår ej i koncern enligt bolagsuppgifter. Ersättningsgranskning återstår.",
      "63 employees and SEK 407.0m revenue in 2026. Public company records indicate no corporate group. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5591433361-Malovikens_Mat_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.boolag.se/bolag/Mal%C3%B6vikens%20Mat%20AB/5591433361/44de2abd-7444-4482-aa6f-a4170997d950"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Nordeviks Livs",
    "id": "nordeviks-livs",
    "cat": "food",
    "scope": "Nordeviks Livs AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "56 anställda 2025. Ersättningsgranskning återstår.",
      "56 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/nordeviks-livs-aktiebolag/sk%C3%A4rhamn/livsmedel/2K0XQYXI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5564462793-NORDEVIKS_LIVS_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Algots Matmarknad",
    "id": "algots-matmarknad",
    "cat": "food",
    "scope": "Ingemar Redborn Livsmedel AB · Algots Matmarknad i Mönsterås AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Omsättning 194,3 mkr 2026. Ersättningsgranskning återstår.",
      "SEK 194.3m revenue in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/algots-matmarknad-i-m%C3%B6nster%C3%A5s-ab/m%C3%B6nster%C3%A5s/livsmedel/2K3T4L3I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5569286007-Algots_Matmarknad_i_Monsteras_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Alnö detaljhandel",
    "id": "alno-detaljhandel",
    "cat": "food",
    "scope": "Alnö detaljhandel AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Omsättning 120,7 mkr 2025. Ingår ej i koncern enligt bolagsuppgifter. Ersättningsgranskning återstår.",
      "SEK 120.7m revenue in 2025. Public company records indicate no corporate group. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5569748402-Alno_detaljhandel_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5569748402-Alno_detaljhandel_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Alundahallen",
    "id": "alundahallen",
    "cat": "food",
    "scope": "Alundahallen AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Omsättning 143,4 mkr 2025. Ingår ej i koncern enligt bolagsuppgifter. Ersättningsgranskning återstår.",
      "SEK 143.4m revenue in 2025. Public company records indicate no corporate group. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/alundahallen-ab/alunda/livsmedel/2K0BLC2I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5563429058-Alundahallen_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

{const r=data.find(x=>x.name==="Lars Larsen Group");r.alias=[...new Set([...(r.alias||'').split(' · ').filter(Boolean),...["ILVA"]])].join(' · ');r.brandGroups=[...(r.brandGroups||[]),{"label":["Koncernens verksamheter (urval)","Group businesses (selection)"],"names":["ILVA"],"url":"https://ilva.se/pages/om-ilva"}];}

{const r=data.find(x=>x.name==="MEKO");r.alias=[...new Set([...(r.alias||'').split(' · ').filter(Boolean),...["BilXtra","Mekonomen","MECA","MekoPartner","Speedy"]])].join(' · ');r.brandGroups=[...(r.brandGroups||[]),{"label":["Koncernens verksamheter (urval)","Group businesses (selection)"],"names":["BilXtra","Mekonomen","MECA","MekoPartner","Speedy"],"url":"https://www.meko.com/sv/om-oss/affaersomraaden/sverige/"}];}

{const r=data.find(x=>x.name==="City Sparköp");r.alias=[...new Set([...(r.alias||'').split(' · ').filter(Boolean),...["City Brämhult AB","City Centrum i Borås AB","City Fristad AB"]])].join(' · ');r.brandGroups=[...(r.brandGroups||[]),{"label":["Koncernens verksamheter (urval)","Group businesses (selection)"],"names":["City Brämhult AB","City Centrum i Borås AB","City Fristad AB"],"url":"https://www.hitta.se/f%C3%B6retagsinformation/city%2Bspark%C3%B6p%20knalleland%20ab/5561328021"}];}

{const r=data.find(x=>x.name==="Bilkompaniet Dalarna");r.alias=[...new Set([...(r.alias||'').split(' · ').filter(Boolean),...["Bilkompaniet Gävleborg AB"]])].join(' · ');r.brandGroups=[...(r.brandGroups||[]),{"label":["Koncernens verksamheter (urval)","Group businesses (selection)"],"names":["Bilkompaniet Gävleborg AB"],"url":"https://www.ratsit.se/5567359491-Bilkompaniet_Gavleborg_AB"}];}

{const r=data.find(x=>x.name==="Bilkompaniet Dalarna");r.alias=[...new Set([...(r.alias||'').split(' · ').filter(Boolean),...["Bilkompaniet Mitt AB"]])].join(' · ');r.brandGroups=[...(r.brandGroups||[]),{"label":["Koncernens verksamheter (urval)","Group businesses (selection)"],"names":["Bilkompaniet Mitt AB"],"url":"https://www.allabolag.se/foretag/bilkompaniet-mitt-ab/g%C3%A4vle/bilar/2KI1LOGI5YCZW"}];}

{const r=data.find(x=>x.name==="Bilbörsen");r.alias=[...new Set([...(r.alias||'').split(' · ').filter(Boolean),...["Bilbörsen i Norrköping","Bilbörsen i Nyköping"]])].join(' · ');r.brandGroups=[...(r.brandGroups||[]),{"label":["Koncernens verksamheter (urval)","Group businesses (selection)"],"names":["Bilbörsen i Norrköping","Bilbörsen i Nyköping"],"url":"https://bilborsen.com/nyheter/bilborsen-i-linkoping-forvarvar-tb-bil-med-anlaggningar-i-norrkoping-och-nykoping/"}];}

{const r=data.find(x=>x.name==="Torvalla Bil");r.alias=[...new Set([...(r.alias||'').split(' · ').filter(Boolean),...["Torvalla Bil Haninge","Torvalla Bil Värmdö","Torvalla Bil Sätra"]])].join(' · ');r.brandGroups=[...(r.brandGroups||[]),{"label":["Koncernens verksamheter (urval)","Group businesses (selection)"],"names":["Torvalla Bil Haninge","Torvalla Bil Värmdö","Torvalla Bil Sätra"],"url":"https://www.torvallabil.se/guide-inspiration/var-historia/"}];}

{const r=data.find(x=>x.name==="nexeye");r.alias=[...new Set([...(r.alias||'').split(' · ').filter(Boolean),...["eyes + more"]])].join(' · ');r.brandGroups=[...(r.brandGroups||[]),{"label":["Koncernens verksamheter (urval)","Group businesses (selection)"],"names":["eyes + more"],"url":"https://nexeye.com/eyes-more-strengthens-swedish-growth-ambitions-with-appointment-of-head-of-expansion/"}];}

{const r=data.find(x=>x.name==="Global Auto Holdings");r.alias=[...new Set([...(r.alias||'').split(' · ').filter(Boolean),...["Wismo MMC"]])].join(' · ');r.brandGroups=[...(r.brandGroups||[]),{"label":["Koncernens verksamheter (urval)","Group businesses (selection)"],"names":["Wismo MMC"],"url":"https://wismogroup.com/en/about-wismo/"}];}

{const r=data.find(x=>x.name==="Hedin Mobility Group");r.alias=[...new Set([...(r.alias||'').split(' · ').filter(Boolean),...["Hedin MG Sweden"]])].join(' · ');r.brandGroups=[...(r.brandGroups||[]),{"label":["Koncernens verksamheter (urval)","Group businesses (selection)"],"names":["Hedin MG Sweden"],"url":"https://career.hedinmobilitygroup.com/departments/hedin-mg-sweden"}];}

{const r=data.find(x=>x.name==="Carla");r.alias=[...new Set([...(r.alias||'').split(' · ').filter(Boolean),...["Carla Cars AB"]])].join(' · ');r.brandGroups=[...(r.brandGroups||[]),{"label":["Koncernens verksamheter (urval)","Group businesses (selection)"],"names":["Carla Cars AB"],"url":"https://www.allabolag.se/foretag/carla-cars-ab/stockholm/bilar/2KIPYQDI5YCZW"}];}

// Coverage-only additions — 2026-12-20.
data.push(...[
  {
    "name": "Office Depot Sweden",
    "id": "office-depot-sweden",
    "cat": "other",
    "scope": "Office Depot Sweden (Holding) AB · Office Depot Svenska AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "154 anställda 2025; försäljning till privatpersoner via e-handel. Ersättningsgranskning återstår.",
      "154 employees in 2025; sells to private consumers online. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/office%2Bdepot%20svenska%20ab/5560249558"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.officedepot.se/om-oss/forsaljningsvillkor/forsaljningsvillkor-privatperson"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Åkrahallen",
    "id": "akrahallen",
    "cat": "food",
    "scope": "Åkrahallen AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "78 anställda 2025. Ersättningsgranskning återstår.",
      "78 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5565001608-Akrahallen_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Norrbil",
    "id": "norrbil",
    "cat": "auto",
    "scope": "LAL Invest AB · AB Norrbil",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "64 anställda 2025. Ersättningsgranskning återstår.",
      "64 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/ab-norrbil/norrt%C3%A4lje/bilar/2K3CVASI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://norrbil.se/om-oss"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Kronobergs Bilaffär",
    "id": "kronobergs-bilaffar",
    "cat": "auto",
    "scope": "AB Växjö Bilaffär · AB Kronobergs Bilaffär",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "63 anställda 2025. Ersättningsgranskning återstår.",
      "63 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/aktiebolaget-kronobergs-bilaff%C3%A4r/v%C3%A4xj%C3%B6/bilar/2JYLZ0AI5YCZW"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Bilkompaniet Sigoro",
    "id": "bilkompaniet-sigoro",
    "cat": "auto",
    "scope": "Sigoro AB · Bilkompaniet Sigoro AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "56 anställda 2024. Skilt från Bilkompaniet Dalarna. Ersättningsgranskning återstår.",
      "56 employees in 2024. Separate from Bilkompaniet Dalarna. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/bilkompaniet-sigoro-ab/lule%C3%A5/bilar/2JYL34VI5YCZW"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Bilab Kungälv",
    "id": "bilab-kungalv",
    "cat": "auto",
    "scope": "Bilab Kungälv AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "57 anställda 2025. Ersättningsgranskning återstår.",
      "57 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/bilab-kung%C3%A4lv-ab/kung%C3%A4lv/bilar/2JZH029I5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/BILAB%2BKUNG%C3%84LV%20AB/5562001809"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Billdals Stormarknad",
    "id": "billdals-stormarknad",
    "cat": "food",
    "scope": "Andaqu AB · Billdals Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Omsättning 202,5 mkr 2025 enligt bolagsuppgifter. Ersättningsgranskning återstår.",
      "Reported revenue SEK 202.5m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/billdals-stormarknad-ab/billdal/livsmedel/2K408CII5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "C G Livs i Hallstahammar",
    "id": "c-g-livs-i-hallstahammar",
    "cat": "food",
    "scope": "Enars AB · C G Livs i Hallstahammar AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Omsättning 193,8 mkr 2025 enligt bolagsuppgifter. Ersättningsgranskning återstår.",
      "Reported revenue SEK 193.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/c-g-livs-i-hallstahammar-aktiebolag/hallstahammar/livsmedel/2JZVQW9I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5562689769-C_G_Livs_i_Hallstahammar_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "C Holmström Livs",
    "id": "c-holmstrom-livs",
    "cat": "food",
    "scope": "C Holmström Livs AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Omsättning 188,6 mkr 2025 enligt bolagsuppgifter. Ersättningsgranskning återstår.",
      "Reported revenue SEK 188.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/c-holmstr%C3%B6m-livs-aktiebolag/nyk%C3%B6ping/livsmedel/2K1PLEAI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565761938-C_Holmstrom_Livs_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Centrum Livs i Svenljunga",
    "id": "centrum-livs-i-svenljunga",
    "cat": "food",
    "scope": "Centrum Livs i Svenljunga AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Moderbolaget omsatte 209,2 mkr 2025. Centrum i Tranemo ingår i koncernen. Ersättningsgranskning återstår.",
      "Parent reported SEK 209.2m revenue in 2025. Centrum i Tranemo belongs to the group. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/centrum-livs-i-svenljunga-aktiebolag/svenljunga/livsmedel/2K06JMRI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566268081-Centrum_i_Tranemo_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Centrum i Tranemo",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Centrum i Tranemo"
        ],
        "url": "https://www.ratsit.se/5566268081-Centrum_i_Tranemo_AB"
      }
    ]
  },
  {
    "name": "Centralhallen i Sveg",
    "id": "centralhallen-i-sveg",
    "cat": "food",
    "scope": "Centralhallen i Sveg AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Omsättning 142,2 mkr 2025 enligt bolagsuppgifter. Ersättningsgranskning återstår.",
      "Reported revenue SEK 142.2m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/centralhallen-i-sveg-ab/sveg/livsmedel/2K1J0DHI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565454757-Centralhallen_i_Sveg_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Exclusive Cars",
    "id": "exclusive-cars",
    "cat": "auto",
    "scope": "ExSenses AB · Exclusive Cars i Stockholm AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "55 anställda 2025. Ersättningsgranskning återstår.",
      "55 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/exclusive-cars-i-stockholm-ab/h%C3%A4gersten/bilar/2K0P2UUI5YCZW"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Fix My Phone",
    "id": "fix-my-phone",
    "cat": "electronics",
    "scope": "Morad Koncern AB · Fix My Phone Sverige AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "58 anställda 2025; detaljhandel med telekommunikationsutrustning. Ersättningsgranskning återstår.",
      "58 employees in 2025; telecommunications equipment retail. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/fix-my-phone-sverige-ab/g%C3%B6teborg/elektronik-och-telekommunikationsutrustning/2K40N6YI63IFR"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://salja.fixmyphone.se/terms-conditions/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "iPiccolo",
    "id": "ipiccolo",
    "cat": "electronics",
    "scope": "madHat AB · iPiccolo AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "65 anställda och nettoomsättning 597,3 mkr 2025. Ersättningsgranskning återstår.",
      "65 employees and SEK 597.3m net revenue in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/ipiccolo-ab/uppsala/detaljhandel/2K2ITQPI63ILU"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.allabolag.se/bokslut/ipiccolo-ab/uppsala/detaljhandel/2K2ITQPI63ILU"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/-/5567125777"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "inkClub",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "inkClub"
        ],
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/-/5567125777"
      }
    ]
  },
  {
    "name": "MatDax Hagsätra och Hökarängen",
    "id": "matdax-hagsatra-och-hokarangen",
    "cat": "food",
    "scope": "MatDax i Sverige AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "MatDax i Hökarängen omsatte 290,7 mkr 2025. Hagsätra ingår i samma koncern. Högdalen har annan ägare. Ersättningsgranskning återstår.",
      "MatDax Hökarängen reported SEK 290.7m revenue in 2025. Hagsätra belongs to the same group; Högdalen has a different owner. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.ratsit.se/5565894317-MatDax_i_Hokarangen_Aktiebolag"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/matdax%2Bi%2Bsverige%2Bab/5565953295"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "MatDax Hagsätra · MatDax Hökarängen",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "MatDax Hagsätra",
          "MatDax Hökarängen"
        ],
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/matdax%2Bi%2Bsverige%2Bab/5565953295"
      }
    ]
  },
  {
    "name": "MatDax Högdalen",
    "id": "matdax-hogdalen",
    "cat": "food",
    "scope": "EriNik Livs AB · MatDax i Högdalen AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Omsättning 158,2 mkr 2025. Separat koncern från Hagsätra och Hökarängen. Ersättningsgranskning återstår.",
      "Reported revenue SEK 158.2m in 2025. Separate corporate group from Hagsätra and Hökarängen. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matdax-i-h%C3%B6gdalen-aktiebolag/bandhagen/livsmedel/2K1NS3GI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565677308-MatDax_i_Hogdalen_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matvärlden",
    "id": "matvarlden",
    "cat": "food",
    "scope": "Tayli-invest AB · Matvärlden Holding Sverige AB · retail group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Veddesta omsatte 334,6 mkr 2025; Tensta och Kungens Kurva ingår i samma koncern. Ersättningsgranskning återstår.",
      "Veddesta reported SEK 334.6m revenue in 2025; Tensta and Kungens Kurva belong to the same group. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matv%C3%A4rlden-veddesta-ab/j%C3%A4rf%C3%A4lla/livsmedel/2K41VZ6I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5569694754-Matvarlden_Veddesta_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565320024-Matvarlden_Tensta_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5593487126-Matvarlden_Kungens_Kurva_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Matvärlden Veddesta · Matvärlden Tensta · Matvärlden Kungens Kurva",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Matvärlden Veddesta"
        ],
        "url": "https://www.ratsit.se/5569694754-Matvarlden_Veddesta_AB"
      },
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Matvärlden Tensta"
        ],
        "url": "https://www.ratsit.se/5565320024-Matvarlden_Tensta_AB"
      },
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Matvärlden Kungens Kurva"
        ],
        "url": "https://www.ratsit.se/5593487126-Matvarlden_Kungens_Kurva_AB"
      }
    ]
  },
  {
    "name": "Michelsens Bil",
    "id": "michelsens-bil",
    "cat": "auto",
    "scope": "Svedulf Holding AB · Michelsens Bil AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "60 anställda 2025. Ersättningsgranskning återstår.",
      "60 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5562259142-Michelsens_Bil_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5562259142-Michelsens_Bil_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Nordemans Bil",
    "id": "nordemans-bil",
    "cat": "auto",
    "scope": "Mantåget AB · Nordemans Bil AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Omsättning 406,3 mkr 2025 enligt bolagsuppgifter. Ersättningsgranskning återstår.",
      "Reported revenue SEK 406.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/nordemans-bil-aktiebolag/%C3%B6rnsk%C3%B6ldsvik/bilar/2JYYHRTI5YCZW"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

{const r=data.find(x=>x.name==="Göinge Bil");r.alias=[...new Set([...(r.alias||'').split(' · ').filter(Boolean),...["Bilhallen Sydost"]])].join(' · ');r.brandGroups=[...(r.brandGroups||[]),{"label":["Koncernens verksamheter (urval)","Group businesses (selection)"],"names":["Bilhallen Sydost"],"url":"https://www.hitta.se/f%C3%B6retagsinformation/bilhallen%2Bsydost%2Bab/5569257842"}];}

{const r=data.find(x=>x.name==="BHG Group");r.alias=[...new Set([...(r.alias||'').split(' · ').filter(Boolean),...["Vitvaruexperten"]])].join(' · ');r.brandGroups=[...(r.brandGroups||[]),{"label":["Koncernens verksamheter (urval)","Group businesses (selection)"],"names":["Vitvaruexperten"],"url":"https://vitvaruexperten.com/om-oss"}];}

{const r=data.find(x=>x.name==="Bilia");r.alias=[...new Set([...(r.alias||'').split(' · ').filter(Boolean),...["Bilia Center City"]])].join(' · ');r.brandGroups=[...(r.brandGroups||[]),{"label":["Koncernens verksamheter (urval)","Group businesses (selection)"],"names":["Bilia Center City"],"url":"https://www.allabolag.se/foretag/bilia-center-city-ab/danderyd/bilar/2JZNJYXI5YCZW"}];}

// Coverage-only additions — 2026-12-20.
data.push(...[
  {
    "name": "Illum Bolighus",
    "id": "illum-bolighus",
    "cat": "home",
    "scope": "Illum Bolighus A/S · Illums Sverige AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Svenska bolaget omsatte 112,8 mkr 2025. Ersättningsgranskning återstår.",
      "Swedish subsidiary reported SEK 112.8m revenue in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/illums-sverige-ab/malm%C3%B6/m%C3%B6bler/2K34GRFI5YGJV"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/illums%2Bsverige%2Bab/5568135387"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Kontorab",
    "id": "kontorab",
    "cat": "other",
    "scope": "Kontorab AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Omsättning 220,3 mkr 2024; säljer till privatpersoner och företag. Ersättningsgranskning återstår.",
      "Reported revenue SEK 220.3m in 2024; sells to consumers and businesses. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/kontorab-ab/norrk%C3%B6ping/butikshandel-%C3%B6vrigt/2K1I8QFI63ILM"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.kontorab.se/foretaget/foretagsuppgifter"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565418935-Kontorab_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "SF-Bokhandeln",
    "id": "sf-bokhandeln",
    "cat": "books",
    "scope": "SF-Bokhandeln AB (publ) · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "70 anställda 2025; ingår ej i koncern enligt bolagsuppgifter. Ersättningsgranskning återstår.",
      "70 employees in 2025; public company records indicate no corporate group. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.hitta.se/verksamhet/sf-bokhandeln-ab-publ-lqzzkggbx"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5563897478-SF_Bokhandeln_AB_publ"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Slöjd-Detaljer",
    "id": "slojd-detaljer",
    "cat": "other",
    "scope": "Mapeca AB · Slöjd-Detaljer i Skara AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Omsättning 123,2 mkr 2025 enligt bolagsuppgifter. Ersättningsgranskning återstår.",
      "Reported revenue SEK 123.2m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/sl%C3%B6jd-detaljer-i-skara-aktiebolag/skara/postordere-handel/2JYUAKUI5YFIB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5560942350-Slojd_Detaljer_i_Skara_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Tiger of Sweden",
    "id": "tiger-of-sweden",
    "cat": "fashion",
    "scope": "IC Group A/S · Tiger of Sweden AB · Vingåkers Factory Outlet AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Vingåkers Factory Outlet hade 55 anställda 2025 och ingår i Tiger of Sweden. Ersättningsgranskning återstår.",
      "Vingåkers Factory Outlet had 55 employees in 2025 and belongs to Tiger of Sweden. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/ving%C3%A5kers-factory-outlet-ab/ving%C3%A5ker/butikshandel/2K11QJQI63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/ving%C3%A5kers%2Bfactory%2Boutlet%2Bab/5564648870"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Vingåkers Factory Outlet",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Vingåkers Factory Outlet"
        ],
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/ving%C3%A5kers%2Bfactory%2Boutlet%2Bab/5564648870"
      }
    ]
  },
  {
    "name": "Bilgruppen i Norr",
    "id": "bilgruppen-i-norr",
    "cat": "auto",
    "scope": "F & K Bergners Bil Holding AB · Bilgruppen i Norr AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Branschkälla uppger koncernomsättning över 900 mkr och nära 70 anställda 2023; koncernen driver bilhandel på flera orter. Ersättningsgranskning återstår.",
      "Trade press reported group revenue above SEK 900m and nearly 70 employees in 2023; the group operates car dealerships in multiple towns. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://motorbranschen.mrf.se/pa-ny-tjanst-111/"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5593154627-Bilgruppen_i_Norr_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://bilgruppeninorr.se/om-oss/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Bilgruppen i Norr Kramfors · Bilgruppen i Norr Sundsvall · Bilgruppen i Norr Umeå",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Bilgruppen i Norr Kramfors",
          "Bilgruppen i Norr Sundsvall",
          "Bilgruppen i Norr Umeå"
        ],
        "url": "https://bilgruppeninorr.se/om-oss/"
      }
    ]
  },
  {
    "name": "CHIMI",
    "id": "chimi",
    "cat": "fashion",
    "scope": "CHIMI AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Omsättning 162,1 mkr 2025; optikhandel. Ersättningsgranskning återstår.",
      "Reported revenue SEK 162.1m in 2025; eyewear retail. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/chimi-ab/stockholm/optik-och-optisk-utrustning/2KGFVNRI63IJR"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5590502919-CHIMI_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "CyberPhoto",
    "id": "cyberphoto",
    "cat": "electronics",
    "scope": "Tuismitheoir AB · CyberPhoto AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Omsättning över 200 mkr enligt senaste offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Reported revenue above SEK 200m in latest public company records. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/cyberphoto-aktiebolag/ume%C3%A5/postordere-handel/2K1L5JEI5YFIB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Ginza",
    "id": "ginza",
    "cat": "books",
    "scope": "Hans Haraldsson AB · Ginza AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Omsättning 120,9 mkr 2025 enligt bolagsuppgifter. Ersättningsgranskning återstår.",
      "Reported revenue SEK 120.9m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/ginza-ab/nossebro/postordere-handel/2JZQALVI5YFIB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5562435379-Ginza_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Houdini Sportswear",
    "id": "houdini-sportswear",
    "cat": "sport",
    "scope": "Houdini AB · Houdini Sportswear AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Omsättning 234,5 mkr 2025 enligt bolagsuppgifter. Ersättningsgranskning återstår.",
      "Reported revenue SEK 234.5m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/houdini-sportswear-ab/nacka/kl%C3%A4der-skor/2K1ZQYCI63II2"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/houdini%2Bsportswear%20ab/5566235700"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Newport",
    "id": "newport",
    "cat": "home",
    "scope": "Utopia Invest AB · Newport Collection AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Omsättning 241,6 mkr 2025 enligt bolagsuppgifter. Ersättningsgranskning återstår.",
      "Reported revenue SEK 241.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/newport-collection-ab/norrk%C3%B6ping/kl%C3%A4der-skor/2K2SZQUI63II2"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567600118-Newport_Collection_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Sweden BuyersClub",
    "id": "sweden-buyersclub",
    "cat": "other",
    "scope": "Sweden BuyersClub AB (publ) · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Nettoomsättning 103,4 mkr 2025. Babyland övertogs hösten 2026; tidigare operatör har stängt nätbutiken. Ersättningsgranskning återstår.",
      "Net revenue SEK 103.4m in 2025. Babyland was acquired in autumn 2026; former operator closed its online shop. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/bokslut/sweden-buyersclub-ab/skog%C3%A5s/detaljhandel-annat/2KG8P3YI63ILV"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://babyland.se/om-babyland"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Babyland",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Babyland"
        ],
        "url": "https://babyland.se/om-babyland"
      }
    ]
  },
  {
    "name": "Sweef",
    "id": "sweef",
    "cat": "home",
    "scope": "Sweef AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Omsättning 358,0 mkr 2025 enligt bolagsuppgifter. Ersättningsgranskning återstår.",
      "Reported revenue SEK 358.0m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/sweef-ab/stockholm/m%C3%B6bler-inredning-k%C3%B6k-och-belysningsutrustning/2K3CDPLI63IJH"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "iDeal of Sweden",
    "id": "ideal-of-sweden",
    "cat": "electronics",
    "scope": "Laedi BidCo AB · iDeal of Sweden AB (Altor-controlled)",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Omsättning 386,4 mkr 2025 enligt bolagsuppgifter. Ersättningsgranskning återstår.",
      "Reported revenue SEK 386.4m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/ideal-of-sweden-ab/stockholm/elektronik-och-telekommunikationsutrustning/2K3KT6YI63IFR"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/ideal%2Bof%2Bsweden%2Bab/5568897994"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Djerf Avenue",
    "id": "djerf-avenue",
    "cat": "fashion",
    "scope": "Angel Avenue AB · Djerf Avenue AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Omsättning 152,0 mkr 2025 enligt bolagsuppgifter. Ersättningsgranskning återstår.",
      "Reported revenue SEK 152.0m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/djerf-avenue-ab/stockholm/postordere-handel/2KHB5OLI5YFIB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/djerf%2Bavenue%20ab/5591962245"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

{const r=data.find(x=>x.name==="BHG Group");r.alias=[...new Set([...(r.alias||'').split(' · ').filter(Boolean),...["Sleepo"]])].join(' · ');r.brandGroups=[...(r.brandGroups||[]),{"label":["Koncernens verksamheter (urval)","Group businesses (selection)"],"names":["Sleepo"],"url":"https://www.ratsit.se/5568570146-Sleepo_AB"}];}

{const r=data.find(x=>x.name==="KGK Holding");r.alias=[...new Set([...(r.alias||'').split(' · ').filter(Boolean),...["KGK Motor"]])].join(' · ');r.brandGroups=[...(r.brandGroups||[]),{"label":["Koncernens verksamheter (urval)","Group businesses (selection)"],"names":["KGK Motor"],"url":"https://kgk.com/company/kgk-motor-ab/"}];}

// Coverage-only additions; no remuneration figures inferred.
data.push(...[
  {
    "name": "Kaplans Ädelmetall",
    "id": "kaplans-adelmetall",
    "cat": "other",
    "scope": "Midato Holding AB · Kaplans Safir AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Omsättning 539,9 mkr 2025 enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Reported revenue SEK 539.9m in 2025 according to public company records. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.ratsit.se/5564925773-Kaplans_Safir_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.kaplansadelmetall.se/hjalp/affarsvillkor"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Candy World",
    "id": "candy-world",
    "cat": "food",
    "scope": "Candy World Sweden AB · retail group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Omsättning 432,9 mkr 2025 enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Reported revenue SEK 432.9m in 2025 according to public company records. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/candy-world-sweden-ab/haparanda/livsmedel/2K2JK81I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/candy%2Bworld%2Bsweden%2Bab/5567160097"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://candyworld.se/om-candy-world/vaar-historia/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Supermarket Hjärnarp",
    "id": "ica-supermarket-hjarnarp",
    "cat": "food",
    "scope": "Aron Johansson i Hjärnarp aktiebolag · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Omsättning 229,1 mkr 2025 enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Reported revenue SEK 229.1m in 2025 according to public company records. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/aron-johansson-i-hj%C3%A4rnarp-aktiebolag/hj%C3%A4rnarp/livsmedel/2JZJ3A2I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5562099290-Aron_Johansson_i_Hjarnarp_aktiebolag"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ica.se/butiker/supermarket/angelholm/ica-supermarket-hjarnarp-1003675/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "BEGE Mat",
    "id": "bege-mat",
    "cat": "food",
    "scope": "Bege Mat Köttspecialisten AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Omsättning 179,9 mkr 2025 enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Reported revenue SEK 179.9m in 2025 according to public company records. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/bege-mat-k%C3%B6ttspecialisten-ab/falkenberg/livsmedel/2JZ1GUVI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5561277079-Bege_Mat_Kottspecialisten_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "24.se",
    "id": "24-se",
    "cat": "other",
    "scope": "24 se Sverige Holding AB · 24 se Sverige AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Omsättning 217,9 mkr 2025 enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Reported revenue SEK 217.9m in 2025 according to public company records. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/24-se-sverige-ab/kalmar/postordere-handel/2K0XCXDI5YFIB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5564444593-24_se_Sverige_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Anders Gustafsson Livs",
    "id": "anders-gustafsson-livs",
    "cat": "food",
    "scope": "Anders Gustafsson Livs Aktiebolag · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Omsättning 147,8 mkr 2025 enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Reported revenue SEK 147.8m in 2025 according to public company records. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/anders-gustafsson-livs-aktiebolag/nykvarn/livsmedel/2K1DEWSI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565193660-Anders_Gustafsson_Livs_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Coverage-only additions; no remuneration figures inferred.
data.push(...[
  {
    "name": "Djurfarmacia",
    "id": "djurfarmacia",
    "cat": "health",
    "scope": "Djurfarmacia Sverige AB · independent pharmacy",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 557,2 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 557.2m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/djurfarmacia-sverige-ab/trollh%C3%A4ttan/butikshandel/2K2MZ2XI63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567319321-Djurfarmacia_Sverige_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.djurfarmacia.se/om-oss/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Handelshuset Åke Karlsson",
    "id": "handelshuset-ake-karlsson",
    "cat": "food",
    "scope": "CMK Livs AB · AB Handelshuset Åke Karlsson i Svedala",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 276,6 mkr 2026. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 276.6m in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/ab-handelshuset-%C3%A5ke-karlsson-i-svedala/svedala/livsmedel/2JZKCQBI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5562158195-AB_Handelshuset_Ake_Karlsson_i_Svedala"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Göksäter",
    "id": "goksater",
    "cat": "other",
    "scope": "Aktiebolaget Arvid Eriksson · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 153,5 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 153.5m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/aktiebolaget-arvid-eriksson/hen%C3%A5n/detaljhandel-annat/2JYZMVTI63ILV"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5561191577-Aktiebolaget_Arvid_Eriksson"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/verksamhet/arvid-eriksson-goksater-kcqvxdlst"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Bengt i Örkelljunga",
    "id": "bengt-i-orkelljunga",
    "cat": "auto",
    "scope": "Bengt i Örkelljunga Aktiebolag · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 378,9 mkr 2024. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 378.9m in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/bengt-i-%C3%B6rkelljunga-aktiebolag/%C3%B6rkelljunga/husvagnar-husbilar/2JZ6APDI5YF8H"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5561502385-Bengt_i_Orkelljunga_Aktiebolag"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.fragus.com/se/om-oss/vara-partners-och-kunder/bengt-i-orkelljunga/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Supermarket Gamleby",
    "id": "ica-supermarket-gamleby",
    "cat": "food",
    "scope": "BF Livs Aktiebolag · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 133,7 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 133.7m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/bf-livs-aktiebolag/gamleby/livsmedel/2K1HBPHI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565376133-BF_Livs_Aktiebolag"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://vakanser.se/jobb/sommarjobba%2Bsom%2Bbutiksmedarbetare%2Bi%2Bgamleby%2B3/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "BGF-butikerna",
    "id": "bgf-butikerna",
    "cat": "food",
    "scope": "BGF Invest AB · BGF-butikerna i Linköping AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 163,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 163.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/bgf-butikerna-i-link%C3%B6ping-ab/link%C3%B6ping/livsmedel/2K1GCGDI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565330445-BGF_butikerna_i_Linkoping_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Boströms",
    "id": "bostroms",
    "cat": "food",
    "scope": "Nedobtam Livs AB · Boström Centrum Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 193,3 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 193.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/bostr%C3%B6m-centrum-aktiebolag/lilla-edet/livsmedel/2JYRV1UI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/bostr%C3%B6m%2Bcentrum%2Bab/5560828914"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Citybutikerna i Göteborg",
    "id": "citybutikerna-i-goteborg",
    "cat": "food",
    "scope": "S Cherif Holding AB · Citybutikerna Direkt i Göteborg AB · Citybutikerna i Göteborg AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 155,9 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 155.9m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/citybutikerna-direkt-i-g%C3%B6teborg-ab/g%C3%B6teborg/livsmedel/2K2CEN8I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566826276-Citybutikerna_Direkt_i_Goteborg_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/citybutikerna%2Bi%20g%C3%B6teborg%20aktiebolag/5565724506"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Kvantum Södra Sandby",
    "id": "ica-kvantum-sodra-sandby",
    "cat": "food",
    "scope": "EAD Holding AB · EAD Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 229,7 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 229.7m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/ead-livs-ab/s%C3%B6dra-sandby/livsmedel/2K2L66CI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567235204-EAD_Livs_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/verksamhet/ica-kvantum-sodra-sandby-kcqudkmu"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Supermarket Odengatan",
    "id": "ica-supermarket-odengatan",
    "cat": "food",
    "scope": "Emelie Lindholm Livs AB · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 185,7 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 185.7m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/emelie-lindholm-livs-ab/stockholm/livsmedel/2K1YCIXI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566170345-Emelie_Lindholm_Livs_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/emelie%2Blindholm%2Blivs%2Bab/5566170345"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Ess-Farin",
    "id": "ess-farin",
    "cat": "food",
    "scope": "Ess-Farin Aktiebolag · independent grocery retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 174,8 mkr 2026. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 174.8m in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/ess-farin-aktiebolag/%C3%A5rsta/livsmedel/2JZFM8BI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5561937227-Ess_Farin_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Einifer Livs",
    "id": "einifer-livs",
    "cat": "food",
    "scope": "Einifer AB · Einifer Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 129,0 mkr 2026. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 129.0m in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/einifer-livs-ab/hemse/livsmedel/2KI6WOUI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5593443582-Einifer_Livs_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Supermarket Olskroken",
    "id": "ica-supermarket-olskroken",
    "cat": "food",
    "scope": "Ekenbergs Livs AB · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 205,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 205.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/ekenbergs-livs-ab/g%C3%B6teborg/livsmedel/2JYSCNII5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5560851726-Ekenbergs_Livs_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/ekenbergs%2Blivs%2Bab/5560851726"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Ekängens Matmarknad",
    "id": "ekangens-matmarknad",
    "cat": "food",
    "scope": "Ekängens Matmarknad AB · independent grocery retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 311,3 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 311.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/ek%C3%A4ngens-matmarknad-ab/eskilstuna/livsmedel/2K3ZBDYI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5569574758-Ekangens_Matmarknad_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Eslövs Matmarknad",
    "id": "eslovs-matmarknad",
    "cat": "food",
    "scope": "Eslövs Matmarknad AB · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 259,4 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 259.4m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/esl%C3%B6vs-matmarknad-ab/esl%C3%B6v/livsmedel/2K22HAZI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.bolagsfakta.se/5566363163-Eslovs_Matmarknad_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Coverage-only additions; no remuneration figures inferred.
data.push(...[
  {
    "name": "Floragatans Livs",
    "id": "floragatans-livs",
    "cat": "food",
    "scope": "Floragatans Livs AB · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 232,6 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 232.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/floragatans-livs-ab/uddevalla/livsmedel/2K2M4BVI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567279467-Floragatans_Livs_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Frevil Matmarknad",
    "id": "frevil-matmarknad",
    "cat": "food",
    "scope": "Frevil Matmarknad AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 193,2 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 193.2m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/frevil-matmarknad-ab/farsta/livsmedel/2K408CYI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5569617490-Frevil_Matmarknad_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Granen Livs i Vilhelmina",
    "id": "granen-livs-i-vilhelmina",
    "cat": "food",
    "scope": "Granen Livs i Vilhelmina Aktiebolag · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 145,4 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 145.4m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/granen-livs-i-vilhelmina-aktiebolag/vilhelmina/livsmedel/2JZG9SGI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5561967760-Granen_Livs_i_Vilhelmina_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Grums Matmarknad",
    "id": "grums-matmarknad",
    "cat": "food",
    "scope": "Dahlman Invest AB · Grums Matmarknad Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 135,1 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 135.1m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/grums-matmarknad-aktiebolag/grums/livsmedel/2JZFYOCI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565758074-Dahlman_Invest_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Gustaf Bengtssons Livsmedels",
    "id": "gustaf-bengtssons-livsmedels",
    "cat": "food",
    "scope": "Gustaf Bengtssons Livsmedels Aktiebolag · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 151,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 151.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/gustaf-bengtssons-livsmedels-aktiebolag/str%C3%A4ngn%C3%A4s/livsmedel/2JYPTFII5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5560733502-Gustaf_Bengtssons_Livsmedels_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "GW'son Matmarknad",
    "id": "gwson-matmarknad",
    "cat": "food",
    "scope": "GW'son Matmarknad AB · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 109,9 mkr 2026. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 109.9m in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/gwson-matmarknad-ab/falk%C3%B6ping/livsmedel/2JZGXGJI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5561998435-GWson_Matmarknad_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Gislaved Stormarknad",
    "id": "gislaved-stormarknad",
    "cat": "food",
    "scope": "Ansu Holding i Finnveden AB · Gislaved Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 224,9 mkr 2026. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 224.9m in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/gislaved-stormarknad-ab/gislaved/butikshandel/2K1XWEVI63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566149463-Gislaved_Stormarknad_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Kvantum Gottsunda",
    "id": "ica-kvantum-gottsunda",
    "cat": "food",
    "scope": "Gottsunda Livs AB · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 193,6 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 193.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/gottsunda-livs-ab/uppsala/k%C3%B6ttprodukter-slakteriprodukter/2K1AV8KI5YFPW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565074852-Gottsunda_Livs_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ica.se/butiker/kvantum/uppsala/ica-kvantum-gottsunda-1004218/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Göteborgs Orienthus",
    "id": "goteborgs-orienthus",
    "cat": "food",
    "scope": "Göteborgs Orienthus AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 348,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 348.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/g%C3%B6teborgs-orienthus-ab/g%C3%B6teborg/butikshandel/2K235PWI63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566394804-Goteborgs_Orienthus_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.goteborgsorienthus.se/om-oss"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Götenehallen",
    "id": "gotenehallen",
    "cat": "food",
    "scope": "Carl-Johan Olofsson Livs i Götene Aktiebolag · Götenehallen Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 237,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 237.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/g%C3%B6tenehallen-aktiebolag/g%C3%B6tene/livsmedel/2JZAA7QI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5561688374-Gotenehallen_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Görans Supermat i Alvesta",
    "id": "gorans-supermat-i-alvesta",
    "cat": "food",
    "scope": "Görans Supermat i Alvesta AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 163,0 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 163.0m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/g%C3%B6rans-supermat-i-alvesta-ab/alvesta/livsmedel/2K2B9JZI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566773023-Gorans_Supermat_i_Alvesta_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Holmströms Mat",
    "id": "holmstroms-mat",
    "cat": "food",
    "scope": "Ulf Holmström Förvaltning Aktiebolag · Holmströms Mat Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 199,7 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 199.7m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/holmstr%C3%B6ms-mat-aktiebolag/stockholm/livsmedel/2K1LCO1I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565564001-Holmstroms_Mat_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Affärsbyggarna",
    "id": "affarsbyggarna",
    "cat": "food",
    "scope": "Affärsbyggarna Holding i Sverige AB · Hamnens Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 116,7 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 116.7m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/hamnens-livs-ab/gustavsberg/livsmedel/2K3PB2VI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5569107799-Hamnens_Livs_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567952196-Affarsbyggarna_Holding_i_Sverige_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Framkomp",
    "id": "framkomp",
    "cat": "food",
    "scope": "Framkomp AB · Handelsbröderna i Tyresö AB · Livsbröderna Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 344,4 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 344.4m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/handelsbr%C3%B6derna-i-tyres%C3%B6-ab/tyres%C3%B6/butikshandel/2K1AUFHI63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565073805-Handelsbroderna_i_Tyreso_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5564726809-Livsbroderna_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Hellberg & Jagebro",
    "id": "hellberg-jagebro",
    "cat": "food",
    "scope": "Hellberg & Jagebro Invest AB · Hellberg & Jagebro Livs i Kinna AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 161,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 161.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/hellberg-jagebro-livs-i-kinna-ab/kinna/livsmedel/2K2C72JI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566816459-Hellberg_%26_Jagebro_Livs_i_Kinna_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Hjälmen Livs",
    "id": "hjalmen-livs",
    "cat": "food",
    "scope": "HACVO Group AB · Hjälmen Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 184,7 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 184.7m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/hj%C3%A4lmen-livs-ab/uddevalla/catering/2KH5FMFI5YDHZ"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5591695191-Hjalmen_Livs_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Hofås Specerihandel",
    "id": "hofas-specerihandel",
    "cat": "food",
    "scope": "Piclo Livs AB · Hofås Specerihandel AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 365,4 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 365.4m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/hof%C3%A5s-specerihandel-ab/hov%C3%A5s/livsmedel/2JZVUOUI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5562694686-Hofas_Specerihandel_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Håkan Andersson Livsmedel",
    "id": "hakan-andersson-livsmedel",
    "cat": "food",
    "scope": "Håkan Andersson Livsmedel Aktiebolag · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 161,7 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 161.7m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/h%C3%A5kan-andersson-livsmedel-aktiebolag/tanumshede/livsmedel/2JZEAT9I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5561875773-Hakan_Andersson_Livsmedel_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Coverage-only additions; no remuneration figures inferred.
data.push(...[
  {
    "name": "ICA Maxi Härnösand",
    "id": "ica-maxi-harnosand",
    "cat": "food",
    "scope": "Forsa detaljhandel AB · Högakustens Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 256,6 mkr 2026. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 256.6m in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5593051096-Hogakustens_Stormarknad_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5590650825-Forsa_detaljhandel_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5593051096-Hogakustens_Stormarknad_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Ingemar Larsson i Perstorp",
    "id": "ingemar-larsson-i-perstorp",
    "cat": "food",
    "scope": "Ingemar Larsson i Perstorp AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 136,9 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 136.9m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/ingemar-larsson-i-perstorp-ab/perstorp/livsmedel/2JYDZZ6I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5560182114-Ingemar_Larsson_i_Perstorp_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "J Rosberg Livsmedel",
    "id": "j-rosberg-livsmedel",
    "cat": "food",
    "scope": "J Rosberg Livsmedel AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 149,5 mkr 2026. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 149.5m in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/j-rosberg-livsmedel-ab/skan%C3%B6r/livsmedel/2JYSFGII5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5560855362-J_Rosberg_Livsmedel_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Jessica Livs",
    "id": "jessica-livs",
    "cat": "food",
    "scope": "UJUJ Holding AB · Jessica Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 246,2 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 246.2m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/jessica%2Blivs%2Bab/5565614061"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565614061-Jessica_Livs_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Joakim Gustavsson Livsmedel",
    "id": "joakim-gustavsson-livsmedel",
    "cat": "food",
    "scope": "Joakim Gustavsson Holding AB · Joakim Gustavsson Livsmedel AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 259,7 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 259.7m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/joakim-gustavsson-livsmedel-ab/h%C3%A4sselby/livsmedel/2K1YTOSI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566192588-Joakim_Gustavsson_Livsmedel_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Jojas Livs",
    "id": "jojas-livs",
    "cat": "food",
    "scope": "Jojas Livs AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 135,2 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 135.2m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/jojas-livs-ab/hedemora/livsmedel/2K21OIPI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566325857-Jojas_Livs_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Kvantum Nacksta",
    "id": "kvantum-nacksta",
    "cat": "food",
    "scope": "Kvantum Nacksta AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 242,4 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 242.4m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/kvantum-nacksta-ab/sundsvall/livsmedel/2K1O73EI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565696746-Kvantum_Nacksta_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Lindqvists Livs",
    "id": "lindqvists-livs",
    "cat": "food",
    "scope": "IsElin Förvaltning AB · Lindqvists Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 268,9 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 268.9m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/lindqvists-livs-ab/vimmerby/livsmedel/2JZDOQYI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5590261763-IsElin_Forvaltning_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Listerhallen",
    "id": "listerhallen",
    "cat": "food",
    "scope": "Listerhallen Invest AB · Listerhallen Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 246,9 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 246.9m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/listerhallen-aktiebolag/s%C3%B6lvesborg/livsmedel/2K0UFLJI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/LISTERHALLEN%2BAKTIEBOLAG/5564308087"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Landvetter Stormarknad",
    "id": "landvetter-stormarknad",
    "cat": "food",
    "scope": "Landvetter Stormarknad AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 447,6 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 447.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/landvetter-stormarknad-ab/landvetter/livsmedel/2K1J6HPI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565462685-Landvetter_Stormarknad_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Lucu Food",
    "id": "lucu-food",
    "cat": "food",
    "scope": "Lucu Group AB · Lucu Food i Malmö Aktiebolag · Lucu Food i Helsingborg AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 244,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 244.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/lucu-food-i-malm%C3%B6-aktiebolag/malm%C3%B6/m%C3%B6bler-hush%C3%A5llsartiklar-och-j%C3%A4rnvaror-agentur/2K2ET2VI63IJG"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5590580501-Lucu_Group_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.lucufood.se/"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.allabolag.se/foretag/lucu-food-i-helsingborg-ab/helsingborg/livsmedel/2KGBIRZI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Lucu Food Malmö · Lucu Food Helsingborg",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Lucu Food Malmö",
          "Lucu Food Helsingborg"
        ],
        "url": "https://www.ratsit.se/5590580501-Lucu_Group_AB"
      }
    ]
  },
  {
    "name": "Lycksele Mat",
    "id": "lycksele-mat",
    "cat": "food",
    "scope": "SH Livsmedel AB · Lycksele Mat AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 219,6 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 219.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/lycksele-mat-ab/lycksele/livsmedel/2K2TPBNI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567633267-Lycksele_Mat_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Magnussons Livs i Tibro",
    "id": "magnussons-livs-i-tibro",
    "cat": "food",
    "scope": "Mat Mor AB · Magnussons livs i Tibro AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 182,7 mkr 2026. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 182.7m in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/magnussons-livs-i-tibro-ab/tibro/butikshandel/2JYN6I6I63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5560610478-Magnussons_livs_i_Tibro_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Malmborgs Erikslust",
    "id": "ica-malmborgs-erikslust",
    "cat": "food",
    "scope": "Malmborg Erikslust Holding AB · Malmborg Erikslust Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 232,3 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 232.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/malmborg-erikslust-aktiebolag/malm%C3%B6/livsmedel/2JZ9TUAI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5561667154-Malmborg_Erikslust_Aktiebolag"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ica-historien.se/artiklar/ica-malmborgs-erikslust-malmo/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Malmborgs Caroli",
    "id": "ica-malmborgs-caroli",
    "cat": "food",
    "scope": "Malmborgs Caroli City AB · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 254,2 mkr 2026. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 254.2m in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/malmborgs-caroli-city-ab/malm%C3%B6/livsmedel/2K1SB7VI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565888715-Malmborgs_Caroli_City_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ica-historien.se/artiklar/ica-malmborgs-caroli-malmo/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Markant i Markaryd",
    "id": "markant-i-markaryd",
    "cat": "food",
    "scope": "C.N Affärsutveckling AB · 3C Affärsutveckling AB · Markant i Markaryd Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 201,1 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 201.1m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/markant-i-markaryd-aktiebolag/markaryd/livsmedel/2JZALDWI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/markant%2Bi%20markaryd%20aktiebolag/5561702852"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Kvantum MM Skene",
    "id": "ica-kvantum-mm-skene",
    "cat": "food",
    "scope": "Mat i Mark Holding AB · Mat i Mark AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 284,6 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 284.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/mat-i-mark-ab/skene/livsmedel/2JYK1IYI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5560464058-Mat_i_Mark_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.lakemedelsverket.se/sv/handel-med-lakemedel/foretag-som-saljer-lakemedel-via-e-handel/sok-foretag-med-e-handel/e-handlare/z00870/mat-i-mark-ab"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matbolaget i Järvsö",
    "id": "matbolaget-i-jarvso",
    "cat": "food",
    "scope": "Järvsö Mat Center AB · Matbolaget i Järvsö AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 118,7 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 118.7m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matbolaget-i-j%C3%A4rvs%C3%B6-ab/j%C3%A4rvs%C3%B6/livsmedel/2K1FQG5I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565301925-Matbolaget_i_Jarvso_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matmeckarna",
    "id": "matmeckarna",
    "cat": "food",
    "scope": "Matmeckarna AB · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 157,4 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 157.4m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matmeckarna-ab/lund/livsmedel/2JZX62HI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.bolagsfakta.se/5562756089-Matmeckarna_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Maxi Mellbystrand",
    "id": "ica-maxi-mellbystrand",
    "cat": "food",
    "scope": "Mellby Retail AB · Maxi i Mellbystrand AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 320,7 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 320.7m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/maxi-i-mellbystrand-ab/mellbystrand/livsmedel/2K1L27KI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565550448-Maxi_i_Mellbystrand_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Coverage-only additions; no remuneration figures inferred.
data.push(...[
  {
    "name": "MTL Mat",
    "id": "mtl-mat",
    "cat": "food",
    "scope": "MTL Mat AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 138,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 138.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/mtl-mat-ab/b%C3%A5stad/livsmedel/2K3QB7FI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.bolagsfakta.se/5569154619-MTL_Mat_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Mat & Mera i Vallentuna",
    "id": "mat-mera-i-vallentuna",
    "cat": "food",
    "scope": "Mat & Mera i Vallentuna AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 350,7 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 350.7m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/mat-mera-i-vallentuna-ab/vallentuna/livsmedel/2K1QV3VI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565821179-Mat_%26_Mera_i_Vallentuna_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Mat i Alvik",
    "id": "mat-i-alvik",
    "cat": "food",
    "scope": "Höst Holding AB · Mat i Alvik AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 146,1 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 146.1m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/mat-i-alvik-ab/bromma/livsmedel/2K489MKI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matbutik i Avesta",
    "id": "matbutik-i-avesta",
    "cat": "food",
    "scope": "Alwito Invest AB · Matbutik i Avesta AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 172,6 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 172.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matbutik-i-avesta-ab/avesta/livsmedel/2K34RXFI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matbutiken Vällebergsvägen",
    "id": "matbutiken-vallebergsvagen",
    "cat": "food",
    "scope": "Rosins Förvaltning AB · Matbutiken Vällebergsvägen AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 150,1 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 150.1m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5590159553-Matbutiken_Vallebergsvagen_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5590159553-Matbutiken_Vallebergsvagen_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matbutiken i Hässelby Torg",
    "id": "matbutiken-i-hasselby-torg",
    "cat": "food",
    "scope": "Kjell Mattsson Livs Aktiebolag · Matbutiken i Hässelby Torg AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 164,9 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 164.9m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matbutiken-i-h%C3%A4sselby-torg-ab/h%C3%A4sselby/livsmedel/2K3ZWQBI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5569602419-Matbutiken_i_Hasselby_Torg_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matbutiken i Lindbacka",
    "id": "matbutiken-i-lindbacka",
    "cat": "food",
    "scope": "LuWalto Invest AB · Matbutiken i Lindbacka AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 164,7 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 164.7m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.starkabolag.se/foretag/matbutiken-i-lindbacka-ab-5590543376"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.allabolag.se/foretag/matbutiken-i-lindbacka-ab/g%C3%A4vle/livsmedel/2KGGQVKI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matbutiken i Nora",
    "id": "matbutiken-i-nora",
    "cat": "food",
    "scope": "Nicolippa AB · Matbutiken i Nora AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 194,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 194.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5568219470-Matbutiken_i_Nora_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567494058-Nicolippa_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matbutiken i Skurup",
    "id": "matbutiken-i-skurup",
    "cat": "food",
    "scope": "Fridens Livs AB · Matbutiken i Skurup AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 196,6 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 196.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matbutiken-i-skurup-ab/skurup/livsmedel/2KHUCHRI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5592857535-Matbutiken_i_Skurup_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Supermarket Töcksfors",
    "id": "ica-supermarket-tocksfors",
    "cat": "food",
    "scope": "Araps Livsmedel Aktiebolag · Matbutiken i Töcksfors AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 214,3 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 214.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matbutiken-i-t%C3%B6cksfors-ab/t%C3%B6cksfors/livsmedel/2KGAWHNI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/ica%2Bsupermarket%2Bt%C3%B6cksfors/t%C3%B6cksfors/jccqqyio"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matbutiken i Ulricehamn",
    "id": "matbutiken-i-ulricehamn",
    "cat": "food",
    "scope": "Strandvägens Matmarknad AB · Matbutiken i Ulricehamn AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 170,4 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 170.4m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5590860507-Matbutiken_i_Ulricehamn_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/matbutiken%2Bi%20ulricehamn%20ab/5590860507"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matbutiken i Värnhem",
    "id": "matbutiken-i-varnhem",
    "cat": "food",
    "scope": "Robert Strand Livs AB · Matbutiken i Värnhem AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 218,4 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 218.4m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5590270723-Matbutiken_i_Varnhem_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5590270723-Matbutiken_i_Varnhem_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matbutiken i Åhus",
    "id": "matbutiken-i-ahus",
    "cat": "food",
    "scope": "Matbutiken i Åhus AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 260,4 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 260.4m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matbutiken-i-%C3%A5hus-ab/%C3%A5hus/livsmedel/2KIK5E7I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.bolagsfakta.se/5594061391-Matbutiken_i_Ahus_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matbutiken i Åmål",
    "id": "matbutiken-i-amal",
    "cat": "food",
    "scope": "Matbutiken i Åmål AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 133,3 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 133.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matbutiken-i-%C3%A5m%C3%A5l-ab/%C3%A5m%C3%A5l/livsmedel/2K3GT2BI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.bolagsfakta.se/5568711203-Matbutiken_i_Amal_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matdestinationen i Säffle",
    "id": "matdestinationen-i-saffle",
    "cat": "food",
    "scope": "ELAS Holding AB · Matdestinationen i Säffle AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 180,8 mkr 2026. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 180.8m in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matdestinationen-i-s%C3%A4ffle-ab/s%C3%A4ffle/livsmedel/2K3ZWVTI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matmarknaden Södermalm",
    "id": "matmarknaden-sodermalm",
    "cat": "food",
    "scope": "Thomas Bergman Invest AB · Matmarknaden Södermalm AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 303,6 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 303.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matmarknaden-s%C3%B6dermalm-ab/stockholm/livsmedel/2KGWIMII5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matmarknaden i Arenastaden",
    "id": "matmarknaden-i-arenastaden",
    "cat": "food",
    "scope": "Mosica Invest AB · Matmarknaden i Arenastaden AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 220,6 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 220.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matmarknaden-i-arenastaden-ab/solna/livsmedel/2K435L5I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matmarknaden i Hammarö",
    "id": "matmarknaden-i-hammaro",
    "cat": "food",
    "scope": "Olivia Ejerfeldt Holding AB · Matmarknaden i Hammarö AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 270,7 mkr 2026. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 270.7m in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matmarknaden-i-hammar%C3%B6-ab/hammar%C3%B6/livsmedel/2KGAPBDI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matmarknaden i Kista Galleria",
    "id": "matmarknaden-i-kista-galleria",
    "cat": "food",
    "scope": "Frösåkers Livs AB · Matmarknaden i Kista Galleria AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 239,1 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 239.1m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matmarknaden-i-kista-galleria-ab/kista/livsmedel/2KGNJO6I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Kvantum Kvissleby",
    "id": "ica-kvantum-kvissleby",
    "cat": "food",
    "scope": "KE i Kvissleby AB · Matmarknaden i Kvissleby AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 200,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 200.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.hitta.se/verksamhet/matmarknaden-i-kvissleby-ab-fiobjpuf"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5590159694-Matmarknaden_i_Kvissleby_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.eniro.se/ica%2Bkvantum%2Bkvissleby%2Bkvissleby/3514056/firma"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matmarknaden i Mölndal",
    "id": "matmarknaden-i-molndal",
    "cat": "food",
    "scope": "Köpman Invest AB · Matmarknaden i Mölndal AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 242,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 242.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matmarknaden-i-m%C3%B6lndal-ab/m%C3%B6lndal/livsmedel/2KGGPW1I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matmarknaden i Teleborg",
    "id": "matmarknaden-i-teleborg",
    "cat": "food",
    "scope": "Matmarknaden i Teleborg AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 210,0 mkr 2026. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 210.0m in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matmarknaden-i-teleborg-ab/v%C3%A4xj%C3%B6/livsmedel/2KGAP9ZI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5590261367-Matmarknaden_i_Teleborg_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matmarknaden i Vallaskogen",
    "id": "matmarknaden-i-vallaskogen",
    "cat": "food",
    "scope": "Vallaskogens Livs AB · Matmarknaden i Vallaskogen AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 276,0 mkr 2024. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 276.0m in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matmarknaden-i-vallaskogen-ab/ludvika/livsmedel/2KGGPT2I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Kvantum Värnamo",
    "id": "ica-kvantum-varnamo",
    "cat": "food",
    "scope": "Apladalens förvaltnings AB · Matmästaren Värnamo AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 297,6 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 297.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matm%C3%A4staren-v%C3%A4rnamo-ab/v%C3%A4rnamo/livsmedel/2K2WYUAI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.fri-kopenskap.se/article/view/1205648/stark_tillvaxt_for_ica_kvantumbutikenvarit_framatlutade_i_manga_ar"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matpartner Stockholm",
    "id": "matpartner-stockholm",
    "cat": "food",
    "scope": "Matpartner Stockholm Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 170,7 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 170.7m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matpartner-stockholm-aktiebolag/stockholm/livsmedel/2K2BCMOI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566777008-Matpartner_Stockholm_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Mattemplet i Sollefteå",
    "id": "mattemplet-i-solleftea",
    "cat": "food",
    "scope": "Altine Invest AB · Mattemplet i Sollefteå AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 224,1 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 224.1m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/mattemplet-i-sollefte%C3%A5-ab/sollefte%C3%A5/livsmedel/2K3EUMVI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5568619927-Mattemplet_i_Solleftea_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Mer Smak Livs",
    "id": "mer-smak-livs",
    "cat": "food",
    "scope": "Mer Smak Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 306,3 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 306.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/mer-smak-livs-ab/v%C3%A4ster%C3%A5s/livsmedel/2KIVQBPI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5594601733-Mer_Smak_Livs_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Olofströms Storbutik",
    "id": "olofstroms-storbutik",
    "cat": "food",
    "scope": "Olofströms Storbutik AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 251,8 mkr 2026. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 251.8m in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/olofstr%C3%B6ms-storbutik-ab/olofstr%C3%B6m/livsmedel/2KGW2NJI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5591258479-Olofstroms_Storbutik_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Parkhallen i Örebro",
    "id": "parkhallen-i-orebro",
    "cat": "food",
    "scope": "Benny Frengen Förvaltnings Aktiebolag · Parkhallen i Örebro Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 189,5 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 189.5m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/parkhallen-i-%C3%B6rebro-aktiebolag/%C3%B6rebro/livsmedel/2K0TRQVI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Pärlan Livs",
    "id": "parlan-livs",
    "cat": "food",
    "scope": "Nya Pärlan Livs Aktiebolag · Pärlan Livs Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 151,3 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 151.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/p%C3%A4rlan-livs-aktiebolag/hen%C3%A5n/livsmedel/2JZGZ3LI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Raekmackan Livs",
    "id": "raekmackan-livs",
    "cat": "food",
    "scope": "Lea Holding AB · Raekmackan Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 270,5 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 270.5m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/raekmackan-livs-ab/n%C3%B6dinge/livsmedel/2K244X5I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Rimbo Livs",
    "id": "rimbo-livs",
    "cat": "food",
    "scope": "Salamanca Invest i Rimbo AB · Rimbo Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 215,5 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 215.5m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/rimbo-livs-ab/rimbo/livsmedel/2K360LOI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Sannelius Mathus",
    "id": "sannelius-mathus",
    "cat": "food",
    "scope": "Sannelius Mathus AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 164,6 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 164.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/sannelius-mathus-ab/bankeryd/livsmedel/2K1E0O3I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565221859-Sannelius_Mathus_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Skogåshallen Livs",
    "id": "skogashallen-livs",
    "cat": "food",
    "scope": "Skogåshallen Livs Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 151,8 mkr 2026. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 151.8m in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/skog%C3%A5shallen-livs-aktiebolag/skog%C3%A5s/livsmedel/2JZE8SUI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5561873166-Skogashallen_Livs_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Skåne Livs",
    "id": "skane-livs",
    "cat": "food",
    "scope": "Skåne Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 218,0 mkr 2026. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 218.0m in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/sk%C3%A5ne-livs-ab/vellinge/k%C3%B6ttprodukter-slakteriprodukter/2JZEAYRI5YFPW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5561875971-Skane_Livs_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Stefan Billing Livs",
    "id": "stefan-billing-livs",
    "cat": "food",
    "scope": "Stefan Billing Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 197,4 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 197.4m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/stefan-billing-livs-ab/lund/livsmedel/2JZJ07EI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.bolagsfakta.se/5562095306-Stefan_Billing_Livs_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Stenhamra Butiks",
    "id": "stenhamra-butiks",
    "cat": "food",
    "scope": "Klura Holding AB · Stenhamra Butiks Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning 340,6 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue SEK 340.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/stenhamra%2Bbutiks%2Bab/5566196852"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.allabolag.se/foretag/stenhamra-butiks-aktiebolag/sandviken/livsmedel/2K1YWZ8I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Coverage-only additions; no remuneration figures inferred.
data.push(...[
  {
    "name": "Stjärnan i Skåre",
    "id": "stjarnan-i-skare",
    "cat": "food",
    "scope": "Stjärnan i Skåre Aktiebolag · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 151,0 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 151.0m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.boolag.se/bolag/Stj%C3%A4rnan%20I%20Sk%C3%A5re%20AB/5562831684/f9b8b739-fa48-4d28-90ab-30e2a23c69e7"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5562831684-Stjarnan_i_Skare_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Stopp Matmarknad i Gnesta",
    "id": "stopp-matmarknad-i-gnesta",
    "cat": "food",
    "scope": "Stopp Matmarknad i Gnesta AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 193,9 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 193.9m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/stopp-matmarknad-i-gnesta-ab/gnesta/livsmedel/2K1QQ62I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/stopp%2Bmatmarknad%2Bi%2Bgnesta%2Bab/5565814778"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Storbutiken i Värtan",
    "id": "storbutiken-i-vartan",
    "cat": "food",
    "scope": "Mertsch Holding AB · Storbutiken i Värtan AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 232,5 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 232.5m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/storbutiken-i-v%C3%A4rtan-ab/stockholm/butikshandel/2K2TPAII63ILL"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Ströms",
    "id": "stroms",
    "cat": "fashion",
    "scope": "Knyppeldynan AB · Lejonet & Saxen AB · Ströms i Stockholm Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 141,0 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 141.0m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/str%C3%B6ms-i-stockholm-aktiebolag/stockholm/kl%C3%A4der-skor/2K0544TI63II2"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/str%C3%B6ms%2Bi%2Bstockholm%2Bab/5563126829"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://stroms.com/pages/villkor"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Supermarket i Smålandsstenar",
    "id": "supermarket-i-smalandsstenar",
    "cat": "food",
    "scope": "MaJoLiNi AB · Supermarket i Smålandsstenar AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 121,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 121.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/supermarket-i-sm%C3%A5landsstenar-ab/sm%C3%A5landsstenar/livsmedel/2K20GCII5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566268610-Supermarket_i_Smalandsstenar_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Supermarket Väst",
    "id": "ica-supermarket-vast",
    "cat": "food",
    "scope": "Supermarket Väst AB · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 215,1 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 215.1m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/supermarket%2Bv%C3%A4st%2Bab/5565457842"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.bolagsfakta.se/5565457842-Supermarket_Vast_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Susanne Edh Livsmedel",
    "id": "susanne-edh-livsmedel",
    "cat": "food",
    "scope": "Susanne Edh Livsmedel AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 114,6 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 114.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/susanne-edh-livsmedel-ab/v%C3%A4ster%C3%A5s/livsmedel/2K1PWSOI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.bolagsfakta.se/5565776712-Susanne_Edh_Livsmedel_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Alligo",
    "id": "alligo",
    "cat": "other",
    "scope": "Alligo AB · Svenska Batterilagret AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 354,1 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 354.1m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/svenska-batterilagret-ab/kung%C3%A4lv/butikshandel/2K1JIBGI63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.alligo.com/pressrelease/alligo-expanderar-inom-teknikomrade-batteri-forvarvar-svenska-batterilagret-ab/"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.batterilagret.se/vara-butiker"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Batterilagret",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Batterilagret"
        ],
        "url": "https://www.alligo.com/pressrelease/alligo-expanderar-inom-teknikomrade-batteri-forvarvar-svenska-batterilagret-ab/"
      }
    ]
  },
  {
    "name": "Sandared Matmarknad",
    "id": "sandared-matmarknad",
    "cat": "food",
    "scope": "Sandared matmarknad AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 241,7 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 241.7m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/sandared-matmarknad-ab/v%C3%A4nersborg/livsmedel/2KGMUT1I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5590828405-Sandared_matmarknad_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Sekelskifte",
    "id": "sekelskifte",
    "cat": "home",
    "scope": "MAJ Holding AB · Sekelskifte 1900 AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 210,0 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 210.0m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/sekelskifte-1900-ab/h%C3%A4gersten/j%C3%A4rnvaror/2K367U0I5YEU5"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5568217128-Sekelskifte_1900_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.sekelskifte.com/pages/kopvillkor"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Hemköp Matglädjen",
    "id": "hemkop-matgladjen",
    "cat": "food",
    "scope": "Semmeltest i Östermalm AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 118,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 118.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/semmeltest-i-%C3%B6stermalm-ab/stockholm/livsmedel/2KGJKWWI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5590675616-Semmeltest_i_Ostermalm_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/verksamhet/hemkop-matgladjenhemkopmatgladjen-lrzhlcor"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Stejoh",
    "id": "stejoh",
    "cat": "food",
    "scope": "Stejoh AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 151,6 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 151.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/stejoh-ab/h%C3%B6%C3%B6r/livsmedel/2KH5BSII5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5591690226-Stejoh_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Stenbolaget",
    "id": "stenbolaget",
    "cat": "home",
    "scope": "SB Topco AS · SB Bidco AB · Stenbolaget Sverige AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 192,6 mkr 2024. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 192.6m in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/stenbolaget-sverige-ab/johanneshov/virke-och-byggvaror/2K29D2DI63IUI"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/stenbolaget%2Bsverige%2Bab/5566684261"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Stenungsund Stormarknad",
    "id": "stenungsund-stormarknad",
    "cat": "food",
    "scope": "Klockrent Livsmedel AB · Stenungsund Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 281,0 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 281.0m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/stenungsund-stormarknad-ab/stenungsund/livsmedel/2K2ASN2I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566751102-Stenungsund_Stormarknad_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Stone Livs",
    "id": "stone-livs",
    "cat": "food",
    "scope": "Houston Invest AB · Stone Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 182,4 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 182.4m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/stone-livs-ab/sk%C3%A4rholmen/livsmedel/2K225CVI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566347679-Stone_Livs_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Kvantum Farsta",
    "id": "ica-kvantum-farsta",
    "cat": "food",
    "scope": "CJV Holding AB · Storbutiken i Farsta AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 263,1 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 263.1m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/storbutiken-i-farsta-ab/farsta/livsmedel/2K3MVC0I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5568994080-Storbutiken_i_Farsta_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/storbutiken%2Bi%20farsta%20ab/5568994080"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Storbutiken i Hyllie",
    "id": "storbutiken-i-hyllie",
    "cat": "food",
    "scope": "Friggagatans Livsmedel Aktiebolag · Storbutiken i Hyllie AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 381,3 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 381.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/storbutiken-i-hyllie-ab/malm%C3%B6/livsmedel/2KI3SSCI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5593298556-Storbutiken_i_Hyllie_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Maxi Ulricehamn",
    "id": "ica-maxi-ulricehamn",
    "cat": "food",
    "scope": "Tuvica AB · Stormarknaden i Ubbarp AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 321,0 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 321.0m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/stormarknaden-i-ubbarp-ab/ulricehamn/livsmedel/2KGGPXFI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/stormarknaden%2Bi%20ubbarp%20ab/5590542147"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Supermarket Hammarby Sjöstad",
    "id": "supermarket-hammarby-sjostad",
    "cat": "food",
    "scope": "Sälgbolaget AB · Supermarket Hammarby Sjöstad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 209,2 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 209.2m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/supermarket-hammarby-sj%C3%B6stad-ab/stockholm/livsmedel/2K34RXVI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/supermarket%2Bhammarby%2Bsj%C3%B6stad%2Bab/5568149875"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Söderleden",
    "id": "soderleden",
    "cat": "food",
    "scope": "Elltece AB · Söderleden Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 201,4 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 201.4m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/s%C3%B6derleden-aktiebolag/v%C3%A4stra-fr%C3%B6lunda/livsmedel/2JZGZKJI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5562001171-Soderleden_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Thomas Paulsson Livsmedel",
    "id": "thomas-paulsson-livsmedel",
    "cat": "food",
    "scope": "Thomas Paulsson Livsmedel Aktiebolag · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 233,3 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 233.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/thomas-paulsson-livsmedel-aktiebolag/h%C3%B6rby/butikshandel/2K0HVHVI63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5563722163-Thomas_Paulsson_Livsmedel_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Thomas Persson i Osby",
    "id": "thomas-persson-i-osby",
    "cat": "food",
    "scope": "Thomas Persson i Osby Aktiebolag · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 131,6 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 131.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/thomas-persson-i-osby-aktiebolag/osby/butikshandel/2K0XELUI63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.bolagsfakta.se/5564446770-Thomas_Persson_i_Osby_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "TMW Matfors",
    "id": "tmw-matfors",
    "cat": "food",
    "scope": "TMW Matfors Aktiebolag · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 159,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 159.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/tmw-matfors-aktiebolag/matfors/livsmedel/2K1Q2D8I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565783932-TMW_Matfors_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Torghallen i Askersund",
    "id": "torghallen-i-askersund",
    "cat": "food",
    "scope": "Torghallen Invest AB · Torghallen i Askersund AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 205,6 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 205.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/torghallen-i-askersund-ab/askersund/butikshandel/2K1K2CFI63ILL"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Torpa Handels",
    "id": "torpa-handels",
    "cat": "food",
    "scope": "Torpa Handels Aktiebolag · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 151,5 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 151.5m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/torpa-handels-aktiebolag/v%C3%A4nersborg/livsmedel/2JZNJDMI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5562306778-Torpa_Handels_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Tranås Stormarknad",
    "id": "tranas-stormarknad",
    "cat": "food",
    "scope": "AIA Holding AB · Linmar i Tranås AB · Tranås Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 255,6 mkr 2026. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 255.6m in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.xn--nringslivsregistret-gwb.se/foretag/5562214980/?amp=1"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/tran%C3%A5s%2Bstormarknad%20ab/5562214980"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Tumbo Husvagnar",
    "id": "tumbo-husvagnar",
    "cat": "auto",
    "scope": "Tumbo Invest AB · Tumbo Husvagnar AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 728,9 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 728.9m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/tumbo-husvagnar-ab/kvicksund/detaljhandel/2K1CP7UI63ILU"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://tumbo.se/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Tunnby Mat",
    "id": "tunnby-mat",
    "cat": "food",
    "scope": "Tunnby Mat Aktiebolag · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 282,0 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 282.0m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/tunnby-mat-aktiebolag/brom%C3%B6lla/livsmedel/2JZHQXJI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5562036631-Tunnby_Mat_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Ulf Ekstrands Livs",
    "id": "ulf-ekstrands-livs",
    "cat": "food",
    "scope": "Xtrand AB · Ulf Ekstrands Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 141,0 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 141.0m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/ulf-ekstrands-livs-ab/enskededalen/livsmedel/2K1ILSFI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Ugglebo",
    "id": "ica-ugglebo",
    "cat": "food",
    "scope": "Ugglebo arbetareförenings Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 145,0 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 145.0m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/ugglebo-arbetaref%C3%B6renings-aktiebolag/ockelbo/livsmedel/2JYACQEI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://icaugglebo.se/bolaget-ugglebo/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Coverage-only additions; no remuneration figures inferred.
data.push(...[
  {
    "name": "CAIA Cosmetics",
    "id": "caia-cosmetics",
    "cat": "beauty",
    "scope": "Verified Global Holding AB · Beauty Icons Holding AB · Beauty Icons AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 807,1 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 807.1m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/beauty-icons-ab/stockholm/kosmetik-parfym-och-fris%C3%B6rartiklar/2KH1Y31I63IIB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5591532493-Beauty_Icons_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://caiacosmetics.com/en/info/terms-and-conditions"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "CAIA",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "CAIA"
        ],
        "url": "https://caiacosmetics.com/en/info/terms-and-conditions"
      }
    ]
  },
  {
    "name": "Hymercenter",
    "id": "hymercenter",
    "cat": "auto",
    "scope": "Caravan-Trailer, Engstrand & Co. Aktiebolag · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 545,0 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 545.0m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/caravan-trailer-engstrand-co.-aktiebolag/%C3%B6rebro/husvagnar-husbilar/2JYZB1II5YF8H"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5561176230-Caravan_Trailer%2C_Engstrand_%26_Co._Aktiebolag"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/verksamhet/caravan-trailer-engstrand-och-co-ab-hymercenter-goteborg-intdinot"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Caravan-Trailer",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Caravan-Trailer"
        ],
        "url": "https://www.hitta.se/verksamhet/caravan-trailer-engstrand-och-co-ab-hymercenter-goteborg-intdinot"
      }
    ]
  },
  {
    "name": "Glasögonmagasinet",
    "id": "glasogonmagasinet",
    "cat": "health",
    "scope": "Evolutio PG Invest AB · Glasögonmagasinet AB · Glasögonmagasinet Optik Sweden AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 122,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 122.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/glas%C3%B6gonmagasinet-optik-sweden-ab/kungsbacka/optik-och-optisk-utrustning/2K3Y0PFI63IJR"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/glas%C3%B6gonmagasinet%2Boptik%2Bsweden%2Bab/5569514259"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://glasogonmagasinet.se/om-oss/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Handla Bil",
    "id": "handla-bil",
    "cat": "auto",
    "scope": "Handla Bil Sverige AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 528,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 528.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/handla-bil-sverige-ab/uppsala/bilar/2KGM4Y8I5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.bolagsfakta.se/5590794896-Handla_Bil_Sverige_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Kakel Max",
    "id": "kakel-max",
    "cat": "home",
    "scope": "Kakel Max AB (publ) · Kakel Max Holding AB · Kakel&Design i Sverige AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 145,5 mkr 2024. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 145.5m in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/kakeldesign-i-sverige-ab/%C3%B6sterv%C3%A5la/virke-och-byggvaror/2K2O86UI63IUI"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/kakelochdesign%2Bi%2Bsverige%2Bab/5567377782"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.shop.kakeldesign.se/about-us"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "KakelDesign · Östervåla Byggvaror",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "KakelDesign",
          "Östervåla Byggvaror"
        ],
        "url": "https://www.shop.kakeldesign.se/about-us"
      }
    ]
  },
  {
    "name": "Mixab",
    "id": "mixab",
    "cat": "food",
    "scope": "Antonsson & Hagman AB · Mixab Konfektyr Aktiebolag · Godishuset",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 410,9 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 410.9m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/mixab%2Bkonfektyr%2Baktiebolag/5564633054"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5564633054-Mixab_Konfektyr_Aktiebolag"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/verksamhet/godishuset-svinesund-mqbxzfkq"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Godishuset Svinesund",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Godishuset Svinesund"
        ],
        "url": "https://www.hitta.se/verksamhet/godishuset-svinesund-mqbxzfkq"
      }
    ]
  },
  {
    "name": "Network of Design",
    "id": "network-of-design",
    "cat": "home",
    "scope": "N-O-D Network of Design AB · Nordic e trade AB (Photowall)",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 372,9 mkr 2024. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 372.9m in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/nordic-e-trade-ab/skarpn%C3%A4ck/detaljhandel-annat/2K2TEWZI63ILV"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://nodgroup.com/about/"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://ehandel.com/photowall-celebrates-20-years-turnover-of-sek-372-million-and-major-investment-in-ai-and-b2b/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Photowall · String Furniture · Cooee Design · Kids Concept · Wall of Art · Astrid · Printworks",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Photowall",
          "String Furniture",
          "Cooee Design",
          "Kids Concept",
          "Wall of Art",
          "Astrid",
          "Printworks"
        ],
        "url": "https://nodgroup.com/about/"
      }
    ]
  },
  {
    "name": "Orkla",
    "id": "orkla",
    "cat": "health",
    "scope": "Orkla ASA · NutraQ AS · NutraQ Sweden AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 249,3 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 249.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/nutraq-sweden-ab/trollh%C3%A4ttan/livsmedel/2K3D4ADI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.nutraq.com/about-us/"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.orkla.com/media/press-releases/2021/orklas-acquisition-of-nutraq-completed/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "NutraQ · VitaePro · Oslo Skin Lab",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "NutraQ",
          "VitaePro",
          "Oslo Skin Lab"
        ],
        "url": "https://www.orkla.com/media/press-releases/2021/orklas-acquisition-of-nutraq-completed/"
      }
    ]
  },
  {
    "name": "Rawfoodshop",
    "id": "rawfoodshop",
    "cat": "food",
    "scope": "Homlake Invest AB · Rawfoodshop Scandinavia AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 175,7 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 175.7m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/rawfoodshop-scandinavia-ab/sv%C3%A4ngsta/postordere-handel/2K3DUJXI5YFIB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5568573165-Rawfoodshop_Scandinavia_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Roy Andersson Bilbolaget",
    "id": "roy-andersson-bilbolaget",
    "cat": "auto",
    "scope": "Roy Andersson Bilbolaget AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 419,3 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 419.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/roy-andersson-bilbolaget-ab/uddevalla/butikshandel/2JZ1J69I63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.roybil.se/om-oss/"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/roy%2Bandersson%20bilbolaget%20ab/5561280081"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Råbergs Bil",
    "id": "rabergs-bil",
    "cat": "auto",
    "scope": "MK Förvaltning i Karlskrona AB · Sigurd Råberg i Karlskrona Bil AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 300,5 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 300.5m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/sigurd-r%C3%A5berg-i-karlskrona-bil-ab/karlskrona/bilar/2JYO5E1I5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5560655689-Sigurd_Raberg_i_Karlskrona_Bil_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Maxi Älmhult",
    "id": "ica-maxi-almhult",
    "cat": "food",
    "scope": "Kumla Köpcentrum AB · Silverdals Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 193,1 mkr i nettoomsättning 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 193.1m net sales in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.merinfo.se/foretag/Silverdals-Stormarknad-AB-5591707889/2kh5pf5-1smrg/nyckeltal"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566110465-Kumla_Kopcentrum_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/verksamhet/ica-maxi-almhult-aaqtbxeh"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Torgkassen",
    "id": "torgkassen",
    "cat": "food",
    "scope": "Torgkassen Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 215,2 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 215.2m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/torgkassen-aktiebolag/uppsala/livsmedel/2JZ21L1I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Uppåt Livs",
    "id": "uppat-livs",
    "cat": "food",
    "scope": "Uppåt Livs Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 218,6 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 218.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://bolagsfilter.se/bolag/5561504209"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://licitera.se/leverantor/uppat-livs-aktiebolag"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/upp%C3%A5t%2Blivs%20aktiebolag/5561504209"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Urban Andersson Livsmedel",
    "id": "urban-andersson-livsmedel",
    "cat": "food",
    "scope": "Urban Andersson Livsmedel Aktiebolag · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 207,1 mkr 2026. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 207.1m in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5564807179-Urban_Andersson_Livsmedel_Aktiebolag"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.allabolag.se/foretag/urban-andersson-livsmedel-aktiebolag/sk%C3%B6vde/livsmedel/2K154P7I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Varbergs Trä",
    "id": "varbergs-tra",
    "cat": "home",
    "scope": "J-O Johansson i Varberg AB · Varbergs Trä AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 252,9 mkr 2024. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 252.9m in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/varbergs-tr%C3%A4-ab/varberg/virke-och-byggvaror/2K19JXMI63IUI"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.varbergstra.se/om"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Varuhallen Prisman",
    "id": "varuhallen-prisman",
    "cat": "food",
    "scope": "KROKHOLMENS Holding AB · Varuhallen Prisman i Oxelösund Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 210,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 210.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/varuhallen-prisman-i-oxel%C3%B6sund-aktiebolag/oxel%C3%B6sund/livsmedel/2K16FO8I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Viksjöhallen",
    "id": "viksjohallen",
    "cat": "food",
    "scope": "Viksjöhallen Aktiebolag · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 339,6 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 339.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/viksj%C3%B6hallen-aktiebolag/j%C3%A4rf%C3%A4lla/livsmedel/2JZE8AJI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5561872507-Viksjohallen_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "VParts",
    "id": "vparts",
    "cat": "auto",
    "scope": "VParts Holding AB · VPARTS AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 192,0 mkr i nettoomsättning 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 192.0m net sales in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.kreditrisker.se/foretag/5567970941/vparts-ab/"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567970941-VPARTS_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Vanadisvägens Matmarknad",
    "id": "vanadisvagens-matmarknad",
    "cat": "food",
    "scope": "Skogsvägen Invest AB · Vanadisvägens Matmarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 154,0 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 154.0m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/vanadisv%C3%A4gens-matmarknad-ab/stockholm/livsmedel/2K2MGCII5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Vardagsmat Sverige",
    "id": "vardagsmat-sverige",
    "cat": "food",
    "scope": "Göteborg Matmarknad AB · Vardagsmat Sverige AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 123,5 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 123.5m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/vardagsmat-sverige-ab/%C3%A5sa/livsmedel/2K32IV7I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5569679573-Goteborg_Matmarknad_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Vätternhallen",
    "id": "vatternhallen",
    "cat": "food",
    "scope": "H&E Lundqvist Holding AB · Vätternhallen Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 132,9 mkr i nettoomsättning 2024. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 132.9m net sales in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.xn--nringslivsregistret-gwb.se/foretag/5565023586/?amp=1"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565023586-Vatternhallen_Aktiebolag"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/v%C3%A4tternhallen%2Baktiebolag/5565023586"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "WAFAB Bil",
    "id": "wafab-bil",
    "cat": "auto",
    "scope": "Warnestad Invest AB · WAFAB Bil Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 395,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 395.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/wafab-bil-aktiebolag/karlstad/bilar/2JZFZ2TI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://warnestadgruppen.teamtailor.com/departments/ekonomi"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Wasahallen",
    "id": "wasahallen",
    "cat": "food",
    "scope": "Wasahallen AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 137,3 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 137.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/wasahallen-ab/stockholm/livsmedel/2K2M8YWI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "BRL",
    "id": "brl",
    "cat": "electronics",
    "scope": "Winn Scandinavia AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 264,0 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 264.0m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/winn-scandinavia-ab/-/ljudanl%C3%A4ggningar-ljusanl%C3%A4ggningar-bildanl%C3%A4ggningar/2K30200I5YFX3"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567929632-Winn_Scandinavia_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ey.com/sv_se/entrepreneur-of-the-year/finalister-region-svealand-2025"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Winn Scandinavia · Ljudfokus",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Winn Scandinavia",
          "Ljudfokus"
        ],
        "url": "https://www.ey.com/sv_se/entrepreneur-of-the-year/finalister-region-svealand-2025"
      }
    ]
  },
  {
    "name": "Mestergruppen",
    "id": "mestergruppen",
    "cat": "home",
    "scope": "Ferd JHS AS · Mestergruppen Sverige AB · Byggvaror vid Siljan Holding AB · XL-Bygg vid Siljan AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 217,0 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 217.0m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/xl-bygg-vid-siljan-ab/r%C3%A4ttvik/j%C3%A4rnvaror/2K3GJPXI5YEU5"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5568699093-XL_Bygg_vid_Siljan_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/xl%2Bbygg%2Bvid%2Bsiljan%2Bab/5568699093"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "XL-Bygg vid Siljan",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "XL-Bygg vid Siljan"
        ],
        "url": "https://www.ratsit.se/5568699093-XL_Bygg_vid_Siljan_AB"
      }
    ]
  },
  {
    "name": "Åkantens Livsmedel",
    "id": "akantens-livsmedel",
    "cat": "food",
    "scope": "JLML Matmarknad AB · Åkantens Livsmedel AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 290,9 mkr 2026. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 290.9m in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/%C3%A5kantens-livsmedel-ab/v%C3%A4xj%C3%B6/livsmedel/2K3EV9JI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5568620743-Akantens_Livsmedel_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Årjängs Matmarknad",
    "id": "arjangs-matmarknad",
    "cat": "food",
    "scope": "Årjängs Matmarknad AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 149,6 mkr 2026. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 149.6m in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.ratsit.se/5594105461-Arjangs_Matmarknad_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Coverage-only additions; no remuneration figures inferred.
data.push(...[
  {
    "name": "123ink",
    "id": "123ink",
    "cat": "electronics",
    "scope": "Rhinocorn International BV · Digital Revolution BV group · 123ink AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 183,4 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 183.4m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.ehandel.se/deras-3d-satsning-vaxer-natbutikerna-nara-200-miljoner-kronor"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/123ink%2Bab/5569831299"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.123ink.se/page/integritetspolicy.html"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "A Day’s March",
    "id": "a-day-s-march",
    "cat": "fashion",
    "scope": "A Day's March Shirts & Staples AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 117,3 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 117.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/a-days-march-shirts-staples-ab/stockholm/butikshandel/2K3X9AXI63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/a%2Bday%27s%20march%20shirts%20%26%20staples%20ab/5569478745"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.adaysmarch.com/se/terms-of-use"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Dennis Lundins Bil",
    "id": "dennis-lundins-bil",
    "cat": "auto",
    "scope": "AB Dennis Lundins Bil · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 111,4 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 111.4m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5565678058-AB_Dennis_Lundins_Bil"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565678058-AB_Dennis_Lundins_Bil"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Lindströms Husvagnar",
    "id": "lindstroms-husvagnar",
    "cat": "auto",
    "scope": "Max Fritid AB · Aktiebolaget Lindströms Husvagnar",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 325,5 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 325.5m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/aktiebolaget-lindstr%C3%B6ms-husvagnar/b%C3%A5lsta/husvagnar-husbilar/2JZPFGJI5YF8H"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5562395011-AKTIEBOLAGET_LINDSTROMS_HUSVAGNAR"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Visby Motorcentral",
    "id": "visby-motorcentral",
    "cat": "auto",
    "scope": "Eknora Holding AB · Aktiebolaget Visby Motorcentral",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 127,4 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 127.4m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/aktiebolaget-visby-motorcentral/visby/bilar/2JYPKZEI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5560722554-Aktiebolaget_Visby_Motorcentral"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.vmcgotland.se/om-oss"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Albert Thun",
    "id": "albert-thun",
    "cat": "fashion",
    "scope": "Anna Thun Förvaltning AB · Albert Thun Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 102,7 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 102.7m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/albert-thun-aktiebolag/almunge/kl%C3%A4der-skor/2JZ3RN6I63II2"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.boolag.se/bolag/Albert%20Thun%20AB/5561384370/49370a26-b09c-437b-9cd9-ede79f8b0c78"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Allköp i Söndrum",
    "id": "allkop-i-sondrum",
    "cat": "food",
    "scope": "Nifak Förvaltning AB · Allköp i Söndrum AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 115,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 115.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/allk%C3%B6p-i-s%C3%B6ndrum-ab/halmstad/livsmedel/2JZOFD6I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5562348234-Allkop_i_Sondrum_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Anders Larsson Livs",
    "id": "anders-larsson-livs",
    "cat": "food",
    "scope": "Anders Larsson Livs AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 117,3 mkr 2026. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 117.3m in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/anders-larsson-livs-ab/ljungbyholm/livsmedel/2K1RT9TI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565865457-Anders_Larsson_Livs_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Anders Nord Livs",
    "id": "anders-nord-livs",
    "cat": "food",
    "scope": "Anders Nord Livs AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 110,6 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 110.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/anders-nord-livs-ab/bunkeflostrand/livsmedel/2JZACT9I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5561691741-Anders_Nord_Livs_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Aneby Livs",
    "id": "aneby-livs",
    "cat": "food",
    "scope": "Lönnen Livs Aktiebolag · Aneby Livs Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 101,1 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 101.1m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/aneby-livs-aktiebolag/aneby/butikshandel/2JZVVYFI63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5562696327-Aneby_Livs_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Aros Auto",
    "id": "aros-auto",
    "cat": "auto",
    "scope": "Arose Holding AB · Aros Auto AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 348,2 mkr 2024. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 348.2m in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/aros-auto-ab/v%C3%A4ster%C3%A5s/bilar/2K1MS68I5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565630752-Aros_Auto_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://arosauto.se/om-aros-auto/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Anderssons Livs i Tingsryd",
    "id": "anderssons-livs-i-tingsryd",
    "cat": "food",
    "scope": "Anderssons affärer i Tingsryd AB · Anderssons Livs i Tingsryd AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 106,9 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 106.9m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/anderssons-livs-i-tingsryd-ab/tingsryd/livsmedel/2K2INBFI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567117451-Anderssons_Livs_i_Tingsryd_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Astro Sweden",
    "id": "astro-sweden",
    "cat": "sport",
    "scope": "Bace i Lidköping AB · Astro Sweden AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 221,0 mkr 2024. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 221.0m in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://insajts.se/bolag/5567636476-astro-sweden-ab"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567636476-Astro_Sweden_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.vastsverige.com/skara/produkter/astro-sweden/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ATVhuset",
    "id": "atvhuset",
    "cat": "auto",
    "scope": "Atvhuset AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 122,1 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 122.1m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/atvhuset-ab/m%C3%B6lndal/mc-mopeder-skotrar/2K2AQYMI5YG7P"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566748926-Atvhuset_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.atvhuset.se/om-oss"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Trailerhuset · Scooterhuset",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Trailerhuset",
          "Scooterhuset"
        ],
        "url": "https://www.atvhuset.se/om-oss"
      }
    ]
  },
  {
    "name": "Autocars i Skövde",
    "id": "autocars-i-skovde",
    "cat": "auto",
    "scope": "WP Förvaltning AB · Autocars i Skövde AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 235,3 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 235.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/autocars-i-sk%C3%B6vde-ab/sk%C3%B6vde/bilar/2K3VXYSI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5569417396-Autocars_i_Skovde_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://autocars.se/om-oss/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Autohallen Husbilar",
    "id": "autohallen-husbilar",
    "cat": "auto",
    "scope": "Autohallen Husbilar AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 240,0 mkr 2024. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 240.0m in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/autohallen-husbilar-ab/kungs%C3%A4ngen/husvagnar-husbilar/2K25BNTI5YF8H"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566495817-Autohallen_Husbilar_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Albins Husbilar",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Albins Husbilar"
        ],
        "url": "https://www.ratsit.se/5566495817-Autohallen_Husbilar_AB"
      }
    ]
  },
  {
    "name": "Balkanboden",
    "id": "balkanboden",
    "cat": "food",
    "scope": "Balkanboden Holding AB · Balkanboden AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 152,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 152.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/balkanboden-ab/charlottenberg/k%C3%B6ttprodukter-slakteriprodukter/2K29ZAUI5YFPW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566713078-Balkanboden_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.balkanboden.se/om-oss"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Be-Ge",
    "id": "be-ge",
    "cat": "auto",
    "scope": "Be-Ge Företagen AB · Be-Ge Personbilar AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 206,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 206.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/be-ge-personbilar-ab/oskarshamn/bilar/2JYN9GAI5YCZW-1"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://be-ge.se/koncernoversikt/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Be-Ge Personbilar",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Be-Ge Personbilar"
        ],
        "url": "https://be-ge.se/koncernoversikt/"
      }
    ]
  },
  {
    "name": "Bertil Sandberg Livsmedel",
    "id": "bertil-sandberg-livsmedel",
    "cat": "food",
    "scope": "Bertil Sandberg Livsmedel AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 144,0 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 144.0m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/bertil-sandberg-livsmedel-ab/kalmar/livsmedel/2K1B0D9I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565081501-Bertil_Sandberg_Livsmedel_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "BG Motor",
    "id": "bg-motor",
    "cat": "auto",
    "scope": "BG Bemanning AB · BG Motor AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 406,2 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 406.2m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/bg-motor-ab/uppsala/bilar/2KH6ZDII5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5591767446-BG_Motor_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Sandström & Ljungqvist",
    "id": "sandstrom-ljungqvist",
    "cat": "auto",
    "scope": "Sandström & Ljungqvist S & L Invest AB · Bil Aktiebolaget Sandström & Ljungqvist",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 138,1 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 138.1m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/bil-aktiebolaget-sandstr%C3%B6m-ljungqvist/%C3%B6stersund/bilar/2JZHIILI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://sandstrom-ljungqvist.se/om-oss/om-sandstrom-ljungqvist/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Bjärreds Livs",
    "id": "bjarreds-livs",
    "cat": "food",
    "scope": "Bjärreds Livs Aktiebolag · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 136,1 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 136.1m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/bj%C3%A4rreds-livs-aktiebolag/bj%C3%A4rred/livsmedel/2K17OG6I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5564926086-Bjarreds_Livs_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Björkhallen i Björklinge",
    "id": "bjorkhallen-i-bjorklinge",
    "cat": "food",
    "scope": "LJ Food AB · Björkhallen i Björklinge Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 113,6 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 113.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/bj%C3%B6rkhallen%2Bi%2Bbj%C3%B6rklinge%2Bab/5565146395"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565146395-Bjorkhallen_i_Bjorklinge_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Bollebygds Stormarknad",
    "id": "bollebygds-stormarknad",
    "cat": "food",
    "scope": "Lars Wiss AB · Bollebygds Stormarknad Nya Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 122,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 122.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/bollebygds-stormarknad-nya-aktiebolag/bollebygd/livsmedel/2K0DJP1I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5563520245-Bollebygds_Stormarknad_Nya_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Bonum Livsmedel",
    "id": "bonum-livsmedel",
    "cat": "food",
    "scope": "Bonum Livsmedel Aktiebolag · Bonum Livsmedel i Gråbo Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 109,3 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 109.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/bonum-livsmedel-i-gr%C3%A5bo-aktiebolag/gr%C3%A5bo/livsmedel/2JZBLM4I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hemkop.se/press/bonum-matmarknad-i-grabo-ansluter-till-hemkop"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Breddens Livs",
    "id": "breddens-livs",
    "cat": "food",
    "scope": "Breddens Livs Aktiebolag · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 140,4 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 140.4m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/breddens-livs-aktiebolag/upplands-v%C3%A4sby/livsmedel/2JZY0JII5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5562795582-Breddens_Livs_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Bengtssons Cykel & Service",
    "id": "bengtssons-cykel-service",
    "cat": "other",
    "scope": "Drakulla Invest AB · Drakulla Holding AB · Bengtssons Cykel & Service Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 128,9 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 128.9m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/bengtssons-cykel-service-aktiebolag/korsberga/butikshandel/2K0LMCMI63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/bengtssons%2Bcykel%2Boch%2Bservice%2Bab/5563896934"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Bike Trollhättan",
    "id": "bike-trollhattan",
    "cat": "auto",
    "scope": "Axelsson Holding AB · Bike Trollhättan Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 224,6 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 224.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/bike-trollh%C3%A4ttan-aktiebolag/trollh%C3%A4ttan/mc-mopeder-skotrar/2K1UHLTI5YG7P"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://biketrollhattan.se/jobba-hos-oss"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565990305-Bike_Trollhattan_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Bikepart · BMW Motorrad Göteborg",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Bikepart",
          "BMW Motorrad Göteborg"
        ],
        "url": "https://biketrollhattan.se/jobba-hos-oss"
      }
    ]
  },
  {
    "name": "Bilgruppen i Mälardalen",
    "id": "bilgruppen-i-malardalen",
    "cat": "auto",
    "scope": "Bro Förvaltning AB · Svensk Bilhandel i Mälardalen AB · Bilgruppen i Mälardalen AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 171,1 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 171.1m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/bilgruppen-i-m%C3%A4lardalen-ab/eskilstuna/bilar/2K0QAU4I5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5564115292-Bilgruppen_i_malardalen_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Bilteam Östhammar",
    "id": "bilteam-osthammar",
    "cat": "auto",
    "scope": "Bilteam Östhammar Holding AB · Bilteam Östhammar AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 215,7 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 215.7m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/bilteam-%C3%B6sthammar-ab/%C3%B6sthammar/bilar/2K12VZ4I5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5564702560-Bilteam_Osthammar_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Bruza Livs",
    "id": "bruza-livs",
    "cat": "food",
    "scope": "Bruza Livs AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 100,7 mkr 2026. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 100.7m in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/bokslut/bruza-livs-ab/%C3%A4ngelholm/livsmedel/2K356NYI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5568168958-Bruza_Livs_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Bråviken Bil",
    "id": "braviken-bil",
    "cat": "auto",
    "scope": "Stegeborg Förvaltning AB · Bråviken Bil AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 275,1 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 275.1m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.prospektly.se/foretag/braviken-bil-ab-5569029225"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5569029225-Braviken_Bil_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Thörnbergs Mat",
    "id": "thornbergs-mat",
    "cat": "food",
    "scope": "Thörnbergs Mat AB · Bröderna Thörnbergs Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 117,6 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 117.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/br%C3%B6derna-th%C3%B6rnbergs-livs-ab/rimforsa/livsmedel/2K19QHMI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565022042-Broderna_Thornbergs_Livs_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "C. Gustafsson Livs",
    "id": "c-gustafsson-livs",
    "cat": "food",
    "scope": "C.G.L. - Konsult AB · C. Gustafsson Livs Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 127,4 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 127.4m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/c.-gustafsson-livs-aktiebolag/h%C3%A4llefors/livsmedel/2K1PZIYI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Carlqvist Bil",
    "id": "carlqvist-bil",
    "cat": "auto",
    "scope": "Carlqvist Bil Aktiebolag · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 559,7 mkr 2024. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 559.7m in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/carlqvist-bil-aktiebolag/tingsryd/bilar/2K0C6VUI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5563456986-Carlqvist_Bil_Aktiebolag"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://carlqvistbil.se/om-oss/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Caravanhallen",
    "id": "caravanhallen",
    "cat": "auto",
    "scope": "Caravanhallen Stockholm Holding AB · Caravanhallen Stockholm AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 363,2 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 363.2m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/caravanhallen-stockholm-ab/s%C3%B6dert%C3%A4lje/husvagnar-husbilar/2K00UU7I5YF8H"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5562928159-Caravanhallen_Stockholm_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Cargobike of Sweden",
    "id": "cargobike-of-sweden",
    "cat": "sport",
    "scope": "Sb Bingbång AB · TGD Holding AB · Cargobike of Sweden AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 135,6 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 135.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/cargobike-of-sweden-ab/malm%C3%B6/sport/2K2MEL3I5YHR6"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/cargobike%2Bof%2Bsweden%2Bab/5567292759"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://cargobikeofsweden.com/sv/hitta-aterforsaljare"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "DAAL Bil",
    "id": "daal-bil",
    "cat": "auto",
    "scope": "Hout Holding AB · DAAL Bil AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 405,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 405.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.starkabolag.se/foretag/daal-bil-ab-559109-3579"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5591093579-DAAL_Bil_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://daalbil.se/om-oss/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "EM Nordic",
    "id": "em-nordic",
    "cat": "other",
    "scope": "EM Nordic AB · De Luxe Music Försäljnings Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 127,7 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 127.7m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/de-luxe-music-f%C3%B6rs%C3%A4ljnings-aktiebolag/stockholm/musikinstrument/2JZP59PI5YGG9"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5562381805-De_Luxe_Music_Forsaljnings_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "De Luxe Music",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "De Luxe Music"
        ],
        "url": "https://www.ratsit.se/5562381805-De_Luxe_Music_Forsaljnings_Aktiebolag"
      }
    ]
  },
  {
    "name": "Divine Livs",
    "id": "divine-livs",
    "cat": "food",
    "scope": "Divine Livs AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 150,9 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 150.9m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/divine-livs-ab/sk%C3%A4rblacka/livsmedel/2K1AZ7CI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565079992-Divine_Livs_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "DLPA i Kalmar",
    "id": "dlpa-i-kalmar",
    "cat": "food",
    "scope": "P R A Mark och hus AB · DLPA i Kalmar AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 106,4 mkr 2026. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 106.4m in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/dlpa-i-kalmar-ab/kalmar/livsmedel/2K3RBY4I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5569202236-DLPA_i_Kalmar_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Daniel Wennroth Livs",
    "id": "daniel-wennroth-livs",
    "cat": "food",
    "scope": "Daniel Wennroth AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 105,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 105.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/daniel-wennroth-ab/floda/livsmedel/2K2Y0API5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567834113-Daniel_Wennroth_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Coverage-only additions; no remuneration figures inferred.
data.push(...[
  {
    "name": "Däck365",
    "id": "dack365",
    "cat": "auto",
    "scope": "Dacapo Aktiebolag · Däck365 Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 469,4 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 469.4m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.ratsit.se/5561272724-Dack365_Aktiebolag"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.allabolag.se/foretag/d%C3%A4ck365-aktiebolag/laholm/bilreservdelar/2JZ1DHWI5YD2V"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Erlings Bil",
    "id": "erlings-bil",
    "cat": "auto",
    "scope": "Erlings Bil Aktiebolag · Erlings Bil i Uddevalla Aktiebolag · Erlings Bil i Kungälv AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 203,3 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 203.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/erlings-bil-i-uddevalla-aktiebolag/uddevalla/bilar/2K08XCXI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5563304673-Erlings_Bil_i_Uddevalla_Aktiebolag"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.erlingsbil.se/bolagsinformation"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Erlings Bil Uddevalla · Erlings Bil Kungälv",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Erlings Bil Uddevalla",
          "Erlings Bil Kungälv"
        ],
        "url": "https://www.erlingsbil.se/bolagsinformation"
      }
    ]
  },
  {
    "name": "Fagersta Motorforum",
    "id": "fagersta-motorforum",
    "cat": "auto",
    "scope": "PRJ Invest AB · Fagersta Motorforum AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 138,4 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 138.4m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/fagersta-motorforum-ab/fagersta/bilar/2K07AG8I5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5563228328-Fagersta_Motorforum_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Filipstad Stormarknad",
    "id": "filipstad-stormarknad",
    "cat": "food",
    "scope": "Christrand AB · Filipstad Stormarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 155,5 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 155.5m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/filipstad%2Bstormarknad%2Bab/5561087338"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Frontbilar",
    "id": "frontbilar",
    "cat": "auto",
    "scope": "O.L Förvaltning i Göteborg AB · Frontbilar Holding i Göteborg AB · Frontbilar i Göteborg AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 312,7 mkr 2024. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 312.7m in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/frontbilar%2Bi%2Bg%C3%B6teborg%2Bab/5563915890"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://frontbilar.se/om-frontbilar"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Funäsdalen Supermarket",
    "id": "funasdalen-supermarket",
    "cat": "food",
    "scope": "Pdpls Invest AB · Funäsdalen Supermarket AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 120,2 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 120.2m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.ratsit.se/5590256409-Funasdalen_Supermarket_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/fun%C3%A4sdalen%2Bsupermarket%20ab/5590256409"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Fynda Falkenberg",
    "id": "fynda-falkenberg",
    "cat": "other",
    "scope": "JWS International AB · Fynda Falkenberg AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 120,0 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 120.0m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/fynda-falkenberg-ab/falkenberg/detaljhandel-annat/2K1E2Z2I63ILV"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.fyndakopcenter.se/om-fynda"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "GLOWiD",
    "id": "glowid",
    "cat": "beauty",
    "scope": "GLOWiD Holding AB · GLOWiD AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 191,7 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 191.7m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.ratsit.se/5591099824-GLOWiD_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.allabolag.se/foretag/glowid-ab/stockholm/postordere-handel/2KGSO8GI5YFIB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Husvagnsreserven",
    "id": "husvagnsreserven",
    "cat": "auto",
    "scope": "Husvagnsreserven Holding AB · Husvagnsreserven i Kristianstad Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 244,1 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 244.1m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/husvagnsreserven-i-kristianstad-ab/kristianstad/husvagnar-husbilar/2K0Z2CCI5YF8H"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.husvagnsreserven.se/om-oss"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Hedström Bil",
    "id": "hedstrom-bil",
    "cat": "auto",
    "scope": "Fastighets AB Hudiksbacke · Hedström Bil Hudiksvall AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 198,5 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 198.5m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/hedstr%C3%B6m-bil-hudiksvall-ab/hudiksvall/bilar/2JYVMIPI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5561004481-Hedstrom_Bil_Hudiksvall_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Hjertmans",
    "id": "hjertmans",
    "cat": "sport",
    "scope": "BiJaKa AB · Hjertmans Sweden AB · Byggplast & Båtprylar Sverige Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 150,9 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 150.9m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/hjertmans-sweden-ab/sundsvall/fritidsb%C3%A5tar-och-utrustning/2K2ZP0QI63IGA"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567912810-Hjertmans_Sweden_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "Byggplast & Båtprylar",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "Byggplast & Båtprylar"
        ],
        "url": "https://www.ratsit.se/5567912810-Hjertmans_Sweden_AB"
      }
    ]
  },
  {
    "name": "Serrander Bil",
    "id": "serrander-bil",
    "cat": "auto",
    "scope": "Serrander Group AB · Håkan Serrander Bil AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 289,9 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 289.9m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/h%C3%A5kan-serrander-bil-ab/eskilstuna/bilar/2K218XXI5YCZW-1"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://serranderbil.se/om-oss"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Jonas Simling Bil",
    "id": "jonas-simling-bil",
    "cat": "auto",
    "scope": "Jonas Simling Bil AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 153,9 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 153.9m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/jonas-simling-bil-ab/str%C3%A4ngn%C3%A4s/bilar/2K212QZI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566297643-Jonas_Simling_Bil_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Jonsson Bil och Trailer",
    "id": "jonsson-bil-och-trailer",
    "cat": "auto",
    "scope": "Haflind Förvaltning AB · Jonsson Bil och Trailer AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 316,3 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 316.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/jonsson-bil-och-trailer-ab/%C3%B6rebro/bilar/2K2NZ0MI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/jonsson%2Bbil%2Boch%2Btrailer%2Bab/5567365894"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "M Malmgren Bil",
    "id": "m-malmgren-bil",
    "cat": "auto",
    "scope": "M Malmgren - Bil AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 317,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 317.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/m-malmgren-bil-ab/munkedal/bilar/2K1AVEXI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565075081-M_MALMGREN___BIL_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Hägerstensåsens Livs",
    "id": "hagerstensasens-livs",
    "cat": "food",
    "scope": "Hägerstensåsens Holding AB · Hägerstensåsens Livs Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 116,2 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 116.2m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/h%C3%A4gerstens%C3%A5sens-livs-aktiebolag/h%C3%A4gersten/livsmedel/2K1HU6PI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565400081-Hagerstensasens_Livs_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "JA:s Dagligvaror Töreboda",
    "id": "ja-s-dagligvaror-toreboda",
    "cat": "food",
    "scope": "JA:s Dagligvaror Töreboda AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 133,4 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 133.4m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5561868257-JAs_Dagligvaror_Toreboda_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "JCN Matmarknad",
    "id": "jcn-matmarknad",
    "cat": "food",
    "scope": "JCN Matmarknad AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 153,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 153.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/jcn-matmarknad-ab/kil/livsmedel/2K2V4X8I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567700140-JCN_Matmarknad_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Järntorgshallen i Örebro",
    "id": "jarntorgshallen-i-orebro",
    "cat": "food",
    "scope": "Jansson Holding i Örebro AB · Järntorgshallen i Örebro Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 112,6 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 112.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/j%C3%A4rntorgshallen-i-%C3%B6rebro-aktiebolag/%C3%B6rebro/livsmedel/2K01MSQI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5562964394-Jarntorgshallen_i_Orebro_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Kista Grossen",
    "id": "kista-grossen",
    "cat": "food",
    "scope": "Kista Grossen Aktiebolag · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 126,7 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 126.7m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.ratsit.se/5564829777-Kista_Grossen_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Kvarnen Livs i Huddinge",
    "id": "kvarnen-livs-i-huddinge",
    "cat": "food",
    "scope": "Tomantica AB · Kvarnen Livs i Huddinge Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 104,2 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 104.2m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/kvarnen-livs-i-huddinge-aktiebolag/huddinge/livsmedel/2K132NZI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/kvarnen%2Blivs%2Bi%2Bhuddinge%2Bab/5564711231"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Lindehallen",
    "id": "lindehallen",
    "cat": "food",
    "scope": "Lindehallen AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 130,3 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 130.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.ratsit.se/5564758679-Lindehallen_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.allabolag.se/foretag/lindehallen-ab/lindesberg/livsmedel/2K1439ZI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "LL Supermarket",
    "id": "ll-supermarket",
    "cat": "food",
    "scope": "Lars Lindberg Livs Aktiebolag · LL Supermarket Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 149,9 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 149.9m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/ll-supermarket-aktiebolag/v%C3%A4ster%C3%A5s/livsmedel/2K1WNEHI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "LWT Livs",
    "id": "lwt-livs",
    "cat": "food",
    "scope": "LWT Livs AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 109,1 mkr 2026. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 109.1m in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/lwt-livs-ab/sundbyberg/butikshandel/2K0ZUMCI63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5564560836-LWT_Livs_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Lutmers Livs",
    "id": "lutmers-livs",
    "cat": "food",
    "scope": "Lutmers Holding AB · Lutmers Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 105,2 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 105.2m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://bolagsfilter.se/bolag/5567532246"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/lutmers%2Blivs%2Bab/5567532246"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Eliass Georges Fyndmarknad",
    "id": "eliass-georges-fyndmarknad",
    "cat": "food",
    "scope": "Eliass Georges Holding AB · Eliass Georges Fyndmarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 117,3 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 117.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/eliass-georges-fyndmarknad-ab/norsborg/butikshandel/2JZFF7JI63ILL"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Coverage-only additions; no remuneration figures inferred.
data.push(...[
  {
    "name": "Vestman Livs",
    "id": "vestman-livs",
    "cat": "food",
    "scope": "GW Livs AB · M o P Vestman Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 133,6 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 133.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5565751715-M_o_P_Vestman_Livs_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565751715-M_o_P_Vestman_Livs_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Marin & Fritid",
    "id": "marin-fritid",
    "cat": "sport",
    "scope": "Marin & Fritid i Askersund Holding AB · Marin & Fritid i Askersund Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 142,0 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 142.0m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/marin-fritid-i-askersund-aktiebolag/lax%C3%A5/fritidsb%C3%A5tar-och-utrustning/2K0DY8OI63IGA"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matbutiken i Åtvidaberg",
    "id": "matbutiken-i-atvidaberg",
    "cat": "food",
    "scope": "Matbutiken i Åtvidaberg AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 134,4 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 134.4m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matbutiken-i-%C3%A5tvidaberg-ab/%C3%A5tvidaberg/livsmedel/2K1IL89I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565435129-Matbutiken_i_Atvidaberg_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matbutiken Vasavägen",
    "id": "matbutiken-vasavagen",
    "cat": "food",
    "scope": "Matbutiken Vasavägen AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 108,6 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 108.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matbutiken-vasav%C3%A4gen-ab/norrk%C3%B6ping/butikshandel/2K1VHQAI63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566037122-Matbutiken_Vasavagen_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matglad i Ånge",
    "id": "matglad-i-ange",
    "cat": "food",
    "scope": "Matglad i Ånge AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 115,3 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 115.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matglad-i-%C3%A5nge-ab/%C3%A5nge/butikshandel/2K24UN0I63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566473756-Matglad_i_Ange_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Mats Klassons Bil",
    "id": "mats-klassons-bil",
    "cat": "auto",
    "scope": "Mats Klassons Bil AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 204,1 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 204.1m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.ratsit.se/5565520763-Mats_Klassons_Bil_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "MAXFPS",
    "id": "maxfps",
    "cat": "electronics",
    "scope": "GLHF Holding AB · MAXFPS Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 415,1 mkr 2026. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 415.1m in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/maxfps-aktiebolag/upplands-v%C3%A4sby/datorer-kringutrustningar/2K28NY4I5YCUH"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566651708-MAXFPS_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Men's Fashion i Luleå",
    "id": "men-s-fashion-i-lulea",
    "cat": "fashion",
    "scope": "Neran Holding AB · Men's Fashion i Luleå Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 109,1 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 109.1m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/mens-fashion-i-lule%C3%A5-aktiebolag/lule%C3%A5/konfektion/2JZXCVZI63II4"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/mens%2Bfashion%2Bi%2Blule%C3%A5%2Baktiebolag/5562764927"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "MFB Hallunda",
    "id": "mfb-hallunda",
    "cat": "food",
    "scope": "JTR Invest AB · MFB Hallunda AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 136,3 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 136.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/mfb-hallunda-ab/norsborg/k%C3%B6ttprodukter-slakteriprodukter/2K2IWPHI5YFPW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567129621-MFB_Hallunda_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Motorcentrum i Markaryd",
    "id": "motorcentrum-i-markaryd",
    "cat": "auto",
    "scope": "J Å Handels AB · Motorcentrum i Markaryd Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 218,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 218.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/motorcentrum-i-markaryd-ab/markaryd/bilar/2JZ801OI5YCZW"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Macade Sportswear",
    "id": "macade-sportswear",
    "cat": "sport",
    "scope": "Erik Valentin Holding AB · Macade Sportswear AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 164,3 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 164.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/macade-sportswear-ab/stockholm/postordere-handel/2KHA2LQI5YFIB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/macade%2Bsportswear%20ab/5591911598"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Mat i Björksätra",
    "id": "mat-i-bjorksatra",
    "cat": "food",
    "scope": "Fredrik Hedberg Fastighet AB · Mat i Björksätra AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 125,8 mkr 2026. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 125.8m in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/mat-i-bj%C3%B6rks%C3%A4tra-ab/sandviken/livsmedel/2KGW3GFI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5591259519-Mat_i_Bjorksatra_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Mat i Färila",
    "id": "mat-i-farila",
    "cat": "food",
    "scope": "Edvica AB · Mat i Färila AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 107,9 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 107.9m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/mat-i-f%C3%A4rila-ab/f%C3%A4rila/livsmedel/2K34RWAI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/mat%2Bi%2Bf%C3%A4rila%20ab/5568149818"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Mat i Sellnäs",
    "id": "mat-i-sellnas",
    "cat": "food",
    "scope": "Mat i Sellnäs AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 105,6 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 105.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/mat-i-selln%C3%A4s-ab/borl%C3%A4nge/livsmedel/2KGGD4ZI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5590525571-Mat_i_Sellnas_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "MatRätt Väsby",
    "id": "matratt-vasby",
    "cat": "food",
    "scope": "Maträtt Invest AB · MatRätt Väsby AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 135,7 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 135.7m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matr%C3%A4tt-v%C3%A4sby-ab/upplands-v%C3%A4sby/livsmedel/2K2CIICI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/matr%C3%A4tt%2Bv%C3%A4sby%20ab/5566831284"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matbiten i Telefonplan",
    "id": "matbiten-i-telefonplan",
    "cat": "food",
    "scope": "Ove Ekman Invest Group AB · Matbiten i Telefonplan AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 111,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 111.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.ratsit.se/5566874847-Matbiten_i_Telefonplan_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matbutiken Storgatan",
    "id": "matbutiken-storgatan",
    "cat": "food",
    "scope": "NMO holding AB · Matbutiken Storgatan AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 137,5 mkr 2024. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 137.5m in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/matbutiken%2Bstorgatan%2Bab/5590543301"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5590543301-Matbutiken_Storgatan_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matbutiken i Arboga",
    "id": "matbutiken-i-arboga",
    "cat": "food",
    "scope": "Aktiebolaget Kolsva Handel · Matbutiken i Arboga AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 139,0 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 139.0m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matbutiken-i-arboga-ab/arboga/livsmedel/2K2MGHSI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567295232-Matbutiken_i_Arboga_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matbutiken i Berga Centrum",
    "id": "matbutiken-i-berga-centrum",
    "cat": "food",
    "scope": "Carphi Invest AB · Matbutiken i Berga Centrum AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 151,1 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 151.1m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matbutiken-i-berga-centrum-ab/kalmar/livsmedel/2KGGQ0DI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5590542253-Matbutiken_i_Berga_Centrum_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matbutiken i Gustavslund",
    "id": "matbutiken-i-gustavslund",
    "cat": "food",
    "scope": "MARO AB · Matbutiken i Gustavslund AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 143,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 143.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.ratsit.se/5590261300-Matbutiken_i_Gustavslund_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matdressinen i Hallsberg",
    "id": "matdressinen-i-hallsberg",
    "cat": "food",
    "scope": "Matdressinen i Hallsberg AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 111,1 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 111.1m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.ratsit.se/5568784192-Matdressinen_i_Hallsberg_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Mathuset Skärholmen",
    "id": "mathuset-skarholmen",
    "cat": "food",
    "scope": "Mathuset Skärholmen AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 137,2 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 137.2m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.ratsit.se/5563403657-Mathuset_Skarholmen_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Coverage-only additions; no remuneration figures inferred.
data.push(...[
  {
    "name": "MK Handel",
    "id": "mk-handel",
    "cat": "food",
    "scope": "MK Handel AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 104,9 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 104.9m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/mk-handel-ab/s%C3%B6dert%C3%A4lje/livsmedel/2KGT864I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.boolag.se/bolag/Mk%20Handel%20AB/5591125660/dded86ec-306a-4e48-9a1f-883babc005e8"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Supermarket Hansa",
    "id": "ica-supermarket-hansa",
    "cat": "food",
    "scope": "Asplink Holding AB · Matbutiken i Hansa AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 122,4 mkr 2026. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 122.4m in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matbutiken-i-hansa-ab/malm%C3%B6/livsmedel/2KGAWHFI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/verksamhet/matbutiken-i-hansa-ab-ica-supermarket-hansa-ntyjlctuv"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Supermarket Rajden",
    "id": "ica-supermarket-rajden",
    "cat": "food",
    "scope": "Matbutiken i Jokkmokk AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 102,4 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 102.4m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matbutiken-i-jokkmokk-ab/jokkmokk/livsmedel/2KH9K03I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5591887491-Matbutiken_i_Jokkmokk_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/verksamhet/ica-supermarket-rajden-jokkmokk-lruueefij"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Coverage-only additions; no remuneration figures inferred.
data.push(...[
  {
    "name": "Matinspiration i Vara",
    "id": "matinspiration-i-vara",
    "cat": "food",
    "scope": "Petersons mat på slätta AB · Matinspiration i Vara AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 186,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 186.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matinspiration-i-vara-ab/vara/livsmedel/2K2ZLLWI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567908388-Matinspiration_i_Vara_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Hemköp Lucullus",
    "id": "hemkop-lucullus",
    "cat": "food",
    "scope": "Matkällarn i Linköping AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 105,5 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 105.5m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5566797238-Matkallarn_i_Linkoping_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/verksamhet/hemkop-lucullus-lpsdkrrzd"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matmarknad i Sundbyberg",
    "id": "matmarknad-i-sundbyberg",
    "cat": "food",
    "scope": "Crammer Invest AB · Matmarknad i Sundbyberg AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 113,4 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 113.4m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matmarknad-i-sundbyberg-ab/sundbyberg/livsmedel/2K2URDFI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567682579-Matmarknad_i_Sundbyberg_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matmarknaden Linero Torg",
    "id": "matmarknaden-linero-torg",
    "cat": "food",
    "scope": "Rickard Månsson Livs AB · Matmarknaden Linero Torg AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 163,3 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 163.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matmarknaden-linero-torg-ab/lund/livsmedel/2K3ZWPLI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5569602393-Matmarknaden_Linero_Torg_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matmarknaden i Söderköping",
    "id": "matmarknaden-i-soderkoping",
    "cat": "food",
    "scope": "Matmarknaden i Boxholm AB · Matmarknaden i Söderköping AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 131,9 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 131.9m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matmarknaden-i-s%C3%B6derk%C3%B6ping-ab/s%C3%B6derk%C3%B6ping/livsmedel/2K34RM5I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5568149453-Matmarknaden_i_Soderkoping_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matmarknaden i Örkelljunga",
    "id": "matmarknaden-i-orkelljunga",
    "cat": "food",
    "scope": "Matmarknaden i Örkelljunga AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 137,0 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 137.0m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://bolagen.ai/bolag/5568594997-matmarknaden-i-orkelljunga-ab"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5568594997-Matmarknaden_i_Orkelljunga_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Matupplevelse i Skara",
    "id": "matupplevelse-i-skara",
    "cat": "food",
    "scope": "Matupplevelse i Skara AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 155,1 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 155.1m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matupplevelse-i-skara-ab/skara/livsmedel/2K2ZFWZI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.bolagsfakta.se/5567901011-Matupplevelse_i_Skara_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Moberg Bil",
    "id": "moberg-bil",
    "cat": "auto",
    "scope": "Tobias Moberg Invest AB · Moberg Bil AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 539,1 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 539.1m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/moberg-bil-ab/g%C3%B6teborg/detaljhandel-annat/2KGKPI9I63ILV"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5590728225-Moberg_Bil_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://mobergbil.se/om-oss/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Mockberg",
    "id": "mockberg",
    "cat": "fashion",
    "scope": "Mockberg AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 151,9 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 151.9m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/mockberg-ab/stockholm/postordere-handel/2K4685JI5YFIB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5569897159-Mockberg_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://mockberg.com/pages/terms-of-service"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Modéers Elektronikhandel",
    "id": "modeers-elektronikhandel",
    "cat": "electronics",
    "scope": "Modéers Invest AB · Modeers Elektronikhandel Värmdö AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 117,7 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 117.7m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/modeers-elektronikhandel-v%C3%A4rmd%C3%B6-ab/gustavsberg/butikshandel/2K421W9I63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5569702425-Modeers_Elektronikhandel_Varmdo_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Möllevångshallen",
    "id": "mollevangshallen",
    "cat": "food",
    "scope": "Möllevångshallen Aktiebolag · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 118,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 118.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5563125672-Mollevangshallen_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Nelins Partiaffär",
    "id": "nelins-partiaffar",
    "cat": "food",
    "scope": "LMKJ Fastighetsbolag AB · Nelins Partiaffär Eftr. Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 144,4 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 144.4m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/nelins-partiaff%C3%A4r-eftr.-aktiebolag/uppsala/livsmedel/2K1A1S7I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565036679-Nelins_Partiaffar_Eftr._Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Nicklas Jonsson Livs",
    "id": "nicklas-jonsson-livs",
    "cat": "food",
    "scope": "Niklas Jonsson Holding AB · Nicklas Jonsson Livs Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 106,3 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 106.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/nicklas-jonsson-livs-aktiebolag/smedjebacken/livsmedel/2JZ5RIPI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Njurunda Centrumhall",
    "id": "njurunda-centrumhall",
    "cat": "food",
    "scope": "Njurundabommen Fastighets AB · Njurunda Centrumhall Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 109,4 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 109.4m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://yayo.se/foretag/njurunda-centrumhall-aktiebolag-5561736975/"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5561736975-Njurunda_Centrumhall_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Nimbus Group",
    "id": "nimbus-group",
    "cat": "sport",
    "scope": "Nimbus Group AB (publ) · Nimbus Group Sweden Retail AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 401,1 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 401.1m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/nimbus-group-sweden-retail-ab/v%C3%A4stra-fr%C3%B6lunda/b%C3%A5tvarv-b%C3%A5tbyggare/2K1VKWXI5YDG2"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/nimbus%2Bgroup%20sweden%20retail%20ab/5566041249"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.nimbusgroup.se/sv/nimbus-group-delarsrapport-2026-1-januari-30-juni-2026/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Ninepine",
    "id": "ninepine",
    "cat": "fashion",
    "scope": "Ninepine Holding AB · Ninepine AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 334,3 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 334.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/ninepine-ab/stockholm/postordere-handel/2KHB1XLI5YFIB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.alltombolag.se/foretag/ninepine-ab-559195-7385"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://neapartners.se/nea-partners-investerar-i-ninepine/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Norrlivs i Boden",
    "id": "norrlivs-i-boden",
    "cat": "food",
    "scope": "Johanssons Livs AB · Norrlivs i Boden AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 102,5 mkr 2026. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 102.5m in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/norrlivs-i-boden-ab/boden/livsmedel/2K3Z5OSI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5569567372-Norrlivs_i_Boden_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Näsbyhallen i Frövi",
    "id": "nasbyhallen-i-frovi",
    "cat": "food",
    "scope": "Näsby Förvaltning AB · Näsbyhallen i Frövi Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 113,9 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 113.9m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/n%C3%A4sbyhallen-i-fr%C3%B6vi-aktiebolag/fr%C3%B6vi/livsmedel/2K1YWYLI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Ola Gunnarsson Lågprishandel",
    "id": "ola-gunnarsson-lagprishandel",
    "cat": "food",
    "scope": "Ola Gunnarsson Lågprishandel Aktiebolag · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 117,2 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 117.2m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/ola-gunnarsson-l%C3%A5gprishandel-aktiebolag/saltsj%C3%B6baden/livsmedel/2K1U4EAI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565973186-Ola_Gunnarsson_Lagprishandel_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Olofsson Auto",
    "id": "olofsson-auto",
    "cat": "auto",
    "scope": "C & M Olofsson Holding AB · Olofsson Auto AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 400,0 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 400.0m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/olofsson-auto-ab/norrk%C3%B6ping/mc-mopeder-skotrar/2JZGQ7II5YG7P"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5561989038-Olofsson_Auto_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Coverage-only additions; no remuneration figures inferred.
data.push(...[
  {
    "name": "Otto Olssons Bil",
    "id": "otto-olssons-bil",
    "cat": "auto",
    "scope": "Otto Olssons Holding AB · Otto Olssons Bil Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 266,3 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 266.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/otto-olssons-bil-aktiebolag/tomelilla/bilar/2JYOUSFI5YCZW"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Ocklinds Livs",
    "id": "ocklinds-livs",
    "cat": "food",
    "scope": "YCNDBSOYA AB · Ocklinds Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 210,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 210.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/ocklinds-livs-ab/%C3%A5re/livsmedel/2K2X12JI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567788459-Ocklinds_Livs_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Orient Food i Malmö",
    "id": "orient-food-i-malmo",
    "cat": "food",
    "scope": "Orient Food i Skåne Holding AB · Orient Food i Malmö AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 147,5 mkr 2024. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 147.5m in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/orient-food-i-malm%C3%B6-ab/malm%C3%B6/livsmedel/2KHBI1EI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5591978258-Orient_Food_i_malmo_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "P Å Lågprishandel",
    "id": "p-a-lagprishandel",
    "cat": "food",
    "scope": "P Å Lågprishandel AB · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 114,3 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 114.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5566120837-P_A_Lagprishandel_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "PA & PE i Piteå",
    "id": "pa-pe-i-pitea",
    "cat": "electronics",
    "scope": "PA & PE i Piteå AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 122,5 mkr 2026. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 122.5m in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5567242333-PA_%26_PE_i_Pitea_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567242333-PA_%26_PE_i_Pitea_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "PAJO Livs i Visby",
    "id": "pajo-livs-i-visby",
    "cat": "food",
    "scope": "PAVE Livs i Visby AB · PAJO Livs i Visby AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 116,4 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 116.4m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/pajo-livs-i-visby-ab/visby/butikshandel/2KGDWP1I63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5590410949-PAJO_Livs_i_Visby_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Per Sjögren Livs",
    "id": "per-sjogren-livs",
    "cat": "food",
    "scope": "Per Sjögren Livs AB · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 113,3 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 113.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/per-sj%C3%B6gren-livs-ab/saltsj%C3%B6baden/livsmedel/2K1G2YUI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565318150-Per_Sjogren_Livs_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Bylunds Bil",
    "id": "bylunds-bil",
    "cat": "auto",
    "scope": "PHOG Bylunds Bil AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 159,5 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 159.5m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/phog-bylunds-bil-ab/asarum/bilar/2K00ILII5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5562912294-PHOG_Bylunds_Bil_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "PR Husbilar",
    "id": "pr-husbilar",
    "cat": "auto",
    "scope": "PR Husbilar AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 275,2 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 275.2m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/pr-husbilar-ab/sollebrunn/husvagnar-husbilar/2K0B5XOI5YF8H"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5563409100-PR_Husbilar_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://prhusbilar.com/om-pr-husbilar/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Prima Livs i Sävedalen",
    "id": "prima-livs-i-savedalen",
    "cat": "food",
    "scope": "Prima Livs i Sävedalen Aktiebolag · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 102,2 mkr 2026. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 102.2m in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/prima-livs-i-s%C3%A4vedalen-aktiebolag/s%C3%A4vedalen/livsmedel/2K1ZVY9I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566242177-Prima_Livs_i_Savedalen_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Prästgatans Livs",
    "id": "prastgatans-livs",
    "cat": "food",
    "scope": "Strandlivs AB · Prästgatans Livs Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 101,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 101.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/pr%C3%A4stgatans-livs-aktiebolag/eksj%C3%B6/livsmedel/2K108QLI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5564579133-Prastgatans_Livs_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Pool Store",
    "id": "pool-store",
    "cat": "home",
    "scope": "Regnér Zetterlund Holding AB · Pool Store Sverige AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 137,5 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 137.5m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/pool-store-sverige-ab/t%C3%A4by/j%C3%A4rnvaror/2K2IQC2I5YEU5"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567121362-Pool_Store_Sverige_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ProBike",
    "id": "probike",
    "cat": "auto",
    "scope": "Ingenjörsfirma Strauch AB · ProBike Scandinavia AB · ProBike Sverige AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 151,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 151.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/probike-sverige-ab/t%C3%A4by/detaljhandel/2K009UWI63ILU"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/probike%2Bsverige%20ab/5562900968"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.probikebutiken.se/om-oss/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Supermarket Övertorneå",
    "id": "ica-supermarket-overtornea",
    "cat": "food",
    "scope": "Proffsmat i Övertorneå Aktiebolag · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 100,3 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 100.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.ratsit.se/5565798302-Proffsmat_i_Overtornea_Aktiebolag"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.eniro.se/ica%2Bsupermarket%2B%C3%B6vertorne%C3%A5%2B%C3%B6vertorne%C3%A5/4199163/firma"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Protein.se",
    "id": "protein-se",
    "cat": "health",
    "scope": "Protein Com AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 166,1 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 166.1m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/protein-com-ab/malm%C3%B6/livsmedel/2KGOA9VI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5590895107-Protein_Com_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://protein.se/betalningsvillkor"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ProteinBolaget",
    "id": "proteinbolaget",
    "cat": "health",
    "scope": "e-Business Partner Norden AB · ProteinBolaget i Sverige AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 244,2 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 244.2m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/proteinbolaget-i-sverige-ab/karlskoga/postordere-handel/2K3JP6CI5YFIB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://insajts.se/bolag/5568846132-proteinbolaget-i-sverige-ab"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "RA Motor",
    "id": "ra-motor",
    "cat": "auto",
    "scope": "Spash Holding AB · R A Motor AB · R A Motor Stockholm AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 545,7 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 545.7m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/r-a-motor-ab/uppsala/bilar/2K1K7FYI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565510574-R_A_Motor_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5590241518-R_A_Motor_Stockholm_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://ramotor.se/om-oss/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null,
    "alias": "RA Motor Stockholm · Knivsta Motor",
    "brandGroups": [
      {
        "label": [
          "Koncernens verksamheter (urval)",
          "Group businesses (selection)"
        ],
        "names": [
          "RA Motor Stockholm",
          "Knivsta Motor"
        ],
        "url": "https://ramotor.se/om-oss/"
      }
    ]
  },
  {
    "name": "Rapsbaggens Livs",
    "id": "rapsbaggens-livs",
    "cat": "food",
    "scope": "Mat är livet Norrköping Aktiebolag · Rapsbaggens Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 117,2 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 117.2m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/rapsbaggens-livs-ab/norrk%C3%B6ping/butikshandel/2K1ODQDI63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565705349-Rapsbaggens_Livs_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Reer Livsmedel",
    "id": "reer-livsmedel",
    "cat": "food",
    "scope": "Reer Livsmedel AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 105,7 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 105.7m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/reer-livsmedel-ab/simrishamn/livsmedel/2K1XCWHI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566124177-Reer_Livsmedel_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Renmarkstorgets Varuhall",
    "id": "renmarkstorgets-varuhall",
    "cat": "food",
    "scope": "Renmarkstorgets Varuhall i Umeå AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 102,4 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 102.4m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/renmarkstorgets-varuhall-i-ume%C3%A5-ab/ume%C3%A5/livsmedel/2JZLXPCI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5562232032-Renmarkstorgets_Varuhall_i_Umea_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "RW Motor",
    "id": "rw-motor",
    "cat": "auto",
    "scope": "RW Motor AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 322,5 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 322.5m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5593652612-RW_Motor_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.allabolag.se/foretag/rw-motor-ab/knivsta/bilar/2KIBDZ8I5YCZW"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Riksgränsen Livs",
    "id": "riksgransen-livs",
    "cat": "food",
    "scope": "Första Butiken i Riksgränsen AB · Riksgränsen Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 164,3 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 164.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/riksgr%C3%A4nsen-livs-ab/riksgr%C3%A4nsen/livsmedel/2K3T4YUI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5569286502-Riksgransen_Livs_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Rosens Handel",
    "id": "rosens-handel",
    "cat": "food",
    "scope": "Rosens Handel AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 132,4 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 132.4m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5569622680-Rosens_Handel_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.allabolag.se/foretag/rosens-handel-ab/huskvarna/butikshandel/2K40CD4I63ILL"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Roslagstull",
    "id": "ica-roslagstull",
    "cat": "food",
    "scope": "Rootstone Holding AB · Roslagstull Mat AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 104,9 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 104.9m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/roslagstull-mat-ab/stockholm/livsmedel/2K18C4QI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5564956778-Roslagstull_Mat_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "S U Livs",
    "id": "s-u-livs",
    "cat": "food",
    "scope": "S U Livs AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 108,7 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 108.7m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/s-u-livs-ab/malm%C3%B6/livsmedel/2K236FSI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566395736-S_U_Livs_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Snötorgets Matbutik",
    "id": "snotorgets-matbutik",
    "cat": "food",
    "scope": "Snötorgets Matbutik AB · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 196,1 mkr 2026. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 196.1m in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/sn%C3%B6torgets-matbutik-ab/s%C3%A4len/livsmedel/2K29HXPI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://kollaforetaget.se/foretag/snotorgets-matbutik-ab-5566690573/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Stocken Livs i Mjölby",
    "id": "stocken-livs-i-mjolby",
    "cat": "food",
    "scope": "Stocken Livs i Mjölby AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 150,0 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 150.0m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/stocken-livs-i-mj%C3%B6lby-ab/mj%C3%B6lby/livsmedel/2K1YUFDI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566193545-Stocken_Livs_i_Mjolby_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Strömbergs Bil",
    "id": "strombergs-bil",
    "cat": "auto",
    "scope": "L I R Holding AB · Strömbergs Bil AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 186,3 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 186.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/str%C3%B6mbergs-bil-ab/kalix/bilar/2K03YFRI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5563072791-Strombergs_Bil_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Sture Nilssons Bil",
    "id": "sture-nilssons-bil",
    "cat": "auto",
    "scope": "Essen Hammenhög Holding AB · Sture Nilssons Bil Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 145,0 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 145.0m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/sture-nilssons-bil-aktiebolag/hammenh%C3%B6g/bilar/2JYX9MBI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5561081075-Sture_Nilssons_Bil_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Coverage-only additions; no remuneration figures inferred.
data.push(...[
  {
    "name": "Supermarket i Solna",
    "id": "supermarket-i-solna",
    "cat": "food",
    "scope": "Supermarket i Solna AB · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 149,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 149.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/supermarket-i-solna-ab/solna/livsmedel/2K1SGLII5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565895686-Supermarket_i_Solna_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Sennen",
    "id": "sennen",
    "cat": "food",
    "scope": "Sennen Holding AB · Sennen AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 136,0 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 136.0m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/sennen-ab/bandhagen/livsmedel/2K1BUNUI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565120762-Sennen_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Smista Bil",
    "id": "smista-bil",
    "cat": "auto",
    "scope": "Smista Bil AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 372,3 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 372.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/smista-bil-ab/upplands-v%C3%A4sby/bilar/2KGWU8BI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.bolagsfakta.se/5591294219-Smista_Bil_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.blocket.se/mobility/dealer/7969983/smista-bil-i-upplands-vaesby-ab-mrf-handlare"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Sockervägens Livs",
    "id": "sockervagens-livs",
    "cat": "food",
    "scope": "Bruse och Jönsson Livs Aktiebolag · Sockervägens Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 190,5 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 190.5m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5566794508-Sockervagens_Livs_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566794508-Sockervagens_Livs_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Stenstans Livsmedel",
    "id": "stenstans-livsmedel",
    "cat": "food",
    "scope": "ICANDER AB · Stenstans Livsmedel AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 111,2 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 111.2m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/stenstans-livsmedel-ab/sundsvall/livsmedel/2K2IYOJI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567132179-Stenstans_Livsmedel_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Storbutiken i Örebro",
    "id": "storbutiken-i-orebro",
    "cat": "food",
    "scope": "Storbutiken i Örebro Aktiebolag · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 122,0 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 122.0m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/storbutiken-i-%C3%B6rebro-aktiebolag/uppsala/livsmedel/2K0QBVRI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5564116647-Storbutiken_i_Orebro_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Strömsunds Livsmedel",
    "id": "stromsunds-livsmedel",
    "cat": "food",
    "scope": "Jämtlands LT fastighet & finans AB · Strömsunds Livsmedel AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 136,0 mkr 2026. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 136.0m in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/str%C3%B6msunds-livsmedel-ab/str%C3%B6msund/livsmedel/2K3IN8KI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/Str%C3%B6msunds%2BLivsmedel%20AB/5568796964"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Sundaralingam Servicehandel",
    "id": "sundaralingam-servicehandel",
    "cat": "other",
    "scope": "Sundaralingam Servicehandel AB · independent convenience franchise operator",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 110,5 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 110.5m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/bokslut/sundaralingam-servicehandel-ab/sigtuna/b%C3%B6cker-papper-tidningar-och-reklamblad/2K43N0DI63ILO"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5569776445-Sundaralingam_Servicehandel_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/sundaralingam%2Bservicehandel%20ab/5569776445"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Supermarket Wallinders",
    "id": "ica-supermarket-wallinders",
    "cat": "food",
    "scope": "Superbutiken i Karlstad AB · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 101,6 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 101.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.ratsit.se/5569695595-Superbutiken_i_Karlstad_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/verksamhet/ica-supermarket-wallinders-mqsxilop"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Supermarket Uppsala",
    "id": "supermarket-uppsala",
    "cat": "food",
    "scope": "Alimentum Holding AB · Supermarket Uppsala AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 109,4 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 109.4m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/supermarket%2Buppsala%2Bab/5567590525"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Svenska Gummihuset",
    "id": "svenska-gummihuset",
    "cat": "auto",
    "scope": "Svenska Gummihuset Aktiebolag · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 146,5 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 146.5m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/svenska-gummihuset-aktiebolag/eskilstuna/bilar/2K2R04HI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567507297-Svenska_Gummihuset_Aktiebolag"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.gummihuset.se/sv/info/om-oss.html"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Söderlunds Slow Food",
    "id": "soderlunds-slow-food",
    "cat": "food",
    "scope": "Joakim Söderlunds Holding AB · Söderlunds Slow Food AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 151,7 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 151.7m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/s%C3%B6derlunds-slow-food-ab/%C3%B6rebro/livsmedel/2K1YD7OI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566171236-Soderlunds_Slow_Food_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Söderplinten",
    "id": "soderplinten",
    "cat": "food",
    "scope": "Förvaltningsbolaget Söderplinten AB · Söderplinten AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 103,0 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 103.0m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.ratsit.se/5565861613-Soderplinten_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.allabolag.se/foretag/s%C3%B6derplinten-ab/s%C3%B6lvesborg/livsmedel/2K1RQB1I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Säljar'n i Närke",
    "id": "saljar-n-i-narke",
    "cat": "electronics",
    "scope": "Säljar'n Holding AB · Säljar'n i Närke Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 151,0 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 151.0m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/s%C3%A4ljarn-i-n%C3%A4rke-aktiebolag/%C3%B6rebro/hush%C3%A5llsmaskiner-och-apparater-radio-tv-cd-och-musikinstrument/2K172GWI63IH7"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/s%C3%A4ljarn%2Bi%2Bn%C3%A4rke%2Bab/5564897600"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Sängfabriken",
    "id": "sangfabriken",
    "cat": "home",
    "scope": "Mati Production AB · Sängfabriken 111 AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 104,8 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 104.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/bokslut/s%C3%A4ngfabriken-111-ab/valskog/butikshandel/2K46HM2I63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5569909418-Sangfabriken_111_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://sangfabriken.se/butiker/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Sänghuset Elgen",
    "id": "sanghuset-elgen",
    "cat": "home",
    "scope": "Sänghuset Elgen AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 114,0 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 114.0m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5566335997-Sanghuset_Elgen_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/s%C3%A4nghuset%2Belgen%2Bab/5566335997"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Sätrahallen Centrumlivs",
    "id": "satrahallen-centrumlivs",
    "cat": "food",
    "scope": "Lirema AB · Sätrahallen Centrumlivs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 136,5 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 136.5m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/s%C3%A4trahallen-centrumlivs-ab/g%C3%A4vle/livsmedel/2K2ASGOI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566750872-Satrahallen_Centrumlivs_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "TEJ Livs",
    "id": "tej-livs",
    "cat": "food",
    "scope": "TEJ Livs AB · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 105,4 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 105.4m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://genomsyn.se/foretag/5567440267-tej-livs-ab"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567440267-TEJ_Livs_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "THED Livs",
    "id": "thed-livs",
    "cat": "food",
    "scope": "THED Livs AB · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 113,5 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 113.5m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/thed-livs-ab/tors%C3%A5s/livsmedel/2K28L6MI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.bolagsfakta.se/5566648126-THED_Livs_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Thomas o Marianne Alfredsson",
    "id": "thomas-o-marianne-alfredsson",
    "cat": "food",
    "scope": "Slottet 9 Alfredsson AB · Thomas o Marianne Alfredsson AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 115,2 mkr 2024. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 115.2m in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/thomas-o-marianne-alfredsson-ab/v%C3%A4xj%C3%B6/livsmedel/2K1OMTCI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565717120-Thomas_o_Marianne_Alfredsson_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Tobaksvagnen",
    "id": "tobaksvagnen",
    "cat": "food",
    "scope": "HEDAX AB · Tobaksvagnen i Skogar AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 164,6 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 164.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/tobaksvagnen-i-skogar-ab/str%C3%B6mstad/livsmedel/2K1DN01I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565204145-Tobaksvagnen_i_Skogar_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.tobaksvagnen.se/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Tommy Gren Livs",
    "id": "tommy-gren-livs",
    "cat": "food",
    "scope": "Tommy Gren Livs AB · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 136,4 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 136.4m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/tommy-gren-livs-ab/halmstad/livsmedel/2K1JVYTI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.bolagsfakta.se/5565495701-Tommy_Gren_Livs_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Torghallen Ronnie Törnblom",
    "id": "torghallen-ronnie-tornblom",
    "cat": "food",
    "scope": "Torghallen Ronnie Törnblom AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Rörelsebolagets redovisade omsättning cirka 117,6 mkr 2026. Ersättningsgranskning återstår.",
      "Operating company's reported revenue approximately SEK 117.6m in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.alltombolag.se/foretag/torghallen-ronnie-tornblom-ab-5566160064"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566160064-Torghallen_Ronnie_Tornblom_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Coverage-only additions; no remuneration figures inferred.
data.push(...[
  {
    "name": "DoorDash (Wolt Market)",
    "id": "doordash-wolt-market",
    "cat": "food",
    "scope": "DoorDash Inc. · Wolt · Wolt Services Sverige AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag för rörelsebolaget: 96 anställda enligt offentliga bolagsuppgifter. Ersättningsgranskning återstår.",
      "Operating company size evidence: 96 employees in public company records. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/wolt-services-sverige-ab/stockholm/livsmedel/2KI55SFI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://explore.wolt.com/sv/swe/about"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://explore.wolt.com/sv/swe/privacy"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "TopFormula",
    "id": "topformula",
    "cat": "health",
    "scope": "Pharmacept Sweden AB · TopFormula Healthcare Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag för rörelsebolaget: 251,6 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company size evidence: SEK 251.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/topformula-healthcare-aktiebolag/gamleby/livsmedel/2K2CQZ5I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.topformula.se/kopvillkor"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Träffpunkten i Forshaga",
    "id": "traffpunkten-i-forshaga",
    "cat": "food",
    "scope": "KarlstadAnka Holding AB · Träffpunkten i Forshaga Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag för rörelsebolaget: 114,1 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company size evidence: SEK 114.1m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5564953817-Traffpunkten_I_Forshaga_Aktiebolag"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5564953817-Traffpunkten_I_Forshaga_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Täby Livs",
    "id": "taby-livs",
    "cat": "food",
    "scope": "Täby Livs Aktiebolag · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag för rörelsebolaget: 128,5 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company size evidence: SEK 128.5m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/t%C3%A4by-livs-aktiebolag/t%C3%A4by/butikshandel/2K040YXI63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5563076073-TABY_LIVS_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Uppsala Bilgalleri",
    "id": "uppsala-bilgalleri",
    "cat": "auto",
    "scope": "PENOEL Sverige AB · Uppsala Bilgalleri AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag för rörelsebolaget: 200,8 mkr 2024. Ersättningsgranskning återstår.",
      "Operating company size evidence: SEK 200.8m in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/uppsala-bilgalleri-ab/uppsala/bilar/2K458NOI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.bniuppsala.se/uppsala-bilgalleri-ab/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "VANBRUUN",
    "id": "vanbruun",
    "cat": "fashion",
    "scope": "VANBRUUN Holding AB · VANBRUUN AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag för rörelsebolaget: 219,6 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company size evidence: SEK 219.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/vanbruun-ab/bor%C3%A5s/klockor-ur/2K3VFB5I5YEZ0"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5569393217-VANBRUUN_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Vinslövs Fritidscenter",
    "id": "vinslovs-fritidscenter",
    "cat": "auto",
    "scope": "LITA Fastighets Aktiebolag · Vinslövs Fritidscenter Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag för rörelsebolaget: 214,2 mkr 2024. Ersättningsgranskning återstår.",
      "Operating company size evidence: SEK 214.2m in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/vinsl%C3%B6vs-fritidscenter-aktiebolag/vinsl%C3%B6v/husvagnar-husbilar/2JZP3TOI5YF8H"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.campingsverige.se/reportage/vinslovs-fritidscenter-nu-tar-nasta-generation-over/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Visby Bilcity",
    "id": "visby-bilcity",
    "cat": "auto",
    "scope": "FLC Gute Holding AB · Visby Bilcity Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag för rörelsebolaget: 154,6 mkr i redovisad omsättning 2025. Ersättningsgranskning återstår.",
      "Operating company size evidence: SEK 154.6m in reported 2025 turnover. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.merinfo.se/foretag/Visby-Bilcity-Aktiebolag-5560428715/2jyja97-ahaf/nyckeltal"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5560428715-Visby_Bilcity_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Vallhamra Mat",
    "id": "vallhamra-mat",
    "cat": "food",
    "scope": "Tallbacka Holding AB · Vallhamra Mat AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag för rörelsebolaget: 108,1 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company size evidence: SEK 108.1m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/vallhamra-mat-ab/s%C3%A4vedalen/livsmedel/2K369MUI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/vallhamra%2Bmat%2Bab/5568219462"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Vännäshallen",
    "id": "vannashallen",
    "cat": "food",
    "scope": "Vännäs Livs AB · Vännäshallen AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag för rörelsebolaget: 141,5 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company size evidence: SEK 141.5m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/v%C3%A4nn%C3%A4shallen-ab/v%C3%A4nn%C3%A4s/livsmedel/2K2D3V0I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Västerhaninge Matmarknad",
    "id": "vasterhaninge-matmarknad",
    "cat": "food",
    "scope": "J Fågelqvist Invest AB · Västerhaninge Matmarknad AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag för rörelsebolaget: 147,7 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company size evidence: SEK 147.7m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/v%C3%A4sterhaninge-matmarknad-ab/v%C3%A4sterhaninge/livsmedel/2K33INCI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/v%C3%A4sterhaninge%2Bmatmarknad%2Bab/5568091176"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Zetterbloms Bil",
    "id": "zetterbloms-bil",
    "cat": "auto",
    "scope": "Zetterbloms Bil Aktiebolag · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag för rörelsebolaget: 195,5 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company size evidence: SEK 195.5m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5560602905-Zetterbloms_Bil_Aktiebolag"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://zetterblombil.se/om-oss/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Älvdalens Livs",
    "id": "alvdalens-livs",
    "cat": "food",
    "scope": "Bengt Leandersson Förvaltning AB · Älvdalens Livs Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag för rörelsebolaget: 106,9 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company size evidence: SEK 106.9m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/%C3%A4lvdalens-livs-aktiebolag/%C3%A4lvdalen/livsmedel/2K12G07I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Älvsbyn Livs",
    "id": "alvsbyn-livs",
    "cat": "food",
    "scope": "Älvsby Pärlan AB · Älvsbyn Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag för rörelsebolaget: 104,7 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company size evidence: SEK 104.7m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/%C3%A4lvsbyn%2Blivs%2Bab/5568620206"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5568620206-Alvsbyn_Livs_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Åkersberga Bygg & Trä",
    "id": "akersberga-bygg-tra",
    "cat": "home",
    "scope": "ÅBT Holding AB · Åkersberga Bygg & Trä AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag för rörelsebolaget: 124,1 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company size evidence: SEK 124.1m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/%C3%A5kersberga-bygg-tr%C3%A4-ab/%C3%A5kersberga/virke-och-byggvaror/2K3M2OSI63IUI"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5568956956-Akersberga_Bygg_%26_Tra_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.tidningenbyggmaterial.se/nyheter/e/4686/70-ar-med-bygghandel-familjeforetaget-lever-vidare/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Åkessons Bil",
    "id": "akessons-bil",
    "cat": "auto",
    "scope": "Åkessons Bil i Götene AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag för rörelsebolaget: 481,7 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company size evidence: SEK 481.7m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/%C3%A5kessons-bil-i-g%C3%B6tene-ab/g%C3%B6tene/bilar/2JYPLW7I5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5560723735-Akessons_Bil_i_Gotene_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Örebro Bilcenter",
    "id": "orebro-bilcenter",
    "cat": "auto",
    "scope": "Leasingaktiebolaget Accelerator · Örebro Bilcenter Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag för rörelsebolaget: 323,3 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company size evidence: SEK 323.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/%C3%B6rebro-bilcenter-aktiebolag/%C3%B6rebro/bilar/2JZ6E9WI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5561507012-Orebro_Bilcenter_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Österströms Livs",
    "id": "osterstroms-livs",
    "cat": "food",
    "scope": "Österströms Livs Intressenter AB · Österströms Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag för rörelsebolaget: 115,2 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company size evidence: SEK 115.2m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/%C3%B6sterstr%C3%B6ms%2Blivs%20ab/5565959573"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ABS Wheels",
    "id": "abs-wheels",
    "cat": "auto",
    "scope": "ALT13 Sweden AB · ABS Wheels Sweden AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag för rörelsebolaget: 107,5 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company size evidence: SEK 107.5m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/abs-wheels-sweden-ab/rosersberg/biltillbeh%C3%B6r/2K3A1ETI5YD3M"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Auto 7H Centrum",
    "id": "auto-7h-centrum",
    "cat": "auto",
    "scope": "Carblaze AB · Auto 7H Centrum AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag för rörelsebolaget: 136,7 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company size evidence: SEK 136.7m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.starkabolag.se/foretag/auto-7h-centrum-ab-559042-1334"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5590421334-Auto_7H_Centrum_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "BGA Group",
    "id": "bga-group",
    "cat": "home",
    "scope": "BGA Group AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag för rörelsebolaget: 122 anställda 2025. Ersättningsgranskning återstår.",
      "Operating company size evidence: 122 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5567909204-BGA_Group_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567909204-BGA_Group_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.bga.se/Om_oss"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Didriksons",
    "id": "didriksons",
    "cat": "fashion",
    "scope": "Didriksons Regnkläder AB · Didriksons Retail AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag för rörelsebolaget: 157,6 mkr 2025. Ersättningsgranskning återstår.",
      "Operating company size evidence: SEK 157.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5590774732-Didriksons_Retail_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/didriksons%2Bretail%2Bab/5590774732"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Estrid",
    "id": "estrid",
    "cat": "beauty",
    "scope": "Estrid Studios AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag för rörelsebolaget: 64 anställda 2025. Ersättningsgranskning återstår.",
      "Operating company size evidence: 64 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/estrid-studios-ab/stockholm/kosmetik-parfym-och-fris%C3%B6rartiklar/2KHBDIOI63IIB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5591972400-Estrid_Studios_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Klädarkivet",
    "id": "kladarkivet",
    "cat": "fashion",
    "scope": "Klädarkivet Holding AB · Klädarkivet Sthlm AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag för rörelsebolaget: 67 anställda 2025. Ersättningsgranskning återstår.",
      "Operating company size evidence: 67 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/kl%C3%A4darkivet-sthlm-ab/stockholm/detaljhandel/2KGD533I63ILU"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5590375167-Kladarkivet_Sthlm_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Once Upon",
    "id": "once-upon",
    "cat": "other",
    "scope": "Once Upon Publishing AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag för rörelsebolaget: 76 anställda 2025. Ersättningsgranskning återstår.",
      "Operating company size evidence: 76 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/once-upon-publishing-ab/skellefte%C3%A5/b%C3%B6cker-papper-tidningar-och-reklamblad/2KGKTPII63ILO"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5590733670-Once_Upon_Publishing_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://onceupon.photo/sv-se/hjalp/villkor"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ROFA Design",
    "id": "rofa-design",
    "cat": "home",
    "scope": "ROFA Design AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag för rörelsebolaget: 60 anställda 2025. Ersättningsgranskning återstår.",
      "Operating company size evidence: 60 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/rofa-design-ab/sorunda/detaljhandel-annat/2K1OY1NI63ILV"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565731675-ROFA_Design_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ey.com/sv_se/entrepreneur-of-the-year/delfinal-stockholm-2026"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Coverage-only additions; no remuneration figures inferred.
data.push(...[
  {
    "name": "Hermès",
    "id": "hermes",
    "cat": "fashion",
    "scope": "Hermès International · Hermes Sweden AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 301,3 mkr 2024. Ersättningsgranskning återstår.",
      "Size evidence: SEK 301.3m in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/hermes-sweden-ab/stockholm/detaljhandel-annat/2KHM7ATI63ILV"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hermes.com/se/en/find-store/sweden/stockholm/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Triumph",
    "id": "triumph",
    "cat": "fashion",
    "scope": "Triumph International group · Triumph International Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 129,5 mkr 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 129.5m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/triumph-international-aktiebolag/sollentuna/kl%C3%A4der-skor/2JYNEGEI63II2"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://se.triumph.com/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "VF Corporation",
    "id": "vf-corporation",
    "cat": "fashion",
    "scope": "VF Corporation · VF Sweden AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 345,1 mkr 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 345.1m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/vf-sweden-ab/stockholm/kl%C3%A4der-skor/2K0TZYSI63II2"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.thenorthface.com/sv-fi/help-section/terms-and-conditions/terms-of-sale/lrd-companies"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://vfc.com/investors/news-events-presentations/press-releases/detail/1756/vf-corporations-timberland-vans-and-the-north-face"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Birkenstock",
    "id": "birkenstock",
    "cat": "fashion",
    "scope": "Birkenstock Holding plc · Birkenstock Sweden AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 106,7 mkr 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 106.7m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/birkenstock-sweden-ab/stockholm/butikshandel/2KI7IECI63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.birkenstock-holding.com/investors"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.birkenstock.com/se/regler-och-vllkor/legal-terms-and-conditions.html"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "POC",
    "id": "poc",
    "cat": "sport",
    "scope": "POCHOLD II AB · POC Sweden AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 69 anställda 2025. Ersättningsgranskning återstår.",
      "Size evidence: 69 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/poc-sweden-ab/stockholm/sport/2K28QRCI5YHR6"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://poc.com/en-se/terms-and-conditions"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Ralph Lauren",
    "id": "ralph-lauren",
    "cat": "fashion",
    "scope": "Ralph Lauren Corporation · Ralph Lauren Scandinavia AB · RL Sweden AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: Koncernens omsättning överstiger gränsen (bokslut 2026). Ersättningsgranskning återstår.",
      "Size evidence: Group sales exceed threshold (FY2026 results). Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://corporate.ralphlauren.com/pr_260521_Q4FY26_EarningsResults.html?q=Polo+financial+statements"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.allabolag.se/foretag/rl-sweden-ab/stockholm/konfektion/2KICUW9I63II4"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ralphlauren.se/locations/SE"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Urban Outfitters",
    "id": "urban-outfitters",
    "cat": "fashion",
    "scope": "Urban Outfitters Inc. · Urban Outfitters i Sverige AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: Koncernomsättning 6,17 miljarder USD räkenskapsåret 2026. Ersättningsgranskning återstår.",
      "Size evidence: Group sales USD 6.17bn FY2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://investor.urbn.com/node/17696"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.urbanoutfitters.com/stores/Stockholm"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.allabolag.se/foretag/urban-outfitters-i-sverige-ab/stockholm/konfektion/2K2H8DPI63II4"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "lululemon",
    "id": "lululemon",
    "cat": "sport",
    "scope": "lululemon athletica inc. · lululemon Sweden AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: Koncernomsättning 11,1 miljarder USD räkenskapsåret 2025. Ersättningsgranskning återstår.",
      "Size evidence: Group sales USD 11.1bn FY2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://corporate.lululemon.com/newsroom/press-releases/2026/03-17-2026-200620717"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.eu.lululemon.com/en-se/terms-of-sale/termsofsale.html"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Kontorsgiganten",
    "id": "kontorsgiganten",
    "cat": "other",
    "scope": "Ondio Group AB · Kontorsgiganten AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 221,4 mkr nettoomsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 221.4m net sales in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/bokslut/kontorsgiganten-ab/stockholm/kontorsmateriel/2K2ERIPI5YFLW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.kontorsgiganten.se/faq"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Nordbutiker",
    "id": "nordbutiker",
    "cat": "auto",
    "scope": "Seafire AB (publ) · Seafire Holdco AB · Nordbutiker AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 145,9 mkr 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 145.9m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/nordbutiker-ab/rimbo/postordere-handel/2K3OWVDI5YFIB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.nordbutiker.com/om-nordbutiker/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Vuxen Group",
    "id": "vuxen-group",
    "cat": "other",
    "scope": "Money Never Sleeps Holding AB · Vuxen Group AB · Purefun Commerce AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 214 mkr 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 214m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/purefun-commerce-ab/helsingborg/postordere-handel/2K2PO7TI5YFIB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/purefun%2Bcommerce%2Bab/5567445209"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.vuxen.se/fullstandiga-kopvillkor"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Spelexperten",
    "id": "spelexperten",
    "cat": "other",
    "scope": "Spelexperten Sultana AB · group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 125,5 mkr 2026. Ersättningsgranskning återstår.",
      "Size evidence: SEK 125.5m in 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/spelexperten-sultana-ab/g%C3%A4vle/postordere-handel/2K30UEKI5YFIB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567966444-Spelexperten_Sultana_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Timarco",
    "id": "timarco",
    "cat": "fashion",
    "scope": "Timarco Holding AB · Timarco Sweden Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 121 mkr 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 121m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/timarco-sweden-aktiebolag/arlandastad/postordere-handel/2K0O7COI5YFIB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5564017464-TIMARCO_SWEDEN_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Telefonshoppen",
    "id": "telefonshoppen",
    "cat": "electronics",
    "scope": "Telefonshoppen Norden AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 241,7 mkr 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 241.7m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/telefonshoppen-norden-ab/stockholm/elektronik-och-telekommunikationsutrustning/2K2L6JFI63IFR"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567235675-Telefonshoppen_Norden_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.telefonshoppen.se/om-butiken"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Xplora",
    "id": "xplora",
    "cat": "electronics",
    "scope": "Xplora Technologies AS · Xplora Mobile AS · Xplora Mobile AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 191,1 mkr 2024. Ersättningsgranskning återstår.",
      "Size evidence: SEK 191.1m in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/xplora-mobile-ab/stockholm/postordere-handel/2KGC9VZI5YFIB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://investor.xplora.com/pages/organization"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://xplora.se/policies/terms-of-service"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Rudvi Bil",
    "id": "rudvi-bil",
    "cat": "auto",
    "scope": "Rudvigruppen AB · Bilaktiebolaget Peter Rudvi",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 157,5 mkr i senaste offentliga bokslut. Ersättningsgranskning återstår.",
      "Size evidence: SEK 157.5m in latest public accounts. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/bilaktiebolaget-peter-rudvi/karlskrona/bilar/2K0B1F7I5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://rudvi.se/om-oss/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "CarDeal Örebro",
    "id": "cardeal-orebro",
    "cat": "auto",
    "scope": "AmDa Förvaltning AB · CarDeal Örebro AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 282,7 mkr i senaste offentliga bokslut. Ersättningsgranskning återstår.",
      "Size evidence: SEK 282.7m in latest public accounts. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/cardeal-%C3%B6rebro-ab/%C3%B6rebro/bilar/2KHJ9D8I5YCZW"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Deluxe Bil Halland",
    "id": "deluxe-bil-halland",
    "cat": "auto",
    "scope": "Infinita Förvaltning AB · Deluxe Bil Halland AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 255,5 mkr 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 255.5m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/deluxe-bil-halland-ab/varberg/bilar/2K360AEI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5568207350-Deluxe_Bil_Halland_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Eksjö Bilaffär",
    "id": "eksjo-bilaffar",
    "cat": "auto",
    "scope": "BK Holding i Eksjö AB · Eksjö Bilaffär AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 174,4 mkr 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 174.4m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/eksj%C3%B6-bilaff%C3%A4r-ab/eksj%C3%B6/bilar/2K2WAH2I5YCZW"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Framtida Bil i Köping",
    "id": "framtida-bil-i-koping",
    "cat": "auto",
    "scope": "MUVIS AB · Framtida Bil i Köping AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 134,4 mkr i senaste offentliga bokslut. Ersättningsgranskning återstår.",
      "Size evidence: SEK 134.4m in latest public accounts. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/framtida-bil-i-k%C3%B6ping-ab/k%C3%B6ping/bilar/2K2DY48I5YCZW"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Husbilslandet",
    "id": "husbilslandet",
    "cat": "auto",
    "scope": "HBL förvaltning AB · Husbilslandet AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 364,3 mkr i senaste offentliga bokslut. Ersättningsgranskning återstår.",
      "Size evidence: SEK 364.3m in latest public accounts. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/husbilslandet-ab/kristinehamn/husvagnar-husbilar/2K0YGW3I5YF8H"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "K3 Autocenter",
    "id": "k3-autocenter",
    "cat": "auto",
    "scope": "Ulf Lundberg-företagen AB · K3 Autocenter Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 196,3 mkr i senaste offentliga bokslut. Ersättningsgranskning återstår.",
      "Size evidence: SEK 196.3m in latest public accounts. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/k3-autocenter-aktiebolag/handen/bilar/2K2030FI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566251327-K3_Autocenter_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Kjell Heintz Bil",
    "id": "kjell-heintz-bil",
    "cat": "auto",
    "scope": "Lena och Kjells Bilvård Aktiebolag · Kjell Heintz Bil Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 139,4 mkr i senaste offentliga bokslut. Ersättningsgranskning återstår.",
      "Size evidence: SEK 139.4m in latest public accounts. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/kjell-heintz-bil-aktiebolag/%C3%A5m%C3%A5l/bilar/2K10H9PI5YCZW"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Coverage-only additions; no remuneration figures inferred.
data.push(...[
  {
    "name": "Storbutiken i Norrköping",
    "id": "storbutiken-i-norrkoping",
    "cat": "food",
    "scope": "Brovägens Livs AB · Storbutiken i Norrköping AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 54 anställda 2025. Ersättningsgranskning återstår.",
      "Size evidence: 54 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/storbutiken-i-norrk%C3%B6ping-ab/link%C3%B6ping/livsmedel/2K3EBF8I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5568595028-Storbutiken_i_Norrkoping_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Kvantum i Klippan",
    "id": "kvantum-i-klippan",
    "cat": "food",
    "scope": "Håkan Cronberg Förvaltning AB · Kvantum i Klippan AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 221,3 mkr 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 221.3m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/kvantum-i-klippan-ab/klippan/livsmedel/2K3UJC1I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Karlshamns Storbutik",
    "id": "karlshamns-storbutik",
    "cat": "food",
    "scope": "NDJ Livs AB · Karlshamns Storbutik AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 231,5 mkr räkenskapsåret 2026. Ersättningsgranskning återstår.",
      "Size evidence: SEK 231.5m FY2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/karlshamns-storbutik-ab/karlskrona/butikshandel/2K2TP9KI63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567633192-Karlshamns_Storbutik_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Autohero",
    "id": "autohero",
    "cat": "auto",
    "scope": "AUTO1 Group SE · Autohero Sweden AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 527,8 mkr 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 527.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/autohero-sweden-ab/bromma/bilar/2KHBJE7I5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.autohero.com/se/press/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Philip Morris International",
    "id": "philip-morris-international",
    "cat": "other",
    "scope": "Philip Morris International Inc. · Swedish Match Retail AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 162,8 mkr 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 162.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/swedish-match-retail-ab/stockholm/postordere-handel/2KIL8HAI5YFIB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.swedishmatch.se/kundservice/personuppgifter/"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.swedishmatch.com/investors/ownership-of-swedish-match/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Miinto",
    "id": "miinto",
    "cat": "fashion",
    "scope": "Miinto Holding ApS · Miinto AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 125,1 mkr 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 125.1m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/miinto-ab/stockholm/postordere-handel/2K373OJI5YFIB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/miinto%2Bab/5568258403"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Elonbutiken i Sisjön",
    "id": "elonbutiken-i-sisjon",
    "cat": "electronics",
    "scope": "Slipsen Invest AB · Elonbutiken i Sisjön Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 128,2 mkr 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 128.2m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/elonbutiken-i-sisj%C3%B6n-aktiebolag/askim/butikshandel/2K2C105I63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.elon.se/butiker/askim/elonbutiken-i-sisjon"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Elon Öresund",
    "id": "elon-oresund",
    "cat": "electronics",
    "scope": "Knut Pers Support AB · Knut Pers Hem och Hushåll AB · Elon Öresund AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 125,8 mkr räkenskapsåret 2026. Ersättningsgranskning återstår.",
      "Size evidence: SEK 125.8m FY2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/elon-%C3%B6resund-ab/trelleborg/hush%C3%A5llsmaskiner-och-apparater-radio-tv-cd-och-musikinstrument/2K2YM3VI63IH7"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/elon%2B%C3%B6resund%20ab/5567862379"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Bilkompani Sydost",
    "id": "bilkompani-sydost",
    "cat": "auto",
    "scope": "Smålands Motor AB · Bilkompani Sydost AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 169,8 mkr 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 169.8m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/bilkompani-sydost-ab/karlskrona/bilar/2K2VVU5I5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/bilkompani%2Bsydost%2Bab/5567735021"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Family Pharma",
    "id": "family-pharma",
    "cat": "health",
    "scope": "Gräsandshöjden AB · Family Pharma Sweden AB · Apoteksgruppen i Karlshamn Nr 1 AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 108,1 mkr nettoomsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 108.1m net sales in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.kreditrisker.se/foretag/5591184998/apoteksgruppen-i-karlshamn-nr-1-ab/"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/apoteksgruppen%2Bi%2Bkarlshamn%2Bnr%2B1%2Bab/5591184998"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Lidköpings Biltjänst",
    "id": "lidkopings-biltjanst",
    "cat": "auto",
    "scope": "Peter Fröjd AB · Lidköpings Biltjänst AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 303,6 mkr 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 303.6m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/lidk%C3%B6pings-biltj%C3%A4nst-ab/lidk%C3%B6ping/bilar/2K22CYQI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://biltjanst.se/om-oss/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Fikratsson Bil",
    "id": "fikratsson-bil",
    "cat": "auto",
    "scope": "TRF Holding AB · Fikratsson Bil AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 248,1 mkr 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 248.1m in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5569547853-Fikratsson_Bil_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.allabolag.se/foretag/fikratsson-bil-ab/mantorp/bilar/2K3YQMLI5YCZW"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Stora Höga Livs",
    "id": "stora-hoga-livs",
    "cat": "food",
    "scope": "LH Nordevik AB · Stora Höga Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 131,5 mkr nettoomsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 131.5m net sales in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/bokslut/stora-h%C3%B6ga-livs-ab/stora-h%C3%B6ga/livsmedel/2KGB7ASI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5590284724-Stora_Hoga_Livs_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Lindroths MotorCenter",
    "id": "lindroths-motorcenter",
    "cat": "auto",
    "scope": "Lindroths MotorCenter AB · independent retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 151,7 mkr 2024. Ersättningsgranskning återstår.",
      "Size evidence: SEK 151.7m in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5564887593-Lindroths_MotorCenter_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.lindroths.se/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Coverage-only additions; no remuneration figures inferred.
data.push(...[
  {
    "name": "Polargrossen",
    "id": "polargrossen",
    "cat": "other",
    "scope": "Polargrossen AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 547,99 mkr i omsättning 2024. Ersättningsgranskning återstår.",
      "Size evidence: SEK 547.99m turnover in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/polargrossen-ab/haparanda/butikshandel/2K1PNKNI63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565764759-Polargrossen_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Paroy",
    "id": "paroy",
    "cat": "auto",
    "scope": "Hw Energi AB · Paroy AB · Svenska Oljebolaget Energi AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 550,06 mkr i omsättning 2025 i Svenska Oljebolaget Energi AB. Ersättningsgranskning återstår.",
      "Size evidence: SEK 550.06m turnover in 2025 at Svenska Oljebolaget Energi AB. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/svenska-oljebolaget-energi-ab/anderstorp/butikshandel/2K2HYMII63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/svenska%2Boljebolaget%2Benergi%2Bab/5567085450"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://paroy.se/om-oss/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "AoS",
    "id": "aos",
    "cat": "food",
    "scope": "EkLin Holding AB · ASoP Invest AB · AoS AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 73 anställda enligt offentlig bolagsinformation. Ersättningsgranskning återstår.",
      "Size evidence: 73 employees according to public company information. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/aos-ab/sollentuna/butikshandel/2K2FIX3I63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/aos%2Bab/5566971783"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Fantastica",
    "id": "fantastica",
    "cat": "food",
    "scope": "EMALG Invest AB · Fantastica AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 67 anställda enligt offentlig bolagsinformation. Ersättningsgranskning återstår.",
      "Size evidence: 67 employees according to public company information. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/fantastica-ab/bolln%C3%A4s/livsmedel/2KICJSUI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/fantastica%2Bab/5593706814"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Kjell Gunnarsson",
    "id": "kjell-gunnarsson",
    "cat": "food",
    "scope": "Kjell Gunnarsson AB · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 61 anställda 2025. Ersättningsgranskning återstår.",
      "Size evidence: 61 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5565149530-Kjell_Gunnarsson_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565149530-Kjell_Gunnarsson_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "World of Toys",
    "id": "world-of-toys",
    "cat": "other",
    "scope": "Motiv Stockholm AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 75 anställda enligt offentlig bolagsinformation. Ersättningsgranskning återstår.",
      "Size evidence: 75 employees according to public company information. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/motiv-stockholm-ab/stockholm/butikshandel/2K2AJFOI63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://news.cision.com/se/world-of-toys/r/leksaksaffaren-trotsar-butiksdoden---oppnar-jattebutik-i-gallerian%2Cc2973049"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Målericentralen Väst",
    "id": "malericentralen-vast",
    "cat": "home",
    "scope": "Limhamnshus Vessinge AB · Limhamnshus Industri AB · Målericentralen Väst AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 117 anställda i Målericentralen Väst AB enligt offentlig bolagsinformation. Ersättningsgranskning återstår.",
      "Size evidence: 117 employees at Målericentralen Väst AB according to public company information. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/m%C3%A5lericentralen-v%C3%A4st-ab/partille/butikshandel/2JYUBABI63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5560943267-Malericentralen_Vast_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Kids Brand Store",
    "id": "kids-brand-store",
    "cat": "fashion",
    "scope": "Original Brands Sweden AB · retail group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 71 anställda enligt offentlig bolagsinformation. Ersättningsgranskning återstår.",
      "Size evidence: 71 employees according to public company information. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/original-brands-sweden-ab/v%C3%A4ster%C3%A5s/konfektion/2K3924JI63II4"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://kidsbrandstore.se/page/kopvillkor"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Peter Danielsson Förvaltning",
    "id": "peter-danielsson-forvaltning",
    "cat": "food",
    "scope": "Peter Danielsson Förvaltning Aktiebolag · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 66 anställda enligt offentlig bolagsinformation. Ersättningsgranskning återstår.",
      "Size evidence: 66 employees according to public company information. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/peter-danielsson-f%C3%B6rvaltning-aktiebolag/k%C3%B6ping/livsmedel/2K19FBNI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Pelle P",
    "id": "pelle-p",
    "cat": "fashion",
    "scope": "Saelma & Co AB · PPY Production AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 63 anställda enligt offentlig bolagsinformation. Ersättningsgranskning återstår.",
      "Size evidence: 63 employees according to public company information. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/ppy-production-ab/billdal/konfektion/2K2DX3TI63II4"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.pellepetterson.com/sv-se/integritetpolicy/"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/ppy%2Bproduction%2Bab/5566896857"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Selmtec",
    "id": "selmtec",
    "cat": "food",
    "scope": "Dennerlöv Invest AB · Selmtec AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 63 anställda enligt offentlig bolagsinformation. Ersättningsgranskning återstår.",
      "Size evidence: 63 employees according to public company information. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/selmtec-ab/ronneby/livsmedel/2K16CXHI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/selmtec%2Bab/5564864501"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Kvantum Höganäs",
    "id": "ica-kvantum-hoganas",
    "cat": "food",
    "scope": "Carambola AB · retail group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 254,0 mkr i omsättning räkenskapsåret 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 254.0m turnover FY2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/carambola%2Bab/5591566103"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Supermarket Ålidhem",
    "id": "ica-supermarket-alidhem",
    "cat": "food",
    "scope": "Guldstaden Saluhall AB · Cum tempore AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 129,6 mkr i nettoomsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 129.6m net turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.ratsit.se/5591720346-Cum_tempore_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/cum%2Btempore%20ab/5591720346"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Ducorp",
    "id": "ducorp",
    "cat": "food",
    "scope": "Ducorp AB · Ducorp Invest AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 235,7 mkr i nettoomsättning räkenskapsåret 2026. Ersättningsgranskning återstår.",
      "Size evidence: SEK 235.7m net turnover FY2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/bokslut/ducorp-invest-ab/stockholm/livsmedel/2JZ3HQUI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.allabolag.se/foretag/ducorp-invest-ab/stockholm/livsmedel/2JZ3HQUI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/ducorp%2Binvest%2Bab/5561371542"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Esplanadia Food & Beverage",
    "id": "esplanadia-food-beverage",
    "cat": "food",
    "scope": "Esplanadia Food & Beverage Förvaltnings AB · Esplanadia Food & Beverage AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 72 anställda enligt offentlig bolagsinformation. Ersättningsgranskning återstår.",
      "Size evidence: 72 employees according to public company information. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/esplanadia-food-beverage-aktiebolag/stockholm/livsmedel/2K18C48I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/esplanadia%2Bfood%2Boch%2Bbeverage%2Bab/5564956760"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Ecino Invest",
    "id": "ecino-invest",
    "cat": "food",
    "scope": "Luleå Lågprishandel AB · Ecino Invest AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 50 anställda 2025. Ersättningsgranskning återstår.",
      "Size evidence: 50 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5569484321-Ecino_Invest_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.allabolag.se/foretag/ecino-invest-ab/boden/livsmedel/2K3XDLTI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Engelmanns Sweden",
    "id": "engelmanns-sweden",
    "cat": "food",
    "scope": "Engelmanns Sweden AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 232,4 mkr i nettoomsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 232.4m net turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://foretagskoll.se/bolag/engelmanns-sweden-ab-5567507511"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.allabolag.se/foretag/engelmanns-sweden-ab/kungs%C3%A4ngen/butikshandel/2K2R0AFI63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567507511-Engelmanns_Sweden_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Favoriten",
    "id": "ica-favoriten",
    "cat": "food",
    "scope": "Favoritens Förvaltning AB · Favvan AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 149,0 mkr i omsättning räkenskapsåret 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 149.0m turnover FY2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/favvan%2Bab/5562986603"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.allabolag.se/foretag/favvan-aktiebolag/%C3%A5kersberga/livsmedel/2K023XNI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Food Market",
    "id": "food-market",
    "cat": "food",
    "scope": "Food Market AB · Food Market i Stockholm AB · independent grocery group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 180,4 mkr i omsättning 2025 i Food Market i Stockholm AB. Ersättningsgranskning återstår.",
      "Size evidence: SEK 180.4m turnover in 2025 at Food Market i Stockholm AB. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/food%2Bmarket%20i%20stockholm%20aktiebolag/5562619998"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/verksamhet/hemkop-huddinge-louddjlgo"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Coverage-only additions; no remuneration figures inferred.
data.push(...[
  {
    "name": "XL-BYGG Hans Anders",
    "id": "xl-bygg-hans-anders",
    "cat": "home",
    "scope": "Jerker Nyberg AB · Hans Anders Bygg Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 90 anställda 2025. Ersättningsgranskning återstår.",
      "Size evidence: 90 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/xl-bygg-hans-anders/skurup/insatsvaror/2JYKTQKI63IHE"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.xlbygg.se/butiker/xl-bygg-hans-anders-simrishamn/privat/om-oss/om-hans-anders-koncernen/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Hans Brännman Livs",
    "id": "hans-brannman-livs",
    "cat": "food",
    "scope": "Hans Brännman Livs Aktiebolag · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 118,9 Mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 118.9m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/hans-br%C3%A4nnman-livs-aktiebolag/bromma/livsmedel/2K12GLII5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.bolagsfakta.se/5564682630-Hans_Brannman_Livs_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Hamnplans Livs",
    "id": "hamnplans-livs",
    "cat": "food",
    "scope": "Hamnplans Livs AB · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 55 anställda 2025. Ersättningsgranskning återstår.",
      "Size evidence: 55 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/hamnplans-livs-ab/pite%C3%A5/livsmedel/2K2LLN0I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Handelsgruppen Bygg och Järn",
    "id": "handelsgruppen-bygg-och-jarn",
    "cat": "home",
    "scope": "Rågsveden Holding AB · Handelsgruppen Bygg och Järn i Mellansverige AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 64 anställda enligt bolagsuppgifter. Ersättningsgranskning återstår.",
      "Size evidence: 64 employees according to company records. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/handelsgruppen-bygg-och-j%C3%A4rn-i-mellansverige-ab/malung/virke-och-byggvaror/2JZ2XMMI63IUI"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5561345470-Handelsgruppen_Bygg_och_Jarn_i_Mellansverige_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "JBM Sydost",
    "id": "jbm-sydost",
    "cat": "home",
    "scope": "JBM Sydost Holding AB · JBM Sydost AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 199,2 Mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 199.2m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/jbm-sydost-ab/bergkvara/j%C3%A4rnvaror/2KHZPJ8I5YEU5"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5593107716-JBM_Sydost_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "JJ Handel",
    "id": "jj-handel",
    "cat": "food",
    "scope": "JJ Matmarknad AB · JJ Handel AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 216,7 Mkr i omsättning räkenskapsåret 2026. Ersättningsgranskning återstår.",
      "Size evidence: SEK 216.7m turnover in financial year 2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/jj-handel-ab/h%C3%A4ssleholm/livsmedel/2KISHKKI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5594450420-JJ_Handel_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "KA Invest i Sollentuna",
    "id": "ka-invest-i-sollentuna",
    "cat": "food",
    "scope": "KA Moderbolag i Sollentuna AB · KA Invest i Sollentuna AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 51 anställda enligt bolagsuppgifter. Ersättningsgranskning återstår.",
      "Size evidence: 51 employees according to company records. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/ka-invest-i-sollentuna-ab/bromma/livsmedel/2KH6LZBI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5591750087-KA_Invest_i_Sollentuna_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Hemköp Mall of Scandinavia",
    "id": "hemkop-mall-of-scandinavia",
    "cat": "food",
    "scope": "KeTo-RoMa AB · independent Hemköp retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 167,4 Mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 167.4m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/keto-roma-ab/solna/livsmedel/2KID0PRI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5593728735-KeTo_RoMa_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Kep",
    "id": "kep",
    "cat": "food",
    "scope": "Kep AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 54 anställda enligt bolagsuppgifter. Ersättningsgranskning återstår.",
      "Size evidence: 54 employees according to company records. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/kep-ab/malm%C3%B6/livsmedel/2KG5LVGI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5590023676-Kep_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Kökscentrum",
    "id": "kokscentrum",
    "cat": "home",
    "scope": "Kökscentrum Gruppen Södra AB · Kökscentrum Södra AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 274,6 Mkr i omsättning 2024. Ersättningsgranskning återstår.",
      "Size evidence: SEK 274.6m turnover in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/k%C3%B6kscentrum-s%C3%B6dra-ab/helsingborg/hush%C3%A5llsmaskiner-och-apparater-radio-tv-cd-och-musikinstrument/2JZ45FAI63IH7"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/k%C3%B6kscentrum%2Bs%C3%B6dra%2Bab/5561402230"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://kokscentrum.com/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Supermarket Hjo",
    "id": "ica-supermarket-hjo",
    "cat": "food",
    "scope": "Larsson & Blixt Förvaltning AB · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 164,0 Mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 164.0m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/larsson-blixt-f%C3%B6rvaltning-ab/hjo/livsmedel/2K20FX5I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566268057-Larsson_%26_Blixt_Forvaltning_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://genomsyn.se/foretag/5566268057-larsson-blixt-forvaltning-ab"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Lisa Elmqvist",
    "id": "lisa-elmqvist",
    "cat": "food",
    "scope": "Lisagruppen AB · Lisa Elmqvist Fiskaffär Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 53 anställda 2025. Ersättningsgranskning återstår.",
      "Size evidence: 53 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5560676891-Lisa_Elmqvist_Fiskaffar_Aktiebolag"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/lisa%2Belmqvist%2Bfiskaff%C3%A4r%2Bab/5560676891"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Lekit",
    "id": "lekit",
    "cat": "other",
    "scope": "One Zip AB · Lekit AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 125,8 Mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 125.8m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.ratsit.se/5566688106-Lekit_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/lekit%2Bab/5566688106"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "China Supermarket",
    "id": "china-supermarket",
    "cat": "food",
    "scope": "Halvaei & Lien Holding AB · Madam Hong Import Export AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 51 anställda 2025. Ersättningsgranskning återstår.",
      "Size evidence: 51 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5566934377-Madam_Hong_Import_Export_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566934377-Madam_Hong_Import_Export_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Nyströms i Ludvika",
    "id": "nystroms-i-ludvika",
    "cat": "electronics",
    "scope": "Gigantisk Förvaltning i Avesta AB · Nyströms i Ludvika AB · independent Elgiganten franchise",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 68 anställda 2025. Ersättningsgranskning återstår.",
      "Size evidence: 68 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.hitta.se/verksamhet/nystroms-i-ludvika-ab-fnorsvem"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567291181-Nystroms_i_Ludvika_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.elgiganten.se/kundtjanst/gdpr-personuppgiftspolicy/personuppgiftspolicy-franchise"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "P-A Olofsson Sjöbo",
    "id": "p-a-olofsson-sjobo",
    "cat": "food",
    "scope": "C O Livs AB · P-A Olofsson Sjöbo Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 275,5 Mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 275.5m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5561284380-P_A_Olofsson_Sjobo_Aktiebolag"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5561284380-P_A_Olofsson_Sjobo_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Supermarket Teg",
    "id": "ica-supermarket-teg",
    "cat": "food",
    "scope": "Rundgatan Invest AB · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 166,7 Mkr i nettoomsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 166.7m net turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.ratsit.se/5565261301-Rundgatan_Invest_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/verksamhet/ica-supermarket-teg-imovfjggo"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Scandinavian Concessions Management",
    "id": "scandinavian-concessions-management",
    "cat": "other",
    "scope": "Scandinavian Merchandise Services Aktiebolag · Scandinavian Concessions Management Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 303,3 Mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 303.3m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/scandinavian-concessions-management-aktiebolag/stockholm/detaljhandel-annat/2JZPQWTI63ILV"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.scm.se/ENG"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "SM Riksvägen",
    "id": "sm-riksvagen",
    "cat": "food",
    "scope": "SM Riksvägen AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 143,1 Mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 143.1m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/sm-riksv%C3%A4gen-ab/j%C3%A4mj%C3%B6/livsmedel/2KHIQ0ZI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5592315203-SM_Riksvagen_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Coverage-only additions; no remuneration figures inferred.
data.push(...[
  {
    "name": "Nordhallen",
    "id": "nordhallen",
    "cat": "food",
    "scope": "Nordhallen Aktiebolag · retail group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 264,9 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 264.9m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/nordhallen-aktiebolag/%C3%B6rnsk%C3%B6ldsvik/livsmedel/2K0WGE3I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5564402427-Nordhallen_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Techcenter Group",
    "id": "techcenter-group",
    "cat": "electronics",
    "scope": "Gadden Finans AB · Techcenter Group 8.0 AB · independent Elgiganten franchise",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 276,6 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 276.6m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/techcenter-group-8.0-ab/gislaved/radio-tv-video/2K2MKBQI5YH3M"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567300198-Techcenter_Group_8.0_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.gnosjoregion.se/foretag/techcenter-gislaved-ab"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Supermarket Cityhallen Vingåker",
    "id": "ica-supermarket-cityhallen-vingaker",
    "cat": "food",
    "scope": "Thorni i Vingåker AB · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 156,7 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 156.7m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/thorni-i-ving%C3%A5ker-ab/ving%C3%A5ker/livsmedel/2K194UJI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5564993995-Thorni_i_Vingaker_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/thorni%2Bi%20ving%C3%A5ker%20ab/5564993995"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Östmarksgatan Livs",
    "id": "ostmarksgatan-livs",
    "cat": "food",
    "scope": "Ants Creek Holding AB · Östmarksgatan Livs Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 134,3 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 134.3m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/%C3%B6stmarksgatan-livs-aktiebolag/h%C3%A4gersten/livsmedel/2K1FR5KI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565302840-Ostmarksgatan_Livs_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Överlöparen",
    "id": "overloparen",
    "cat": "food",
    "scope": "Överlöparen AB · independent grocery retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 147,3 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 147.3m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/%C3%B6verl%C3%B6paren-ab/flen/livsmedel/2K1LLCFI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565575247-Overloparen_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Babyshop",
    "id": "babyshop",
    "cat": "fashion",
    "scope": "Interalfa AB · Thuban AB · Babyshop Sthlm Holding AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 280,8 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 280.8m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/babyshop-sthlm-holding-ab/stockholm/postordere-handel/2K2FY5YI5YFIB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/babyshop%2Bsthlm%2Bholding%2Bab/5566991542"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.babyshop.com/sv-se/information/integrity-policy"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Design Only",
    "id": "design-only",
    "cat": "fashion",
    "scope": "Parinvest Gruppen AB · D&O Retail AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 130,7 mkr i omsättning räkenskapsåret 2026. Ersättningsgranskning återstår.",
      "Size evidence: SEK 130.7m turnover FY2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/do-retail-ab/g%C3%B6teborg/konfektion/2K1ZWGVI63II4"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/verksamhet/docho-retail-ab-design-only-lnsdctfij"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Grahns Bilar",
    "id": "grahns-bilar",
    "cat": "auto",
    "scope": "Grahns Bilar Aktiebolag · retail group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 194,9 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 194.9m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/grahns-bilar-aktiebolag/kisa/bilar/2JZIXSSI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5562092188-Grahns_Bilar_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Gränsbygdens Köpcentrum",
    "id": "gransbygdens-kopcentrum",
    "cat": "home",
    "scope": "Gränsbygdens Köpcentrum Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 154,6 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 154.6m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/gr%C3%A4nsbygdens-k%C3%B6pcentrum-aktiebolag/markaryd/postordere-handel/2JZAA4ZI5YFIB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5561688275-Gransbygdens_Kopcentrum_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Coverage-only additions; no remuneration figures inferred.
data.push(...[
  {
    "name": "ICA Supermarket Edsbyn",
    "id": "ica-supermarket-edsbyn",
    "cat": "food",
    "scope": "Olivia AB · Nocellara AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 150,5 mkr i nettoomsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 150.5m net turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5566642467-Nocellara_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566642467-Nocellara_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Kvantum Oj Åstorp",
    "id": "ica-kvantum-oj-astorp",
    "cat": "food",
    "scope": "Pasy AB · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 254,2 mkr i nettoomsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 254.2m net turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.ratsit.se/5567658512-Pasy_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/verksamhet/ica-kvantum-oj-astorp-kqtxzeilc"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Supermarket Vaggeryd",
    "id": "ica-supermarket-vaggeryd",
    "cat": "food",
    "scope": "Techleg88 Aktiebolag · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 164,2 mkr i nettoomsättning räkenskapsåret 2026. Ersättningsgranskning återstår.",
      "Size evidence: SEK 164.2m net turnover FY2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.ratsit.se/5590308150-Techleg88_Aktiebolag"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ica.se/butiker/supermarket/vaggeryd/ica-supermarket-vaggeryd-1003785/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Kvantum Mariehem",
    "id": "ica-kvantum-mariehem",
    "cat": "food",
    "scope": "Emrick's Livs AB · Teirrah AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 215,3 mkr i nettoomsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 215.3m net turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://bevakar.se/foretag/5590574157-teirrah-ab"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5590574157-Teirrah_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.allabolag.se/foretag/teirrah-ab/ume%C3%A5/livsmedel/2KGHEMLI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Jiffy Matmarknad",
    "id": "jiffy-matmarknad",
    "cat": "food",
    "scope": "Aktiebolaget Jiffy Matmarknad · Aktiebolaget Abama",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 100,6 mkr i nettoomsättning 2025 i Aktiebolaget Abama. Ersättningsgranskning återstår.",
      "Size evidence: SEK 100.6m net turnover in 2025 at Aktiebolaget Abama. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.ratsit.se/5560578097-Aktiebolaget_Abama"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.allabolag.se/foretag/aktiebolaget-abama/g%C3%B6teborg/livsmedel/2JYMHIPI5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Elon Richardsons",
    "id": "elon-richardsons",
    "cat": "electronics",
    "scope": "Richardsons i Värmland AB · Aktiebolaget Rickardssons Kyl & Frys",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 111,3 mkr i omsättning 2024. Ersättningsgranskning återstår.",
      "Size evidence: SEK 111.3m turnover in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/aktiebolaget-rickardssons-kyl-frys/karlstad/hush%C3%A5llsmaskiner-och-apparater-radio-tv-cd-och-musikinstrument/2JZFOM0I63IH7"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566651757-Richardsons_i_Varmland_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://elonrichardsons.se/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Supermarket Skeppet",
    "id": "ica-supermarket-skeppet",
    "cat": "food",
    "scope": "Lökholmens Livsmedel Aktiebolag · Avol AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 112,3 mkr i omsättning räkenskapsåret 2026. Ersättningsgranskning återstår.",
      "Size evidence: SEK 112.3m turnover FY2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/avol-ab/kungshamn/livsmedel/2K34BZSI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5568129208-Avol_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ica.se/butiker/supermarket/sotenas/ica-supermarket-skeppet-1003679/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Supermarket Salem",
    "id": "ica-supermarket-salem",
    "cat": "food",
    "scope": "B G Jonsson Foods AB · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 117,0 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 117.0m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/b-g-jonsson-foods-ab/r%C3%B6nninge/livsmedel/2K1VZLKI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566060280-B_G_Jonsson_Foods_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ica.se/butiker/supermarket/salem/ica-supermarket-salem-1004689/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Holmlunds Bil",
    "id": "holmlunds-bil",
    "cat": "auto",
    "scope": "H1 Holding AB · H2 Holding AB · Bröderna Holmlunds Bilplåt Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 136,3 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 136.3m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/br%C3%B6derna-holmlunds-bilpl%C3%A5t-aktiebolag/krylbo/bilar/2JZH9V5I5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/br%C3%B6derna%2Bholmlunds%20bilpl%C3%A5t%20aktiebolag/5562014513"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://holmlundsbil.com/kontakt/avesta-krylbo/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Calceos",
    "id": "calceos",
    "cat": "fashion",
    "scope": "Forspro Aktiebolag · KalCos Holding AB · Calceos AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 100,2 mkr i nettoomsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 100.2m net turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.ratsit.se/5562131457-Calceos_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.allabolag.se/foretag/calceos-ab/ume%C3%A5/l%C3%A4der-skor-inredning-reseeffekter-och-textilier/2JZJS3LI63IIS"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Tramtor / Cordenta",
    "id": "tramtor-cordenta",
    "cat": "electronics",
    "scope": "Tramtor AB · Cordenta group · independent Elgiganten franchises",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 138,5 mkr i omsättning 2025 i Cordenta i Ängelholm AB. Ersättningsgranskning återstår.",
      "Size evidence: SEK 138.5m turnover in 2025 at Cordenta i Ängelholm AB. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/cordenta-i-%C3%A4ngelholm-ab/%C3%A4ngelholm/hush%C3%A5llsmaskiner-och-apparater-radio-tv-cd-och-musikinstrument/2KGG2QII63IH7"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/tramtor%2Bab/5568850332"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://se.linkedin.com/company/tramtor"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Supermarket Sävja",
    "id": "ica-supermarket-savja",
    "cat": "food",
    "scope": "E Södergren Holding AB · E. Södergren Livs AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 119,4 mkr i nettoomsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 119.4m net turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.prospektly.se/foretag/e-sodergren-livs-ab-5564990728"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5564990728-E._Sodergren_Livs_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.bolagsfakta.se/5564990728-E._Sodergren_Livs_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ELG Enköping",
    "id": "elg-enkoping",
    "cat": "electronics",
    "scope": "ELG Holding AB · ELG Enköping AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 121,3 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 121.3m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/elg-enk%C3%B6ping-ab/enk%C3%B6ping/radio-tv-video/2K3RK4VI5YH3M"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5569212847-ELG_Enkoping_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Coverage-only additions; no remuneration figures inferred.
data.push(...[
  {
    "name": "Euro Star Radio",
    "id": "euro-star-radio",
    "cat": "electronics",
    "scope": "NWM Holding AB · Euro Star Radio AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 233,5 mkr i omsättning räkenskapsåret 2026. Ersättningsgranskning återstår.",
      "Size evidence: SEK 233.5m turnover FY2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/euro-star-radio-ab/alings%C3%A5s/radio-tv-video/2K1PM9UI5YH3M"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565763074-Euro_Star_Radio_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.largestcompanies.se/foretag/Euro-Star-Radio-AB-233189"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Nära Fjällboden",
    "id": "ica-nara-fjallboden",
    "cat": "food",
    "scope": "Bayhill Invest AB · Fjällboden Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 206,8 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 206.8m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/fj%C3%A4llboden-aktiebolag/hemavan/livsmedel/2K1XPXCI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566141056-Fjallboden_Aktiebolag"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ica.se/butiker/nara/storuman/fjallboden-hemavan-1004179/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "FreMacon",
    "id": "fremacon",
    "cat": "food",
    "scope": "Tragicon AB · FreMacon AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 112,2 mkr i nettoomsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 112.2m net turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://foretagskoll.se/bolag/fremacon-ab-5569100828"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5569100828-FreMacon_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://krafman.se/fremacon-ab/5569100828/sammanfattning"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Hedbergs Bil",
    "id": "hedbergs-bil",
    "cat": "auto",
    "scope": "Hedbergs Bil Aktiebolag · retail group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 248,1 mkr i omsättning 2024. Ersättningsgranskning återstår.",
      "Size evidence: SEK 248.1m turnover in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/hedbergs-bil-aktiebolag/malm%C3%B6/bilar/2JYH4YNI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5560328543-Hedbergs_Bil_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Hexan",
    "id": "hexan",
    "cat": "electronics",
    "scope": "Nydron Invest Aktiebolag · Hexan AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 133,7 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 133.7m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/hexan-ab/arn%C3%A4svall/hush%C3%A5llsmaskiner-och-apparater-radio-tv-cd-och-musikinstrument/2K0FCEII63IH7"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5563604106-Hexan_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Häggenäs Auto",
    "id": "haggenas-auto",
    "cat": "auto",
    "scope": "Solskifte Holding i Kämpinge AB · Häggenäs Automobile AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 216,9 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 216.9m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/h%C3%A4ggen%C3%A4s%2Bautomobile%20ab/5565986352"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565986352-Haggenas_Automobile_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://haggenas-auto.se/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Skutan Hamburgsund",
    "id": "ica-skutan-hamburgsund",
    "cat": "food",
    "scope": "Hamburgsunds Handels Aktiebolag · I M Gunnarsson Handels Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 101,0 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 101.0m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/i-m-gunnarsson-handels-aktiebolag/hamburgsund/butikshandel/2K1BARRI63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565094983-I_M_Gunnarsson_Handels_Aktiebolag"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://hamburgsund.cylex.se/company/ica%2Bskutan-11452005.html"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "JemtBil",
    "id": "jemtbil",
    "cat": "auto",
    "scope": "JemtBil Holding AB · Jemtbil Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 237,0 mkr i omsättning 2024. Ersättningsgranskning återstår.",
      "Size evidence: SEK 237.0m turnover in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/jemtbil-aktiebolag/%C3%B6stersund/bilar/2K0VYQEI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5564379542-Jemtbil_Aktiebolag"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.jemtbil.se/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "JH Erikssons Husvagnar",
    "id": "jh-erikssons-husvagnar",
    "cat": "auto",
    "scope": "JH Erikssonshusvagnar AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 239,4 mkr i omsättning 2024. Ersättningsgranskning återstår.",
      "Size evidence: SEK 239.4m turnover in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/jh-erikssonshusvagnar-ab/stenstorp/bilar/2K1JG4EI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.bolagsfakta.se/5565475166-JH_Erikssonshusvagnar_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Karl Lindholm Invest",
    "id": "karl-lindholm-invest",
    "cat": "food",
    "scope": "Karl Lindholm Livs AB · Karl Lindholm Invest Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 110,5 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 110.5m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/karl%2Blindholm%2Binvest%2Bab/5564948510"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.allabolag.se/foretag/karl-lindholm-invest-aktiebolag/stockholm/livsmedel/2K185R2I5YFWD"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "KJ Handel",
    "id": "kj-handel",
    "cat": "food",
    "scope": "KJ Handel AB · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 104,7 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 104.7m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5568648249-KJ_Handel_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5568648249-KJ_Handel_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Karlskrona Bilcenter",
    "id": "karlskrona-bilcenter",
    "cat": "auto",
    "scope": "Karlskrona Bilcenter AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 336,7 mkr i omsättning 2024. Ersättningsgranskning återstår.",
      "Size evidence: SEK 336.7m turnover in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5563545911-Karlskrona_Bilcenter_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.karlskronabilcenter.se/om-oss"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "XL-BYGG Karlstad",
    "id": "xl-bygg-karlstad",
    "cat": "home",
    "scope": "Aktiebolaget Hilmer Andersson · Karlstad Bygghandel AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 217,1 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 217.1m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5567437115-Karlstad_Bygghandel_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567437115-Karlstad_Bygghandel_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/verksamhet/karlstad-bygghandel-ab-xl-bygg-torsby-ialgtzlpq"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Knutsholmen",
    "id": "knutsholmen",
    "cat": "food",
    "scope": "Knutsholmen Aktiebolag · independent grocery retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 142,4 mkr i omsättning 2024. Ersättningsgranskning återstår.",
      "Size evidence: SEK 142.4m turnover in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/knutsholmen-aktiebolag/tumba/livsmedel/2K29UZ0I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.bolagsfakta.se/5566707468-Knutsholmen_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Coverage-only additions; no remuneration figures inferred.
data.push(...[
  {
    "name": "Kuni Holding",
    "id": "kuni-holding",
    "cat": "electronics",
    "scope": "Kuni Holding AB · Kuni Kungsbacka AB · Kuni i Lidköping AB · independent Elgiganten franchises",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 108,5 mkr i omsättning 2025 i Kuni Kungsbacka AB. Ersättningsgranskning återstår.",
      "Size evidence: SEK 108.5m turnover in 2025 at Kuni Kungsbacka AB. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/kuni-kungsbacka-ab/kungsbacka/butikshandel/2KHD1P8I63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.allabolag.se/foretag/kuni-i-lidk%C3%B6ping-ab/lidk%C3%B6ping/radio-tv-video/2K2FCEFI5YH3M"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/verksamhet/kuni-kungsbacka-ab-elgiganten-kungsbacka-kotddfaqr"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566963335-Kuni_i_Lidkoping_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Projekt-1",
    "id": "projekt-1",
    "cat": "home",
    "scope": "NOC Development AB · Köket Projekt 1 AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 113,1 mkr i omsättning enligt offentlig bolagsinformation. Ersättningsgranskning återstår.",
      "Size evidence: SEK 113.1m turnover according to public company records. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/k%C3%B6ket%2Bprojekt%2B1%2Bab/5592364268"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5592364268-Koket_Projekt_1_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://projekt-1.se/om-oss/"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://projekt-1.se/kontakt/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Lars Thelin",
    "id": "lars-thelin",
    "cat": "food",
    "scope": "Lars Thelin Aktiebolag · retail group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 211,0 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 211.0m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/lars-thelin-aktiebolag/stockholm/butikshandel/2JZI309I63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5562052281-Lars_Thelin_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Supermarket Stenby",
    "id": "ica-supermarket-stenby",
    "cat": "food",
    "scope": "Hot Chilipepper Holding AB · Leanda Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 113,1 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 113.1m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/leanda%2Bab/5565144119"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://genomsyn.se/foretag/5565144119-leanda-aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Supermarket Lysekil",
    "id": "ica-supermarket-lysekil",
    "cat": "food",
    "scope": "Matforum i Lysekil AB · Lysica Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 136,5 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 136.5m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/lysica-aktiebolag/lysekil/livsmedel/2K1Y0W6I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/lysica%2Bab/5566155270"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/lysica%2Bab%2Bica%2Bsupermarket/lysekil/kggortxe"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "VBG Group",
    "id": "vbg-group",
    "cat": "auto",
    "scope": "VBG Group AB · Ledson Lights AB · Diodhuset",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 115,4 mkr i omsättning 2025 i Ledson Lights AB. Ersättningsgranskning återstår.",
      "Size evidence: SEK 115.4m turnover in 2025 at Ledson Lights AB. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/ledson-lights-ab/%C3%A5storp/bilar/2K2OTJ7I5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.vbggroup.com/en/media/press-releases/vbg-group-acquires-ledson-lights-ab"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.diodhuset.se/terms"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Nära Älvsjö",
    "id": "ica-nara-alvsjo",
    "cat": "food",
    "scope": "C & C Dahls Holding AB · Livskvalitet Christer Dahl AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 119,4 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 119.4m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/livskvalitet-christer-dahl-ab/%C3%A4lvsj%C3%B6/livsmedel/2KGAWBFI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5590270491-Livskvalitet_Christer_Dahl_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ica.se/butiker/nara/stockholm/ica-nara-alvsjo-1004436/om-oss/var-historia/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Lättviktsmotor",
    "id": "lattviktsmotor",
    "cat": "home",
    "scope": "Arrow Invest AB · Lättviktsmotor N Hyr AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 110,6 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 110.6m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/l%C3%A4ttviktsmotor-n-hyr-ab/norrt%C3%A4lje/j%C3%A4rnvaror/2K006N6I5YEU5"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5562896802-Lattviktsmotor_N_Hyr_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.lattviktsmotor.se/page/kopvillkor"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "M & M Caravane",
    "id": "m-m-caravane",
    "cat": "auto",
    "scope": "M & M Caravane Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 238,4 mkr i nettoomsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 238.4m net turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.ratsit.se/5564071834-M_%26_M_Caravane_Aktiebolag"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.allabolag.se/foretag/m-m-caravane-aktiebolag/v%C3%A4ster%C3%A5s/husvagnar-husbilar/2K0PDAYI5YF8H"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Supermarket Klostergatan",
    "id": "ica-supermarket-klostergatan",
    "cat": "food",
    "scope": "MA Invest AB · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 113,4 mkr i nettoomsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 113.4m net turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.ratsit.se/5567680110-MA_Invest_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/verksamhet/ica-supermarket-klostergatan-mmsxiijp"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ICA Supermarket Telefonplan",
    "id": "ica-supermarket-telefonplan",
    "cat": "food",
    "scope": "Ludvika MatMarknad AB · Matbutiken Telefonplan AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 104,8 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 104.8m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/matbutiken-telefonplan-ab/h%C3%A4gersten/livsmedel/2KGGPVBI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5590693148-Ludvika_MatMarknad_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "PlatinumCars",
    "id": "platinumcars",
    "cat": "auto",
    "scope": "Huthe Holding AB · PLC Invest AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 790,3 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 790.3m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/plc-invest-ab/-/f%C3%B6retagsutveckling/2K29RZSI5YEHU"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566703608-PLC_Invest_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://platinumcars.se/pages/contact"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "REF Stockholm",
    "id": "ref-stockholm",
    "cat": "beauty",
    "scope": "Malmafladen Förvaltning AB · REF International AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 116,4 mkr i omsättning 2024. Ersättningsgranskning återstår.",
      "Size evidence: SEK 116.4m turnover in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/ref-international-ab/stockholm/kosmetik-parfym-och-fris%C3%B6rartiklar/2K2S1TLI63IIB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567556153-REF_International_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.refstockholm.com/en-se/pages/terms"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Grube / SKOGMA",
    "id": "grube-skogma",
    "cat": "other",
    "scope": "GRUBE group · Skogsmateriel-Nordforest AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 153,5 mkr i omsättning 2025 i Skogsmateriel-Nordforest AB. Ersättningsgranskning återstår.",
      "Size evidence: SEK 153.5m turnover in 2025 at Skogsmateriel-Nordforest AB. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/skogsmateriel-nordforest-aktiebolag/hammerdal/postordere-handel/2K1Q839I5YFIB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://skogma.se/om-oss/"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://skogma.se/koepvillkor/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Ulf Törnestrand",
    "id": "ulf-tornestrand",
    "cat": "food",
    "scope": "Ulf Törnestrand Aktiebolag · independent grocery retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 102,9 mkr i nettoomsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 102.9m net turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.ratsit.se/5562353150-Ulf_Tornestrand_Aktiebolag"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://bolagsfilter.se/bolag/5562353150"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.boolag.se/bolag/Ulf%20T%C3%B6rnestrand%20AB/5562353150/1dbe20d2-efa9-42fa-8920-626630b0a6e8"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Coverage-only additions; no remuneration figures inferred.
data.push(...[
  {
    "name": "ICA Supermarket Vårberg C",
    "id": "ica-supermarket-varberg-c",
    "cat": "food",
    "scope": "Välfrontat AB · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 110,7 mkr i nettoomsättning räkenskapsåret 2026. Ersättningsgranskning återstår.",
      "Size evidence: SEK 110.7m net turnover FY2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.ratsit.se/5567900641-Valfrontat_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ica.se/butiker/supermarket/stockholm/ica-supermarket-varberg-c-1003564/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Elgiganten Visby",
    "id": "elgiganten-visby",
    "cat": "electronics",
    "scope": "Deltea AB · Wisby Consulting AB · independent Elgiganten franchise",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 111,9 mkr i nettoomsättning räkenskapsåret 2026. Ersättningsgranskning återstår.",
      "Size evidence: SEK 111.9m net turnover FY2026. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://genomsyn.se/foretag/5566658232-wisby-consulting-ab"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.elgiganten.se/foretag/kundtjanst/gdpr-personuppgiftspolicy/personuppgiftspolicy-franchise"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Wowto",
    "id": "wowto",
    "cat": "auto",
    "scope": "Wowto Holding AB · Wowto Sweden AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 735,8 mkr i nettoomsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 735.8m net turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.ratsit.se/5566441068-Wowto_Sweden_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://wowto.com/om-oss"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "AMCAP",
    "id": "amcap",
    "cat": "auto",
    "scope": "AMCAP AB · car retail group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 350 mkr i nettoomsättning 2024. Ersättningsgranskning återstår.",
      "Size evidence: SEK 350m net turnover in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.starkabolag.se/foretag/amcap-ab-556782-0971"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567820971-AMCAP_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.amcapgarage.se/om-oss"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "AutoRemarketing Nordics",
    "id": "autoremarketing-nordics",
    "cat": "auto",
    "scope": "AutoRemarketing Nordics AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 210,6 mkr i omsättning 2024. Ersättningsgranskning återstår.",
      "Size evidence: SEK 210.6m turnover in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/autoremarketing-nordics-ab/h%C3%B6rby/bilar/2K3SGD5I5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5569254617-AutoRemarketing_Nordics_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.blocket.se/mobility/dealer/172791/autoremarketing-nordics-ab"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "BEWA",
    "id": "bewa",
    "cat": "other",
    "scope": "BEWA Holding AB · BEWA Stockholm AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 156,2 mkr i omsättning 2025 i BEWA Stockholm AB. Ersättningsgranskning återstår.",
      "Size evidence: SEK 156.2m turnover in 2025 at BEWA Stockholm AB. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/bewa-stockholm-ab/%C3%B6sterhaninge/fritidsb%C3%A5tar-och-utrustning/2K40MAVI63IGA"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.allabolag.se/organisation/bewa-stockholm-ab/%C3%B6sterhaninge/fritidsb%C3%A5tar-och-utrustning/2K40MAVI63IGA"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.jeanneau.com/agencies/1098-bewa-stockholm-ab"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Sweed Beauty",
    "id": "sweed-beauty",
    "cat": "beauty",
    "scope": "Beauty Pro AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 164,2 mkr i nettoomsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 164.2m net turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.bolagsfakta.se/5569606410-Beauty_Pro_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5569606410-Beauty_Pro_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://sweedbeauty.se/pages/kopvillkor"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "ER Bil",
    "id": "er-bil",
    "cat": "auto",
    "scope": "E.R. Bil i Nässjö AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 229,3 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 229.3m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/e.r.-bil-i-n%C3%A4ssj%C3%B6-ab/n%C3%A4ssj%C3%B6/bilar/2K29EGKI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.bolagsfakta.se/5566686068-E.R._Bil_i_Nassjo_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://erbil.se/om-oss/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Epton Trading",
    "id": "epton-trading",
    "cat": "other",
    "scope": "Kragsta Förvaltning AB · Epton Trading Aktiebolag · Club Car",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 118,9 mkr i nettoomsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 118.9m net turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/bokslut/epton-trading-aktiebolag/vallentuna/bilar/2JZJFELI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://gafsverige.se/vara-partners/epton-trading/"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.clubcar.se/kontakt/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "GT Performance Cars",
    "id": "gt-performance-cars",
    "cat": "auto",
    "scope": "NRY Holding AB · GT Performance Cars AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 506,0 mkr i omsättning 2024. Ersättningsgranskning återstår.",
      "Size evidence: SEK 506.0m turnover in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/gt-performance-cars-ab/vega/bilar/2KGSUEXI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5591107833-GT_Performance_Cars_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://gtpcars.se/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Elman Invest",
    "id": "elman-invest",
    "cat": "electronics",
    "scope": "Elman Invest i Köping AB · HK Vitvaror Stockholm AB · Hela Köket Stockholm AB · Elon Kungsgatan",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 115,7 mkr i omsättning 2025 i Hela Köket Stockholm AB. Ersättningsgranskning återstår.",
      "Size evidence: SEK 115.7m turnover in 2025 at Hela Köket Stockholm AB. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/hela-k%C3%B6ket-stockholm-ab/stockholm/hush%C3%A5llsmaskiner-och-apparater-radio-tv-cd-och-musikinstrument/2KG7TPUI63IH7"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5590127154-Hela_Koket_Stockholm_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://elonkungsgatan.se/integritetspolicy/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "MR Stockholm",
    "id": "mr-stockholm",
    "cat": "food",
    "scope": "Mr Stockholm AB · MELKY Skogås AB · MELY AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 118,2 mkr i omsättning 2025 i MELKY Skogås AB. Ersättningsgranskning återstår.",
      "Size evidence: SEK 118.2m turnover in 2025 at MELKY Skogås AB. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/melky-skog%C3%A5s-ab/jordbro/livsmedel/2K3GIVWI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567564728-MELY_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://alkt.huddinge.se/OL2Webbforms/Shops"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Miniprice Frölunda Torg",
    "id": "miniprice-frolunda-torg",
    "cat": "food",
    "scope": "Miniprice Frölundatorg AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 122,2 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 122.2m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/miniprice-fr%C3%B6lundatorg-ab/v%C3%A4stra-fr%C3%B6lunda/livsmedel/2KHNL4HI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5592542129-Miniprice_Frolundatorg_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.frolundatorg.se/butiker/alla-butiker/miniprice/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Coverage-only additions; no remuneration figures inferred.
data.push(...[
  {
    "name": "ESSNCE",
    "id": "essnce",
    "cat": "beauty",
    "scope": "Brotsabo i Nässjö AB · Longlaq AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 155,2 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 155.2m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/longlaq-ab/n%C3%A4ssj%C3%B6/postordere-handel/2KHMBVCI5YFIB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://essnce.se/pages/kopvillkor"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Humble Group",
    "id": "humble-group",
    "cat": "food",
    "scope": "Humble Group AB · Monday 2 Sunday AB · Pändy",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 125,3 mkr i omsättning 2025 i Monday 2 Sunday AB. Ersättningsgranskning återstår.",
      "Size evidence: SEK 125.3m turnover in 2025 at Monday 2 Sunday AB. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/monday-2-sunday-ab/stockholm/livsmedel/2KGB2NGI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://humblegroup.com/companies/privab/"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.pandym2s.com/policies/contact-information"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "BilEnkelt",
    "id": "bilenkelt",
    "cat": "auto",
    "scope": "APMQ Holding AB · BilEnkelt Sverige AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 256,1 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 256.1m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/bilenkelt-sverige-ab/kungs%C3%A4ngen/bilar/2KHXAFTI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://bilenkelt.se/kontakta-oss"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Folkes Bil",
    "id": "folkes-bil",
    "cat": "auto",
    "scope": "Einar Roos Förvaltning AB · Folkes Bil i Strömsund AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 241,4 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 241.4m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/folkes-bil-i-str%C3%B6msund-ab/str%C3%B6msund/bilar/2K1MR3YI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.folkesbil.se/om-oss/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "HR Motor",
    "id": "hr-motor",
    "cat": "auto",
    "scope": "HR Motor AB · retail group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 149,1 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 149.1m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/hr-motor-ab/ljusdal/bilar/2K2C27FI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/hr%2Bmotor%2Bab/5566810155"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.mynewsdesk.com/se/rsa/pressreleases/hr-motor-i-ljusdal-blir-omoda-og-jaecoo-aaterfoersaeljare-3475048"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Holmstrand Bil",
    "id": "holmstrand-bil",
    "cat": "auto",
    "scope": "Holmstrand Bil AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 158,3 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 158.3m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/holmstrand-bil-ab/vallentuna/bilar/2KGH2X6I5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5590558986-Holmstrand_Bil_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://holmstrandbil.se/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "KFL Bil",
    "id": "kfl-bil",
    "cat": "auto",
    "scope": "KFL Gruppen AB · KFL Bilcenter AB · KFL Linköping AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 251,2 mkr i omsättning 2025 i KFL Bilcenter AB. Ersättningsgranskning återstår.",
      "Size evidence: SEK 251.2m turnover in 2025 at KFL Bilcenter AB. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/kfl-bilcenter-ab/eskilstuna/bilar/2KG952PI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.allabolag.se/foretag/kfl-link%C3%B6ping-ab/link%C3%B6ping/bilar/2KH2FWPI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://kflbil.se/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Waldor & Co.",
    "id": "waldor-co",
    "cat": "fashion",
    "scope": "Christensson Investment AB · Waldor & Co. AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 146,9 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 146.9m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/waldor-co.-ab/stockholm/postordere-handel/2KGO000I5YFIB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5590881792-WALDOR_%26_CO._AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://se.waldorandco.com/pages/terms-conditions"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Myggenäs Livsmedel",
    "id": "myggenas-livsmedel",
    "cat": "food",
    "scope": "Elma Group AB · Myggenäs Livsmedel AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 50–99 anställda enligt offentlig bolagsinformation. Ersättningsgranskning återstår.",
      "Size evidence: 50–99 employees according to public company records. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/myggen%C3%A4s-livsmedel-ab/myggen%C3%A4s/livsmedel/2KJ8ZHLI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5595220137-Myggenas_Livsmedel_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Coverage-only additions; no remuneration figures inferred.
data.push(...[
  {
    "name": "Brødrene A. & O. Johansen",
    "id": "br-drene-a-o-johansen",
    "cat": "home",
    "scope": "Brødrene A. & O. Johansen A/S · Elektroimportøren AS · Elbutik Scandinavia AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 181,5 mkr i omsättning 2025 i Elbutik Scandinavia AB. Ersättningsgranskning återstår.",
      "Size evidence: SEK 181.5m turnover in 2025 at Elbutik Scandinavia AB. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/elbutik-scandinavia-ab/staffanstorp/postordere-handel/2K2DQL5I5YFIB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.elektroimportoren.no/om-oss/om/document.html"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.mfn.se/one/a/brodrene-aando-johansen/press-release-9411f6b3"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Princess Yachts Scandinavia",
    "id": "princess-yachts-scandinavia",
    "cat": "other",
    "scope": "Premium Yachts Scandinavia AB · Princess Yachts West Sweden AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 263,8 mkr i omsättning 2025 i Princess Yachts West Sweden AB. Ersättningsgranskning återstår.",
      "Size evidence: SEK 263.8m turnover in 2025 at Princess Yachts West Sweden AB. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/princess-yachts-west-sweden-ab/hen%C3%A5n/fritidsb%C3%A5tar-och-utrustning/2KG6CL8I63IGA"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://princessyachts.se/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Porsche Center Kalmar",
    "id": "porsche-center-kalmar",
    "cat": "auto",
    "scope": "Xopio AB · Top Cars in Calmar AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 251,6 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 251.6m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/top-cars-in-calmar-ab/kalmar/bilar/2K27E4SI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://dealer.porsche.com/se/kalmar/sv-SE"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "GamersGate",
    "id": "gamersgate",
    "cat": "electronics",
    "scope": "GamersGate AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 396,7 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 396.7m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/gamersgate-ab/stockholm/datorer-kringutrustningar/2K2H3L3I5YCUH"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.bolagsfakta.se/5567045223-Gamersgate_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.gamersgate.com/terms-of-use/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Vitamin Well Group",
    "id": "vitamin-well-group",
    "cat": "health",
    "scope": "Vital Holdco AB · Vitamin Well Group · Tyngre Distribution AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 184,0 mkr i omsättning 2024 i Tyngre Distribution AB. Ersättningsgranskning återstår.",
      "Size evidence: SEK 184.0m turnover in 2024 at Tyngre Distribution AB. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/tyngre-distribution-ab/stockholm/konfektion/2KGSX65I63II4"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5591111405-Tyngre_Distribution_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://vitaminwellgroup.com/brands/"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://tyngre.se/legal-kundservice/allmanna-villkor"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Stuvbutiken",
    "id": "stuvbutiken",
    "cat": "home",
    "scope": "Stuvbutiken Förvaltning AB · Stuvbutiken AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 191,6 mkr i omsättning 2024. Ersättningsgranskning återstår.",
      "Size evidence: SEK 191.6m turnover in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/stuvbutiken-ab/karlstad/virke-och-byggvaror/2K0ZGI9I63IUI"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.allabolag.se/bokslut/stuvbutiken-ab/karlstad/f%C3%A4rger-lacker-tapeter/2K0ZGI9I5YE61"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.stuvbutiken.com/om-oss"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Supermarket Örebro",
    "id": "supermarket-orebro",
    "cat": "food",
    "scope": "Supermarket Örebro Aktiebolag · independent ICA retailer",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 139,7 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 139.7m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/supermarket-%C3%B6rebro-aktiebolag/%C3%B6rebro/livsmedel/2K2MWP0I5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5567316228-Supermarket_Orebro_Aktiebolag"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Coverage-only additions; no remuneration figures inferred.
data.push(...[
  {
    "name": "AutoPerformance Sweden",
    "id": "autoperformance-sweden",
    "cat": "auto",
    "scope": "AutoPerformance Sweden AB · retail group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 240,5 mkr i nettoomsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 240.5m net turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://foretagskoll.se/bolag/autoperformance-sweden-ab-5565809869"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5565809869-AutoPerformance_Sweden_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "One Car Group",
    "id": "one-car-group",
    "cat": "auto",
    "scope": "One Car Group AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 170,9 mkr i nettoomsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 170.9m net turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/bokslut/one-car-group-ab/uppsala/bilar/2KHOTQYI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5592599962-One_Car_Group_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.onecargroup.se/om-oss/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Bilhuset i Stockholm",
    "id": "bilhuset-i-stockholm",
    "cat": "auto",
    "scope": "Bilhuset i Stockholm AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 168,9 mkr i nettoomsättning räkenskapsåret 2024/25. Ersättningsgranskning återstår.",
      "Size evidence: SEK 168.9m net turnover FY2024/25. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://bolagsfilter.se/bolag/5590561014"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5590561014-Bilhuset_i_Stockholm_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.allabolag.se/foretag/bilhuset-i-stockholm-ab/j%C3%A4rf%C3%A4lla/bilar/2KGH4HII5YCZW"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Cederleüfs & Svenheimers",
    "id": "cederleufs-svenheimers",
    "cat": "food",
    "scope": "MD Holding AB · Cederleüfs & Svenheimers Bageri och Konditori AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 59 anställda 2025. Ersättningsgranskning återstår.",
      "Size evidence: 59 employees in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/cederle%C3%BCfs-svenheimers-bageri-och-konditori-ab/s%C3%A4vedalen/livsmedel/2JYRVEVI5YFWD"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5560829383-Cederleufs_%26_Svenheimers_Bageri_och_Konditori_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://cederleufssvenheimers.se/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Forever Living",
    "id": "forever-living",
    "cat": "beauty",
    "scope": "Forever Living Products International LLC · Forever Living Products Scandinavia AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 226,0 mkr i omsättning 2025 i det skandinaviska bolaget. Ersättningsgranskning återstår.",
      "Size evidence: SEK 226.0m turnover in 2025 at the Scandinavian company. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/forever-living-products-scandinavia-aktiebolag/m%C3%B6lndal/butikshandel/2K1GNVWI63ILL"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/forever%2Bliving%2Bproducts%2Bscandinavia%2Bab/5565345260"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://foreverliving.se/forever-living/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Landhs Konditori",
    "id": "landhs-konditori",
    "cat": "food",
    "scope": "Landhslaget Konditori AB · Landhs Konditori Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 62 anställda enligt offentlig bolagsinformation. Ersättningsgranskning återstår.",
      "Size evidence: 62 employees according to public company records. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/landhs-konditori-aktiebolag/mullsj%C3%B6/restauranger/2K151OLI5YH9F"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/landhs%2Bkonditori%2Bab/5564803269"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://landhs.se/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Lagnell Group",
    "id": "lagnell-group",
    "cat": "food",
    "scope": "Lagnell Group AB · Laxbutiken i Heberg Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 92 anställda i koncernen enligt offentlig bolagsinformation. Ersättningsgranskning återstår.",
      "Size evidence: 92 employees in the group according to public company records. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.ratsit.se/5564091147-Laxbutiken_i_Heberg_Aktiebolag"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.lagnellgroup.se/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Piston Sweden",
    "id": "piston-sweden",
    "cat": "auto",
    "scope": "Piston Sweden AB · Piston Motors Viskan AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 124,3 mkr i nettoomsättning enligt senast redovisade bolagsuppgifter. Ersättningsgranskning återstår.",
      "Size evidence: SEK 124.3m net turnover according to the latest published company records. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.ratsit.se/5560926841-Piston_Motors_Viskan_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.hitta.se/f%C3%B6retagsinformation/piston%2Bmotors%2Bviskan%2Bab/5560926841"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);

// Coverage-only additions; no remuneration figures inferred.
data.push(...[
  {
    "name": "Gullberg & Jansson",
    "id": "gullberg-jansson",
    "cat": "home",
    "scope": "Gullberg & Jansson AB (publ) · Gullberg & Jansson of Sweden AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 143,5 mkr i omsättning 2025 i Gullberg & Jansson of Sweden AB. Ersättningsgranskning återstår.",
      "Size evidence: SEK 143.5m turnover in 2025 at Gullberg & Jansson of Sweden AB. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/gullberg-jansson-of-sweden-ab/helsingborg/virke-och-byggvaror/2K3TEVWI63IUI"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.goj.se/vara-bolag/gullberg-jansson/"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://gullbergjansson.se/pages/kopvillkor"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Maskinaffären B Lundström",
    "id": "maskinaffaren-b-lundstrom",
    "cat": "auto",
    "scope": "Venari Förvaltning AB · Maskinaffären B Lundström Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 119,0 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 119.0m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/maskinaff%C3%A4ren-b-lundstr%C3%B6m-aktiebolag/kiruna/bilar/2JYW0IGI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5561022616-Maskinaffaren_B_Lundstrom_Aktiebolag"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://lundstrommaskin.se/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Nordicgoods",
    "id": "nordicgoods",
    "cat": "other",
    "scope": "Nordicgoods AB · retail group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 114,9 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 114.9m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/nordicgoods-ab/lidk%C3%B6ping/tobak/2K408LPI5YIBJ"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5569617805-Nordicgoods_AB"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Strada",
    "id": "strada",
    "cat": "auto",
    "scope": "S trada Motors AB · automotive retail group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 167,9 mkr i omsättning 2024. Ersättningsgranskning återstår.",
      "Size evidence: SEK 167.9m turnover in 2024. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/s-trada-motors-ab/t%C3%A4by/bilar/2K23INQI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566411574-S_trada_Motors_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.strada.se/om-oss"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Semler Group",
    "id": "semler-group",
    "cat": "auto",
    "scope": "Semler Group · Semler Premium Sweden AB",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 377,0 mkr i omsättning 2025 i Semler Premium Sweden AB. Ersättningsgranskning återstår.",
      "Size evidence: SEK 377.0m turnover in 2025 at Semler Premium Sweden AB. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/semler-premium-sweden-ab/j%C3%A4rf%C3%A4lla/bilar/2KI38RVI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://semler.dk/en/business-areas/semler-mobility-premium/"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.mynewsdesk.com/se/semler-premium/pressreleases/branschprofil-blir-ny-general-manager-foer-semler-premium-sverige-3472780"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "JL Bilar",
    "id": "jl-bilar",
    "cat": "auto",
    "scope": "Ipsen Invest AB · J.L. Bilar i Kalmar Aktiebolag",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 183,3 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 183.3m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://letabolag.se/foretag/j-l-bilar-i-kalmar-aktiebolag-556411-4949"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5562382191-J_L_Bilar_i_Kalmar_Service_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://jlbilar.se/"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  },
  {
    "name": "Åkerstedts Bil",
    "id": "akerstedts-bil",
    "cat": "auto",
    "scope": "Åkerstedts Bil i Hbg AB · retail group",
    "year": "—",
    "type": "unknown",
    "ratio": null,
    "status": "review",
    "note": [
      "Storleksunderlag: 149,6 mkr i omsättning 2025. Ersättningsgranskning återstår.",
      "Size evidence: SEK 149.6m turnover in 2025. Remuneration review pending."
    ],
    "sources": [
      {
        "label": "Public company eligibility evidence",
        "url": "https://www.allabolag.se/foretag/%C3%A5kerstedts-bil-i-hbg-ab/mj%C3%B6hult/bilar/2K1Y3IEI5YCZW"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.ratsit.se/5566158662-Akerstedts_Bil_i_Hbg_AB"
      },
      {
        "label": "Ownership or retail evidence",
        "url": "https://www.bytbil.com/handlare/akerstedts-bil-ab-2618"
      }
    ],
    "history": [],
    "comparable": false,
    "historyNote": null
  }
]);
