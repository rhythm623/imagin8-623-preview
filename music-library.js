
// ==========================================
// IMAGIN8 623
// VERIFIED MUSIC LIBRARY
// Database Foundation v1.0.0
// ==========================================

window.IMAGIN8MusicLibrary = {

version: '1.0.0',

categories: [
'Popular Picks',
'Hidden Gems',
'Unexpected Choices'
],

tracks: [],

// VERIFIED DIRECT APPLE MUSIC LINKS

directAppleLinks: {

'Walk This Way|Run-D.M.C.':
'https://music.apple.com/us/song/254344996',

'Concrete Schoolyard|Jurassic 5':
'https://music.apple.com/us/song/1777704238',

'They Reminisce Over You (T.R.O.Y.)|Pete Rock & C.L. Smooth':
'https://music.apple.com/us/song/217509668',

'Respiration|Black Star':
'https://music.apple.com/us/song/1440800956'

},

normalize(value){

return String(value || '')
.normalize('NFD')
.replace(/[\u0300-\u036f]/g,'')
.toLowerCase()
.replace(/[^a-z0-9]/g,'');

},

getKey(title,artist){

return this.normalize(title) +
'|' +
this.normalize(artist);

},

addTrack(track){

const key = this.getKey(
track.title,
track.artist
);

const duplicate = this.tracks.some(item =>
this.getKey(item.title,item.artist) === key
);

if(duplicate)return false;

const directKey =
track.title + '|' + track.artist;

const appleURL =
this.directAppleLinks[directKey] || '';

this.tracks.push({

...track,

id: this.tracks.length,

recordingKey: key,

links: {

appleMusic: appleURL,
spotify: '',
youtube: ''

},

verification: {

appleMusic: appleURL
? 'verified'
: 'pending',

spotify: 'pending',

youtube: 'pending',

lyrics: 'pending',

ageSuitability: 'pending'

}

});

return true;

},

addTracks(tracks){

tracks.forEach(track =>
this.addTrack(track)
);

},

getTracks(){

return this.tracks;

},

getStats(){

return {

total: this.tracks.length,

appleVerified: this.tracks.filter(
track =>
track.verification.appleMusic === 'verified'
).length,

spotifyVerified: this.tracks.filter(
track =>
track.verification.spotify === 'verified'
).length,

youtubeVerified: this.tracks.filter(
track =>
track.verification.youtube === 'verified'
).length,

lyricsReviewed: this.tracks.filter(
track =>
track.verification.lyrics === 'verified'
).length

};

}

};

// END OF MUSIC DATABASE FOUNDATION

// ==========================================
// IMAGIN8 623
// MUSIC DATABASE IMPORT ENGINE
// ==========================================

function importIMAGIN8Tracks(original, expanded){

const library = window.IMAGIN8MusicLibrary;

library.addTracks(original.map(s => ({

title: s[0],
artist: s[1],
category: s[2],
moods: s[3],
genres: s[4].trim(),
energy: s[5],
vocals: s[6],
tags: s[7]

})));

library.addTracks(expanded.map(s => ({

title: s[0],
artist: s[1],
category: library.categories[s[2]],
genres: s[3],
moods: s[4],
energy: s[5],
vocals: s[6],
tags: s[7]

})));

console.log(
'IMAGIN8 Music Library:',
library.getStats()
);

}

// END OF MUSIC DATABASE IMPORT ENGINE

// ==========================================
// IMAGIN8 623 — INDEPENDENT MUSIC COLLECTION
// 127 CURATED SONG RECORDS
// ==========================================

