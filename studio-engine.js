/* Pure helpers shared by the browser UI and Node regression tests. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.IMAGIN8Studio=api})(typeof globalThis==='object'?globalThis:this,function(){
'use strict';
const types=['Theme Generator','Music Finder','Choreography Inspiration','Costume Inspiration','Formation Generator','Creative Challenge','Show Builder','Note'];
const shapes=['Staggered rows','V shape','Circle','Diagonal','Two lines'];
const tokens=s=>new Set(String(s||'').toLowerCase().match(/[a-z0-9]+/g)||[]);
function chooseConcepts(ideas,direction,mood,mode,seen,random=Math.random){
 const terms=tokens(direction),m=tokens(mood);
 const scored=ideas.map(idea=>{let words=tokens(idea.join(' '));let hit=[...terms].filter(w=>w.length>2&&words.has(w)).length;let moodHit=[...m].filter(w=>words.has(w)).length;let fresh=seen.has(idea[0])?-20:0;let relevance=mode==='Surprise Me'?0:hit*10+moodHit*2;return {idea,score:fresh+relevance+random()}});
 scored.sort((a,b)=>b.score-a.score);
 return scored.slice(0,Math.min(3,ideas.length)).map(a=>a.idea);
}
const conceptPremises=[
 ['A Place to Belong','an outsider turns a borrowed space into a place of their own','identity belonging friendship'],
 ['First Light','a reluctant leader steps forward when everyone else hesitates','courage leadership hope'],
 ['The Unsent Letter','a message left unfinished becomes a conversation through movement','memory longing connection'],
 ['Borrowed Courage','one small act of bravery spreads from person to person','courage community strength'],
 ['After the Storm','a group rebuilds a familiar ritual after a sudden change','nature resilience renewal'],
 ['Rules in Reverse','a performer tests the rules until the whole group rewrites them','rebellion freedom power'],
 ['The Wrong Turn','an unexpected detour becomes the reason the journey matters','travel adventure discovery'],
 ['The Space Between','a pair learns to stay connected while moving in different directions','friendship distance love'],
 ['Small Wonders','a familiar object changes meaning each time it passes to someone new','wonder imagination curiosity'],
 ['Almost Home','a traveler recognizes home in an unexpected gesture','memory goodbye belonging'],
 ['A Different Beat','a dancer with a different rhythm draws others into a new pattern','identity groove teamwork hip hop'],
 ['Open Hands','a character gives up control and discovers what others can contribute','trust teamwork growth'],
 ['The Last Ticket','rivals must decide whether to share one remaining chance','ambition struggle generosity'],
 ['Weather Inside','a calm exterior gives way to an entirely different emotional landscape','storm anger healing'],
 ['Parallel Lines','two stories unfold side by side until they finally intersect','time partnership connection'],
 ['The Keepsake','a single gesture holds a memory that changes with each retelling','nostalgia memory love'],
 ['Missing Piece','the group makes room for someone whose absence changed everything','loss grief healing'],
 ['The Quiet Spark','a private idea gathers energy until it fills the room','hope creativity joy'],
 ['Beyond the Signal','a mistimed signal sends everyone in a different direction','technology time suspense'],
 ['New Footprints','a return to a familiar place reveals how much the traveler has changed','journey change transformation'],
 ['The Unexpected Guest','a newcomer disrupts a perfectly rehearsed celebration','playful joy surprise comedy'],
 ['Out of the Shadows','a rumor grows until someone interrupts it with a simple truth','mystery secrets darkness'],
 ['Hold the Line','a group faces the moment when persistence must become adaptation','determination strength struggle'],
 ['One Last Round','a familiar contest ends with a celebration of the shared effort','victory joy celebration'],
 ['The Elevator Skips Thirteen','the passengers discover an unlisted floor that only appears when they all press different buttons','mystery suspense surprise'],
 ['Instructions for a Kite','a builder follows a set of directions until the wind teaches a better way','nature freedom playful'],
 ['Museum of Ordinary Things','discarded objects compete for the last display case, until their owners return to tell the stories','memory humor belonging'],
 ['The River Changes Its Mind','neighbors redraw the lines between their homes after the river cuts a new channel','nature change community'],
 ['Secondhand Shoes','each person who tries on a pair of shoes adds a step to its growing dance','identity memory playful'],
 ['Blueprint for a Treehouse','competing designs become one workable plan when the builders start trading pieces','teamwork growth ambition'],
 ['Three Minutes to Midnight','party guests race to finish a ritual as their clocks tick at different speeds','time suspense celebration'],
 ['The Choir of Broken Bells','bells that cannot ring a clean note discover a rhythm together','teamwork music resilience'],
 ['A Door That Opens Inward','a gatekeeper repeatedly pushes against a door that opens only when they step back','patience discovery change'],
 ['Breakfast at Closing Time','two workers with opposite schedules invent a ritual during the brief moment their shifts overlap','friendship time tenderness'],
 ['The Empty Parade','a child follows the chalk route of a canceled parade and starts one with whoever happens to be there','joy community courage'],
 ['A Garden Without Fences','two gardeners trace the spread of a vine they each thought belonged only to them','nature generosity connection'],
 ['The Mapmaker’s Error','a cartographer visits the place they accidentally left blank and finds a thriving town','discovery travel wonder'],
 ['The Seamstress and the Wind','a costume maker turns loose cloth into a design by following how it actually moves','creativity nature adaptation'],
 ['Off the Assembly Line','a factory worker interrupts a repetitive sequence to rescue a single imperfect object','identity rebellion courage'],
 ['The Lost-and-Found Orchestra','strangers retrieving their missing belongings discover the objects make a rhythm when handled together','music community surprise'],
 ['A Pocket Full of Sand','a traveler tries to carry an entire beach home, then builds a tiny version from what remains','memory nature acceptance'],
 ['The Mirror Is Late','a reflection begins to lag behind and eventually shows the choice its owner avoided','identity mystery reflection'],
 ['The Bell That Rang Twice','residents trained to move on one signal negotiate what to do when a second bell interrupts it','time tension teamwork'],
 ['Paper Giants','a group builds towering figures that collapse in the rain, then starts working at human scale','ambition nature resilience'],
 ['The Same Train Tomorrow','two commuters finally break the routine that keeps them from noticing one another','connection time courage'],
 ['When the Power Went Out','a household trapped in separate routines finds a shared pulse during a blackout','family community rhythm'],
 ['A Crack in the Ice','skaters guide a frightened newcomer away from thinning ice by passing signals along the ice edge','trust nature courage'],
 ['The Night Shift at the Aquarium','a cleaner starts copying a fish’s movement and discovers a slowly changing pattern among the tanks','nature wonder curiosity'],
 ['An Audience of One','a performer prepares for a crowd and discovers what changes when just one person comes','connection vulnerability resilience'],
 ['The Domino Repair Crew','builders race beside a falling line of dominoes, trying to divert its path before it reaches a fragile model','teamwork suspense playful'],
 ['Applause Before the Show','a performer hears applause during rehearsal and has to rediscover the difference between practice and performance','ambition pressure identity'],
 ['The Orchard in Winter','workers facing a barren season take turns preserving one small task that prepares the orchard for spring','nature patience hope'],
 ['A Parade of Shadows','shadows refuse to follow their owners and start improvising their own procession','mystery identity playful'],
 ['The Silent Auction','bidders compete for an object nobody can name, making their intentions known through gestures','humor tension identity'],
 ['The Tide Takes the Stage','performers move their stage piece by piece as the tide washes away their original marks','nature teamwork adaptation'],
 ['One Chair Too Few','a family insists on fitting a new guest at the table and changes the shape of the gathering to make it happen','belonging family generosity'],
 ['The Envelope with No Address','a courier follows clues from the contents of an envelope to reunite it with its intended recipient','mystery travel connection'],
 ['Rope Bridge Etiquette','two parties meet halfway across a narrow bridge and invent a way to pass without turning back','teamwork tension trust'],
 ['The Room Above the Bakery','an upstairs tenant learns the rhythm of the bakers below and answers it by tapping on the floor','music friendship routine'],
 ['The Luggage Carousel','travelers keep claiming the wrong suitcase until they realize the contents tell them where each owner is going','travel surprise connection'],
 ['Salt and Sugar','two competing cooks discover their accidentally swapped ingredients make a dish worth serving','humor rivalry creativity'],
 ['A Library After Closing','a librarian sorting returned books discovers that the slips inside connect readers who have never met','connection memory mystery'],
 ['A Promise to the Moon','every member of a group undertakes a different dusk ritual to stay connected after they move apart','friendship longing time'],
 ['The Chalk Line','children disagree over where a game ends until the wind erases the border','freedom community playful'],
 ['Rain on the Windowsill','a person counting raindrops loses track, then lets the irregular rhythm lead the rest of the dance','nature music release'],
 ['Company of Crows','a gardener tries to outwit a flock that begins returning objects instead of stealing them','nature humor surprise'],
 ['A Calendar Out of Order','a household jumps between favorite dates before deciding what to do with an ordinary day','time nostalgia joy'],
 ['Crosswind','relay runners adapt their handoffs as the wind pushes each runner off a straight route','teamwork sport adaptation'],
 ['The Lantern Keeper’s Holiday','a village improvises its evening signals when the person responsible for lighting them leaves for a day','community leadership teamwork'],
 ['The Painter’s Last Color','a painter with one color left discovers how texture and pressure can make it look different','creativity resilience wonder'],
 ['Dress Rehearsal for Goodbye','friends rehearse different ways to part and arrive at a farewell small enough to feel honest','friendship goodbye grief'],
 ['The Footprints Face Backward','a tracker follows signs that point in the wrong direction and finds a playful trail-maker','mystery travel curiosity'],
 ['Spare Parts','a repair crew builds an unexpected tool from parts that never belonged to the same machine','technology creativity teamwork'],
 ['The Bench by the Bus Stop','a commuter gives up a coveted seat and starts a chain of small exchanges along the route','generosity community kindness'],
 ['The Day the Clock Lost a Hand','workers deprived of the minute hand invent physical signals to keep their schedule','time teamwork humor'],
 ['The Third Window','an apartment resident tracks a flickering light across the street until it turns into a conversation','connection mystery curiosity'],
 ['Under the Finish Tape','the fastest runner ducks under the tape to help someone else cross it first','sport generosity courage'],
 ['A Snow Globe Without Snow','a collector opens a faulty keepsake and sets its tiny figures loose in an ordinary room','wonder freedom curiosity'],
 ['The Pocket Compass','a traveler discovers the needle points toward the person they have been avoiding','mystery courage connection'],
 ['The Dance of the Traffic Cones','road workers repeatedly reorganize a crossing as people find new ways around the barriers','humor rhythm teamwork'],
 ['An Echo with Something to Say','a voice bouncing back from a canyon returns one phrase that its speaker never said','mystery identity surprise'],
 ['Nine Lives of a Grand Piano','a piano moves through a succession of homes, picking up a new movement signature from each owner','music memory community'],
 ['The Umbrella Exchange','people at a bus shelter rearrange their umbrellas to keep someone with empty hands dry','kindness nature connection'],
 ['The Apprentice’s Shortcut','an apprentice takes a shortcut that fails, then uses something learned along the detour to solve the original problem','growth struggle ambition'],
 ['Picture Day','students systematically abandon their practiced poses as the camera catches them interacting naturally','identity playfulness freedom'],
 ['A Table for the Missing','a group keeps a place at dinner while deciding which of an absent friend’s traditions to carry forward','memory loss community'],
 ['What the Lighthouse Saw','a keeper tracks vessels by their movements and intervenes when one starts signaling an unfamiliar pattern','nature courage suspense'],
 ['The Bridge Made of Voices','a group in darkness uses spoken cues to lay a path across a room one step at a time','trust teamwork suspense'],
 ['The Half-Finished Mural','artists disagree on how to complete a wall until they discover the empty patch changes with the light','creativity teamwork wonder'],
 ['The Last Page Is Blank','readers arrive at the same unfinished ending and each acts out a different conclusion','imagination freedom surprise'],
 ['The Borrowed Jacket','a performer wearing an oversized jacket tries on the confidence of the person who lent it','identity confidence courage'],
 ['Nine Ways to Say Stay','a group attempts to persuade a departing friend through gestures that mean something different to each of them','friendship longing connection'],
 ['The House That Kept Moving','a young person changes homes repeatedly and develops a small routine that makes each new room familiar','belonging resilience change'],
 ['Fugue for a Bicycle','riders repeat the same turn along different routes, timing their intersections without stopping','music travel rhythm'],
 ['The Checkered Flag','teams treat an unexpected redirection of the race as permission to cooperate rather than compete','sport teamwork ambition'],
 ['Letters from Tomorrow','a group finds messages predicting mistakes they are about to make and debates whether to follow the advice','time mystery choice'],
 ['The Floor Is a Map','a family’s floor plan becomes a record of the ways they avoid and eventually reconnect with one another','family connection memory'],
 ['Someone Left the Gate Open','animals accustomed to a precise daily route investigate the open gate before deciding how far to wander','nature freedom curiosity'],
 ['Ceremony for a Fallen Trophy','former rivals return to honor a prize that broke and compare what the competition meant to them','memory rivalry sports'],
 ['The Color That Got Away','an artist follows a misplaced wash of pigment as it crosses surfaces and alters everything it touches','creativity wonder change'],
 ['Before the First Snowfall','neighbors try to finish the last outdoor chore of the year while the first flakes subtly disrupt their plan','season teamwork patience'],
 ['The Cracked Record','a record repeats one fragment until listeners add a response that carries them past the loop','music repetition creativity'],
 ['The First Person to Sit','everyone remains standing out of politeness until one person gives the whole room permission to settle','humor courage community'],
 ['Two Keys for One Lock','two people holding different clues solve a lock neither could open alone','mystery teamwork trust'],
 ['A Puddle of Stars','a child traces reflected stars across puddles before traffic breaks the pattern and leaves a new route','nature wonder discovery'],
 ['The Final Move Is Yours','a choreographer hands over the ending and watches the cast settle on a surprising final image','creativity leadership teamwork'],
 ['The Town That Whispered','a town loses its loudspeaker and residents pass an important message along with tiny gestures','community rhythm suspense'],
 ['The Tailor’s Measuring Tape','customers comparing lengths realize the tailor has been measuring what they need to move freely','identity freedom curiosity'],
 ['The River Under the Street','a cyclist follows storm drains to uncover a hidden waterway beneath a familiar route','nature discovery travel'],
 ['Last Stop for the Ice Cream Truck','children have seconds to settle a disagreement over how to spend their pooled savings','playful generosity tension'],
 ['Three Boats, One Lantern','three crews navigating in fog share the only visible light without losing their separate routes','nature teamwork trust'],
 ['A Seat at the Rehearsal','someone invited only to watch becomes the person who spots the missing transition','belonging teamwork surprise'],
 ['A Staircase with Missing Steps','work crews build alternatives instead of forcing everyone to climb the same broken staircase','accessibility resilience creativity'],
 ['The Orchestra Tunes Up','individual tuning phrases begin aligning before anyone realizes the performance has started','music teamwork discovery'],
 ['The Builder Who Hated Blueprints','a builder who works by instinct learns to leave directions so someone else can finish their project','leadership trust creativity'],
 ['The Empty Birdcage','a household argues about where a vanished bird went, then finds the trail of treats it left behind','mystery nature humor'],
 ['A Train of Paper Boats','children send tiny boats through separate gutters until two streams combine into a single current','nature teamwork curiosity'],
 ['The Game with No Score','players continue a game after the scoreboard breaks and redefine what makes it worth playing','sport joy identity'],
 ['The Archivist of Sounds','an archivist maps a neighborhood by its sounds and notices a beloved signal has disappeared','music memory community'],
 ['The Night Before the Move','a family packs the last boxes and takes turns reenacting moments in the rooms they leave behind','family memory change'],
];
const conceptArcs=[
 ['Open in stillness; finish with a deliberate step into the light.','sparse opening with a gradual build','dramatic hope'],
 ['Open with one repeated gesture; finish with its meaning reversed.','a clear pulse with room for a sharp change','playful surprise'],
 ['Open in motion; finish by suspending the final impulse.','an urgent rhythm that drops to a quiet ending','intense suspense'],
 ['Open facing away; finish by meeting the audience directly.','restrained layers that bloom into an open texture','emotional strength'],
 ['Open with a sudden accent; finish by returning to the same position at half speed.','strong accents with a spacious breakdown','powerful dramatic'],
 ['Open with a small reach; finish with that reach filling the stage.','warm tones with an expanding dynamic range','uplifting hope'],
 ['Open with a deliberate stumble; finish by turning it into the signature phrase.','syncopated accents with a buoyant pocket','playful energetic'],
 ['Open with movement close to the body; end on an unfinished gesture.','a restrained pulse with an unresolved ending','mysterious suspense'],
];
const conceptMovement=[
 'Trade grounded weight shifts for sudden reaches',
 'Build a phrase from rebounds and clean pauses',
 'Repeat a gesture through three different levels',
 'Let a turn interrupt the phrase, then restart from a new facing',
 'Alternate sustained balance with quick changes of direction',
 'Layer footwork under a steady upper-body motif',
 'Use angular shapes that gradually soften',
 'Expand small hand gestures into full-body pathways',
 'Give each traveling phrase a clear stop and restart',
 'Build a call and response between two contrasting phrases',
];
const conceptPalettes=[
 'Copper and navy','Pearl and plum','Sage and charcoal','Ivory and rust',
 'Cobalt and silver','Amber and black','Mint and midnight blue','Crimson and sand',
 'Teal and cream','Ochre and violet','Rose and slate','Forest green and gold',
];
const conceptStaging=[
 ['Travel from a corner into center stage.','Split into diagonal lanes that converge at center.'],
 ['Trace a curved pathway with a pause at each end.','Pass movement around a circle in canon.'],
 ['Use a near point and a far point as recurring destinations.','Build two clusters that exchange positions.'],
 ['Let each change in facing expose a new side of the motif.','Shift from staggered rows to a shared facing in unison.'],
];

function generateConcepts({direction,mood,mode,size},recent,random=Math.random){
 const keywords=tokens(direction);
 const moodWords=tokens(mood);
 const pick=options=>options[Math.floor(random()*options.length)];
 const relevance=(words,query)=>[...tokens(words)].filter(word=>word.length>2&&query.has(word)).length;
 const premises=conceptPremises.map(premise=>({
  premise, score:random()*2+(mode==='Surprise Me'?0:relevance(premise.join(' '),keywords)),
 })).sort((a,b)=>b.score-a.score);
 const chooseArc=()=>mode==='Surprise Me'?pick(conceptArcs):
  conceptArcs.map(arc=>({arc,score:random()+relevance(arc[2],moodWords)})).sort((a,b)=>b.score-a.score)[0].arc;
 const concepts=[];
 const batchTitles=new Set();
 while(concepts.length<3){
  let next=premises.find(({premise:[title]})=>!recent.has(title)&&!batchTitles.has(title));
  if(!next){
   recent.clear();
   next=premises.find(({premise:[title]})=>!batchTitles.has(title));
  }
  const [title,story,tags]=next.premise;
  const [arc,music]=chooseArc();
  const movement=pick(conceptMovement);
  const palette=pick(conceptPalettes);
  const staging=pick(conceptStaging)[size==='Solo'?0:1];
  const description=story[0].toUpperCase()+story.slice(1)+'.';
  concepts.push([title,description,music,movement+'.',palette,arc,tags,staging]);
  recent.add(title);
  batchTitles.add(title);
 }
 return concepts;
}

// Music discovery uses editorial metadata only (never audio or lyrics).
const themeFamilies=[
 ['resilience','overcome','overcoming','survive','rebuild','recovery','persevere','rising','rise','comeback','healing','adversity'],
 ['courage','brave','bravery','fearless','bold','confidence','believe','empowerment','strength'],
 ['freedom','escape','release','liberty','liberation','breakaway','independent','independence','flying','fly'],
 ['friendship','friends','friend','teamwork','together','bond','unity','belonging','community','connection','support'],
 ['love','romance','heart','affection','devotion','tenderness','relationship'],
 ['memory','memories','nostalgia','remember','remembering','past','reflection','loss','grief','goodbye','farewell','longing'],
 ['mystery','mysterious','secret','secrets','unknown','shadow','shadows','darkness','suspense','haunted','eerie'],
 ['joy','joyful','happy','happiness','celebrate','celebration','party','fun','playful','laughter'],
 ['wonder','magic','magical','imagination','fantasy','dream','dreams','dreaming','whimsical','curiosity'],
 ['journey','adventure','travel','discovery','explore','exploration','change','transformation','growth','new beginnings'],
 ['identity','individuality','self','authenticity','acceptance','expression','unique','difference'],
 ['nature','ocean','sea','water','forest','earth','rain','storm','wind','flowers','birds','seasons'],
 ['time','clock','future','technology','mechanical','robot','space','stars','universe','cosmic'],
 ['hope','optimism','light','faith','inspiration','uplifting','renewal','possibility'],
 ['struggle','conflict','battle','tension','anger','fight','rebellion','chaos','power','powerful'],
 ['ambition','achievement','victory','success','determination','goal','dream','dreams','work']
];
const ignored=new Set(['the','and','with','for','about','from','into','that','this','where','when','through','their','your','song','dance','music','theme','story','routine','interpretation','open','a','an','of','to','in','on']);
function musicWords(value){return new Set([...tokens(String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,''))].filter(w=>!ignored.has(w)&&w.length>2))}
function themeEvidence(song,theme){
 const words=musicWords(theme), metadata=musicWords([song.tags,song.title].join(' '));
 const direct=[...metadata].filter(w=>words.has(w));
 const related=new Set();
 for(const family of themeFamilies){if(family.some(w=>words.has(w))){for(const word of family){if(metadata.has(word)&&!direct.includes(word))related.add(word)}}}
 return {direct,related:[...related]};
}
function eligibleMusic(song,filters){
 const genre=filters.genre;
 if(genre!=='Open'&&!String(song.genres).includes(genre))return false;
 if(filters.era&&filters.era!=='Any era'&&(song.era||'Unclassified')!==filters.era)return false;
 if(filters.vocals!=='Any'&&song.vocals!==filters.vocals)return false;
 if(/^(Mini|Junior)/.test(filters.age)&&song.vocals!=='Instrumental')return false;
 return true;
}
function catalogRelatedTerms(theme){const words=musicWords(theme);return [...new Set(themeFamilies.filter(f=>f.some(w=>words.has(w))).flat().filter(w=>!words.has(w)))]}
function musicRelevance(song,theme,filters){
 const match=themeEvidence(song,theme);
 return Math.min(24,match.direct.length*8)+Math.min(12,match.related.length*4)
 + (String(song.moods).includes(filters.mood)?5:0)
 + (filters.tempo!=='Any'&&song.energy===filters.tempo?5:0)
 + (['Large Group','Line','Production'].includes(filters.size)&&['Building','Fast'].includes(song.energy)?2:0);
}
function selectMusic(tracks,theme,filters,{category,used=new Set(),recent=[],count=5,random=Math.random}={}){
 const key=s=>s.recordingKey||String(s.id);
 const artists=new Map(),eras=new Map(),chosen=[];
 for(const song of tracks){if(used.has(key(song))){artists.set(song.artist,(artists.get(song.artist)||0)+1);eras.set(song.era,(eras.get(song.era)||0)+1)}}
 const pool=tracks.filter(s=>(!category||s.category===category)&&eligibleMusic(s,filters)&&!used.has(key(s))).map(s=>({song:s,base:musicRelevance(s,theme,filters),jitter:random()*2}));
 while(pool.length&&chosen.length<count){
  const ranked=pool.map((p,i)=>{const pos=recent.indexOf(key(p.song)),penalty=pos<0?0:pos<15?23:pos<45?15:8;
   return {i,score:p.base+p.jitter-penalty-(artists.get(p.song.artist)||0)*6-(filters.era==='Any era'||!filters.era?(eras.get(p.song.era)||0)*1.5:0)}});
  ranked.sort((a,b)=>b.score-a.score);
  const {song}=pool.splice(ranked[0].i,1)[0];chosen.push(song);used.add(key(song));
  artists.set(song.artist,(artists.get(song.artist)||0)+1);eras.set(song.era,(eras.get(song.era)||0)+1);
 }
 return chosen;
}
// Build a finite sequence of distinct catalog keyword searches from each theme.
function catalogQueries(theme,filters){
 const words=musicWords(theme),whole=String(theme||'').trim().slice(0,100);
 const styles={'Contemporary':['indie','cinematic','ambient'],'Lyrical':['acoustic','piano','ballad'],'Jazz':['jazz','soul','funk'],'Hip Hop':['hip hop','rap','beats'],'Ballet':['classical','orchestral','piano'],'Tap':['swing','jazz','big band'],'Musical Theater':['musical','broadway','soundtrack'],'Acro':['cinematic','electronic','orchestral'],'Open':['soundtrack','indie','soul']};
 const genreWords=styles[filters.genre]||styles.Open,related=[];
 for(const family of themeFamilies){if(family.some(w=>words.has(w)))related.push(...family.filter(w=>!words.has(w)&&!w.includes(' ')).slice(0,3))}
 const terms=[...new Set([...words,...related])].slice(0,10);
 const stem=words.size?whole:filters.mood||'inspiration';
 const suffix=filters.vocals==='Instrumental'||/^(Mini|Junior)/.test(filters.age)?' instrumental':'';
 const qs=[stem,...terms.slice(0,3).map((w,i)=>w+' '+genreWords[i%genreWords.length]),...terms,...genreWords.map(w=>stem+' '+w),...genreWords.map(w=>filters.mood+' '+w)];
 return [...new Set(qs.map(q=>(q+suffix).trim()).filter(Boolean))];
}
function catalogKey(title,artist){return [title,artist].map(v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'')).join('|')}
function catalogCandidates(results,filters,excluded=new Set()){
 const out=[],seen=new Set(excluded);
 for(const r of results||[]){
  if(r.kind!=='song'||typeof r.trackName!=='string'||typeof r.artistName!=='string'||r.trackExplicitness!=='notExplicit')continue;
  // No inferred vocal/age safety. Restricted research returns only explicitly labeled instrumental versions.
  if((filters.vocals==='Instrumental'||/^(Mini|Junior)/.test(filters.age))&&!/\binstrumental\b/i.test(r.trackName))continue;
  if(filters.vocals==='Vocals'&&/\binstrumental\b/i.test(r.trackName))continue;
  const release=String(r.releaseDate||'').slice(0,4),year=Number(release);
  const era=release&&year>0?(year<1930?'1920s and earlier':Math.floor(year/10)*10+'s'):'Unclassified';
  if(filters.era&&filters.era!=='Any era'&&era!==filters.era)continue;
  const key=catalogKey(r.trackName,r.artistName);
  if(seen.has(key))continue;seen.add(key);
  out.push({key,title:r.trackName.slice(0,300),artist:r.artistName.slice(0,300),genre:String(r.primaryGenreName||'Unclassified').slice(0,100),year:release||'Unknown'});
 }
 return out;
}
function formationPoints(n,shape){
 if(!Number.isInteger(n)||n<1||n>30||!shapes.includes(shape))throw new Error('Invalid formation');
 if(n===1)return [[50,50]];
 return Array.from({length:n},(_,i)=>{let t=i/(n-1);
 if(shape==='Circle'){let a=2*Math.PI*i/n-Math.PI/2;return [50+40*Math.cos(a),50+39*Math.sin(a)]}
 if(shape==='Diagonal')return [8+84*t,8+84*t];
 if(shape==='V shape'){let u=i-(n-1)/2;return [8+84*t,84-Math.abs(u)/((n-1)/2)*68]}
 let cols=shape==='Two lines'?Math.ceil(n/2):Math.ceil(Math.sqrt(n)),rows=Math.ceil(n/cols),c=i%cols,r=Math.floor(i/cols),inRow=Math.min(cols,n-r*cols);
 let spacing=Math.min(84/Math.max(1,cols-1),23),offset=shape==='Staggered rows'&&r%2&&inRow<cols?spacing/3:0;
 return [50+(c-(inRow-1)/2)*spacing+offset,rows===1?50:12+76*r/(rows-1)]})
}
function dancerLabels(n,labels=[]){return Array.from({length:n},(_,i)=>typeof labels[i]==='string'&&labels[i].trim()?labels[i].trim().slice(0,40):String(i+1))}
function formationData(data){
 const {n,shape}=data,initial=formationPoints(n,shape);
 if(data.labels!==undefined&&(!Array.isArray(data.labels)||data.labels.length!==n||data.labels.some(v=>typeof v!=='string'||v.length>40)))throw new Error('Invalid dancer labels');
 const labels=dancerLabels(n,data.labels),frames=data.frames===undefined?[{t:0,points:initial}]:data.frames;
 if(!Array.isArray(frames)||!frames.length||frames.length>100||frames[0]?.t!==0||frames.some((f,i)=>!f||!Number.isFinite(f.t)||f.t<0||f.t>86400||(i>0&&f.t<=frames[i-1].t)||!Array.isArray(f.points)||f.points.length!==n||f.points.some(p=>!Array.isArray(p)||p.length!==2||p.some(v=>!Number.isFinite(v)||v<0||v>100))))throw new Error('Invalid formation timeline');
 if(data.audio!==undefined&&(!data.audio||typeof data.audio.id!=='string'||data.audio.id.length>120||typeof data.audio.name!=='string'||data.audio.name.length>255))throw new Error('Invalid music reference');
 return {n,shape,labels,frames:frames.map(f=>({t:f.t,points:f.points.map(p=>p.slice())})),...(data.audio?{audio:{id:data.audio.id,name:data.audio.name}}:{})};
}
function interpolateFrames(frames,t){
 const first=frames[0],last=frames[frames.length-1];
 if(t<=first.t)return first.points.map(p=>p.slice());
 if(t>=last.t)return last.points.map(p=>p.slice());
 const i=frames.findIndex(f=>f.t>=t),a=frames[i-1],b=frames[i],u=(t-a.t)/(b.t-a.t);
 return a.points.map((p,j)=>p.map((v,k)=>v+(b.points[j][k]-v)*u));
}
function setFrame(frames,t,points){
 t=Math.round(Math.max(0,t)*100)/100;
 const next=frames.filter(f=>f.t!==t).concat({t,points:points.map(p=>p.map(v=>Math.round(Math.max(0,Math.min(100,v))*100)/100))}).sort((a,b)=>a.t-b.t);
 if(next.length>100)throw new Error('Maximum 100 formation cues. Delete a cue before adding another.');
 return next;
}
function validItem(i){
 if(!i||typeof i!=='object'||typeof i.id!=='string'||!i.id||i.id.length>120||!types.includes(i.type)||typeof i.title!=='string'||!i.title.trim()||i.title.length>500||typeof i.body!=='string'||i.body.length>50000)return false;
 if(i.type==='Formation Generator'){try{const f=JSON.parse(i.body);formationData(f)}catch{return false}}
 return true;
}
function cleanItem(i){return {id:i.id,type:i.type,title:i.title.trim(),body:i.body,date:Number.isFinite(Date.parse(i.date))?i.date:new Date(0).toISOString(),favorite:i.favorite===true}}
function parseVault(raw){let items=JSON.parse(raw);if(!Array.isArray(items)||items.length>2000||items.some(i=>!validItem(i)))throw new Error('Invalid IMAGIN8 Vault backup');return items.map(cleanItem)}
function signature(i){return [i.type,i.title,i.body].join('\u0000')}
function mergeVault(existing,incoming){const result=existing.map(cleanItem),ids=new Set(result.map(i=>i.id)),keys=new Set(result.map(signature));let added=0;for(const item of incoming){if(keys.has(signature(item)))continue;const copy=cleanItem(item);if(ids.has(copy.id)){let n=1;const root=copy.id.slice(0,100);while(ids.has(root+'-import-'+n))n++;copy.id=root+'-import-'+n}ids.add(copy.id);keys.add(signature(copy));result.push(copy);added++}return {items:result,added}}
function selectVault(items,{type='All',query='',sort='Newest',favorites=false}={}){const q=query.trim().toLowerCase();let out=items.filter(i=>(type==='All'||i.type===type)&&(!favorites||i.favorite)&&(!q||(i.title+' '+i.body+' '+i.type).toLowerCase().includes(q)));return out.sort(sort==='Alphabetical'?(a,b)=>a.title.localeCompare(b.title):sort==='Oldest'?(a,b)=>Date.parse(a.date)-Date.parse(b.date):(a,b)=>Date.parse(b.date)-Date.parse(a.date))}
return {types,shapes,chooseConcepts,generateConcepts,themeEvidence,eligibleMusic,musicRelevance,selectMusic,catalogRelatedTerms,catalogQueries,catalogKey,catalogCandidates,formationPoints,dancerLabels,formationData,interpolateFrames,setFrame,validItem,parseVault,mergeVault,selectVault}
});

