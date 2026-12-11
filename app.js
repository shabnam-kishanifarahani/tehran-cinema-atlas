(function(){
  const D=window.SITE_DATA;
  const themes=[
    {id:'poster',name:'Iranian Poster',fa:'پوستر سینمای ایران',note:'Painted drama, torn paper and cinema marquees.'},
    {id:'carpet',name:'Persian Carpet',fa:'فرش ایرانی',note:'A woven gallery with medallion-shaped frames.'},
    {id:'tehran',name:'Tehran Architecture',fa:'معماری تهران',note:'Qajar arches meet the contemporary city.'},
    {id:'negative',name:'Negative & Polaroid',fa:'نگاتیو و پولاروید',note:'A tactile darkroom and contact-sheet archive.'},
    {id:'press',name:'Press Archive',fa:'روزنامه و مجله',note:'The city arranged as a cultural newspaper.'},
    {id:'theatre',name:'Theatre & Tilework',fa:'تئاتر و کاشی‌کاری',note:'Red velvet, gold leaf and Persian tilework.'}
  ];
  const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const img=p=>p?'assets/'+p.replace(/^assets\//,''):'assets/theme/'+document.documentElement.dataset.theme+'-panel.png';
  const filmFor=l=>D.films.find(f=>f.id===l.related_film||f.aliases?.includes(l.related_film));
  const filmGalleries={
    film_banoo_1991:[['images/locations/banoo/gallery/courtyard-snow.jpg','Snowy garden path'],['images/locations/banoo/gallery/interior-table.jpg','The mansion interior'],['images/locations/banoo/gallery/carpet-reading.jpg','Banoo in the carpeted room']],
    film_tehran_roozegare_no:[['images/locations/tehran_roozegare_no/toopkhaneh_square_film_still.jpg','Toopkhaneh Square'],['images/locations/tehran_roozegare_no/gallery/lalehzar-street.jpg','Old Lalehzar'],['images/locations/tehran-roozegare-no/grand-hotel-lalehzar-film.jpg','Grand Hotel']],
    film_shabhaye_roshan:[['images/locations/shabhaye-roshan/gallery/night-walk.jpg','A night walk through Tehran'],['images/locations/shabhaye-roshan/gallery/bookshop.jpg','The literary city'],['images/locations/shabhaye-roshan/gallery/winter-walk.jpg','Two figures in winter']],
    film_shatranj_baad:[['images/locations/shatranj-baad/gallery/main-staircase.jpg','The central staircase'],['images/locations/shatranj-baad/gallery/red-curtain-room.jpg','The veiled salon'],['images/locations/shatranj-baad/gallery/salon.jpg','Domestic power staged in space']],
    film_closeup:[['images/locations/closeup/azgol-gendarmerie-filmstill.jpg','The gendarmerie entrance'],['images/locations/closeup/gallery/house-gate.jpg','The residential gate']],
    film_kamalolmolk:[['images/locations/kamalolmolk/gallery/royal-audience.jpg','Royal audience'],['images/locations/kamalolmolk/gallery/tiled-entrance.jpg','Tiled palace entrance'],['images/locations/kamalolmolk/gallery/palace-courtyard.jpg','Golestan courtyard']],
    film_nasereddin_shah_actor_cinema:[['images/locations/nasereddin-shah/gallery/mirror-hall-run.jpg','Movement through the Mirror Hall'],['images/locations/nasereddin-shah/gallery/tiled-tomb.jpg','Khalvat-e Karimkhani'],['images/locations/nasereddin-shah/mirror-hall-still-01.jpg','Cinema enters the palace']],
    film_leila_1997:[['images/locations/leila/gallery/brick-passage.jpg','Brick passage'],['images/locations/leila/gallery/garden-house.jpg','Garden-house terrace'],['images/locations/leila/gallery/staircase.jpg','Domestic staircase']]
  };
  let currentStory='route',currentLocation=null,audience=1,detailLevel=1,immersiveTheme=null,immersiveDialogue=null,immersiveAudioActive=false;
  function stopImmersiveAudio(){
    [immersiveTheme,immersiveDialogue].forEach(audio=>{if(audio){audio.pause();audio.currentTime=0}});
    immersiveAudioActive=false;
  }
  function immersiveStage(f){
    const audio=f?.immersive_audio;if(!audio)return '';
    return `<section class="immersive-stage" id="daeejanStage" aria-labelledby="daeejanStageTitle"><div class="immersive-copy"><p class="eyebrow">A HOUSE REMEMBERS</p><h3 id="daeejanStageTitle">Enter the Ettehadieh house</h3><p class="immersive-lede">Let the journey begin with a voice from the family garden.</p><blockquote dir="rtl">«${esc(audio.line_fa)}»</blockquote><p class="dialogue-translation">“${esc(audio.line_en)}”</p><p class="dialogue-credit">— ${esc(audio.speaker_en)}</p><div class="immersive-controls"><button class="sound-button" id="daeejanSoundButton" type="button"><span aria-hidden="true">▶</span> Enter with sound</button><button class="sound-mute" id="daeejanMuteButton" type="button" hidden>Mute</button></div><div class="sound-progress" aria-hidden="true"><span id="daeejanSoundProgress"></span></div><small>${esc(audio.credit)} The soundtrack and dialogue start only after your click.</small></div></section>`;
  }
  function themeCard(t){return `<button type="button" class="theme-tile" data-set-theme="${t.id}"><img src="assets/theme/${t.id}-panel.png" alt="${esc(t.name)} exhibition artwork"><span><b>${esc(t.name)}</b><em dir="rtl">${esc(t.fa)}</em><small>${esc(t.note)}</small></span></button>`}
  function setTheme(id){const t=themes.find(x=>x.id===id)||themes[0];document.documentElement.dataset.theme=t.id;try{localStorage.setItem('tca-static-theme',t.id)}catch(e){}$('#featureImage').src=`assets/theme/${t.id}-panel.png`;$('#featureTitle').textContent=t.name;$('#featureNote').textContent=t.note;$$('[data-set-theme]').forEach(x=>x.classList.toggle('selected',x.dataset.setTheme===id));}
  $('#themeTiles').innerHTML=themes.map(themeCard).join('');$('#themeChoices').innerHTML=themes.map(themeCard).join('');
  $$('[data-set-theme]').forEach(x=>x.addEventListener('click',()=>{setTheme(x.dataset.setTheme);if(x.closest('dialog'))$('#themeDialog').close()}));
  $('#themeKey').onclick=()=>$('#themeDialog').showModal();$$('dialog .close').forEach(x=>x.onclick=()=>x.closest('dialog').close());
  $('#detailDialog').addEventListener('close',stopImmersiveAudio);

  function locationCard(l,i){const f=filmFor(l);return `<article class="location-card reveal" data-search="${esc((l.location_name_en+' '+l.location_name_fa+' '+(f?.title_en||'')).toLowerCase())}"><button type="button" data-location="${l.id}"><figure><img src="${img(l.film_still_image)}" alt="${esc(l.location_name_en)} film frame" onerror="this.src='assets/theme/${document.documentElement.dataset.theme}-panel.png';this.classList.add('placeholder')"><figcaption>FRAME ${String(i+1).padStart(2,'0')}</figcaption></figure><div><p>${esc(f?.title_en||'Iranian cinema')} · ${f?.year||''}</p><h3>${esc(l.location_name_en)}</h3><b dir="rtl">${esc(l.location_name_fa)}</b><span>${esc(l.neighborhood_or_area||l.city)} →</span></div></button></article>`}
  $('#locationGrid').innerHTML=D.locations.map(locationCard).join('');
  $('#filmRow').innerHTML=D.films.map((f,i)=>`<article class="film-card"><img src="${img(f.poster_image)}" alt="${esc(f.title_en)} poster" onerror="this.src='assets/theme/${document.documentElement.dataset.theme}-panel.png'"><span>0${i+1}</span><div><small>${f.year} · ${esc(f.director)}</small><h3>${esc(f.title_en)}</h3><b dir="rtl">${esc(f.title_fa)}</b><p>${esc(f.short_description)}</p></div></article>`).join('');
  $('#search').oninput=e=>{$$('.location-card').forEach(c=>c.hidden=!c.dataset.search.includes(e.target.value.toLowerCase()))};
  function contextStrings(l){return Object.values(l.geographical_context||{}).filter(x=>typeof x==='string')}
  function adaptiveText(l,a,d){
    const facts=l.facts_trivia||[],evidence=l.evidence||[],context=contextStrings(l);
    const angle={route:'In the one-day itinerary, this stop connects the previous part of Tehran with the next district.',timeline:`In the historical timeline, this location is read through ${filmFor(l)?.year||'its production period'} and its image of Tehran.`,lens:`In the thematic narrative, this ${l.place_type.toLowerCase()} shows how architecture carries social meaning.`}[currentStory];
    const opening=[`This is a real place in Tehran that appears in a film. ${l.scene_description}`,`${angle} ${l.scene_description}`,`Read as a cinematic and urban document, ${angle} ${l.scene_description}`][a];
    const middle=a===0?facts.map(x=>x.replace(/\barchitectural\b/gi,'building').replace(/\burban\b/gi,'city')):a===1?facts:[...facts,...evidence.map(x=>'Evidence: '+x)];
    const long=a===2?[...context,...middle,`Identification status: ${l.match_level||'under review'}. ${l.identification_reason||''}`]:[...middle,...context];
    if(d===0)return opening;
    if(d===1)return [opening,...middle.slice(0,a===2?4:3)].join(' ');
    return [opening,...long].join(' ');
  }
  function renderAdaptive(){
    const l=currentLocation;if(!l)return;
    $('#adaptiveText').textContent=adaptiveText(l,audience,detailLevel);
    $$('.audience-controls button').forEach((b,i)=>b.classList.toggle('active',i===audience));
    $$('.length-controls button').forEach((b,i)=>b.classList.toggle('active',i===detailLevel));
    $('#readingStatus').textContent=`${['Young / introductory','General adult / average','Scholar / advanced'][audience]} · ${['Brief','Medium','Long'][detailLevel]}`;
  }
  function openLocation(id){
    stopImmersiveAudio();
    const l=D.locations.find(x=>x.id===id),f=filmFor(l),order=orders[currentStory],at=order.indexOf(l),prev=order[(at-1+order.length)%order.length],next=order[(at+1)%order.length];currentLocation=l;
    const audioStage=immersiveStage(f);
    $('#detailContent').innerHTML=`<header class="record-header"><p class="eyebrow">${esc(f?.title_en)} · ${f?.year||''} · ${esc(storyCopy[currentStory].label)}</p><h2>${esc(l.location_name_en)}</h2><b dir="rtl">${esc(l.location_name_fa)}</b><span class="record-count">${String(at+1).padStart(2,'0')} / ${String(order.length).padStart(2,'0')}</span></header>${audioStage}<section class="compare-pair" aria-label="Then and now images"><figure class="image-card"><div class="image-frame"><img src="${img(l.film_still_image)}" alt="${esc(l.location_name_en)} as shown in the film"></div><figcaption><span>THEN · FILM</span><b>Original screen frame</b><small>Historical or cinematic view</small></figcaption></figure><figure class="image-card"><div class="image-frame"><img src="${img(l.current_location_image)}" alt="${esc(l.location_name_en)} today"></div><figcaption><span>NOW · TEHRAN</span><b>Present-day location</b><small>Current field photograph</small></figcaption></figure></section><div class="reading-console"><div><span>AUDIENCE / COMPETENCE</span><div class="audience-controls"><button type="button">Young</button><button type="button">General</button><button type="button">Scholar</button></div></div><div><span>LEVEL OF DETAIL</span><div class="length-controls"><button type="button">Brief</button><button type="button">Medium</button><button type="button">Long</button></div></div><strong id="readingStatus"></strong></div><div class="detail-text"><section><p class="eyebrow">THE SCENE AND CITY</p><p id="adaptiveText"></p><div class="mode-panels"><details><summary>Do you want to play?</summary><div><h3>Frame finder</h3><p>At the location, identify one architectural anchor visible in both images. Match the camera height and direction, then make your own present-day photograph.</p></div></details><details><summary>Additional details and references</summary><div><h3>Evidence</h3><ol>${(l.evidence||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ol><h3>Sources</h3><ul>${(l.sources||[]).map(x=>`<li><a href="${esc(x)}" target="_blank" rel="noreferrer">${esc(x)}</a></li>`).join('')}</ul></div></details></div></section><aside class="metadata"><h3>Metadata</h3><dl><dt>Type</dt><dd>${esc(l.place_type)}</dd><dt>Area</dt><dd>${esc(l.neighborhood_or_area)}</dd><dt>Address</dt><dd>${esc(l.current_address_or_area)}</dd><dt>Access</dt><dd>${esc(l.visitor_access)}</dd><dt>Location reality</dt><dd>${esc(l.location_reality)}</dd><dt>Identification</dt><dd>${esc(l.match_level)}</dd><dt>Coordinates</dt><dd>${l.coordinates.latitude}, ${l.coordinates.longitude}</dd><dt>Camera orientation</dt><dd>Requires field verification</dd></dl><a href="${esc(l.map_link)}" target="_blank" rel="noreferrer">OPEN DIRECTIONS ↗</a></aside></div><nav class="record-nav"><button type="button" data-prev="${prev.id}">← <span><small>Previous in ${esc(storyCopy[currentStory].label)}</small>${esc(prev.location_name_en)}</span></button><button type="button" data-next="${next.id}"><span><small>Next in ${esc(storyCopy[currentStory].label)}</small>${esc(next.location_name_en)}</span> →</button></nav>`;
    const stage=$('#daeejanStage');
    if(stage){
      const audio=f.immersive_audio,playButton=$('#daeejanSoundButton'),muteButton=$('#daeejanMuteButton'),progress=$('#daeejanSoundProgress');
      playButton.onclick=async()=>{
        if(!immersiveTheme){
          immersiveTheme=new Audio(`assets/${audio.theme_audio}`);immersiveDialogue=new Audio(`assets/${audio.dialogue_audio}`);
          immersiveTheme.volume=.22;immersiveDialogue.volume=.95;
          immersiveTheme.addEventListener('timeupdate',()=>{if(progress&&immersiveTheme.duration)progress.style.width=`${immersiveTheme.currentTime/immersiveTheme.duration*100}%`});
          immersiveTheme.addEventListener('ended',()=>{immersiveAudioActive=false;stage.classList.remove('playing');playButton.innerHTML='<span aria-hidden="true">↻</span> Replay the scene'});
        }
        if(immersiveAudioActive){immersiveTheme.pause();immersiveDialogue.pause();immersiveAudioActive=false;stage.classList.remove('playing');playButton.innerHTML='<span aria-hidden="true">▶</span> Continue the scene';return}
        if(immersiveTheme.ended||immersiveDialogue.ended){immersiveTheme.currentTime=0;immersiveDialogue.currentTime=0}
        immersiveAudioActive=true;stage.classList.add('playing');playButton.innerHTML='<span aria-hidden="true">Ⅱ</span> Pause the scene';muteButton.hidden=false;
        try{await Promise.all([immersiveTheme.play(),immersiveDialogue.play()])}catch(e){immersiveAudioActive=false;playButton.innerHTML='<span aria-hidden="true">▶</span> Try sound again'}
      };
      muteButton.onclick=()=>{const muted=immersiveTheme.muted;immersiveTheme.muted=!muted;immersiveDialogue.muted=!muted;muteButton.textContent=muted?'Mute':'Unmute'};
    }
    const gallery=filmGalleries[l.related_film]||filmGalleries[f?.id]||[];
    if(gallery.length)$('#detailContent .reading-console').insertAdjacentHTML('beforebegin',`<section class="frame-gallery" aria-label="Film frame gallery"><header><p class="eyebrow">VISUAL EVIDENCE</p><h3>Frames from ${esc(f?.title_en)}</h3></header><div>${gallery.map(([src,caption],i)=>`<figure><img src="${img(src)}" alt="${esc(caption)}"><figcaption>${String(i+1).padStart(2,'0')} · ${esc(caption)}</figcaption></figure>`).join('')}</div></section>`);
    $$('.audience-controls button').forEach((b,i)=>b.onclick=()=>{audience=i;renderAdaptive()});$$('.length-controls button').forEach((b,i)=>b.onclick=()=>{detailLevel=i;renderAdaptive()});
    $('#detailContent [data-prev]').onclick=e=>openLocation(e.currentTarget.dataset.prev);$('#detailContent [data-next]').onclick=e=>openLocation(e.currentTarget.dataset.next);renderAdaptive();if(!$('#detailDialog').open)$('#detailDialog').showModal();
  }
  $$('[data-location]').forEach(x=>x.onclick=()=>openLocation(x.dataset.location));
  const orders={route:[...D.locations].sort((a,b)=>b.coordinates.latitude-a.coordinates.latitude),timeline:[...D.locations].sort((a,b)=>(filmFor(a)?.year||0)-(filmFor(b)?.year||0)),lens:[...D.locations].sort((a,b)=>a.place_type.localeCompare(b.place_type))};
  const storyCopy={route:{label:'One-day route',intro:'A plausible single-day journey from the northern garden mansions to the historic and civic centre.',chapter:'Chapter 1 — From private memory to public city',transition:'Begin among northern garden houses, then descend toward Tehran’s cultural and political centre.'},timeline:{label:'Historical timeline',intro:'The required historical narrative orders the locations by the release year of their anchor films.',chapter:'Chapter 1 — Tehran across screen time',transition:'Move from historical and period visions of the capital toward contemporary student life and urban tension.'},lens:{label:'City lenses',intro:'A thematic narrative groups locations by architectural and social function.',chapter:'Chapter 1 — Architecture performs meaning',transition:'Compare palaces, private houses, cultural buildings and civic spaces as active storytelling devices.'}};
  function route(key){currentStory=key;const c=storyCopy[key];$('#storyIntro').textContent=c.intro;$('#chapterTitle').textContent=c.chapter;$('#chapterText').textContent=c.transition;$('#routeStrip').innerHTML=orders[key].map((l,i)=>`<button type="button" data-location="${l.id}"><span>${String(i+1).padStart(2,'0')}</span><img src="${img(l.current_location_image)}" alt=""><b>${esc(l.location_name_en)}</b></button>`).join('');$$('#routeStrip [data-location]').forEach(x=>x.onclick=()=>openLocation(x.dataset.location))}
  $$('.story-buttons button').forEach(x=>x.onclick=()=>{$$('.story-buttons button').forEach(b=>b.classList.remove('active'));x.classList.add('active');route(x.dataset.story)});route('route');
  function renderMap(){
    const ps=D.locations,minLat=Math.min(...ps.map(x=>x.coordinates.latitude)),maxLat=Math.max(...ps.map(x=>x.coordinates.latitude)),minLng=Math.min(...ps.map(x=>x.coordinates.longitude)),maxLng=Math.max(...ps.map(x=>x.coordinates.longitude));
    const coordinateGroups=new Map();
    ps.forEach(l=>{const key=`${l.coordinates.latitude},${l.coordinates.longitude}`;coordinateGroups.set(key,[...(coordinateGroups.get(key)||[]),l])});
    $('#mapStage').insertAdjacentHTML('beforeend',ps.map((l,i)=>{
      const key=`${l.coordinates.latitude},${l.coordinates.longitude}`,group=coordinateGroups.get(key),duplicateIndex=group.indexOf(l),offset=group.length>1?(duplicateIndex-(group.length-1)/2)*2.4:0;
      const rawX=7+(l.coordinates.longitude-minLng)/(maxLng-minLng||1)*86,x=Math.max(4,Math.min(96,rawX+offset)),y=7+(1-(l.coordinates.latitude-minLat)/(maxLat-minLat||1))*86,f=filmFor(l),label=group.length>1?`${l.location_name_en} · ${f?.title_en||''}`:l.location_name_en;
      return `<button type="button" class="map-point" data-location="${l.id}" style="left:${x}%;top:${y}%" title="${esc(label)}" aria-label="Open ${esc(label)}"><span>${i+1}</span><b>${esc(label)}</b></button>`
    }).join(''));
    $$('#mapStage [data-location]').forEach(x=>x.onclick=()=>openLocation(x.dataset.location))
  }renderMap();
  const observer='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('visible')),{threshold:.08}):null;$$('.reveal').forEach(x=>observer?observer.observe(x):x.classList.add('visible'));
  let savedTheme='poster';try{savedTheme=localStorage.getItem('tca-static-theme')||'poster'}catch(e){}setTheme(savedTheme);
})();