const i8OriginalTracks = [

['Rise Up','Andra Day','Popular Picks','Emotional Inspirational Powerful','Lyrical Contemporary','Building','Vocals','resilience courage hope strength'],
['Unstoppable','Sia','Popular Picks','Powerful Inspirational','Jazz Contemporary Acro','Building','Vocals','strength courage freedom'],
['A Million Dreams','Ziv Zaifman, Hugh Jackman and Michelle Williams','Popular Picks','Inspirational Emotional','Musical Theater Lyrical','Building','Vocals','dream wonder imagination hope'],
['This Is Me','Keala Settle','Popular Picks','Powerful Inspirational','Musical Theater Jazz Contemporary','Building','Vocals','identity courage freedom'],
['Count on Me','Bruno Mars','Popular Picks','Joyful Emotional','Jazz Lyrical','Medium','Vocals','friendship connection love'],
['Try Everything','Shakira','Popular Picks','Joyful Inspirational','Jazz','Fast','Vocals','resilience discovery courage'],
['Happy','Pharrell Williams','Popular Picks','Joyful Playful','Jazz Tap','Fast','Vocals','joy celebration'],
['Firework','Katy Perry','Popular Picks','Powerful Inspirational','Jazz Contemporary','Building','Vocals','identity courage strength'],
['Brave','Sara Bareilles','Popular Picks','Inspirational Joyful','Jazz Lyrical','Medium','Vocals','courage identity freedom'],
['Roar','Katy Perry','Popular Picks','Powerful Inspirational','Jazz','Medium','Vocals','strength courage resilience'],
['A Thousand Years','Christina Perri','Popular Picks','Emotional','Lyrical Ballet Contemporary','Slow','Vocals','love connection memory'],
['Better When I’m Dancin’','Meghan Trainor','Popular Picks','Joyful Playful','Jazz Tap','Fast','Vocals','joy confidence celebration'],
['Experience','Ludovico Einaudi','Popular Picks','Emotional Dramatic','Contemporary Ballet Acro','Building','Instrumental','journey memory resilience'],
['River Flows in You','Yiruma','Popular Picks','Emotional','Ballet Lyrical Contemporary','Slow','Instrumental','love memory reflection'],
['Time','Hans Zimmer','Popular Picks','Dramatic Powerful','Contemporary Acro Open','Building','Instrumental','journey courage memory'],

// HIDDEN GEMS

['Saturn','Sleeping At Last','Hidden Gems','Emotional Inspirational','Contemporary Lyrical','Building','Vocals','wonder memory discovery'],
['Anchor','Novo Amor','Hidden Gems','Emotional Mysterious','Contemporary Lyrical','Slow','Vocals','connection reflection memory'],
['Carry You','RY X','Hidden Gems','Emotional Dramatic','Contemporary Lyrical','Slow','Vocals','love connection reflection'],
['Light','Sleeping At Last','Hidden Gems','Emotional Inspirational','Lyrical Contemporary','Slow','Vocals','love hope connection'],
['Breathe','Fleurie','Hidden Gems','Dramatic Emotional','Contemporary Lyrical','Building','Vocals','courage resilience reflection'],
['Bloom','The Paper Kites','Hidden Gems','Emotional Joyful','Lyrical Contemporary','Slow','Vocals','love connection discovery'],
['Old Pine','Ben Howard','Hidden Gems','Inspirational Emotional','Contemporary Lyrical','Medium','Vocals','journey friendship memory'],
['Hoppípolla','Sigur Rós','Hidden Gems','Joyful Inspirational','Contemporary Open','Building','Vocals','wonder joy discovery'],
['To Build a Home','The Cinematic Orchestra','Hidden Gems','Emotional Dramatic','Contemporary Lyrical','Building','Vocals','memory love connection'],
['Holocene','Bon Iver','Hidden Gems','Emotional Mysterious','Contemporary Lyrical','Slow','Vocals','reflection identity memory'],
['Ambre','Nils Frahm','Hidden Gems','Emotional Mysterious','Ballet Contemporary','Slow','Instrumental','memory reflection'],
['Near Light','Ólafur Arnalds','Hidden Gems','Mysterious Emotional','Contemporary Ballet','Building','Instrumental','discovery reflection journey'],
['We Move Lightly','Dustin O’Halloran','Hidden Gems','Emotional','Ballet Lyrical Contemporary','Slow','Instrumental','connection memory reflection'],
['Saman','Ólafur Arnalds','Hidden Gems','Emotional Mysterious','Ballet Contemporary','Slow','Instrumental','reflection memory'],
['First Breath After Coma','Explosions in the Sky','Hidden Gems','Inspirational Powerful','Contemporary Acro Open','Building','Instrumental','resilience journey strength'],

// UNEXPECTED CHOICES

['Arrival of the Birds','The Cinematic Orchestra','Unexpected Choices','Inspirational Emotional','Ballet Contemporary Acro','Building','Instrumental','wonder discovery freedom'],
['Outro','M83','Unexpected Choices','Dramatic Powerful','Contemporary Acro Open','Building','Vocals','journey freedom strength'],
['A Walk','Tycho','Unexpected Choices','Joyful Mysterious','Contemporary Jazz Open','Medium','Instrumental','journey discovery'],
['The Aquarium','Camille Saint-Saëns','Unexpected Choices','Mysterious Playful','Ballet Contemporary','Slow','Instrumental','wonder imagination mystery'],
['The Typewriter','Leroy Anderson','Unexpected Choices','Playful Joyful','Tap Jazz Musical Theater','Fast','Instrumental','creativity joy imagination'],
['The Syncopated Clock','Leroy Anderson','Unexpected Choices','Playful Joyful','Tap Jazz Ballet','Medium','Instrumental','time wonder imagination'],
['In the Hall of the Mountain King','Edvard Grieg','Unexpected Choices','Dramatic Mysterious','Ballet Acro Jazz','Building','Instrumental','mystery courage journey'],
['Sing Sing Sing','Benny Goodman','Unexpected Choices','Powerful Joyful','Jazz Tap','Fast','Instrumental','celebration strength joy'],
['Take Five','Dave Brubeck Quartet','Unexpected Choices','Playful Mysterious','Jazz Tap Contemporary','Medium','Instrumental','identity creativity discovery'],
['Clair de Lune','Claude Debussy','Unexpected Choices','Emotional Mysterious','Ballet Lyrical Contemporary','Slow','Instrumental','memory wonder reflection'],
['The Entertainer','Scott Joplin','Unexpected Choices','Playful Joyful','Tap Jazz Musical Theater','Medium','Instrumental','joy imagination'],
['Married Life','Michael Giacchino','Unexpected Choices','Joyful Emotional','Ballet Lyrical Musical Theater','Medium','Instrumental','love memory connection'],
['The Pink Panther Theme','Henry Mancini','Unexpected Choices','Mysterious Playful','Jazz Tap Musical Theater','Medium','Instrumental','mystery imagination'],
['Linus and Lucy','Vince Guaraldi Trio','Unexpected Choices','Playful Joyful','Jazz Tap','Fast','Instrumental','friendship joy celebration'],
['Dance of the Sugar Plum Fairy','Pyotr Ilyich Tchaikovsky','Unexpected Choices','Mysterious Playful','Ballet Jazz','Medium','Instrumental','wonder imagination mystery']

];

// ==========================================
// EXPANDED GENRE COLLECTION
// ==========================================

