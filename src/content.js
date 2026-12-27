export const names=['The Usher','The Bailiff','The Assayer','The Notary','High Collector','Double Time']
export const places=['The lower court','Hall of liens','The weighing room','Archive of hours','The rooftops','An encore in ash']
export const rooms=['court','liens','balance','archive','roofs','roofs']
export const romans=['I','II','III','IV','V','VI','VII','VIII']
export const lanes=['Inner','Middle','Outer']
export const teachings=[
  'Stand on the marked ring. Press as the gold points meet. Hold and release on the next beat for a stronger answer.',
  'A sweep burns two rings red. Step onto the safe ring marked by a shield. Leave the fork down until the next hammer.',
  'Two diamonds mark a pair. Tap once on the first beat, then catch the second blow one beat later. Watch for a change of ring.',
  'A violet seal takes two beats to break. Catch it, keep holding, then release when the points meet again.',
  'The Collector wields every weapon of the court. Shatter his armor and lead the city in the closing song.',
  'A final dance at the end of the shift. Less life, faster blows, no time to waste. Your charter changes the fight.'
]
export const lore=[
  'He struck the first beat from the shift bell. All that bronze to silence a single note.',
  'She seized the sound of boots on the steps. Her cleaver still keeps marching time.',
  'He weighed our breath in a pair of pans. One for the living. One for the interest.',
  'The last reply was stamped in wax, tucked between the deeds to our houses.',
  'He promised to collect one shift. Nobody thought to ask who could call it over.',
  'Kit found a discarded contract. The names have faded, but the hammers remember.'
]
export const bells=[
  {name:'Anvil',verse:'The downbeat',tone:'D',attack:'Hammer',voice:['Drive','Fang'],
   about:['Deal 2 extra damage when this bell rings.','For two beats, perfect catches deal 4 extra damage plus this bell’s level.']},
  {name:'Tread',verse:'The footfall',tone:'F',attack:'Sweep',voice:['Ward','Heel'],
   about:['Guard against one hit. Each level adds half a beat to the guard.','For four beats, dodging a sweep powers up your next catch by 6 plus this bell’s level.']},
  {name:'Braid',verse:'The breath',tone:'A',attack:'Twin hammers',voice:['Echo','Chord'],
   about:['Follow a bell on the previous beat for 3 extra damage plus this bell’s level.','Share a beat for 2 extra damage per bell in the chord plus this bell’s level.']},
  {name:'Vesper',verse:'The reply',tone:'D',attack:'Wax seal',voice:['Lift','Mend'],
   about:['Boost a release by 3 plus this bell’s level. The effect lasts one beat plus one per level.','With a streak of 5, heal one life when this bell rings. Catch 5 more blows to use it again.']}
]
export const charters=[
  ['Soloists','A bell playing alone deals 2 extra damage.'],
  ['Defiance','Give up one life. Each charged riposte deals 5 extra damage.'],
  ['Patience','Add 40 ms to each side of the catch window.'],
  ['Refrain','Every shield-bell rings again four beats later.']
]
export const cast={
  iona:['Iona','Bellfounder'],
  bram:['Bram','Riveter'],
  kit:['Kit','Court clerk'],
  collector:['The Collector','Keeper of hours']
}
export const lines={
  iona1:'You can take my wages. You can’t have my time.',
  iona2:'Hear that? His own hammer, ringing on our side.',
  iona3:'No closing bell. No end to the shift.',
  iona4:'Then we’ll play it ourselves. All the way up on the roof.',
  iona5:'I think I’ll take the long way home. I’ve got the time.',
  bram1:'We borrowed one shift to build the flood wall. That was forty years ago.',
  bram2:'Here. Cast that blow into a bell. Wear it like a shield.',
  bram3:'My wife used to whistle that bit on the way home.',
  bram4:'Get up, lass. That great lump of brass can bleed.',
  bram5:'Would you look at that. Every hammer in the city, laid down.',
  kit1:'Look. Forty years of wages and we still owe one shift.',
  kit2:'The court cut our song in four. Each of those giants swallowed a piece.',
  kit3:'Here’s the trick. Until that song is played, every hour counts as the first.',
  kit4:'The book’s gone blank. I can draw in it!',
  iona6:'How much do we owe for a morning like this?',
  kit5:'Three cups of tea and a loaf of bread.',
  bram6:'Every year we build six giants out of scrap. Just so we can knock them down again.',
  bram7:'Make that two loaves.',
  collector1:'One shift in arrears. Shall we begin again?',
  collector2:'The contract is quite clear. Work until the closing bell.',
  collector3:'Go on, bellfounder. Tell them when to stop.',
  collector4:'Order. Order! Who gave you back that song?'
}
export const scenes=[
  ['The charge',['bram1','collector1','iona1']],
  ['A captured hammer',['kit1','bram2','iona2']],
  ['On the way home',['kit2','bram3']],
  ['The fine print',['collector2','kit3','iona3']],
  ['Up to the roof',['iona4']],
  ['The general strike',['collector4','bram5','kit4','iona5']],
  ['A day of our own',['iona6','kit5','bram7']]
]
export const coffee='https://buymeacoffee.com/nearbycoder'
export const source='https://github.com/nearbycoder/the-bellfounders-debt'
export const tunings=[
  {name:'Peal',need:0,description:'Three marks. Strike with your next full riposte.'},
  {name:'Fugue',need:1,description:'Two marks. Strike with a perfect catch, including the first hit of a pair.'},
  {name:'Respite',need:3,description:'Four marks. Strike with a full riposte and restore one life.'},
  {name:'Thunder',need:6,description:'Five marks. Strike with a full riposte for triple power. Taking damage clears all marks.'}
]
