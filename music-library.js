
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
genres: s[4].replace('Hip Hop','').trim(),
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