const i8ExpandedTracks = [

// HIP HOP — 35 TRACKS

['The Message','Grandmaster Flash & The Furious Five',0,'Hip Hop','Powerful Dramatic','Medium','Vocals','identity struggle'],
['Rapper’s Delight','The Sugarhill Gang',0,'Hip Hop','Joyful Playful','Medium','Vocals','celebration confidence'],
['It’s Like That','Run-D.M.C.',0,'Hip Hop','Powerful','Fast','Vocals','strength identity'],
['Walk This Way','Run-D.M.C.',0,'Hip Hop','Powerful Playful','Fast','Vocals','confidence freedom'],
['Jump','Kris Kross',0,'Hip Hop','Joyful Powerful','Fast','Vocals','energy celebration'],
['U Can’t Touch This','MC Hammer',0,'Hip Hop','Joyful Powerful','Fast','Vocals','confidence celebration'],
['Bust a Move','Young MC',0,'Hip Hop','Playful Joyful','Fast','Vocals','confidence joy'],
['Now That We Found Love','Heavy D & The Boyz',0,'Hip Hop','Joyful','Fast','Vocals','love celebration'],
['The Choice Is Yours','Black Sheep',0,'Hip Hop','Powerful Playful','Medium','Vocals','choice identity'],
['Hip Hop Hooray','Naughty by Nature',0,'Hip Hop','Joyful Powerful','Medium','Vocals','celebration connection'],
['Can I Kick It?','A Tribe Called Quest',1,'Hip Hop','Playful Joyful','Medium','Vocals','confidence identity'],
['Award Tour','A Tribe Called Quest',1,'Hip Hop','Joyful Powerful','Medium','Vocals','journey confidence'],
['Rebirth of Slick (Cool Like Dat)','Digable Planets',1,'Hip Hop','Playful Mysterious','Medium','Vocals','identity creativity'],
['They Reminisce Over You (T.R.O.Y.)','Pete Rock & C.L. Smooth',1,'Hip Hop','Emotional Inspirational','Medium','Vocals','memory friendship'],
['Me Myself and I','De La Soul',1,'Hip Hop','Playful Joyful','Medium','Vocals','identity confidence'],
['The World Is Yours','Nas',1,'Hip Hop','Inspirational Powerful','Medium','Vocals','dream ambition'],
['The Light','Common',1,'Hip Hop','Emotional Inspirational','Medium','Vocals','love connection'],
['Respiration','Black Star',1,'Hip Hop','Dramatic Mysterious','Medium','Vocals','journey identity'],
['Work It Out','Jurassic 5',1,'Hip Hop','Inspirational Joyful','Medium','Vocals','resilience connection'],
['Concrete Schoolyard','Jurassic 5',1,'Hip Hop','Playful Powerful','Medium','Vocals','creativity identity'],
['The 900 Number','The 45 King',2,'Hip Hop','Playful Powerful','Fast','Instrumental','energy confidence'],
['Apache','Incredible Bongo Band',2,'Hip Hop','Powerful Joyful','Fast','Instrumental','strength celebration'],
['Rockit','Herbie Hancock',2,'Hip Hop','Mysterious Playful','Fast','Instrumental','technology imagination'],
['Planet Rock','Afrika Bambaataa & Soulsonic Force',2,'Hip Hop','Powerful Playful','Fast','Vocals','future energy'],
['Donuts (Outro)','J Dilla',2,'Hip Hop','Emotional Mysterious','Medium','Instrumental','memory reflection'],
['Waves','J Dilla',2,'Hip Hop','Joyful Playful','Medium','Instrumental','creativity freedom'],
['Time: The Donut of the Heart','J Dilla',2,'Hip Hop','Emotional','Medium','Instrumental','time love'],
['Feather','Nujabes',2,'Hip Hop','Inspirational Emotional','Medium','Vocals','freedom journey'],
['Aruarian Dance','Nujabes',2,'Hip Hop','Emotional Mysterious','Medium','Instrumental','reflection imagination'],
['Counting Stars','Nujabes',2,'Hip Hop','Inspirational Emotional','Medium','Instrumental','dream wonder'],
['The Next Episode','Dr. Dre featuring Snoop Dogg',0,'Hip Hop','Powerful','Medium','Vocals','confidence strength'],
['Lose Yourself','Eminem',0,'Hip Hop','Powerful Inspirational','Building','Vocals','courage ambition'],
['Remember the Name','Fort Minor',0,'Hip Hop','Powerful Inspirational','Medium','Vocals','strength ambition'],
['Good Feeling','Flo Rida',0,'Hip Hop','Joyful Powerful','Fast','Vocals','celebration confidence'],
['Express Yourself','N.W.A',0,'Hip Hop','Powerful Inspirational','Medium','Vocals','identity freedom'],

// JAZZ AND TAP — 12 TRACKS

['Feeling Good','Nina Simone',0,'Jazz','Powerful Dramatic','Building','Vocals','freedom confidence'],
['Fever','Peggy Lee',0,'Jazz','Mysterious Dramatic','Medium','Vocals','confidence mystery'],
['Hit the Road Jack','Ray Charles',0,'Jazz Tap','Playful Powerful','Fast','Vocals','freedom confidence'],
['Cheek to Cheek','Ella Fitzgerald & Louis Armstrong',1,'Jazz Tap','Joyful Emotional','Medium','Vocals','love joy'],
['It Don’t Mean a Thing','Duke Ellington',0,'Jazz Tap','Joyful Powerful','Fast','Vocals','celebration rhythm'],
['C Jam Blues','Duke Ellington',1,'Jazz Tap','Playful Joyful','Medium','Instrumental','creativity joy'],
['One O’Clock Jump','Count Basie',1,'Jazz Tap','Joyful Playful','Fast','Instrumental','celebration energy'],
['Jumpin’ at the Woodside','Count Basie',2,'Jazz Tap','Powerful Joyful','Fast','Instrumental','energy confidence'],
['Blue Rondo à la Turk','Dave Brubeck Quartet',2,'Jazz Tap','Mysterious Playful','Fast','Instrumental','creativity imagination'],
['Caravan','Duke Ellington',2,'Jazz Tap','Dramatic Mysterious','Medium','Instrumental','journey mystery'],
['In the Mood','Glenn Miller',0,'Jazz Tap','Joyful Playful','Fast','Instrumental','celebration joy'],
['Pennsylvania 6-5000','Glenn Miller',1,'Jazz Tap','Playful Joyful','Fast','Vocals','celebration joy'],

// BALLET — 9 TRACKS

['Waltz of the Flowers','Pyotr Ilyich Tchaikovsky',0,'Ballet','Joyful Inspirational','Building','Instrumental','wonder beauty'],
['Swan Lake: Scene','Pyotr Ilyich Tchaikovsky',0,'Ballet','Dramatic Emotional','Slow','Instrumental','love mystery'],
['Sleeping Beauty Waltz','Pyotr Ilyich Tchaikovsky',0,'Ballet','Joyful Inspirational','Medium','Instrumental','dream wonder'],
['Gymnopédie No. 1','Erik Satie',1,'Ballet Contemporary','Emotional Mysterious','Slow','Instrumental','reflection memory'],
['Arabesque No. 1','Claude Debussy',1,'Ballet Contemporary','Emotional Inspirational','Medium','Instrumental','wonder freedom'],
['The Swan','Camille Saint-Saëns',1,'Ballet Lyrical','Emotional','Slow','Instrumental','beauty reflection'],
['Pavane','Gabriel Fauré',2,'Ballet Contemporary','Emotional Mysterious','Slow','Instrumental','memory reflection'],
['Dance of the Knights','Sergei Prokofiev',2,'Ballet Acro','Powerful Dramatic','Medium','Instrumental','strength conflict'],
['The Firebird: Finale','Igor Stravinsky',2,'Ballet Acro','Powerful Inspirational','Building','Instrumental','resilience wonder'],

// MUSICAL THEATER — 9 TRACKS

['Defying Gravity','Idina Menzel & Kristin Chenoweth',0,'Musical Theater','Powerful Inspirational','Building','Vocals','freedom courage'],
['You Can’t Stop the Beat','Hairspray Cast',0,'Musical Theater Jazz','Joyful Powerful','Fast','Vocals','celebration freedom'],
['Seize the Day','Newsies Cast',0,'Musical Theater','Powerful Inspirational','Building','Vocals','courage unity'],
['Revolting Children','Matilda the Musical Cast',0,'Musical Theater','Powerful Playful','Fast','Vocals','freedom courage'],
['When I Grow Up','Matilda the Musical Cast',1,'Musical Theater Lyrical','Emotional Inspirational','Building','Vocals','dream imagination'],
['Step in Time','Mary Poppins Cast',1,'Musical Theater Tap','Joyful Playful','Fast','Vocals','celebration energy'],
['Forget About the Boy','Thoroughly Modern Millie Cast',1,'Musical Theater Tap','Joyful Powerful','Fast','Vocals','freedom confidence'],
['Overture','A Chorus Line Original Broadway Cast',2,'Musical Theater Jazz','Powerful Dramatic','Building','Instrumental','ambition courage'],
['The Jellicle Ball','Cats Original London Cast',2,'Musical Theater Jazz','Dramatic Playful','Building','Instrumental','identity mystery'],

// CONTEMPORARY AND LYRICAL — 9 TRACKS

['Turning Page','Sleeping At Last',0,'Contemporary Lyrical','Emotional','Slow','Vocals','love connection'],
['You Say','Lauren Daigle',0,'Lyrical Contemporary','Inspirational Emotional','Building','Vocals','identity courage'],
['Fix You','Coldplay',0,'Lyrical Contemporary','Emotional Inspirational','Building','Vocals','hope resilience'],
['Nuvole Bianche','Ludovico Einaudi',1,'Contemporary Lyrical Ballet','Emotional','Building','Instrumental','memory reflection'],
['Una Mattina','Ludovico Einaudi',1,'Contemporary Lyrical','Emotional Inspirational','Medium','Instrumental','journey hope'],
['On the Nature of Daylight','Max Richter',1,'Contemporary Lyrical','Emotional Dramatic','Slow','Instrumental','memory loss'],
['November','Max Richter',2,'Contemporary Acro','Dramatic Emotional','Building','Instrumental','journey resilience'],
['Your Hand in Mine','Explosions in the Sky',2,'Contemporary Lyrical','Inspirational Emotional','Building','Instrumental','friendship connection'],
['Comptine d’un autre été: L’après-midi','Yann Tiersen',2,'Contemporary Lyrical','Emotional Mysterious','Medium','Instrumental','memory imagination'],

// ACRO AND OPEN — 8 TRACKS

['Heart of Courage','Two Steps From Hell',0,'Acro Open','Powerful Dramatic','Building','Instrumental','courage strength'],
['Victory','Two Steps From Hell',0,'Acro Open','Powerful Inspirational','Building','Vocals','victory resilience'],
['Protectors of the Earth','Two Steps From Hell',1,'Acro Open','Powerful Dramatic','Building','Vocals','strength courage'],
['Flight','Hans Zimmer',1,'Acro Open','Powerful Inspirational','Building','Instrumental','freedom journey'],
['Cornfield Chase','Hans Zimmer',1,'Acro Contemporary Open','Inspirational Dramatic','Building','Instrumental','wonder discovery'],
['Test Drive','John Powell',2,'Acro Open','Joyful Powerful','Building','Instrumental','freedom courage'],
['Forbidden Friendship','John Powell',2,'Acro Contemporary Open','Emotional Inspirational','Building','Instrumental','friendship connection'],
['The Ecstasy of Gold','Ennio Morricone',2,'Acro Open','Dramatic Powerful','Building','Vocals','journey ambition']

];

