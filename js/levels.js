const questions = items => items.map(([question, answer, image]) => ({
  question,
  answer,
  ...(image ? { images: Array.isArray(image) ? image : [image] } : {})
}));

export const maps = [
  {
    id: 1,
    title: 'Makkelijk',
    subtitle: 'Optellen en aftrekken',
    learning: 'Plus: tel erbij. Min: haal eraf. Kijk naar de prijs van elk stuk fruit.',
    levels: [
      {
        title: 'Fruit kopen',
        explanation: 'Kijk naar de prijs van het fruit. Tel prijzen op als je meer koopt. Trek de prijs af als je geld terugkrijgt.',
        prices: [['Appel', '€1'], ['Peer', '€2'], ['Banaan', '€3'], ['Sinaasappel', '€4']],
        equations: [
          '€1 + €1 = ?', '€1 + €1 + €1 = ?', '€3 + €3 = ?', '€1 + €3 = ?',
          '€4 + €4 = ?', '€5 − €2 = ?', '€3 + €3 + €1 = ?',
          '€10 − €4 − €4 = ?', '€1 + €1 + €1 + €1 + €3 = ?',
          '€15 − €4 − €4 − €4 = ?'
        ],
        questions: questions([
          ['Sam koopt 2 appels. Een appel kost €1. Hoeveel betaalt Sam?', 2, 'apple'],
          ['Je koopt 3 appels van €1. Hoeveel betaal je?', 3, 'apple'],
          ['Een banaan kost €3. Je koopt er 2. Hoeveel betaal je?', 6, 'banana'],
          ['Je koopt 1 appel en 1 banaan. Hoeveel betaal je samen?', 4, ['apple', 'banana']],
          ['Een sinaasappel kost €4. Je koopt er 2. Hoeveel betaal je?', 8, 'orange'],
          ['Een peer kost €2. Je hebt €5. Hoeveel geld houd je over?', 3, 'pear'],
          ['Je koopt 2 bananen en 1 appel. Hoeveel betaal je?', 7, ['banana', 'apple']],
          ['Je hebt €10. Je koopt 2 sinaasappels van €4. Hoeveel geld houd je over?', 2, 'orange'],
          ['Je koopt 4 appels van €1 en 1 banaan van €3. Hoeveel betaal je?', 7, ['apple', 'banana']],
          ['Je koopt 3 sinaasappels van €4. Je betaalt met €15. Hoeveel krijg je terug?', 3, 'orange']
        ])
      },
      {
        title: 'Een lekker ontbijt',
        explanation: 'Tel de prijzen op van alles wat je koopt. Betaal je met meer geld? Trek de prijs dan van je geld af.',
        prices: [['Banaan', '€3'], ['Appel', '€1'], ['Peer', '€2'], ['Sinaasappel', '€4']],
        equations: [
          '€3 + €3 = ?', '€3 + €1 = ?', '3 − 1 = ?', '€1 + €1 + €4 = ?',
          '€8 − €3 − €3 = ?', '€2 + €1 = ?', '4 + 2 = ?',
          '€4 + €3 + €3 = ?', '€10 − €1 − €1 − €1 = ?', '€10 − €4 − €4 = ?'
        ],
        questions: questions([
          ['Een banaan kost €3. Je koopt 2 bananen. Hoeveel betaal je?', 6, 'banana'],
          ['Je koopt 1 banaan en 1 appel. Hoeveel betaal je samen?', 4, ['banana', 'apple']],
          ['Je hebt 3 bananen. Je eet er 1. Hoeveel bananen zijn er over?', 2, 'banana'],
          ['Je koopt 2 appels en 1 sinaasappel. Hoeveel betaal je?', 6, ['apple', 'orange']],
          ['Je hebt €8. Je koopt 2 bananen van €3. Hoeveel geld houd je over?', 2, 'banana'],
          ['Je koopt 1 peer en 1 appel. Hoeveel betaal je?', 3, ['pear', 'apple']],
          ['Er liggen 4 bananen. Je legt er 2 bij. Hoeveel zijn er nu?', 6, 'banana'],
          ['Je koopt 1 sinaasappel en 2 bananen. Hoeveel betaal je?', 10, ['orange', 'banana']],
          ['Je hebt €10. Je koopt 3 appels van €1. Hoeveel geld houd je over?', 7, 'apple'],
          ['Je koopt 2 sinaasappels van €4. Je betaalt met €10. Hoeveel krijg je terug?', 2, 'orange']
        ])
      },
      {
        title: 'Naar de markt',
        explanation: 'Tel fruit bij elkaar op. Verkoop of geef je fruit weg? Trek dat aantal eraf.',
        prices: [['Sinaasappel', '€4'], ['Peer', '€2'], ['Banaan', '€3'], ['Appel', '€1']],
        equations: [
          '€4 + €4 = ?', '€4 + €1 = ?', '€2 + €1 = ?', '€3 + €3 + €1 + €1 = ?',
          '€10 − €4 − €4 = ?', '3 + 3 = ?', '€1 + €1 + €1 + €1 + €4 = ?',
          '€12 − €3 − €3 − €3 = ?', '€4 + €4 + €3 = ?',
          '€15 − €4 − €3 − €3 = ?'
        ],
        questions: questions([
          ['Een sinaasappel kost €4. Je koopt er 2. Hoeveel betaal je?', 8, 'orange'],
          ['Je koopt 1 sinaasappel en 1 appel. Hoeveel betaal je?', 5, ['orange', 'apple']],
          ['Je koopt 1 peer en 1 appel. Hoeveel betaal je?', 3, ['pear', 'apple']],
          ['Je koopt 2 bananen en 2 appels. Hoeveel betaal je samen?', 8, ['banana', 'apple']],
          ['Je hebt €10. Je koopt 2 sinaasappels van €4. Hoeveel geld houd je over?', 2, 'orange'],
          ['Er zijn 3 bananen. Je legt er 3 bij. Hoeveel bananen zijn er?', 6, 'banana'],
          ['Je koopt 4 appels van €1 en 1 sinaasappel van €4. Hoeveel betaal je?', 8, ['apple', 'orange']],
          ['Je hebt €12. Je koopt 3 bananen van €3. Hoeveel geld houd je over?', 3, 'banana'],
          ['Je koopt 2 sinaasappels en 1 banaan. Hoeveel betaal je?', 11, ['orange', 'banana']],
          ['Je hebt €15. Je koopt 1 sinaasappel en 2 bananen. Hoeveel geld houd je over?', 5, ['orange', 'banana']]
        ])
      },
      {
        title: 'De fruitmand',
        explanation: 'Komt er fruit bij? Tel het erbij. Gaat er fruit uit? Trek het eraf.',
        prices: [['Appel', '€1'], ['Peer', '€2'], ['Banaan', '€3'], ['Sinaasappel', '€4']],
        equations: [
          '6 − 2 = ?', '3 + 2 = ?', '4 − 1 = ?', '2 + 3 = ?', '8 − 3 = ?',
          '4 + 2 = ?', '7 − 4 = ?', '3 + 3 = ?', '9 − 2 = ?', '2 + 2 = ?'
        ],
        questions: questions([
          ['In de mand liggen 6 appels. Je eet er 2. Hoeveel appels blijven er over?', 4, 'apple'],
          ['Er liggen 3 bananen in de mand. Je legt er 2 bij. Hoeveel zijn er nu?', 5, 'banana'],
          ['Je haalt 1 peer uit een mand met 4. Hoeveel blijven er over?', 3, 'pear'],
          ['Er liggen 2 appels en 3 bananen in de mand. Hoeveel stuks fruit zijn dat?', 5, ['apple', 'banana']],
          ['Je hebt 8 appels. Je geeft er 3 weg. Hoeveel houd je over?', 5, 'apple'],
          ['Er liggen 4 sinaasappels. Je legt er 2 bij. Hoeveel zijn er nu?', 6, 'orange'],
          ['Je hebt 7 bananen. Je eet er 4. Hoeveel blijven er over?', 3, 'banana'],
          ['Er liggen 3 appels en 3 sinaasappels. Hoeveel stuks fruit zijn dat?', 6, ['apple', 'orange']],
          ['Je geeft 2 bananen weg. Je had er 9. Hoeveel heb je nog?', 7, 'banana'],
          ['Je legt 2 appels en 2 bananen in de mand. Hoeveel stuks fruit zijn dat?', 4, ['apple', 'banana']]
        ])
      }
    ]
  },
  {
    id: 2,
    title: 'Middel',
    subtitle: 'Keer en delen',
    learning: 'Keer: tel gelijke groepjes op. Delen: verdeel alles eerlijk.',
    levels: [
      {
        title: 'Samen delen',
        explanation: 'Delen is eerlijk verdelen. Keer is hetzelfde aantal groepjes bij elkaar optellen.',
        prices: [['Koekje', '€1'], ['Sap', '€2']],
        equations: [
          '8 ÷ 4 = ?', '12 ÷ 3 = ?', '4 × 2 = ?', '10 ÷ 5 = ?', '3 × 3 = ?',
          '12 ÷ 4 = ?', '5 × 2 = ?', '15 ÷ 3 = ?', '2 × 4 = ?', '18 ÷ 6 = ?'
        ],
        questions: questions([
          ['4 kinderen delen 8 koekjes. Hoeveel koekjes krijgt ieder kind?', 2],
          ['3 kinderen delen 12 koekjes. Hoeveel krijgt ieder kind?', 4],
          ['Je koopt 4 pakjes met 2 koekjes. Hoeveel koekjes zijn dat?', 8],
          ['10 koekjes worden verdeeld over 5 borden. Hoeveel liggen er op elk bord?', 2],
          ['Je koopt 3 pakjes met 3 koekjes. Hoeveel koekjes zijn dat?', 9],
          ['12 koekjes worden verdeeld over 4 kinderen. Hoeveel krijgt ieder kind?', 3],
          ['5 kinderen krijgen ieder 2 koekjes. Hoeveel koekjes zijn nodig?', 10],
          ['15 koekjes worden verdeeld over 3 borden. Hoeveel liggen er op elk bord?', 5],
          ['Je koopt 2 pakjes met 4 koekjes. Hoeveel koekjes zijn dat?', 8],
          ['18 koekjes worden verdeeld over 6 kinderen. Hoeveel krijgt ieder kind?', 3]
        ])
      },
      {
        title: 'De supermarkt',
        explanation: 'Koop je meer van hetzelfde? Tel de groepjes bij elkaar op. Delen is alles eerlijk verdelen.',
        prices: [['Pak sap', '€3'], ['Appel', '€1'], ['Banaan', '€3']],
        equations: [
          '3 × €3 = ?', '4 × €3 = ?', '2 × €3 + 2 × €1 = ?',
          '€12 − 3 × €3 = ?', '€10 − 5 × €1 = ?', '2 × €3 + 3 × €3 = ?',
          '3 × 2 = ?', '12 ÷ 4 = ?', '4 × €3 = ?', '3 × €3 + 2 × €1 = ?'
        ],
        questions: questions([
          ['Een pak sap kost €3. Je koopt 3 pakken. Hoeveel betaal je?', 9],
          ['Je koopt 4 bananen van €3. Hoeveel betaal je?', 12, 'banana'],
          ['Je koopt 2 pakken sap en 2 appels. Hoeveel betaal je?', 8, 'apple'],
          ['Je hebt €12. Je koopt 3 pakken sap van €3. Hoeveel houd je over?', 3],
          ['Je koopt 5 appels van €1. Je betaalt met €10. Hoeveel krijg je terug?', 5, 'apple'],
          ['Je koopt 2 bananen en 3 pakken sap. Hoeveel betaal je?', 15, 'banana'],
          ['3 kinderen kopen ieder 2 appels. Hoeveel appels kopen zij samen?', 6, 'apple'],
          ['12 appels worden verdeeld over 4 tassen. Hoeveel appels zitten in elke tas?', 3, 'apple'],
          ['Je koopt 4 pakken sap van €3. Hoeveel betaal je?', 12],
          ['Je koopt 3 bananen van €3 en 2 appels van €1. Hoeveel betaal je?', 11, ['banana', 'apple']]
        ])
      },
      {
        title: 'Op reis',
        explanation: 'Tel gelijke groepjes kaartjes of stoelen bij elkaar op. Of deel ze in gelijke groepjes.',
        prices: [['Buskaartje', '€4'], ['Treinkaartje', '€6']],
        equations: [
          '3 × €4 = ?', '€20 ÷ 4 = ?', '2 × €6 = ?', '12 ÷ 4 = ?',
          '5 × €4 = ?', '18 ÷ 6 = ?', '€20 − 3 × €6 = ?',
          '4 × 5 × 2 = ?', '16 ÷ 4 = ?', '€20 − 3 × €4 = ?'
        ],
        questions: questions([
          ['Een buskaartje kost €4. 3 mensen reizen mee. Hoeveel kosten de kaartjes?', 12],
          ['4 mensen delen €20 voor de bus. Hoeveel betaalt ieder?', 5],
          ['Je koopt 2 treinkaartjes van €6. Hoeveel betaal je?', 12],
          ['12 mensen zitten in groepjes van 4. Hoeveel groepjes zijn er?', 3],
          ['5 buskaartjes kosten €4 per stuk. Hoeveel betaal je?', 20],
          ['18 mensen zitten in busjes met 6 stoelen. Hoeveel busjes zijn nodig?', 3],
          ['Je koopt 3 treinkaartjes van €6 en betaalt met €20. Hoeveel krijg je terug?', 2],
          ['4 bussen hebben ieder 5 rijen met 2 stoelen. Hoeveel stoelen zijn er?', 40],
          ['16 mensen verdelen zich over 4 bussen. Hoeveel mensen zitten in elke bus?', 4],
          ['3 buskaartjes kosten €4 per stuk. Je betaalt met €20. Hoeveel krijg je terug?', 8]
        ])
      },
      {
        title: 'Een groot feest',
        explanation: 'Tel eerst de spullen op. Deel ze daarna eerlijk. Krijgt iedereen evenveel? Tel de groepjes bij elkaar op.',
        prices: [['Cupcake', '€2'], ['Sap', '€3']],
        equations: [
          '12 ÷ 3 = ?', '5 × €2 = ?', '4 × 3 = ?', '18 ÷ 6 = ?',
          '3 × €3 = ?', '5 × 2 = ?', '4 × €2 + 2 × €3 = ?',
          '20 ÷ 5 = ?', '3 × 2 = ?', '€20 − 6 × €2 = ?'
        ],
        questions: questions([
          ['Er zijn 12 cupcakes voor 3 tafels. Hoeveel krijgt elke tafel?', 4],
          ['Een cupcake kost €2. Je koopt er 5. Hoeveel betaal je?', 10],
          ['4 tafels krijgen ieder 3 cupcakes. Hoeveel cupcakes zijn nodig?', 12],
          ['18 cupcakes worden verdeeld over 6 kinderen. Hoeveel krijgt ieder?', 3],
          ['Je koopt 3 pakken sap van €3. Hoeveel betaal je?', 9],
          ['5 kinderen krijgen ieder 2 cupcakes. Hoeveel cupcakes zijn nodig?', 10],
          ['Je koopt 4 cupcakes van €2 en 2 pakken sap van €3. Hoeveel betaal je?', 14],
          ['20 cupcakes worden verdeeld over 5 tafels. Hoeveel krijgt elke tafel?', 4],
          ['3 kinderen kopen ieder 2 pakken sap. Hoeveel pakken zijn dat?', 6],
          ['Je koopt 6 cupcakes van €2. Je betaalt met €20. Hoeveel krijg je terug?', 8]
        ])
      }
    ]
  },
  {
    id: 3,
    title: 'Moeilijk',
    subtitle: 'Geld en procenten',
    learning: 'Oefen met geld en korting. Korting betekent: je betaalt minder.',
    levels: [
      {
        title: 'Korting',
        explanation: 'Korting betekent dat je minder betaalt. Trek de korting van de prijs af. Voorbeeld: 10% van €10 is €1 korting.',
        prices: [['Jas', '€20'], ['Tas', '€10'], ['Banaan', '€3']],
        equations: [
          '€20 − €2 = ?', '€10 − €1 = ?', '€20 − 10% van €20 = ?',
          '3 × €3 = ?', '€10 − €3 = ?', '€20 − €5 = ?',
          '2 × €3 − €1 = ?', '€10 − 10% van €10 = ?',
          '€20 − €4 = ?', '2 × €10 − €5 = ?'
        ],
        questions: questions([
          ['Een jas kost €20. Je krijgt €2 korting. Wat betaal je?', 18],
          ['Een tas kost €10. Je krijgt €1 korting. Wat betaal je?', 9],
          ['Een jas kost €20. Je krijgt 10% korting. Wat betaal je?', 18],
          ['Een banaan kost €3. Je koopt er 3. Hoeveel betaal je?', 9, 'banana'],
          ['Een tas kost €10. Je krijgt €3 korting. Wat betaal je?', 7],
          ['Een jas kost €20. Je krijgt €5 korting. Wat betaal je?', 15],
          ['Een banaan kost €3. Je krijgt €1 korting op 2 bananen. Wat betaal je?', 5, 'banana'],
          ['Een tas kost €10. Je krijgt 10% korting. Wat betaal je?', 9],
          ['Een jas kost €20. Je krijgt €4 korting. Wat betaal je?', 16],
          ['2 tassen kosten €10 per stuk. Je krijgt €5 korting. Wat betaal je?', 15]
        ])
      },
      {
        title: 'Naar de winkel',
        explanation: 'Tel de prijzen bij elkaar op. Betaal je met meer geld? Trek de prijs van je geld af. Dan weet je hoeveel terugkomt.',
        prices: [['Boek', '€7'], ['Pen', '€3'], ['Appel', '€1']],
        equations: [
          '€7 + €3 = ?', '2 × €7 = ?', '€20 − (€7 + 2 × €3) = ?',
          '5 × €1 + €7 = ?', '€10 − 3 × €3 = ?',
          '2 × €7 + 2 × €1 = ?', '€12 ÷ 4 = ?', '€20 − 2 × €7 = ?',
          '3 × €1 + 2 × €3 = ?', '2 × €7 + 2 × €3 = ?'
        ],
        questions: questions([
          ['Je koopt een boek van €7 en een pen van €3. Wat betaal je samen?', 10],
          ['Je koopt 2 boeken van €7. Hoeveel betaal je?', 14],
          ['Je hebt €20. Je koopt een boek van €7 en 2 pennen van €3. Hoeveel houd je over?', 7],
          ['Je koopt 5 appels van €1 en een boek van €7. Wat betaal je?', 12, 'apple'],
          ['3 pennen kosten €3 per stuk. Je betaalt met €10. Hoeveel krijg je terug?', 1],
          ['Je koopt 2 boeken van €7 en 2 appels van €1. Hoeveel betaal je?', 16, 'apple'],
          ['4 pennen kosten samen €12. Hoeveel kost 1 pen?', 3],
          ['Je hebt €20. Je koopt 2 boeken van €7. Hoeveel houd je over?', 6],
          ['Je koopt 3 appels en 2 pennen. Hoeveel betaal je?', 9, 'apple'],
          ['Een boek kost €7. Een pen kost €3. Je koopt 2 van allebei. Wat betaal je?', 20]
        ])
      },
      {
        title: 'Sparen',
        explanation: 'Krijg je geld? Tel het erbij. Geef je geld uit? Trek dat bedrag eraf.',
        prices: [['Appel', '€1'], ['Banaan', '€3'], ['Spaarpot', '€5']],
        equations: [
          '€5 + €4 = ?', '4 × €3 = ?', '€20 − €5 = ?', '5 × €2 = ?',
          '€18 − €7 = ?', '3 × €5 = ?', '€10 − 2 × €3 = ?',
          '€6 + €8 = ?', '€20 − 3 × €1 = ?', '4 × €4 = ?'
        ],
        questions: questions([
          ['Je hebt €5. Je krijgt er €4 bij. Hoeveel geld heb je nu?', 9],
          ['Je spaart 4 weken lang €3 per week. Hoeveel heb je gespaard?', 12],
          ['Je hebt €20. Je koopt een spaarpot van €5. Hoeveel houd je over?', 15],
          ['Je spaart 5 dagen lang €2 per dag. Hoeveel heb je gespaard?', 10],
          ['Je hebt €18. Je geeft €7 uit. Hoeveel geld houd je over?', 11],
          ['Je spaart 3 weken lang €5 per week. Hoeveel heb je gespaard?', 15],
          ['Je hebt €10. Je koopt 2 bananen van €3. Hoeveel houd je over?', 4, 'banana'],
          ['Je krijgt €6 en daarna nog €8. Hoeveel geld heb je erbij gekregen?', 14],
          ['Je hebt €20. Je koopt 3 appels van €1. Hoeveel houd je over?', 17, 'apple'],
          ['Je spaart 4 weken lang €4 per week. Hoeveel heb je gespaard?', 16]
        ])
      },
      {
        title: 'De laatste som',
        explanation: 'Lees de vraag rustig. Tel erbij, trek eraf of tel gelijke groepjes op. Trek korting van de prijs af.',
        prices: [['Jas', '€20'], ['Sinaasappel', '€4'], ['Banaan', '€3']],
        equations: [
          '€20 − €5 = ?', '3 × €4 = ?', '4 × €3 + €4 = ?',
          '€20 − 10% van €20 = ?', '€20 − 2 × €4 = ?',
          '€10 − 3 × €3 = ?', '€20 − €7 = ?',
          '2 × €4 + 2 × €3 = ?', '€20 − (€3 + €4) = ?',
          '2 × €20 − €5 = ?'
        ],
        questions: questions([
          ['Een jas kost €20. Je krijgt €5 korting. Wat betaal je?', 15],
          ['Je koopt 3 sinaasappels van €4. Wat betaal je?', 12, 'orange'],
          ['Je koopt 4 bananen van €3 en een sinaasappel van €4. Wat betaal je?', 16, ['banana', 'orange']],
          ['Een jas kost €20. Je krijgt 10% korting. Wat betaal je?', 18],
          ['Je hebt €20. Je koopt 2 sinaasappels van €4. Hoeveel houd je over?', 12, 'orange'],
          ['Je koopt 3 bananen van €3. Je betaalt met €10. Hoeveel krijg je terug?', 1, 'banana'],
          ['Een jas kost €20. Je krijgt €7 korting. Wat betaal je?', 13],
          ['Je koopt 2 sinaasappels en 2 bananen. Wat betaal je?', 14, ['orange', 'banana']],
          ['Je hebt €20. Je koopt 1 banaan en 1 sinaasappel. Hoeveel houd je over?', 13, ['banana', 'orange']],
          ['2 jassen kosten €20 per stuk. Je krijgt €5 korting. Wat betaal je?', 35]
        ])
      }
    ]
  }
];