// ==========================================
// INITIALIZE INDEPENDENT MUSIC DATABASE
// ==========================================

importIMAGIN8Tracks(
i8OriginalTracks,
i8ExpandedTracks
);

const i8LibraryStats =
window.IMAGIN8MusicLibrary.getStats();

console.log(
'IMAGIN8 Independent Music Database Ready',
i8LibraryStats
);

if(i8LibraryStats.total !== 127){

console.warn(
'IMAGIN8: Unexpected initial track count',
i8LibraryStats.total
);

}

// END OF INDEPENDENT MUSIC COLLECTION

// Editorial approximate era of the named song or composition, not verified release dates.
const i8EraByRecording={
  "singsingsing|bennygoodman": "1930s",
  "itdontmeanathing|dukeellington": "1930s",
  "oneoclockjump|countbasie": "1930s",
  "jumpinatthewoodside|countbasie": "1930s",
  "caravan|dukeellington": "1930s",
  "inthemood|glennmiller": "1930s",
  "thesyncopatedclock|leroyanderson": "1940s",
  "cjamblues|dukeellington": "1940s",
  "pennsylvania65000|glennmiller": "1940s",
  "thetypewriter|leroyanderson": "1950s",
  "takefive|davebrubeckquartet": "1950s",
  "fever|peggylee": "1950s",
  "cheektocheek|ellafitzgeraldlouisarmstrong": "1950s",
  "bluerondoalaturk|davebrubeckquartet": "1950s",
  "thepinkpanthertheme|henrymancini": "1960s",
  "linusandlucy|vinceguaralditrio": "1960s",
  "feelinggood|ninasimone": "1960s",
  "hittheroadjack|raycharles": "1960s",
  "theecstasyofgold|enniomorricone": "1960s",
  "rappersdelight|thesugarhillgang": "1970s",
  "apache|incrediblebongoband": "1970s",
  "overture|achoruslineoriginalbroadwaycast": "1970s",
  "themessage|grandmasterflashthefuriousfive": "1980s",
  "itslikethat|rundmc": "1980s",
  "walkthisway|rundmc": "1980s",
  "bustamove|youngmc": "1980s",
  "memyselfandi|delasoul": "1980s",
  "the900number|the45king": "1980s",
  "rockit|herbiehancock": "1980s",
  "planetrock|afrikabambaataasoulsonicforce": "1980s",
  "expressyourself|nwa": "1980s",
  "thejellicleball|catsoriginallondoncast": "1980s",
  "jump|kriskross": "1990s",
  "ucanttouchthis|mchammer": "1990s",
  "nowthatwefoundlove|heavydtheboyz": "1990s",
  "thechoiceisyours|blacksheep": "1990s",
  "hiphophooray|naughtybynature": "1990s",
  "canikickit|atribecalledquest": "1990s",
  "awardtour|atribecalledquest": "1990s",
  "rebirthofslickcoollikedat|digableplanets": "1990s",
  "theyreminisceoveryoutroy|peterockclsmooth": "1990s",
  "theworldisyours|nas": "1990s",
  "respiration|blackstar": "1990s",
  "concreteschoolyard|jurassic5": "1990s",
  "riverflowsinyou|yiruma": "2000s",
  "hoppipolla|sigurros": "2000s",
  "tobuildahome|thecinematicorchestra": "2000s",
  "ambre|nilsfrahm": "2000s",
  "firstbreathaftercoma|explosionsinthesky": "2000s",
  "arrivalofthebirds|thecinematicorchestra": "2000s",
  "marriedlife|michaelgiacchino": "2000s",
  "thelight|common": "2000s",
  "workitout|jurassic5": "2000s",
  "donutsoutro|jdilla": "2000s",
  "waves|jdilla": "2000s",
  "timethedonutoftheheart|jdilla": "2000s",
  "feather|nujabes": "2000s",
  "aruariandance|nujabes": "2000s",
  "countingstars|nujabes": "2000s",
  "thenextepisode|drdrefeaturingsnoopdogg": "2000s",
  "loseyourself|eminem": "2000s",
  "rememberthename|fortminor": "2000s",
  "defyinggravity|idinamenzelkristinchenoweth": "2000s",
  "youcantstopthebeat|hairspraycast": "2000s",
  "forgetabouttheboy|thoroughlymodernmilliecast": "2000s",
  "fixyou|coldplay": "2000s",
  "nuvolebianche|ludovicoeinaudi": "2000s",
  "unamattina|ludovicoeinaudi": "2000s",
  "onthenatureofdaylight|maxrichter": "2000s",
  "november|maxrichter": "2000s",
  "yourhandinmine|explosionsinthesky": "2000s",
  "comptinedunautreetelapresmidi|yanntiersen": "2000s",
  "riseup|andraday": "2010s",
  "unstoppable|sia": "2010s",
  "amilliondreams|zivzaifmanhughjackmanandmichellewilliams": "2010s",
  "thisisme|kealasettle": "2010s",
  "countonme|brunomars": "2010s",
  "tryeverything|shakira": "2010s",
  "happy|pharrellwilliams": "2010s",
  "firework|katyperry": "2010s",
  "brave|sarabareilles": "2010s",
  "roar|katyperry": "2010s",
  "athousandyears|christinaperri": "2010s",
  "betterwhenimdancin|meghantrainor": "2010s",
  "experience|ludovicoeinaudi": "2010s",
  "time|hanszimmer": "2010s",
  "saturn|sleepingatlast": "2010s",
  "anchor|novoamor": "2010s",
  "carryyou|ryx": "2010s",
  "light|sleepingatlast": "2010s",
  "breathe|fleurie": "2010s",
  "bloom|thepaperkites": "2010s",
  "oldpine|benhoward": "2010s",
  "holocene|boniver": "2010s",
  "nearlight|olafurarnalds": "2010s",
  "wemovelightly|dustinohalloran": "2010s",
  "saman|olafurarnalds": "2010s",
  "outro|m83": "2010s",
  "awalk|tycho": "2010s",
  "goodfeeling|florida": "2010s",
  "revoltingchildren|matildathemusicalcast": "2010s",
  "whenigrowup|matildathemusicalcast": "2010s",
  "turningpage|sleepingatlast": "2010s",
  "yousay|laurendaigle": "2010s",
  "victory|twostepsfromhell": "2010s",
  "flight|hanszimmer": "2010s",
  "cornfieldchase|hanszimmer": "2010s",
  "testdrive|johnpowell": "2010s",
  "forbiddenfriendship|johnpowell": "2010s",
  "theaquarium|camillesaintsaens": "Classical / historical",
  "inthehallofthemountainking|edvardgrieg": "Classical / historical",
  "clairdelune|claudedebussy": "Classical / historical",
  "theentertainer|scottjoplin": "Classical / historical",
  "danceofthesugarplumfairy|pyotrilyichtchaikovsky": "Classical / historical",
  "waltzoftheflowers|pyotrilyichtchaikovsky": "Classical / historical",
  "swanlakescene|pyotrilyichtchaikovsky": "Classical / historical",
  "sleepingbeautywaltz|pyotrilyichtchaikovsky": "Classical / historical",
  "gymnopedieno1|eriksatie": "Classical / historical",
  "arabesqueno1|claudedebussy": "Classical / historical",
  "theswan|camillesaintsaens": "Classical / historical",
  "pavane|gabrielfaure": "Classical / historical",
  "danceoftheknights|sergeiprokofiev": "Classical / historical",
  "thefirebirdfinale|igorstravinsky": "Classical / historical"
};
window.IMAGIN8MusicLibrary.tracks.forEach(t=>{t.era=i8EraByRecording[t.recordingKey]||"Unclassified"});


// v0.3.4 discovery expansion — editorial dance compatibility, mood and era.
// Track metadata only. No audio, lyrics, or claimed verified links.
const i8DiscoveryTracks = [
// Contemporary / lyrical / vocal storytelling
['Both Sides Now','Joni Mitchell',1,'Lyrical Contemporary','Emotional','Slow','Vocals','reflection memory growth','1960s'],
['Bridge Over Troubled Water','Simon & Garfunkel',0,'Lyrical Contemporary','Emotional Inspirational','Building','Vocals','support friendship hope','1970s'],
['Lean on Me','Bill Withers',0,'Lyrical Jazz','Inspirational Joyful','Medium','Vocals','friendship support connection','1970s'],
['Landslide','Fleetwood Mac',1,'Lyrical Contemporary','Emotional','Slow','Vocals','change reflection memory','1970s'],
['The Rainbow Connection','Kermit the Frog',2,'Lyrical Musical Theater','Inspirational Emotional','Slow','Vocals','wonder dream hope','1970s'],
['True Colors','Cyndi Lauper',0,'Lyrical Contemporary','Emotional Inspirational','Slow','Vocals','identity acceptance friendship','1980s'],
['Fast Car','Tracy Chapman',1,'Lyrical Contemporary','Emotional Dramatic','Medium','Vocals','escape journey struggle','1980s'],
['Everybody Wants to Rule the World','Tears for Fears',2,'Contemporary Jazz','Dramatic Mysterious','Medium','Vocals','power freedom conflict','1980s'],
['Fields of Gold','Sting',1,'Lyrical Contemporary','Emotional','Slow','Vocals','love nature memory','1990s'],
['I Will Remember You','Sarah McLachlan',0,'Lyrical Contemporary','Emotional','Slow','Vocals','memory farewell loss','1990s'],
['Solsbury Hill','Peter Gabriel',2,'Contemporary Jazz','Inspirational Joyful','Medium','Vocals','freedom change courage','1970s'],
['Breathe Me','Sia',1,'Contemporary Lyrical','Emotional Dramatic','Building','Vocals','struggle support healing','2000s'],
['Chasing Cars','Snow Patrol',0,'Lyrical Contemporary','Emotional','Building','Vocals','love reflection connection','2000s'],
['The Scientist','Coldplay',0,'Contemporary Lyrical','Emotional','Building','Vocals','memory regret love','2000s'],
['Dog Days Are Over','Florence + the Machine',0,'Contemporary Jazz','Joyful Powerful','Building','Vocals','freedom celebration change','2000s'],
['Shake It Out','Florence + the Machine',1,'Contemporary Jazz','Powerful Inspirational','Building','Vocals','release healing resilience','2010s'],
['Youth','Daughter',1,'Contemporary Lyrical','Emotional Dramatic','Building','Vocals','loss memory struggle','2010s'],
['Runaway','AURORA',1,'Contemporary Lyrical','Mysterious Emotional','Building','Vocals','escape nature longing','2010s'],
['Warrior','AURORA',2,'Contemporary Jazz','Powerful Inspirational','Building','Vocals','strength courage hope','2010s'],
['Human','Rag’n’Bone Man',0,'Contemporary Jazz','Powerful Dramatic','Medium','Vocals','identity acceptance struggle','2010s'],
['Praying','Kesha',0,'Lyrical Contemporary','Emotional Powerful','Building','Vocals','healing resilience freedom','2010s'],
['The Night We Met','Lord Huron',1,'Lyrical Contemporary','Emotional','Slow','Vocals','loss memory longing','2010s'],
['Rainbow','Kacey Musgraves',1,'Lyrical Contemporary','Emotional Inspirational','Slow','Vocals','hope healing nature','2010s'],
['Everything I Wanted','Billie Eilish',0,'Contemporary Lyrical','Emotional Mysterious','Slow','Vocals','dream support vulnerability','2010s'],
['my future','Billie Eilish',1,'Contemporary Lyrical','Emotional Inspirational','Building','Vocals','future identity growth','2020s'],
['What Was I Made For?','Billie Eilish',0,'Lyrical Contemporary','Emotional','Slow','Vocals','identity purpose reflection','2020s'],
['Matilda','Harry Styles',1,'Lyrical Contemporary','Emotional','Slow','Vocals','freedom healing family','2020s'],
['Ceilings','Lizzy McAlpine',1,'Lyrical Contemporary','Emotional','Building','Vocals','dream romance imagination','2020s'],
['Free','Florence + the Machine',2,'Contemporary Jazz','Joyful Dramatic','Fast','Vocals','freedom struggle release','2020s'],
// Jazz / tap / showmanship
['Cheek to Cheek','Ella Fitzgerald & Louis Armstrong',0,'Jazz Tap Musical Theater','Joyful Emotional','Medium','Vocals','romance joy connection','1950s'],
['L-O-V-E','Nat King Cole',0,'Jazz Tap Musical Theater','Joyful Playful','Medium','Vocals','love joy celebration','1960s'],
['A-Tisket, A-Tasket','Ella Fitzgerald',1,'Jazz Tap','Playful Joyful','Fast','Vocals','joy childhood play','1930s'],
['Jump, Jive an’ Wail','Louis Prima',0,'Jazz Tap','Joyful Playful','Fast','Vocals','celebration energy joy','1950s'],
['Boogie Woogie Bugle Boy','The Andrews Sisters',1,'Jazz Tap Musical Theater','Playful Joyful','Fast','Vocals','teamwork energy celebration','1940s'],
['Feeling Good','Nina Simone',0,'Jazz Lyrical Contemporary','Powerful Inspirational','Building','Vocals','freedom renewal confidence','1960s'],
['I Got Rhythm','Ella Fitzgerald',1,'Jazz Tap Musical Theater','Joyful Playful','Fast','Vocals','joy rhythm celebration','1950s'],
['Superstition','Stevie Wonder',0,'Jazz Hip Hop Tap','Powerful Playful','Medium','Vocals','mystery confidence energy','1970s'],
['September','Earth, Wind & Fire',0,'Jazz Hip Hop Tap','Joyful Playful','Fast','Vocals','party memory celebration','1970s'],
['Le Freak','Chic',1,'Jazz Hip Hop','Joyful Playful','Fast','Vocals','celebration confidence freedom','1970s'],
['Walking on Sunshine','Katrina and the Waves',0,'Jazz Tap','Joyful Inspirational','Fast','Vocals','hope happiness celebration','1980s'],
['Rhythm Nation','Janet Jackson',0,'Jazz Hip Hop','Powerful','Fast','Vocals','unity strength teamwork','1980s'],
['Vogue','Madonna',2,'Jazz Hip Hop','Powerful Playful','Medium','Vocals','identity expression confidence','1990s'],
['Virtual Insanity','Jamiroquai',1,'Jazz Hip Hop','Playful Dramatic','Medium','Vocals','technology future identity','1990s'],
['Move Your Feet','Junior Senior',2,'Jazz Hip Hop Tap','Joyful Playful','Fast','Vocals','celebration joy energy','2000s'],
['Dynamite','BTS',0,'Jazz Hip Hop','Joyful Playful','Fast','Vocals','celebration confidence joy','2020s'],
['Dance the Night','Dua Lipa',0,'Jazz Hip Hop','Joyful Playful','Fast','Vocals','celebration identity confidence','2020s'],
['About Damn Time','Lizzo',1,'Jazz Hip Hop','Joyful Powerful','Medium','Vocals','confidence renewal celebration','2020s'],
// Instrumental jazz, funk, grooves
['C Jam Blues','Duke Ellington',1,'Jazz Tap','Playful Joyful','Medium','Instrumental','creativity joy rhythm','1940s'],
['One O’Clock Jump','Count Basie',0,'Jazz Tap','Joyful Powerful','Fast','Instrumental','time energy celebration','1930s'],
['Blue Rondo à la Turk','Dave Brubeck Quartet',2,'Jazz Tap Contemporary','Playful Mysterious','Fast','Instrumental','time creativity energy','1950s'],
['Moanin’','Art Blakey & The Jazz Messengers',1,'Jazz Tap','Powerful Dramatic','Medium','Instrumental','strength struggle confidence','1950s'],
['Watermelon Man','Herbie Hancock',1,'Jazz Hip Hop Tap','Playful Joyful','Medium','Instrumental','joy confidence creativity','1960s'],
['Soul Bossa Nova','Quincy Jones',0,'Jazz Tap Musical Theater','Playful Joyful','Fast','Instrumental','joy discovery imagination','1960s'],
['Green Onions','Booker T. & the M.G.’s',0,'Jazz Hip Hop Tap','Playful Powerful','Medium','Instrumental','confidence groove creativity','1960s'],
['Cissy Strut','The Meters',1,'Jazz Hip Hop Tap','Playful Powerful','Medium','Instrumental','identity confidence groove','1960s'],
['Chameleon','Herbie Hancock',2,'Jazz Hip Hop Contemporary','Mysterious Playful','Medium','Instrumental','change identity creativity','1970s'],
['Pick Up the Pieces','Average White Band',0,'Jazz Hip Hop Tap','Joyful Powerful','Fast','Instrumental','teamwork joy confidence','1970s'],
['The Chicken','Jaco Pastorius',2,'Jazz Tap Hip Hop','Playful Joyful','Fast','Instrumental','play energy creativity','1980s'],
// Hip-hop and dance music
['The Breaks','Kurtis Blow',0,'Hip Hop','Playful Joyful','Medium','Vocals','confidence celebration rhythm','1980s'],
['Fight the Power','Public Enemy',0,'Hip Hop','Powerful Dramatic','Fast','Vocals','conflict identity freedom','1980s'],
['Scenario','A Tribe Called Quest',1,'Hip Hop','Powerful Playful','Fast','Vocals','teamwork confidence energy','1990s'],
['The Seed (2.0)','The Roots featuring Cody Chesnutt',2,'Hip Hop Jazz','Powerful Playful','Medium','Vocals','expression identity energy','2000s'],
['Get By','Talib Kweli',1,'Hip Hop','Inspirational Powerful','Medium','Vocals','resilience struggle hope','2000s'],
['Touch the Sky','Kanye West featuring Lupe Fiasco',0,'Hip Hop','Powerful Inspirational','Medium','Vocals','ambition freedom victory','2000s'],
['Kick, Push','Lupe Fiasco',1,'Hip Hop','Playful Inspirational','Medium','Vocals','journey friendship identity','2000s'],
['Love Yourz','J. Cole',1,'Hip Hop','Emotional Inspirational','Medium','Vocals','acceptance reflection gratitude','2010s'],
['Can’t Hold Us','Macklemore & Ryan Lewis featuring Ray Dalton',0,'Hip Hop Jazz','Powerful Joyful','Fast','Vocals','ambition freedom celebration','2010s'],
['King Kunta','Kendrick Lamar',2,'Hip Hop','Powerful Playful','Medium','Vocals','identity confidence ambition','2010s'],
['B.O.B.','Outkast',2,'Hip Hop','Powerful Dramatic','Fast','Vocals','chaos energy strength','2000s'],
// Cinematic scores and solo piano
['The Heart Asks Pleasure First','Michael Nyman',1,'Ballet Contemporary Lyrical','Emotional Dramatic','Building','Instrumental','longing freedom struggle','1990s'],
['A Model of the Universe','Jóhann Jóhannsson',1,'Ballet Contemporary','Mysterious Emotional','Slow','Instrumental','time wonder reflection','2010s'],
['The Imitation Game','Alexandre Desplat',2,'Ballet Contemporary Acro','Mysterious Dramatic','Building','Instrumental','technology time discovery','2010s'],
['Merry-Go-Round of Life','Joe Hisaishi',0,'Ballet Contemporary Musical Theater','Joyful Mysterious','Medium','Instrumental','magic wonder journey','2000s'],
['One Summer’s Day','Joe Hisaishi',1,'Ballet Lyrical Contemporary','Emotional','Slow','Instrumental','memory nature discovery','2000s'],
['The Path of the Wind','Joe Hisaishi',2,'Ballet Contemporary','Joyful Mysterious','Medium','Instrumental','nature wonder journey','1980s'],
['The Legend of Ashitaka','Joe Hisaishi',2,'Contemporary Ballet Acro','Powerful Dramatic','Building','Instrumental','nature conflict journey','1990s'],
['A Way of Life','Hans Zimmer',1,'Contemporary Lyrical Acro','Emotional Inspirational','Building','Instrumental','journey nature reflection','2000s'],
['Mountains','Hans Zimmer',2,'Contemporary Acro','Dramatic Mysterious','Building','Instrumental','time space tension','2010s'],
['The Gravel Road','James Newton Howard',1,'Ballet Lyrical Contemporary','Emotional Dramatic','Building','Instrumental','journey love courage','2000s'],
['The Ludlows','James Horner',0,'Ballet Contemporary Lyrical','Emotional','Building','Instrumental','memory nature love','1990s'],
['The Ecstasy of Gold','Ennio Morricone',2,'Contemporary Acro','Powerful Dramatic','Building','Instrumental','ambition journey conflict','1960s'],
['The Grid','Philip Glass',2,'Contemporary Acro','Dramatic Mysterious','Building','Instrumental','technology time chaos','1980s'],
['Opening','Philip Glass',1,'Contemporary Ballet','Mysterious Emotional','Medium','Instrumental','time reflection discovery','1980s'],
['Glass','Hania Rani',1,'Contemporary Ballet Lyrical','Emotional Mysterious','Medium','Instrumental','memory reflection imagination','2010s'],
['Says','Nils Frahm',2,'Contemporary Acro','Mysterious Dramatic','Building','Instrumental','technology journey time','2010s'],
['Divenire','Ludovico Einaudi',0,'Ballet Contemporary Acro','Dramatic Inspirational','Building','Instrumental','growth transformation courage','2000s'],
['I Giorni','Ludovico Einaudi',1,'Ballet Contemporary Lyrical','Emotional','Slow','Instrumental','memory reflection time','2000s'],
['Movement 6','Floating Points, Pharoah Sanders & London Symphony Orchestra',2,'Contemporary Ballet','Mysterious Emotional','Building','Instrumental','wonder time reflection','2020s'],
// Classical compositions and ballet repertoire
['The Four Seasons: Spring, I. Allegro','Antonio Vivaldi',0,'Ballet Contemporary','Joyful','Fast','Instrumental','nature renewal joy','Classical / historical'],
['The Four Seasons: Winter, I. Allegro non molto','Antonio Vivaldi',2,'Ballet Contemporary Acro','Dramatic Mysterious','Fast','Instrumental','nature tension struggle','Classical / historical'],
['The Four Seasons: Summer, III. Presto','Antonio Vivaldi',2,'Ballet Contemporary Acro','Powerful Dramatic','Fast','Instrumental','storm conflict strength','Classical / historical'],
['Nocturne in E-flat Major, Op. 9 No. 2','Frédéric Chopin',0,'Ballet Lyrical Contemporary','Emotional','Slow','Instrumental','love memory reflection','Classical / historical'],
['Prelude in E Minor, Op. 28 No. 4','Frédéric Chopin',1,'Ballet Lyrical Contemporary','Emotional Dramatic','Slow','Instrumental','loss grief reflection','Classical / historical'],
['Waltz in C-sharp Minor, Op. 64 No. 2','Frédéric Chopin',1,'Ballet Contemporary','Emotional Playful','Medium','Instrumental','memory time change','Classical / historical'],
['The Unanswered Question','Charles Ives',2,'Contemporary Ballet','Mysterious','Slow','Instrumental','mystery space wonder','Classical / historical'],
['The Moldau','Bedřich Smetana',1,'Ballet Contemporary Acro','Inspirational Dramatic','Building','Instrumental','water nature journey','Classical / historical'],
['La fille aux cheveux de lin','Claude Debussy',1,'Ballet Lyrical Contemporary','Emotional','Slow','Instrumental','nature reflection memory','Classical / historical'],
['Jupiter, the Bringer of Jollity','Gustav Holst',2,'Ballet Contemporary Acro','Powerful Joyful','Building','Instrumental','space celebration wonder','Classical / historical'],
['Mars, the Bringer of War','Gustav Holst',2,'Contemporary Acro Ballet','Dramatic Powerful','Building','Instrumental','conflict space strength','Classical / historical'],
['Russian Dance (Trepak)','Pyotr Ilyich Tchaikovsky',0,'Ballet Jazz Acro','Joyful Powerful','Fast','Instrumental','celebration energy joy','Classical / historical'],
['Dance of the Hours','Amilcare Ponchielli',2,'Ballet Musical Theater','Playful Joyful','Building','Instrumental','time wonder imagination','Classical / historical'],
// Musical theater
['I Got the Sun in the Morning','Annie Get Your Gun cast',1,'Musical Theater Jazz Tap','Joyful Playful','Medium','Vocals','nature gratitude joy','1940s'],
['Somewhere','West Side Story cast',0,'Musical Theater Lyrical Ballet','Emotional Inspirational','Slow','Vocals','hope love freedom','1950s'],
['Corner of the Sky','Pippin cast',1,'Musical Theater Lyrical Jazz','Inspirational','Building','Vocals','identity freedom dream','1970s'],
['One','A Chorus Line cast',0,'Musical Theater Jazz Tap','Playful Powerful','Fast','Vocals','teamwork ambition celebration','1970s'],
['On My Own','Les Misérables cast',0,'Musical Theater Lyrical','Emotional','Building','Vocals','love longing memory','1980s'],
['Seasons of Love','Rent cast',0,'Musical Theater Lyrical Jazz','Emotional Inspirational','Medium','Vocals','time love friendship','1990s'],
['I Know Where I’ve Been','Hairspray cast',1,'Musical Theater Lyrical Contemporary','Powerful Inspirational','Building','Vocals','identity resilience journey','2000s'],
['When He Sees Me','Waitress cast',1,'Musical Theater Jazz','Playful Mysterious','Medium','Vocals','love courage uncertainty','2010s'],
['You Will Be Found','Dear Evan Hansen cast',0,'Musical Theater Lyrical Contemporary','Emotional Inspirational','Building','Vocals','connection support hope','2010s'],
['Wait for It','Hamilton cast',1,'Musical Theater Contemporary Hip Hop','Dramatic Powerful','Building','Vocals','ambition time determination','2010s'],
['Touch the Sky','Julie Fowlis',2,'Musical Theater Contemporary Jazz','Joyful Inspirational','Fast','Vocals','freedom nature courage','2010s'],
['Surface Pressure','Jessica Darrow',0,'Musical Theater Jazz Contemporary','Powerful Dramatic','Building','Vocals','strength struggle identity','2020s'],
['What Else Can I Do?','Diane Guerrero & Stephanie Beatriz',1,'Musical Theater Jazz Contemporary','Joyful Inspirational','Fast','Vocals','growth nature freedom','2020s']
];
for(const [title,artist,category,genres,moods,energy,vocals,tags,era] of i8DiscoveryTracks){
 window.IMAGIN8MusicLibrary.addTrack({title,artist,category:window.IMAGIN8MusicLibrary.categories[category],genres,moods,energy,vocals,tags,era});
}
