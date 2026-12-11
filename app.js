const navItems = [
  ["LOCAL", "/section/local/"], ["NATIONAL", "/section/national/"], ["WORLD", "/section/world/"],
  ["CULTURE", "/section/culture/"], ["OPINION", "/section/opinion/"], ["INTERVIEWS", "/section/interviews/"],
  ["MULTIMEDIA", "/multimedia/"], ["ISSUES", "/archive/"], ["ABOUT", "/history/"]
];
// Placeholder for the newest issue; shell() resolves it from the loaded data on every render.
const CURRENT_ISSUE = {currentIssue:true};
const navMenus = {
  LOCAL: [["Yale & New Haven", "/section/local/"], ["Campus politics", "/topic/campus-politics/"], ["New Haven", "/topic/new-haven/"]],
  NATIONAL: [["National desk", "/section/national/"], ["Elections", "/topic/elections/"], ["Congress", "/topic/congress/"], ["Policy and courts", "/topic/policy-and-courts/"]],
  WORLD: [["World desk", "/section/world/"], ["Africa", "/topic/africa/"], ["Asia", "/topic/asia/"], ["Europe", "/topic/europe/"], ["Middle East", "/topic/middle-east/"], ["Latin America", "/topic/latin-america/"], ["Australia & Oceania", "/topic/australia-oceania/"], ["Foreign affairs", "/topic/foreign-affairs/"]],
  CULTURE: [["Culture desk", "/section/culture/"], ["Campus life", "/topic/campus-life/"], ["Photojournalism", "/section/photojournalism/"]],
  OPINION: [["Opinion desk", "/section/opinion/"], ["Essays", "/topic/essays/"]],
  INTERVIEWS: [["All interviews", "/section/interviews/"], ["Conversations", "/topic/conversations/"], ["Profiles", "/topic/profiles/"]],
  MULTIMEDIA: [["Multimedia hub", "/multimedia/"], ["Photojournalism", "/section/photojournalism/"], ["Podcasts", "/section/podcasts/"], ["Print archive", "/archive/"]],
  ISSUES: [["Current issue", CURRENT_ISSUE], ["History & archive", "/archive/"], ["Yale digital archive", "https://elischolar.library.yale.edu/politic/"], ["Search issue articles", "/search/?type=issues"]],
  ABOUT: [["Our history", "/history/"], ["The team", "/team/"], ["Mastheads", "/masthead/"], ["Alumni", "/alumni/"], ["Past issues", "/archive/"], ["Past staff", "/authors/"]]
};
// A story belongs to a topic when one of these terms appears, as a whole word or phrase, in its
// title, tags, or categories (not in its text, which made "African Americans" count as Africa).
// Writers can steer a story into a topic by tagging it in WordPress.
const topicDefinitions = {
  "campus-politics": {title:"Campus Politics", description:"Reporting on student voices, campus debates, and the politics shaping life at Yale.", terms:["campus"], nav:"LOCAL"},
  "new-haven": {title:"New Haven", description:"Reporting on the people, institutions, and civic life of New Haven.", terms:["new haven"], nav:"LOCAL"},
  elections: {title:"Elections", description:"Coverage of campaigns, voting, and the choices shaping public life.", terms:["elections","election"], excludedSlugs:["israel-at-a-crossroads-whats-at-stake-in-the-october-27-elections"], nav:"NATIONAL"},
  congress: {title:"Congress", description:"Reporting and analysis on Congress, its debates, and the decisions before it.", terms:["congress"], nav:"NATIONAL"},
  "policy-and-courts": {title:"Policy & Courts", description:"Coverage of public policy, the courts, and the institutions that shape American life.", terms:["policy","courts"], nav:"NATIONAL"},
  africa: {title:"Africa", description:"Reporting and perspectives on politics, society, and change across Africa.", terms:["africa","african union","south africa","nigeria","kenya","ethiopia","sudan","congo","rwanda","ghana","somalia","uganda","tanzania","zimbabwe","sahel","mali","senegal","zambia","cameroon","morocco","algeria","tunisia","libya","eritrea","liberia","sierra leone","mozambique","angola","niger","burkina faso","namibia","botswana","madagascar","ivory coast","cote d'ivoire"], nav:"WORLD"},
  asia: {title:"Asia", description:"Reporting and perspectives on politics, society, and change across Asia.", terms:["asia","asia pacific","east asia","south asia","southeast asia","central asia","china","chinese","japan","korea","north korea","south korea","india","indian","pakistan","bangladesh","sri lanka","nepal","taiwan","hong kong","vietnam","thailand","philippines","indonesia","malaysia","singapore","myanmar","burma","cambodia","afghanistan","kazakhstan","uzbekistan","tibet","xinjiang","asean","tsinghua"], nav:"WORLD"},
  europe: {title:"Europe", description:"Reporting and perspectives on politics, society, and change across Europe.", terms:["europe","european union","eu","uk","britain","british","england","scotland","scottish","ireland","france","french","germany","german","italy","spain","portugal","netherlands","belgium","switzerland","austria","poland","hungary","czech","slovakia","romania","bulgaria","greece","sweden","norway","denmark","finland","iceland","ukraine","russia","russian","belarus","baltic","estonia","latvia","lithuania","serbia","croatia","bosnia","kosovo","albania","moldova","armenia","azerbaijan","brexit","nato","kremlin"], nav:"WORLD"},
  "middle-east": {title:"Middle East", description:"Reporting and perspectives on politics, society, and change across the Middle East.", terms:["middle east","israel","israeli","palestine","palestinian","gaza","west bank","iran","iranian","iraq","syria","lebanon","saudi arabia","saudi","yemen","houthi","houthis","persian gulf","qatar","uae","emirates","bahrain","kuwait","oman","turkey","egypt","hezbollah","hamas","kurds","kurdish","mecca"], nav:"WORLD"},
  "latin-america": {title:"Latin America", description:"Reporting and perspectives on politics, society, and change across Latin America and the Caribbean.", terms:["latin america","americas","south america","central america","caribbean","mexico","mexican","brazil","argentina","chile","colombia","venezuela","peru","bolivia","ecuador","uruguay","paraguay","cuba","haiti","guatemala","honduras","el salvador","nicaragua","costa rica","panama","dominican republic","puerto rico"], nav:"WORLD"},
  "australia-oceania": {title:"Australia & Oceania", description:"Reporting and perspectives on politics, society, and change across Australia, New Zealand, and the Pacific.", terms:["australia","australian","new zealand","oceania","pacific islands","fiji","samoa","tonga","papua new guinea","solomon islands","aukus"], nav:"WORLD"},
  "foreign-affairs": {title:"Foreign Affairs", description:"Reporting on diplomacy, conflict, and the forces shaping the world beyond our borders.", terms:["foreign policy","foreign affairs"], nav:"WORLD"},
  "campus-life": {title:"Campus Life", description:"Stories about campus communities, student life, and the ideas being debated at Yale.", terms:["campus life","campus"], nav:"CULTURE"},
  culture: {title:"Culture", description:"Essays and reporting on the cultural forces shaping how we live and see the world.", terms:["culture"], sections:["culture"], nav:"CULTURE"},
  essays: {title:"Essays", description:"Arguments, reflections, and ideas from The Politic’s opinion writers.", terms:["opinion"], sections:["opinion"], nav:"OPINION"},
  columns: {title:"Columns", description:"Recurring perspectives and commentary from Politic writers.", terms:["columns","column"], nav:"OPINION"},
  democracy: {title:"Democracy", description:"Reporting and ideas about democratic institutions, participation, and public trust.", terms:["democracy"], nav:"OPINION"},
  conversations: {title:"Conversations", description:"Interviews with the people shaping politics, culture, and public life.", terms:["interviews","conversation"], sections:["interviews"], nav:"INTERVIEWS"},
  profiles: {title:"Profiles", description:"Meet the people behind the ideas, movements, and decisions in the news.", terms:["profiles","profile"], sections:["interviews"], nav:"INTERVIEWS"}
};
function shell(content, active) {
  let links = navItems.map(function (item) {
    const children = navMenus[item[0]] || [];
    const menuId='nav-menu-'+item[0].toLowerCase();
    const submenu=children.length?'<button class="nav-toggle" data-nav-toggle aria-label="Open '+item[0].toLowerCase()+' menu" aria-controls="'+menuId+'" aria-expanded="false">⌄</button><div class="nav-dropdown nav-compact" data-nav-menu id="'+menuId+'" hidden>'+children.map(child=>'<a href="'+esc(child[1]===CURRENT_ISSUE?currentIssueHref():child[1])+'">'+child[0]+'<span aria-hidden="true">→</span></a>').join('')+'</div>':'';
    return '<div class="nav-item" data-nav-item data-nav-section="'+item[0].toLowerCase()+'" data-has-menu="'+Boolean(children.length)+'"><a class="nav-trigger '+(active===item[0]?'active':'')+'" data-nav-trigger href="'+item[1]+'">'+item[0]+'</a>'+submenu+'</div>';
  }).join("");
  return "<div class=\"site\"><a class=\"skip-link\" href=\"#main-content\" data-skip>Skip to content</a><header class=\"site-header\"><div class=\"utility shell\"><div class=\"utility-left\"><button class=\"mobile-menu\" data-menu aria-controls=\"site-nav-links\">MENU</button><span class=\"utility-tagline\">YALE’S POLITICAL JOURNAL <b>•</b> SINCE 1947</span></div><div class=\"utility-actions\"><button class=\"text-button\" data-search>⌕ &nbsp;SEARCH</button><button class=\"join-button\" data-join>INTERESTED IN JOINING?</button></div></div><div class=\"masthead shell\"><a class=\"wordmark wordmark-logo\" href=\"/\"><img src=\"/assets/the-politic-logo-white.png\" alt=\"The Politic\" width=\"396\" height=\"288\"></a></div><nav class=\"primary-nav shell\" aria-label=\"Sections\"><div class=\"nav-links\" id=\"site-nav-links\">" + links + "</div></nav></header><main id=\"main-content\" tabindex=\"-1\">" + content + "</main><footer class=\"site-footer\"><div class=\"shell footer-main\"><div><a class=\"footer-mark\" href=\"/\">The Politic</a><p>Yale's political journal since 1947.</p></div><div><h4>EXPLORE</h4><a href=\"/section/local/\">Local</a><a href=\"/section/national/\">National</a><a href=\"/section/world/\">World</a><a href=\"/archive/\">Archive</a></div><div><h4>CONNECT</h4><a href=\"/history/\">Our history</a><a href=\"/team/\">The team</a><a href=\"/competition/\">High school competition</a><a href=\"/join/\">Interested in joining?</a><a href=\"/pages/\">All pages &amp; projects</a><a href=\"/alumni/\">Alumni directory</a><a href=\"/authors/\">Past staff</a><a href=\"/page/contact/\">Contact</a></div></div><div class=\"shell footer-bottom\"><span>© " + new Date().getFullYear() + " The Politic</span><span>Truth. Analysis. Yale.</span></div></footer></div>";
}

const app=document.querySelector('#app');
const modalRoot=document.querySelector('#modal-root');
let state={posts:[],pages:[],authors:{},articles:{},media:{}}, manifest={}, issueCatalog=[], issueCovers={}, route={}, routeVersion=0, pdfCleanup=()=>{}, commentsCleanup=()=>{}, modalReturn=null;
const chunkPromises=new Map();
const searchShards={}, searchPromises=new Map();
// Must match tokens() in scripts/build-search-shards.mjs.
const searchTokens=text=>String(text||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/['’]/g,'').match(/[a-z0-9]+/g)||[];
const searchShardKey=token=>/[a-z]/.test(token[0])?token[0]:'0';
function loadSearchShards(query) {
  const keys=[...new Set(searchTokens(query).filter(t=>t.length>=2).map(searchShardKey))].filter(key=>!searchShards[key]);
  return Promise.all(keys.map(key=>{
    if(!searchPromises.has(key))searchPromises.set(key,fetchJson('/data/search-index/'+key+'.json').then(data=>{searchShards[key]=data;}).catch(error=>{searchPromises.delete(key);throw error;}));
    return searchPromises.get(key);
  }));
}
// Post ids whose article text contains a word starting with every token of `word`, or null if the text can't decide.
function bodyMatches(word) {
  const tokens=searchTokens(word).filter(t=>t.length>=2);
  if(!tokens.length)return null;
  let result=null;
  for(const token of tokens){
    const shard=searchShards[searchShardKey(token)];if(!shard)return null;
    const ids=new Set();
    for(const term in shard){
      if(!term.startsWith(token))continue;
      let id=0;for(const delta of shard[term].split(','))ids.add(id+=parseInt(delta,36));
    }
    result=result?new Set([...result].filter(id=>ids.has(id))):ids;
  }
  return result;
}
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const strip=v=>{ const t=document.createElement('template');t.innerHTML=String(v||'');const fragment=t.content;fragment.querySelectorAll('script,style').forEach(n=>n.remove());return [...fragment.childNodes].map(n=>n.textContent||'').join(' ').replace(/\s+/g,' ').trim(); };
const date=(v,long=false)=>{const d=new Date(v);return Number.isNaN(d.getTime())?'':new Intl.DateTimeFormat('en-US',{month:long?'long':'short',day:'numeric',year:'numeric'}).format(d);};
const mainSlugs=['local','national','world','culture','opinion','interviews','podcasts','documentary','photojournalism','photo-essay'];
const category=p=>p?.categories?.find(c=>mainSlugs.includes(c.slug))?.name||p?.categories?.find(c=>c.slug!=='homepage-featured'&&!/issue/.test(c.slug))?.name||'The Politic';
// On a section's own page, stories filed under several sections show that section's name.
let preferredSection='';
const label=p=>{const section=p?.categories?.find(c=>c.slug===preferredSection&&mainSlugs.includes(c.slug))?.name||p?.categories?.find(c=>mainSlugs.includes(c.slug))?.name;const text=(section||(p?.categories?.some(c=>c.slug==='homepage-featured')?'FEATURED':category(p))).toUpperCase();return /^THE POLITIC(?: BLOG)?$/.test(text)?'':text;};
const eyebrow=p=>{const text=label(p);return text?'<div class="eyebrow">'+esc(text)+'</div>':'';};
const href=p=>'/article/'+encodeURIComponent(p.slug)+'/';
const authorHref=p=>p?.author?.slug?'/author/'+encodeURIComponent(p.author.slug)+'/':'/authors/';
const byline=p=>'BY <a href="'+authorHref(p)+'">'+esc(p.author?.name||'The Politic')+'</a><span> · </span><time datetime="'+esc(p.date)+'">'+date(p.date)+'</time>';
const deck=p=>{let text=p?.excerpt||'';text=text.replace(/^[^.!?]{2,90}\s\/\s(?:The New York Times|Associated Press|Reuters|AP|Getty Images|Bloomberg|AFP)(?:\s|,|$)\s*/i,'').replace(/^(?:Photo(?:graph)?(?:y)?\s+by|Image\s+by|Photo\s+credit:)\s*[^.!?]{2,90}[.!?]?\s*/i,'');if(text.length<=230)return text;const sentence=text.match(/^.+?[.!?](?=\s|$)/);return sentence?.[0]||text.slice(0,227).replace(/\s+\S*$/,'')+'…';};
const canonical=v=>{try{const u=new URL(String(v).replaceAll('&amp;','&'), 'https://thepolitic.org');if(['thepolitic.org','www.thepolitic.org','3.133.126.219'].includes(u.hostname)){u.hostname='thepolitic.org';u.protocol='https:';u.search='';u.hash='';}return u.href;}catch{return '';}};
const localMedia=v=>String(v||'').startsWith('/assets/')?v:manifest[canonical(v)]===null?'/assets/image-unavailable.svg':manifest[canonical(v)]||canonical(v);
const decodedSlug=value=>{try{return decodeURIComponent(value||'');}catch{return value;}};
const hasCategory=(p,slug)=>p.categories.some(c=>c.slug===slug||c.parent===state.categoryIds?.[slug]);
const photo=(p,cls='card-image')=>p?.featured_media?.url?'<a class="'+cls+'" href="'+href(p)+'"><img src="'+esc(localMedia(p.featured_media.url))+'" alt="'+esc(p.featured_media.alt||'')+'" loading="lazy"></a>':'';
const card=(p,compact=false)=>p?'<article class="story-card'+(compact?' compact':'')+(!p.featured_media?' no-image':'')+'">'+photo(p)+'<div class="story-card-copy">'+eyebrow(p)+'<h3><a href="'+href(p)+'">'+esc(p.title)+'</a></h3><p class="post-subtitle">'+esc(deck(p))+'</p><div class="byline">'+byline(p)+'</div></div></article>':'';
const listItem=p=>'<article class="list-item'+(!p.featured_media?' no-image':'')+'">'+photo(p,'list-thumb')+'<div class="list-copy">'+eyebrow(p)+'<h3><a href="'+href(p)+'">'+esc(p.title)+'</a></h3><p>'+esc(deck(p))+'</p><div class="byline">'+byline(p)+'</div></div></article>';
const sectionRule=(title,note='')=>'<div class="section-rule"><span>'+esc(title)+'</span><i></i><small>'+esc(note)+'</small></div>';
const sectionHeader=(title,description='',eyebrow='')=>'<div class="section-header">'+(eyebrow?'<div class="eyebrow">'+esc(eyebrow)+'</div>':'')+'<h1>'+esc(title)+'</h1>'+(description?'<p>'+esc(description)+'</p>':'')+'</div>';
const issueDisplayName=issue=>String(issue?.title||'').replace(/^(?:The )?Yale Political Journal;\s*A Magazine of Student Opinion\s*/i,'').replace(/^(?:The )?Yale Political (?:Quarterly|Monthly|Magazine)\s*/i,'').replace(/^The Politic\s*/i,'').replace(/\b(19\d{2}|20\d{2})-(19\d{2}|20\d{2})\b/g,'$1–$2').replace(/\bIssue IIII\b/gi,'Issue IV').replace(/\b((?:19|20)\d{2})\s+(January|February|March|April|May|June|July|August|September|October|November|December|Spring|Summer|Fall|Winter)\b/gi,'$2 $1').replace(/\s+/g,' ').trim();
function updateMeta(attribute,key,value) {
  let node=document.head.querySelector('meta['+attribute+'="'+key+'"]');
  if(!node){node=document.createElement('meta');node.setAttribute(attribute,key);document.head.append(node);}
  node.content=value||'';
}
function setCanonical(url) {
  let node=document.head.querySelector('link[rel="canonical"]');
  if(!node){node=document.createElement('link');node.rel='canonical';document.head.append(node);}
  node.href=url;
}
const siteRobots=document.head.querySelector('meta[name="robots"]')?.content||'';
function pageMeta(title,description) {
  const cleanPath=location.pathname||'/';
  const canonicalUrl=location.origin+cleanPath;
  description=description||(cleanPath!=='/'?document.head.querySelector('meta[name="description"]')?.content:'')||'The Politic — Yale’s political journal since 1947.';
  const fullTitle=title==='The Politic'?'The Politic':title+' | The Politic';
  document.title=fullTitle;
  updateMeta('name','description',description);
  updateMeta('property','og:title',fullTitle);
  updateMeta('property','og:description',description);
  updateMeta('property','og:type','website');
  updateMeta('property','og:url',canonicalUrl);
  updateMeta('property','og:image',location.origin+'/assets/capitol-reporting.png');
  updateMeta('name','twitter:title',fullTitle);
  updateMeta('name','twitter:description',description);
  updateMeta('name','twitter:card','summary_large_image');
  updateMeta('name','twitter:image',location.origin+'/assets/capitol-reporting.png');
  setCanonical(canonicalUrl);
  if(siteRobots)updateMeta('name','robots',siteRobots);
  else document.head.querySelector('meta[name="robots"]')?.remove();
}
const shellBeforePagesCleanup=shell;
shell=(content,active)=>shellBeforePagesCleanup(content,active).replace('<a href="/pages/">All pages &amp; projects</a>','');
const pageWrap=(title,html,active='',description)=>{pageMeta(title,description);return shell('<div class="shell page">'+html+'</div>',active);};
const notFound=()=>{
  const html=pageWrap('Page not found',sectionHeader('Page not found','We couldn’t find that page.')+'<a class="button button-solid" href="/search/">Search the archive →</a>');
  updateMeta('name','robots','noindex');
  return html;
};
function routeLink(name,value='',params={}) {
  // Search terms travel as ?q= so slashes or percent signs never end up in a path segment.
  if(name==='search'&&value){params={q:value,...params};value='';}
  const query=new URLSearchParams(Object.entries(params).filter(([key,v])=>key!=='anchor'&&v!==''&&v!=null)).toString();
  return '/'+(name?name+'/':'')+(value?encodeURIComponent(value)+'/':'')+(query?'?'+query:'');
}
function routeFrom(pathname,search,hash) {
  const parts=pathname.split('/').filter(Boolean).map(decodedSlug);
  const params=new URLSearchParams(search);
  const name=parts[0]||'';let value=parts.slice(1).join('/');
  if(name==='search'&&params.has('q')){value=params.get('q');params.delete('q');}
  // Older links used ?anchor=; a normal #fragment is preferred now.
  const anchor=hash.length>1?decodedSlug(hash.slice(1)):params.get('anchor')||'';params.delete('anchor');
  return {name,value,params,anchor};
}
function parseRoute() {
  return routeFrom(location.pathname,location.search,location.hash);
}
// Converts a former hash route (#/world, #/article/slug?anchor=x) to its permanent address.
function legacyHashPath(hash) {
  const raw=String(hash).replace(/^#\/?/,'');const split=raw.indexOf('?');
  const part=split<0?raw:raw.slice(0,split),search=split<0?'':raw.slice(split);
  const [name='',...bits]=part.split('/');
  const value=decodedSlug(bits.join('/'));
  const old=routeFrom('/'+name+'/',search,'');
  const params=Object.fromEntries(old.params);
  const anchor=old.anchor?'#'+encodeURIComponent(old.anchor):'';
  if(['article','opinion','interview'].includes(name)&&value)return routeLink('article',value,params)+anchor;
  if(['world','culture','photojournalism','opinion','interviews'].includes(name))return routeLink('section',name,params)+anchor;
  if(name==='us-politics')return routeLink('section','national',params)+anchor;
  if(name==='interview')return routeLink('section','interviews',params)+anchor;
  if(name==='issues')return routeLink('archive','',params)+anchor;
  if(name==='high-school-competition')return routeLink('competition','',params)+anchor;
  return routeLink(name,value,params)+anchor;
}
function latestIssueCategory(include = () => true) {
  const latest=new Map();
  for(const c of Object.values(state.categories||{}))if(/issue/.test(c.slug)&&c.count>0&&include(c))latest.set(c.slug,{category:c,date:-Infinity});
  for(const p of state.posts)for(const c of p.categories){const entry=latest.get(c.slug);if(entry)entry.date=Math.max(entry.date,Date.parse(p.date));}
  return [...latest.values()].sort((a,b)=>b.date-a.date)[0]?.category;
}
// Each issue's main (print) articles are listed by hand in issue-highlights.js, as article
// links or slugs. They lead that issue's pages; everything else follows in the usual order.
const mainArticleEntries=typeof issueMainArticles==='object'&&issueMainArticles?issueMainArticles:{};
// The home page's Featured story rotates through the editors' selection in issue-highlights.js.
// One is picked per visit (kept while the reader moves around the site) so the page doesn't change mid-read.
const featuredRotation=typeof homeFeaturedRotation==='object'&&Array.isArray(homeFeaturedRotation)?homeFeaturedRotation:[];
let featuredPick=null;
function rotatingLead() {
  const pool=featuredRotation.map(entry=>{
    const slug=decodedSlug(String(entry).split(/[?#]/)[0].split('/').filter(Boolean).pop()||'');
    return state.posts.find(p=>decodedSlug(p.slug)===slug);
  }).filter(p=>p?.featured_media?.url);
  if(!pool.length)return null;
  if(!featuredPick||!pool.some(p=>p.id===featuredPick))featuredPick=pool[Math.floor(Math.random()*pool.length)].id;
  return pool.find(p=>p.id===featuredPick);
}
function mainArticles(issueSlug) {
  const seen=new Set();
  return (mainArticleEntries[issueSlug]||[]).map(entry=>{
    const slug=decodedSlug(String(entry).split(/[?#]/)[0].split('/').filter(Boolean).pop()||'');
    return state.posts.find(p=>decodedSlug(p.slug)===slug&&hasCategory(p,issueSlug));
  }).filter(p=>p&&!seen.has(p.id)&&seen.add(p.id));
}
function mainArticlesFirst(posts,issueSlug) {
  const main=mainArticles(issueSlug).filter(p=>posts.includes(p));
  return main.length?[...main,...posts.filter(p=>!main.includes(p))]:posts;
}
function currentIssueCategory() {
  const coveredIssues=new Set(issueCatalog.filter(issue=>issueCovers[issue.id]?.url).map(issue=>issue.categorySlug));
  return latestIssueCategory(category=>coveredIssues.has(category.slug))||latestIssueCategory();
}
function currentIssueHref() {
  const current=currentIssueCategory();
  if(!current)return '/archive/';
  const issue=issueCatalog.find(i=>i.categorySlug===current.slug&&(i.pdf||issueEmbedUrl(i)));
  return issue?'/issue/'+encodeURIComponent(issue.id)+'/':'/section/'+encodeURIComponent(current.slug)+'/';
}
function go(url) {
  history.pushState({},'',url);navigate();
}
function paginate(rows,size=20) {
  const pages=Math.max(1,Math.ceil(rows.length/size));
  const current=Math.min(pages,Math.max(1,Number.parseInt(route.params.get('page'),10)||1));
  const link=n=>routeLink(route.name,route.value,{...Object.fromEntries(route.params),page:n});
  const controls=pages>1?'<nav class="pagination" aria-label="Pagination">'+(current>1?'<a href="'+link(current-1)+'">← Previous</a>':'<span></span>')+'<span>Page '+current+' of '+pages+' · '+rows.length+' results</span>'+(current<pages?'<a href="'+link(current+1)+'">Next →</a>':'<span></span>')+'</nav>':'';
  return {rows:rows.slice((current-1)*size,current*size),controls,current,total:rows.length};
}
function internalUrl(value) {
  if(!value)return '';
  if(value.startsWith('#/'))return legacyHashPath(value);
  if(value.startsWith('#'))return value;
  if(/^(mailto:|tel:)/i.test(value))return value;
  let u;try{u=new URL(value,'https://thepolitic.org');}catch{return '';}
  if(!['http:','https:'].includes(u.protocol))return '';
  if(!['thepolitic.org','www.thepolitic.org','3.133.126.219'].includes(u.hostname))return u.href;
  if(u.pathname.includes('/wp-content/uploads/'))return localMedia(u.href);
  const id=u.searchParams.get('p')||u.searchParams.get('page_id');
  const item=id&&[...state.posts,...state.pages].find(p=>p.id===Number(id));
  const parts=u.pathname.split('/').filter(Boolean).map(x=>{try{return decodeURIComponent(x);}catch{return x;}});
  const last=parts.at(-1);
  const post=item&&state.posts.includes(item)?item:state.posts.find(p=>decodedSlug(p.slug)===last);
  if(post)return href(post)+u.hash;
  const page=item||state.pages.find(p=>decodedSlug(p.slug)===last);
  if(page)return '/page/'+encodeURIComponent(page.slug)+'/';
  if(parts.includes('author'))return '/author/'+encodeURIComponent(last)+'/';
  if(parts.includes('category')&&Object.values(state.categories).some(c=>c.slug===last))return '/section/'+encodeURIComponent(last)+'/';
  if(parts.includes('tag'))return routeLink('search','',{tag:last});
  const media=Object.values(state.media).find(m=>m.link&&new URL(m.link).pathname===u.pathname);
  if(media)return localMedia(media.url);
  if(!last)return '/';
  return 'https://thepolitic.org'+u.pathname+u.search+u.hash;
}
function safeHtml(value) {
  let html=String(value||'').replace(/\[gallery[^\]]*ids=["']([\d, ]+)["'][^\]]*\]/gi,(_,ids)=>'<div class="gallery">'+ids.split(',').map(id=>state.media[id.trim()]).filter(Boolean).map(m=>'<figure><img src="'+esc(m.url)+'" alt="'+esc(m.alt)+'"><figcaption>'+m.caption+'</figcaption></figure>').join('')+'</div>');
  html=html.replace(/\[\/?(?:vc_[\w]+|caption|embed)[^\]]*\]/gi,'');
  const t=document.createElement('template');t.innerHTML=html;const fragment=t.content;
  fragment.querySelectorAll('script,style,link,meta,base,object,embed,svg,math').forEach(n=>n.remove());
  for(const n of fragment.querySelectorAll('*')) {
    for(const a of [...n.attributes]) {
      if(/^on/i.test(a.name)||['style','srcdoc','srcset','sizes','data-settings','formaction','action'].includes(a.name)||a.name.startsWith('data-'))n.removeAttribute(a.name);
    }
    if(n.tagName==='A'||n.tagName==='AREA') {
      const url=internalUrl(n.getAttribute('href'));if(url)n.setAttribute('href',url);else n.removeAttribute('href');
      n.removeAttribute('target');n.setAttribute('rel','noopener noreferrer');
    }
    if(['IMG','AUDIO','VIDEO','SOURCE'].includes(n.tagName)) {
      const src=n.getAttribute('src');if(src){const url=localMedia(src);if(/^https?:|^\/assets\//.test(url))n.setAttribute('src',url);else n.removeAttribute('src');}
      if(n.tagName==='IMG'){n.loading='lazy';n.removeAttribute('height');n.removeAttribute('width');}
      if(['AUDIO','VIDEO'].includes(n.tagName)){n.setAttribute('controls','');n.removeAttribute('autoplay');n.setAttribute('preload','metadata');}
    }
    if(n.tagName==='IFRAME') {
      let u;try{u=new URL(n.getAttribute('src'),'https://thepolitic.org');}catch{n.remove();continue;}
      const allow=['www.youtube.com','www.youtube-nocookie.com','player.vimeo.com','w.soundcloud.com'];
      if(u.protocol==='https:'&&allow.includes(u.hostname)) {
        n.setAttribute('src',u.href);n.setAttribute('title',n.title||'Embedded media');n.setAttribute('loading','lazy');n.setAttribute('allowfullscreen','');n.setAttribute('sandbox','allow-scripts allow-same-origin allow-presentation');n.setAttribute('referrerpolicy','strict-origin-when-cross-origin');
      } else {
        const issue=/issuu/.test(u.hostname)&&issueCatalog.find(i=>i.documentSlug===(u.searchParams.get('d')||u.pathname.split('/docs/')[1]));
        const a=document.createElement('a');a.className='embed-source';a.href=issue?'/issue/'+encodeURIComponent(issue.id)+'/':['http:','https:'].includes(u.protocol)?u.href:'/archive/';a.rel='noopener noreferrer';a.textContent=issue?(issue.pdf?'Read this edition in the print reader →':'View this edition’s archive record →'):/issuu/.test(u.hostname)?'Print edition source — PDF not available for this embedded item ↗':'Open this interactive feature on its original host ↗';n.replaceWith(a);
      }
    }
    if(['FORM','INPUT','BUTTON','TEXTAREA','SELECT'].includes(n.tagName)) {
      if(n.tagName==='FORM'){const p=document.createElement('p');p.textContent='For subscriptions or submissions, contact the editorial team at thepolitic@yale.edu.';n.replaceWith(p);}else n.remove();
    }
  }
  const container=document.createElement('div');container.append(fragment);return container.innerHTML;
}
function currentIssueFeature(current,excluded=new Set()) {
  if(!current)return '';
  const allStories=mainArticlesFirst(state.posts.filter(p=>hasCategory(p,current.slug)),current.slug);
  // A new issue's few stories may already be on the home page above; list them here anyway.
  const unseen=allStories.filter(p=>!excluded.has(p.id));
  const stories=unseen.length?unseen:allStories;
  const collection='/section/'+encodeURIComponent(current.slug)+'/';
  const issue=issueCatalog.find(i=>i.categorySlug===current.slug);
  const issueHref=issue?'/issue/'+encodeURIComponent(issue.id)+'/':collection;
  // The real cover when the archive has one; otherwise a plain typographic jacket.
  const cover=issue&&issueCovers[issue.id];
  const name=current.name.replace(/\b(19\d{2}|20\d{2})-(19\d{2}|20\d{2})\b/g,'$1–$2');
  const number=name.match(/\bIssue\s+(.+)$/i)?.[1]||'';
  const year=name.replace(/\s*Issue\s+.+$/i,'');
  return '<section class="issue-band current-issue-feature" aria-label="Current issue">'+sectionRule('Current Issue')
    +'<div class="current-issue-grid"><figure class="current-issue-cover">'+(cover?.url?'<a class="current-issue-cover-image" href="'+issueHref+'" aria-label="Read '+esc(name)+'"><img src="'+esc(cover.url)+'" alt="Front cover of '+esc(name)+'" width="'+cover.width+'" height="'+cover.height+'"></a>':'<a class="current-issue-jacket" href="'+issueHref+'" aria-label="Read '+esc(name)+'"><span class="issue-jacket-wordmark">The Politic</span><span class="issue-jacket-year">'+esc(year)+'</span><span class="issue-jacket-number"><small>ISSUE</small>'+esc(number||name)+'</span><span class="issue-jacket-footer">Yale’s political journal<br>Since 1947</span></a>')+'</figure>'
    +'<div class="current-issue-details"><p class="current-issue-edition">'+esc(year)+'</p><h2>'+esc(name)+'</h2><span class="current-issue-accent" aria-hidden="true"></span><a class="button button-solid current-issue-read" href="'+collection+'">Explore the collection <span aria-hidden="true">⟶</span></a><a class="current-issue-archive-link" href="/archive/">Browse past issues <span aria-hidden="true">→</span></a></div>'
    +'<nav class="current-issue-toc" aria-label="In this issue"><h3>In this issue</h3><ol>'+stories.slice(0,4).map(p=>'<li><a href="'+href(p)+'"><span class="current-issue-story-title">'+esc(p.title)+'</span><span class="current-issue-story-author">'+esc(p.author?.name||'The Politic')+'</span></a></li>').join('')+'</ol><a class="current-issue-all" href="'+collection+'">View all '+allStories.length+(allStories.length===1?' article':' articles')+' <span aria-hidden="true">→</span></a></nav></div></section>';
}
function home() {
  const lead=rotatingLead()||state.posts.find(p=>hasCategory(p,'homepage-featured'))||state.posts[0];
  if(!lead)return pageWrap('The Politic',sectionHeader('The Politic','No published articles are available.'));
  const rest=state.posts.filter(p=>p.id!==lead.id);
  const current=currentIssueCategory();
  const homeSide=rest.slice(0,3);
  const used=new Set([lead,...homeSide].map(p=>p.id));
  const currentIssue=currentIssueFeature(current,used);
  if(current)mainArticlesFirst(state.posts.filter(p=>hasCategory(p,current.slug)),current.slug).filter(p=>!used.has(p.id)).slice(0,4).forEach(p=>used.add(p.id));
  const latest=rest.filter(p=>!used.has(p.id)).slice(0,3);latest.forEach(p=>used.add(p.id));
  const beyond=state.posts.filter(p=>(hasCategory(p,'national')||hasCategory(p,'world'))&&!used.has(p.id)).slice(0,3);beyond.forEach(p=>used.add(p.id));
  const more=state.posts.filter(p=>!used.has(p.id)).slice(0,6);
  return pageWrap('The Politic',sectionRule('Featured')+'<section class="home-lead"><article class="hero-story">'+photo(lead,'hero-image')+eyebrow(lead)+'<h1><a href="'+href(lead)+'">'+esc(lead.title)+'</a></h1><p class="hero-deck">'+esc(deck(lead))+'</p><div class="byline">'+byline(lead)+'</div></article><div class="home-side">'+homeSide.map(p=>card(p,true)).join('')+'</div></section>'
    +currentIssue
    +'<section class="subsection">'+sectionRule('Latest')+'<div class="analysis-grid">'+latest.map(p=>card(p)).join('')+'</div></section><section class="subsection">'+sectionRule('National & World')+'<div class="analysis-grid">'+beyond.map(p=>card(p)).join('')+'</div></section><section class="subsection">'+sectionRule('More Reporting')+more.map(listItem).join('')+'<a class="button button-outline centered" href="/search/">Browse all '+state.posts.length.toLocaleString()+' articles →</a></section>','HOME');
}
function sectionPage(slug) {
  slug=slug==='us-politics'?'national':slug;
  const cat=Object.values(state.categories).find(c=>c.slug===slug);
  if(!cat)return notFound();
  const matches=mainArticlesFirst(state.posts.filter(p=>hasCategory(p,slug)||(slug==='photojournalism'&&hasCategory(p,'photo-essay'))),slug);
  const result=paginate(matches,16);
  const rows=result.rows;
  const lead=rows[0];
  let content=sectionHeader(cat.name,strip(cat.description));
  if(lead&&result.current===1)content+='<section class="landing-grid"><article class="landing-lead">'+photo(lead,'hero-image')+eyebrow(lead)+'<h2><a href="'+href(lead)+'">'+esc(lead.title)+'</a></h2><p class="large-deck">'+esc(deck(lead))+'</p><div class="byline">'+byline(lead)+'</div></article><div class="landing-side">'+rows.slice(1,4).map(p=>card(p,true)).join('')+'</div></section><div class="article-list">'+rows.slice(4).map(listItem).join('')+'</div>';
  else content+=rows.map(listItem).join('')||'<p>No published articles in this section yet.</p>';
  return pageWrap(cat.name,'<div class="section-page">'+content+result.controls+'</div>',slug.toUpperCase());
}
// Possessives ("Nigeria’s") count as the plain word.
const topicTokens=text=>searchTokens(String(text||'').replace(/['’]s\b/gi,''));
const topicPhrase=(text,term)=>(' '+topicTokens(text).join(' ')+' ').includes(' '+topicTokens(term).join(' ')+' ');
function topicMatches(topic,post) {
  if(topic.excludedSlugs?.includes(post.slug))return false;
  if(topic.sections?.some(section=>hasCategory(post,section)))return true;
  // Titles and tags match on a word or phrase; a category only when its whole name is the term,
  // so the combined "Middle East & Africa" category does not file African stories under Middle East.
  const fields=[post.title,...post.tags.map(t=>t.name)];
  const categories=post.categories.map(c=>topicTokens(c.name).join(' '));
  return topic.terms.some(term=>fields.some(field=>topicPhrase(field,term))||categories.includes(topicTokens(term).join(' ')));
}
function topicPage(slug) {
  const topic=topicDefinitions[slug];if(!topic)return notFound();
  const matches=state.posts.filter(post=>topicMatches(topic,post));
  const result=paginate(matches,16),rows=result.rows,lead=rows[0];
  let content=sectionHeader(topic.title);
  if(lead&&result.current===1)content+='<section class="landing-grid"><article class="landing-lead">'+photo(lead,'hero-image')+eyebrow(lead)+'<h2><a href="'+href(lead)+'">'+esc(lead.title)+'</a></h2><p class="large-deck">'+esc(deck(lead))+'</p><div class="byline">'+byline(lead)+'</div></article><div class="landing-side">'+rows.slice(1,4).map(p=>card(p,true)).join('')+'</div></section><div class="article-list">'+rows.slice(4).map(listItem).join('')+'</div>';
  else if(rows.length)content+=rows.map(listItem).join('');
  else content+='<p class="empty-state">There are no articles in this collection yet. Explore the <a href="/section/'+esc(topic.nav.toLowerCase())+'/">'+esc(topic.nav==='LOCAL'?'Local':topic.nav==='NATIONAL'?'National':topic.nav==='WORLD'?'World':topic.nav==='CULTURE'?'Culture':topic.nav==='OPINION'?'Opinion':'Interviews')+' desk</a> for more reporting.</p>';
  return pageWrap(topic.title,'<div class="section-page topic-page">'+content+result.controls+'</div>',topic.nav);
}
function multimedia() {
  return pageWrap('Listen & Watch',sectionHeader('Listen & Watch')+['documentary','podcasts','photojournalism'].map(slug=>'<section class="subsection">'+sectionRule(slug==='documentary'?'Documentary':slug==='podcasts'?'Podcasts':'Photojournalism')+'<div class="analysis-grid">'+state.posts.filter(p=>hasCategory(p,slug)||(slug==='photojournalism'&&hasCategory(p,'photo-essay'))).slice(0,3).map(p=>card(p)).join('')+'</div><a class="button button-outline" href="/section/'+slug+'/">Browse all '+slug+' →</a></section>').join('')+'<section class="subsection">'+sectionRule('Print editions')+'<p>Read available PDFs in the website.</p><a class="button button-solid" href="/archive/">Explore the archive →</a></section>','MULTIMEDIA');
}
function authorInfo(author) {
  return {...author,...(teamBios.find(p=>p.name.toLowerCase()===author?.name?.toLowerCase())||{})};
}
function guestComments(post) {
  return '<section class="comments-section" data-comments-post="'+post.id+'" aria-labelledby="comments-heading"><h2 id="comments-heading">Join the conversation</h2><p>Loading guest comments…</p></section>';
}
function authorPage(slug) {
  const author=Object.values(state.authors).find(a=>a.slug===slug);if(!author)return notFound();
  const person=authorInfo(author), result=paginate(state.posts.filter(p=>p.author.id===author.id));
  const portrait=person.image?'<img src="'+esc(person.image)+'" alt="'+esc(person.name)+'">':'';
  return pageWrap(person.name,'<section class="author-hero real-author'+(!portrait?' no-portrait':'')+'">'+portrait+'<div><h1>'+esc(person.name)+'</h1>'+(person.role?'<h2>'+esc(person.role)+'</h2>':'')+((person.bio||person.description)?'<p>'+esc(person.bio||person.description)+'</p>':'')+'<p>'+result.total+' published articles</p></div></section><section class="subsection">'+sectionRule('Articles')+result.rows.map(listItem).join('')+result.controls+'</section>');
}
function articlePage(slug) {
  const post=state.posts.find(p=>p.slug===slug);if(!post)return notFound();
  const body=state.articles[slug];if(!body)throw new Error('The article text could not be loaded.');
  const author=authorInfo(post.author);
  const related=state.posts.filter(p=>p.id!==post.id&&p.categories.some(c=>post.categories.some(other=>c.id===other.id))).slice(0,3);
  const description=articleDeck(post,body.content);
  const canonicalUrl=location.origin+'/article/'+encodeURIComponent(post.slug)+'/';
  const shareUrl=encodeURIComponent(canonicalUrl),shareTitle=encodeURIComponent(post.title);
  pageMeta(post.title,description||post.excerpt||'Reporting and analysis from The Politic.');
  setCanonical(canonicalUrl);
  const image=post.featured_media?.url?localMedia(post.featured_media.url):'/assets/capitol-reporting.png';
  updateMeta('property','og:type','article');
  updateMeta('property','og:url',canonicalUrl);
  updateMeta('property','og:image',new URL(image,location.origin).href);
  updateMeta('name','twitter:card','summary_large_image');
  updateMeta('name','twitter:image',new URL(image,location.origin).href);
  const saved=readSaved().includes(post.id);
  return shell('<div class="shell article-page"><div class="article-layout"><article class="article-main">'+eyebrow(post)+'<h1>'+esc(post.title)+'</h1>'+(description?'<p class="article-deck">'+esc(description)+'</p>':'')+'<div class="article-byline">'+byline(post)+'<span> · </span>'+post.readingMinutes+' MIN READ</div><div class="share-row"><button data-copy>Copy link</button><a href="https://twitter.com/intent/tweet?url='+shareUrl+'&amp;text='+shareTitle+'" target="_blank" rel="noopener noreferrer">Share on X</a><a href="https://www.facebook.com/sharer/sharer.php?u='+shareUrl+'" target="_blank" rel="noopener noreferrer">Facebook</a><a href="https://www.linkedin.com/sharing/share-offsite/?url='+shareUrl+'" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="mailto:?subject='+shareTitle+'&amp;body='+shareUrl+'">Email</a><button data-save="'+post.id+'" aria-pressed="'+saved+'">'+(saved?'Saved':'Save article')+'</button><a href="/saved/">Saved articles</a><a href="'+href(post)+'#comments-heading">Comments</a><span class="share-status" role="status"></span></div>'+(post.featured_media?'<figure class="article-hero"><img src="'+esc(localMedia(post.featured_media.url))+'" alt="'+esc(post.featured_media.alt||'')+'">'+(post.featured_media.caption?'<figcaption>'+safeHtml(post.featured_media.caption)+'</figcaption>':'')+'</figure>':'')+'<div class="article-body">'+safeHtml(body.content)+'</div><div class="article-author">'+(author.image?'<img src="'+esc(author.image)+'" alt="'+esc(author.name)+'">':'')+'<div><div class="eyebrow">About the author</div><h3><a href="'+authorHref(post)+'">'+esc(author.name)+'</a></h3>'+((author.bio||author.description)?'<p>'+esc(author.bio||author.description)+'</p>':'')+'</div><a class="button button-outline" href="'+authorHref(post)+'">View all articles →</a></div></article></div>'+guestComments(post)+'<section class="subsection related-coverage">'+sectionRule('Related Coverage')+'<div class="analysis-grid">'+related.map(p=>card(p)).join('')+'</div></section>'+(body.comments?.length?'<section class="discussion">'+sectionRule('Archived Comments')+body.comments.map(c=>'<article><h3>'+esc(c.author_name)+'</h3><time>'+date(c.date)+'</time>'+safeHtml(c.content.rendered)+'</article>').join('')+'</section>':'')+'</div>',category(post).toUpperCase());
}
function articleDeck(post,content) {
  const summary=deck(post).trim();
  if(!summary)return '';
  const template=document.createElement('template');template.innerHTML=content||'';
  const first=strip(template.content.querySelector('p')?.textContent||'');
  const normalize=text=>text.toLowerCase().replace(/[“”"'’.,!?;:—–-]/g,'').replace(/\s+/g,' ').trim();
  const excerpt=normalize(summary),opening=normalize(first);
  return opening&&(opening.startsWith(excerpt)||excerpt.startsWith(opening))?'':summary;
}
function pageContent(slug) {
  const page=state.pages.find(p=>p.slug===slug);if(!page)return notFound();
  let content=safeHtml(page.content);
  if(!strip(content))content='<p>This page has no additional text available.</p><a href="/search/" class="button button-outline">Search articles →</a>';
  const signup=slug==='contact'?'<section class="newsletter"><h2>Join the mailing list</h2><p>Subscribe through The Politic’s existing Mailchimp list.</p><form method="post" action="https://ThePolitic.us10.list-manage.com/subscribe/post?u=3295399f1c9bdc03fe6a62f57&amp;id=58e3584e9e" target="_blank" rel="noopener"><label for="newsletter-email">Email address</label><input id="newsletter-email" name="EMAIL" type="email" autocomplete="email" required><div class="signup-honeypot" aria-hidden="true"><input name="b_3295399f1c9bdc03fe6a62f57_58e3584e9e" tabindex="-1" autocomplete="off"></div><button class="button button-solid" type="submit">Subscribe on Mailchimp ↗</button></form><p class="small-note">Your address is sent to Mailchimp only when you submit this form. Confirmation opens in a new tab.</p></section>':'';
  return pageWrap(page.title,sectionHeader(page.title)+'<div class="source-page article-body">'+content+signup+'</div>');
}
const competitionSemiFinalists=['Aadya Jain','Andrew Larsen','Arin Lee','Aritra Ray','Astrid Ferrante Gomes','Brianna Tang','Elina Jadhav','Elliott David','Gavin Reddy','Hoang Anh Tuan','Jack Tuomi','Jackson Scott','Johan Shyam','Kevin Diao','Krisha Madan','Lauren Schwartz','Leyth Sharaf','Marie Morali','Martin Ramirez Pachon','Medhavika Rai','Naisha Gupta','Niel Peddibhotla','Omar Mehboob','Rebecca Chen','Zaara Chinoy'];
function competitionPage() {
  const page=state.pages.find(p=>p.slug==='high-school-competition');if(!page)return notFound();
  const source=document.createElement('template');source.innerHTML=safeHtml(page.content);
  const resultsLink=source.content.querySelector('a[href*="drive.google.com/file/d/"]');
  const resultsUrl=resultsLink?.getAttribute('href')||'https://drive.google.com/file/d/1RN3bcGfAIbaBEhK9XHdrFdU0Vyo_dpRY/view?usp=sharing';
  const winnerHeading=[...source.content.querySelectorAll('p,h2,h3')].find(el=>/^top three winners\b/i.test(el.textContent.trim()));
  const winners=[...(winnerHeading?.nextElementSibling?.querySelectorAll('li')||[])].map(item=>{
    const link=item.querySelector('a[href]'),name=strip(link?.textContent||item.textContent);
    let post=null;
    try{
      const target=new URL(link?.getAttribute('href')||'',location.origin),parts=target.pathname.split('/').filter(Boolean);
      const localArticle=target.origin===location.origin&&parts[0]==='article';
      const slug=decodeURIComponent(localArticle?parts[1]||'':parts.at(-1)||'');
      if(localArticle||['thepolitic.org','www.thepolitic.org'].includes(target.hostname))post=state.posts.find(candidate=>candidate.slug===slug)||null;
    }catch{}
    return {name,post,href:post?'/article/'+encodeURIComponent(post.slug)+'/':''};
  }).filter(winner=>winner.name);
  const honorableHeading=[...source.content.querySelectorAll('p,h2,h3')].find(el=>/^\s*honorable mentions\b/i.test(el.textContent.trim()));
  const honorableMentions=[...(honorableHeading?.nextElementSibling?.querySelectorAll('li')||[])].map(item=>strip(item.textContent)).filter(Boolean);
  const winnerCards=winners.map((winner,index)=>{
    const post=winner.post,title=post?.title||winner.name;
    const image=post?.featured_media?.url?'<a class="competition-winner-image" href="'+winner.href+'"><img src="'+esc(localMedia(post.featured_media.url))+'" alt="'+esc(post.featured_media.alt||title)+'" loading="lazy"></a>':'';
    const excerpt=post?.excerpt?'<p>'+esc(post.excerpt)+'</p>':'';
    return '<article><strong>'+String(index+1)+'</strong>'+image+'<div class="competition-winner-copy"><h3><a href="'+winner.href+'">'+esc(title)+'</a></h3><p class="competition-winner-name">'+esc(winner.name)+'</p>'+excerpt+'<a class="arrow-link" href="'+winner.href+'">Read article →</a></div></article>';
  }).join('');
  const deadlineHeading=[...source.content.querySelectorAll('h2')].find(h=>/dates and deadlines/i.test(h.textContent));
  const deadlineTable=deadlineHeading?.nextElementSibling?.outerHTML||'';
  const rules=[...source.content.querySelectorAll('details')];
  for(const rule of rules)for(const link of rule.querySelectorAll('a[href*="buy.stripe.com"]'))link.replaceWith(document.createTextNode(link.textContent||'online payment'));
  const finalistRows=competitionSemiFinalists.map(name=>'<tr><td>'+esc(name)+'</td><td>Semi-finalist</td></tr>').join('');
  const rulesMarkup=rules.map(rule=>'<details class="competition-rule">'+rule.innerHTML+'</details>').join('');
  const html='<div class="competition-page">'+
    '<section class="competition-hero"><div class="competition-hero-copy"><div class="eyebrow red">Opportunities</div><h1>The Politic High School Essay Competition</h1><p>The Politic’s first-ever high school competition invited students to report on issues in their local communities. The 2026 competition has concluded; explore the published results and the original competition information below.</p><a class="competition-contact" href="mailto:competition.yale.politic@gmail.com">Questions? Contact the competition team →</a></div><figure><img src="/assets/uploads/1587a849e1b49b0d0aee.webp" alt="Students gather on Yale’s campus" fetchpriority="high"></figure></section>'+
    '<section class="competition-section"><div class="competition-section-heading"><h2>2026 Winners</h2><span>Young perspectives. A more thoughtful tomorrow.</span></div><div class="competition-highlights">'+(winnerCards||'<p class="competition-note">The published results are available in the official results document.</p>')+'</div><p class="competition-result-link"><a class="arrow-link" href="'+esc(resultsUrl)+'" target="_blank" rel="noopener noreferrer">View the official results →</a></p></section>'+
    (honorableMentions.length?'<section class="competition-section competition-mentions"><div class="competition-section-heading"><h2>Honorable Mentions</h2><span>No ranking beyond the top three</span></div><ul class="competition-mention-list">'+honorableMentions.map(name=>'<li>'+esc(name)+'</li>').join('')+'</ul></section>':'')+
    '<section class="competition-section competition-finalists"><div class="competition-section-heading"><h2>Semi-finalists</h2><span>Recognized in the inaugural competition</span></div><p class="competition-note">The names below are reproduced from the published results. The official document also lists quarter-finalists.</p><div class="competition-table-wrap"><table class="competition-finalist-table"><thead><tr><th scope="col">Student</th><th scope="col">Recognition</th></tr></thead><tbody>'+finalistRows+'</tbody></table></div><a class="arrow-link" href="'+esc(resultsUrl)+'" target="_blank" rel="noopener noreferrer">See semi-finalists and quarter-finalists in the official results →</a></section>'+
    '<section class="competition-section"><div class="competition-section-heading"><h2>How It Worked</h2><span>Ideas today. Leaders tomorrow.</span></div><div class="competition-steps"><article><b>1</b><div><h3>Report</h3><p>Students submitted original, community-rooted investigative journalism, 800–1,200 words in length.</p></div></article><article><b>2</b><div><h3>Review</h3><p>The Politic’s editorial team reviewed submissions under the published eligibility, standards, and judging rules.</p></div></article><article><b>3</b><div><h3>Recognize</h3><p>The competition published its semi-finalist and quarter-finalist results. Judging decisions are final.</p></div></article></div></section>'+
    '<section class="competition-contact-block"><span>Interested in future competitions?</span><a class="button button-solid" href="mailto:competition.yale.politic@gmail.com">Contact the competition team →</a></section>'+
    '<section class="competition-section competition-terms"><div class="competition-section-heading"><h2>2026 Rules &amp; Information</h2><span>Original terms from the inaugural competition</span></div><details class="competition-rule"><summary>2026 dates and deadlines</summary>'+safeHtml(deadlineTable)+'</details>'+rulesMarkup+'</section>'+
    '<p class="competition-disclaimer">The Yale Politic is published by Yale College students. Yale University is not responsible for the contents of The Politic or this competition.</p></div>';
  return pageWrap('The Politic High School Essay Competition',html,'','The Politic’s inaugural high school essay competition: published 2026 results, semi-finalists, and original rules.');
}
function authorsPage() {
  const query=(route.params.get('q')||'').trim();
  const normalize=text=>String(text).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const terms=normalize(query).split(/\s+/).filter(Boolean);
  const people=Object.values(state.authors).filter(a=>{const name=normalize(a.name);return terms.every(term=>name.includes(term));}).sort((a,b)=>a.name.localeCompare(b.name));
  const result=paginate(people,40);
  const search='<form class="staffer-search" data-staffer-search role="search" aria-label="Search past staff"><label for="staffer-query">Search by name</label><div><input id="staffer-query" type="search" name="q" value="'+esc(query)+'" placeholder="Type a name" autocomplete="off"><button class="button button-solid" type="submit">Search</button>'+(query?'<a href="/authors/">Clear</a>':'')+'</div></form>';
  return pageWrap('Past Staff',sectionHeader('Past Staff')+search+(query?'<p class="staffer-count" role="status">'+people.length+(people.length===1?' person matches':' people match')+' “'+esc(query)+'”</p>':'')+(people.length?'<div class="contributors-grid">'+result.rows.map(a=>'<a href="/author/'+encodeURIComponent(a.slug)+'/">'+esc(a.name)+'</a>').join('')+'</div>':'<p class="empty-state">No staffer by that name. Check the spelling or <a href="/authors/">see everyone</a>.</p>')+result.controls,'ABOUT');
}
// Filters for the alumni directory: what someone did at The Politic, and when.
const alumniRoles=[
  ['editor-in-chief','Editor-in-Chief',/editor-in-chief/i],
  ['editor','Other editors',/\b(?:managing|senior|associate|assistant|executive|features?|international(?: affairs)?) editor\b|\beditor\b(?!-in-chief)/i],
  ['writer','Writers',/\bwriter\b|editorial staff/i],
  ['business','Business & management',/business|manager|director/i]
];
const alumniDecades=person=>[...new Set((String(person.years).match(/\d{4}/g)||[]).map(year=>Math.floor(Number(year)/10)*10))];
function alumniPage() {
  const query=(route.params.get('q')||'').trim();
  const field=alumniFields.some(([id])=>id===route.params.get('field'))?route.params.get('field'):'';
  const role=alumniRoles.some(([id])=>id===route.params.get('role'))?route.params.get('role'):'';
  const decadeChoices=[...new Set(alumniDirectory.flatMap(alumniDecades))].sort();
  const era=decadeChoices.includes(Number(route.params.get('era')))?Number(route.params.get('era')):'';
  const normalize=text=>String(text).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const terms=normalize(query).split(/\s+/).filter(Boolean);
  const roleTest=alumniRoles.find(([id])=>id===role)?.[2];
  const people=alumniDirectory.filter(person=>{
    const text=normalize([person.name,...(person.aliases||[]),person.bio,person.role,person.years].join(' '));
    return (!field||person.field===field)&&(!roleTest||roleTest.test(person.role))&&(!era||alumniDecades(person).includes(era))&&terms.every(term=>text.includes(term));
  }).sort((a,b)=>a.sortName.localeCompare(b.sortName));
  const options=alumniFields.map(([id,label])=>'<option value="'+id+'"'+(field===id?' selected':'')+'>'+esc(label)+'</option>').join('');
  const roleOptions=alumniRoles.map(([id,label])=>'<option value="'+id+'"'+(role===id?' selected':'')+'>'+esc(label)+'</option>').join('');
  const eraOptions=decadeChoices.map(decade=>'<option value="'+decade+'"'+(era===decade?' selected':'')+'>'+decade+'s</option>').join('');
  const filtering=Boolean(query||field||role||era);
  const portraits=[...(typeof alumniFeatured==='object'?alumniFeatured:[]),...(typeof alumniPortraits==='object'?alumniPortraits:[])].filter(f=>f.photo);
  const featuredList=!filtering&&typeof alumniFeatured==='object'?alumniFeatured.filter(f=>alumniDirectory.some(p=>p.name===f.name)):[];
  const featuredNames=featuredList.map(f=>f.name);
  const card=person=>{
    const names=[person.name,...(person.aliases||[])];
    const author=Object.values(state.authors).find(a=>names.includes(a.name)&&state.posts.some(p=>p.author?.id===a.id));
    const feature=featuredList.find(f=>f.name===person.name);
    const picture=portraits.find(f=>f.name===person.name);
    const portrait=picture?'<img class="alumni-photo" src="'+esc(picture.photo)+'" alt="'+esc(person.name)+'" width="480" height="600" loading="lazy">':'';
    const credit=picture?'<p class="alumni-photo-credit">Photo: <a href="'+esc(picture.creditUrl)+'" target="_blank" rel="noopener noreferrer">'+esc(picture.credit)+'</a> · '+esc(picture.license)+'</p>':'';
    return '<article class="alumni-card'+(feature?' alumni-featured-card':'')+(picture?' has-portrait':'')+'">'+portrait+'<div class="eyebrow">'+esc(alumniFields.find(([id])=>id===person.field)[1])+'</div><h3>'+esc(person.name)+'</h3><p class="alumni-bio">'+esc(person.bio)+'</p><dl class="alumni-connection"><div><dt>The Politic</dt><dd>'+esc(person.role)+'</dd></div><div><dt>Archive</dt><dd>'+esc(person.years)+'</dd></div></dl><div class="alumni-card-links"><a href="'+esc(person.source)+'" target="_blank" rel="noopener noreferrer" aria-label="Biography of '+esc(person.name)+' (opens in a new tab)">Biography <span aria-hidden="true">↗</span></a>'+(author?'<a href="/author/'+encodeURIComponent(author.slug)+'/">Articles in The Politic <span aria-hidden="true">→</span></a>':'')+'</div>'+credit+'</article>';
  };
  const featuredCards=featuredNames.map(name=>card(alumniDirectory.find(p=>p.name===name))).join('');
  const rest=people.filter(p=>!featuredNames.includes(p.name));
  const cards=rest.map(card).join('');
  return pageWrap('Alumni Directory','<section class="alumni-intro"><div><div class="eyebrow">Alumni directory</div><h1>Alumni &amp; Contributors</h1></div><div class="alumni-intro-copy"><p>This directory includes former staff and guest contributors; not every person listed was a student alumnus. Archive dates refer to recorded issues, not graduation years or complete tenures.</p></div></section><form class="alumni-filters" data-alumni-filter role="search" aria-label="Search alumni directory"><label for="alumni-query">Search the directory<input id="alumni-query" type="search" name="q" value="'+esc(query)+'" placeholder="Name, work, or year"></label><label for="alumni-field">Field<select id="alumni-field" name="field"><option value="">All fields</option>'+options+'</select></label><label for="alumni-role">Role at The Politic<select id="alumni-role" name="role"><option value="">All roles</option>'+roleOptions+'</select></label><label for="alumni-era">Era<select id="alumni-era" name="era"><option value="">All eras</option>'+eraOptions+'</select></label><button class="button button-solid" type="submit">Search directory</button>'+(filtering?'<a class="alumni-clear" href="/alumni/">Clear filters</a>':'')+'</form>'+(featuredCards?'<section class="alumni-featured" aria-labelledby="alumni-featured-heading"><h2 id="alumni-featured-heading">Notable alumni</h2><div class="alumni-featured-grid">'+featuredCards+'</div></section>':'')+'<div class="alumni-directory-heading"><h2>'+(featuredCards?'More alumni &amp; contributors':'Selected directory')+'</h2><p role="status">'+people.length+' of '+alumniDirectory.length+' profiles · Alphabetical by surname</p></div>'+(people.length?'<div class="alumni-grid">'+cards+'</div>':'<div class="alumni-empty"><h3>No matching profiles</h3><p>Try a different name or field, or <a href="/alumni/">view the full selection</a>.</p></div>')+'<aside class="alumni-bottom"><div><h2>Explore the wider story</h2><p>This is a selected directory, not a complete list of everyone who has contributed to The Politic.</p></div><div><a href="/authors/">All staffers →</a><a href="/archive/">Read the archive →</a><a href="/team/">Meet the current team →</a></div></aside>','ABOUT');
}
// One masthead at a time, like a print masthead: /masthead/ is the newest, /masthead/<year>/ the others.
const nameKey=name=>String(name).normalize('NFKD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z]/g,'');
function mastheadPage() {
  const masthead=route.value?mastheads.find(m=>m.year===route.value):mastheads[0];
  if(!masthead)return notFound();
  const span=year=>year.replace('-','–');
  const authorSlugs=new Map();
  for(const author of Object.values(state.authors))if(!authorSlugs.has(nameKey(author.name)))authorSlugs.set(nameKey(author.name),author.slug);
  const person=entry=>{
    const [,name,note]=entry.match(/^(.*?)(?:\s+\((.+)\))?$/);
    const slug=mastheadAuthorLinks[name]||authorSlugs.get(nameKey(name));
    return (slug?'<a href="/author/'+encodeURIComponent(slug)+'/">'+esc(name)+'</a>':esc(name))+(note?' ('+esc(note)+')':'');
  };
  const names=list=>{const people=list.map(person);return people.length<3?people.join(' &amp; '):people.slice(0,-1).join(', ')+', &amp; '+people.at(-1);};
  const years=mastheads.map(m=>'<a href="/masthead/'+(m===mastheads[0]?'':encodeURIComponent(m.year)+'/')+'"'+(m===masthead?' aria-current="page"':'')+'>'+esc(span(m.year))+'</a>').join(', ');
  const title='Masthead '+span(masthead.year);
  return pageWrap(masthead===mastheads[0]?'Masthead':title,'<div class="masthead-page"><div class="eyebrow">About</div><h1>Masthead</h1>'
    +'<p class="masthead-years">Click to view previous mastheads: '+years+'. For earlier mastheads, check the <a href="/archive/">History &amp; Archive</a>.</p>'
    +'<section class="masthead-year" aria-labelledby="masthead-year-heading"><h2 id="masthead-year-heading">'+esc(title)+'</h2><ul class="masthead-roles">'
    +masthead.roles.map(([role,list])=>'<li><span class="masthead-role">'+esc(role)+'</span>: '+names(list)+'</li>').join('')
    +'</ul></section></div>','','The editors, writers, and staff of The Politic, '+span(masthead.year)+'.');
}
function teamPage() {
  const leadershipNames=new Set(teamRows.flatMap(row=>row.names));
  const rows=[...teamRows.map(row=>({...row,people:row.names.map(name=>teamBios.find(p=>p.name===name))})),{id:'staff',title:'Editorial & Operations',people:teamBios.filter(p=>!leadershipNames.has(p.name))}];
  const personCard=(p,showPortrait)=>{
    const a=Object.values(state.authors).find(a=>a.name===p.name);
    const initials=p.name.split(/\s+/).filter(Boolean).map(part=>part[0]).slice(0,2).join('').toUpperCase();
    const portrait=p.image?'<img src="'+esc(p.image)+'" alt="'+esc(p.name)+'" loading="lazy">':showPortrait?'<div class="person-photo-placeholder" role="img" aria-label="No portrait supplied for '+esc(p.name)+'">'+esc(initials)+'</div>':'';
    return '<article class="team-bio-card">'+portrait+'<div class="eyebrow">'+esc(p.section)+'</div><h3>'+(a?'<a href="/author/'+encodeURIComponent(a.slug)+'/">'+esc(p.name)+'</a>':esc(p.name))+'</h3><p class="team-bio-role">'+esc(p.role)+'</p>'+(p.bio?'<p class="team-bio-copy">'+esc(p.bio)+'</p>':'')+'</article>';
  };
  return pageWrap('The Team',sectionHeader('The Team')+rows.map(row=>'<section class="team-roster-section" aria-labelledby="team-'+row.id+'-heading"><h2 class="team-row-heading" id="team-'+row.id+'-heading">'+esc(row.title)+'</h2><div class="team-bio-grid team-row-'+row.id+'">'+row.people.map(p=>personCard(p,row.id!=='managing')).join('')+'</div></section>').join('')+'<section class="subsection"><a class="button button-outline" href="/page/our-team/">Read the masthead →</a> <a class="button button-outline" href="/authors/">All staffers →</a> <a class="button button-outline" href="/alumni/">Alumni directory →</a></section>','ABOUT');
}
// Dates and wording follow the publication's own history page (/page/our-history/).
const historyTimeline=[
  ['1947','Students found the Yale Political Journal: A Magazine of Student Opinion.'],
  ['1979','Robert Kagan ’80 revives the publication as the Yale Political Monthly.'],
  ['2001','Students relaunch it as The Politic after the 2000 presidential election.'],
  ['2014','Interviews with more than 100 diplomats are published as the book Diplomatic Discourse.'],
  ['2017','The Politic releases its first documentary, Resettled: New Haven’s Refugee Community.'],
  ['Today','Long-form reporting in print, with daily articles and multimedia online.']
];
function historyPage() {
  const issueYear=issue=>Number((issue.era.match(/\d{4}/)||[])[0])||0;
  // The catalog runs newest first, so reversing it gives each decade's earliest readable issue.
  const readable=[...issueCatalog].reverse().filter(i=>issueYear(i)>0&&issueCovers[i.id]?.url&&(i.pdf||issueEmbedUrl(i))).sort((a,b)=>issueYear(a)-issueYear(b));
  const decades=new Map();
  for(const issue of readable){const decade=Math.floor(issueYear(issue)/10)*10;if(decade&&!decades.has(decade))decades.set(decade,issue);}
  const first=readable[0];
  const cover=(issue,cls='')=>{const c=issueCovers[issue.id];return '<img'+(cls?' class="'+cls+'"':'')+' src="'+esc(c.url)+'" alt="Front cover of '+esc(issueDisplayName(issue))+'" width="'+c.width+'" height="'+c.height+'" loading="lazy" decoding="async">';};
  const voices=(typeof alumniFeatured==='object'?alumniFeatured:[]).slice(0,4).map(f=>({...f,person:alumniDirectory.find(p=>p.name===f.name)})).filter(v=>v.person);
  const timeline='<ol class="history-timeline">'+historyTimeline.map(([year,text])=>'<li><b>'+esc(year)+'</b><p>'+esc(text)+'</p></li>').join('')+'</ol>';
  const archiveFeature=first?'<section class="history-section"><h2>From the archive</h2><div class="history-archive-feature"><a href="/issue/'+encodeURIComponent(first.id)+'/">'+cover(first)+'</a><div><div class="eyebrow red">The first issue</div><h3>'+esc(issueDisplayName(first))+'</h3><p>Read the first issue of the Yale Political Journal, page by page, in the on-site reader.</p><a class="arrow-link" href="/issue/'+encodeURIComponent(first.id)+'/">Read the issue →</a></div></div></section>':'';
  const voicesSection=voices.length?'<section class="history-section"><h2>Notable alumni</h2><div class="history-voices">'+voices.map(v=>'<a href="/alumni/"><img src="'+esc(v.photo)+'" alt="'+esc(v.name)+'" width="480" height="600" loading="lazy"><b>'+esc(v.name)+'</b><span>'+esc(v.person.role)+', '+esc(v.person.years)+'</span></a>').join('')+'</div><a class="arrow-link" href="/alumni/">See the alumni directory →</a></section>':'';
  const decadeRow=decades.size?'<h3 class="history-subhead">Browse by decade</h3><div class="history-decades">'+[...decades].map(([decade,issue])=>'<a href="/issue/'+encodeURIComponent(issue.id)+'/"><span>'+decade+'s</span>'+cover(issue)+'<b>Read issue →</b></a>').join('')+'</div>':'';
  const html='<div class="history-page">'
    +'<section class="history-hero"><div><div class="eyebrow red">About</div><h1>The Politic, since 1947</h1><a class="arrow-link" href="/page/our-history/">Read the full history →</a></div><blockquote class="history-quote"><p>“We have coined as our by-line, ‘a magazine of student opinion,’ presupposing that student opinion is worthy of separation from the attitudes of other groups and that it is worthy as well of attention and study.”</p><cite>The founding editors, 1947</cite></blockquote></section>'
    +'<section class="history-section"><h2>Our history</h2>'+timeline+'</section>'
    +'<div class="history-columns">'+archiveFeature+voicesSection+'</div>'
    +'<section class="history-section"><h2>Explore the archive</h2><form class="history-search" data-history-search role="search" aria-label="Search the archive"><input type="search" name="q" aria-label="Search the archive" placeholder="Search articles, writers, and topics" required><button class="button button-solid" type="submit">Search</button></form>'+decadeRow+'<p class="history-all-issues"><a class="arrow-link" href="/archive/">View all issues →</a></p></section>'
    +'<section class="history-section"><h2>More about The Politic</h2><div class="history-links"><a href="/team/">The team</a><a href="/masthead/">Mastheads</a><a href="/alumni/">Alumni</a><a href="/authors/">Past staff</a><a href="/join/">Interested in joining?</a><a href="/page/contact/">Contact</a><a href="https://elischolar.library.yale.edu/politic/" target="_blank" rel="noopener noreferrer">Yale digital archive ↗</a></div></section>'
    +'</div>';
  return pageWrap('Our History',html,'ABOUT','The Politic traces its roots to 1947, when Yale students founded the Yale Political Journal: A Magazine of Student Opinion.');
}
function archiveIssueCard(issue) {
  const cover=issueCovers[issue.id],titleId='issue-title-'+issue.id;
  const preview=cover?.url?'<img src="'+esc(cover.url)+'" alt="Front cover of '+esc(issue.title)+'" width="'+cover.width+'" height="'+cover.height+'" loading="lazy" decoding="async">':'<span class="image-unavailable">Cover preview unavailable</span>';
  return '<article class="issue-catalog-card"><a class="issue-catalog-link" href="/issue/'+esc(issue.id)+'/" aria-labelledby="'+esc(titleId)+'"><div class="issue-cover-preview">'+preview+'</div><h2 id="'+esc(titleId)+'">'+esc(issueDisplayName(issue))+'</h2></a><p>'+esc(issue.era)+(issue.pageCount?' · '+issue.pageCount+' pages':'')+'</p></article>';
}
function archive() {
  const year=route.params.get('year')||'',format=route.params.get('format')||'';
  const print=issueCatalog.filter(i=>i.pdf||issueEmbedUrl(i));
  const issues=print.filter(i=>(!year||i.era.includes(year))&&(!format||(format==='pdf'?i.pdf:!i.pdf&&issueEmbedUrl(i))));
  const collections=issueCatalog.filter(i=>!i.pdf&&!issueEmbedUrl(i)&&i.categorySlug&&(!year||i.era.includes(year)));
  const years=[...new Set(issueCatalog.flatMap(i=>i.era.match(/\d{4}/g)||[]))].sort().reverse();
  const filters='<form data-archive-filter class="filter-bar"><label>Year <select name="year"><option value="">All years</option>'+years.map(y=>'<option '+(y===year?'selected':'')+'>'+y+'</option>').join('')+'</select></label><label>Format <select name="format"><option value="">All print editions</option><option value="pdf" '+(format==='pdf'?'selected':'')+'>PDF editions</option><option value="issuu" '+(format==='issuu'?'selected':'')+'>Online reader</option></select></label><button class="button button-outline">Apply</button></form>';
  const sourceNote='<p>Browse print issues from The Politic’s archive. Select a cover to read the edition.</p>';
  const printGrid='<section class="subsection">'+sectionRule('Print Archive')+sourceNote+filters+'<p class="archive-result-count">'+issues.length+' print editions</p><div class="issue-catalog-grid issue-cover-grid">'+issues.map(archiveIssueCard).join('')+'</div>'+(!issues.length?'<p>No print editions match these filters.</p>':'')+'</section>';
  const articleGrid=!format&&collections.length?'<section class="subsection">'+sectionRule('Article Collections')+'<p>Explore articles published as part of these collections.</p><div class="issue-catalog-grid">'+collections.map(i=>'<article class="issue-catalog-card"><h2><a href="/issue/'+encodeURIComponent(i.id)+'/">'+esc(issueDisplayName(i))+'</a></h2></article>').join('')+'</div></section>':'';
  return pageWrap('History & Archive',sectionHeader('Since 1947')+'<div class="archive-intro"><p>Explore the publication’s history and its archive of student journalism.</p><a class="button button-outline" href="/page/our-history/">Read our history →</a> <a class="button button-outline" href="/search/">Search all articles →</a></div>'+printGrid+articleGrid,'ISSUES');
}
function issueEmbedUrl(issue) {
  if(!issue?.pdf&&issueCovers[issue?.id]?.status==='unavailable')return '';
  try{const u=new URL(issue.issuuEmbed||'');return u.protocol==='https:'&&u.hostname==='e.issuu.com'&&u.pathname==='/embed.html'&&['theyalepolitic','thepolitic'].includes(u.searchParams.get('u'))&&u.searchParams.get('d')?u.href:'';}catch{return '';}
}
function issuuFrameMarkup(issue) {
  const embed=issueEmbedUrl(issue);if(!embed)return '';
  return '<iframe class="issue-issuu-frame" title="'+esc(issue.title)+' — Issuu print reader" src="'+esc(embed)+'" loading="lazy" allow="fullscreen" allowfullscreen></iframe>';
}
function issuuReader(issue,optional=false) {
  const embed=issueEmbedUrl(issue);if(!embed)return '';
  const explanation=optional?'The publisher also offers this edition in a web reader.':'This digital edition is hosted by the publisher.';
  const action=optional?'<button class="button button-outline" data-load-issuu="'+esc(issue.id)+'">Open Issuu reader</button> ':'';
  const player=optional?'<div class="issuu-player-slot"></div>':issuuFrameMarkup(issue);
  return '<section class="issuu-fallback" aria-label="Digital edition"><h2>'+(optional?'Other reading option':'Read this edition')+'</h2><p>'+explanation+'</p><div class="issuu-reader-actions">'+action+'<a class="arrow-link" href="'+esc(issue.issuuSource)+'" target="_blank" rel="noopener">Open in a new tab ↗</a></div>'+player+'</section>';
}
function issuePage(id) {
  const issue=issueCatalog.find(i=>i.id===id||i.aliases?.includes(id));if(!issue)return notFound();
  const pdf=issue.pdf?localMedia(issue.pdf):'';
  const external=pdf&&new URL(pdf,location.href).origin!==location.origin;
  const main=issue.categorySlug?mainArticles(issue.categorySlug):[];
  const collection=(main.length?'<section class="subsection issue-main-articles">'+sectionRule('In this issue')+'<div class="analysis-grid">'+main.map(p=>card(p)).join('')+'</div></section>':'')+(issue.categorySlug?'<p><a class="arrow-link" href="/section/'+esc(issue.categorySlug)+'/">Read '+(main.length?'all of ':'')+'this issue’s articles →</a></p>':'');
  const noScan=issue.categorySlug?'<div class="issue-reader-empty"><h2>Online articles are available for this issue.</h2><p>The digital scan is not available here yet. Browse stories from this collection instead.</p>'+collection+'</div>':'<div class="issue-reader-empty"><h2>This digital edition is not available online.</h2><p>We do not have a verified PDF or working Issuu reader for this edition yet.</p></div>';
  const reader=pdf?'<div class="reader-actions"><a class="button button-solid" href="'+esc(pdf)+'" target="_blank" rel="noopener">Open PDF / print ↗</a>'+(!external?'<a class="button button-outline" href="'+esc(pdf)+'" download>Download PDF</a>':'<p>Official Yale PDF'+(issue.sizeLabel?' · '+esc(issue.sizeLabel):'')+'. Yale may require opening its download in a separate tab.</p>')+'</div><div class="issue-reader-canvas"><div class="issue-pdf-reader" data-pdf-cover="'+(issue.record?2:1)+'" data-pdf-url="'+esc(pdf)+'"><p class="pdf-reader-loading" role="status">Loading the print edition…</p></div></div>'+issuuReader(issue,true):issueEmbedUrl(issue)?issuuReader(issue):noScan;
  return pageWrap(issueDisplayName(issue),'<div class="issue-reader-top"><div><div class="eyebrow">'+(pdf||issueEmbedUrl(issue)?'Print edition':'Article collection')+'</div><h1>'+esc(issueDisplayName(issue))+'</h1><p>'+esc(issue.era)+'</p></div><a class="button button-outline" href="/archive/">← Back to archive</a></div>'+reader+(pdf||issueEmbedUrl(issue)?collection:'')+'<p class="source-page-links">'+(issue.record?'<a href="'+esc(issue.record)+'" target="_blank" rel="noopener">View the Yale archive record ↗</a>':'')+'</p>','ISSUES');
}
function searchPage() {
  const q=route.value.trim().toLowerCase(),type=route.params.get('type')||'articles',section=route.params.get('section')||'',year=route.params.get('year')||'',tag=route.params.get('tag')||'';
  const words=q.split(/\s+/).filter(Boolean);
  const matches=text=>words.every(w=>text.toLowerCase().includes(w));
  const wordBodies=type==='articles'?words.map(bodyMatches):[];
  const articleMatches=p=>{const text=(p.title+' '+p.excerpt+' '+p.author.name+' '+p.categories.map(c=>c.name).join(' ')+' '+p.tags.map(t=>t.name).join(' ')).toLowerCase();return words.every((w,i)=>text.includes(w)||wordBodies[i]?.has(p.id));};
  let rows;
  if(type==='authors')rows=Object.values(state.authors).filter(a=>matches(a.name+' '+a.description)).map(a=>({title:a.name,url:'/author/'+encodeURIComponent(a.slug)+'/',description:a.description||''}));
  else if(type==='pages')rows=state.pages.filter(p=>matches(p.title+' '+strip(p.content))).map(p=>({title:p.title,url:'/page/'+encodeURIComponent(p.slug)+'/',description:p.excerpt}));
  else if(type==='issues')rows=issueCatalog.filter(i=>matches(issueDisplayName(i)+' '+i.era)).map(i=>({title:issueDisplayName(i),url:'/issue/'+i.id+'/',description:i.pdf?'Print edition':'Article collection'}));
  else rows=state.posts.filter(p=>(!year||p.date.startsWith(year))&&(!section||hasCategory(p,section))&&(!tag||p.tags.some(t=>t.slug===tag))&&articleMatches(p));
  const result=paginate(rows);
  const years=[...new Set(state.posts.map(p=>p.date.slice(0,4)))];
  const catOptions=Object.values(state.categories).filter(c=>c.count).sort((a,b)=>a.name.localeCompare(b.name));
  const tabs=['articles','authors','pages','issues'].map(t=>'<a class="'+(type===t?'active':'')+'" href="'+routeLink('search',route.value,t==='articles'?{type:t,year,section}:{type:t})+'">'+t+'</a>').join('');
  const filterForm=type==='articles'?'<form class="filter-bar" data-search-filters><label>Section<select name="section"><option value="">All sections</option>'+catOptions.map(c=>'<option value="'+esc(c.slug)+'"'+(section===c.slug?' selected':'')+'>'+esc(c.name)+'</option>').join('')+'</select></label><label>Year<select name="year"><option value="">All years</option>'+years.map(y=>'<option value="'+y+'"'+(year===y?' selected':'')+'>'+y+'</option>').join('')+'</select></label><button class="button button-outline">Apply filters</button><a href="'+routeLink('search',route.value)+'">Clear filters</a></form>':'';
  return pageWrap('Search The Politic',sectionHeader('Search The Politic','Search reporting, contributors, pages, and print issues.')+'<form class="search-box" data-search-form><input name="q" type="search" aria-label="Search The Politic" value="'+esc(route.value)+'" placeholder="Search the archive…"><button class="button button-solid">Search</button></form><nav class="search-tabs" aria-label="Result type">'+tabs+'</nav>'+filterForm+'<div class="result-count" role="status">'+rows.length+' results'+(q?' for “'+esc(route.value)+'”':'')+'</div>'+result.rows.map(p=>p.url?'<article class="directory-row"><h2><a href="'+p.url+'">'+esc(p.title)+'</a></h2><p>'+esc(p.description||'')+'</p></article>':listItem(p)).join('')+(!rows.length?'<div class="empty-state">No results. Try fewer words or clear the filters.</div>':'')+result.controls);
}
const readSaved=()=>{try{const value=JSON.parse(localStorage.getItem('politic-saved')||'[]');return Array.isArray(value)?value:[];}catch{return [];}};
function savedPage() {
  const ids=readSaved(),result=paginate(state.posts.filter(p=>ids.includes(p.id)));
  return pageWrap('Saved Articles',sectionHeader('Saved Articles','Saved in this browser only.')+(result.rows.length?result.rows.map(listItem).join(''):'<p>No saved articles yet. Use “Save article” while reading.</p>')+result.controls);
}
function joinPage() {
  return pageWrap('Join The Politic',sectionHeader('Join The Politic')+'<div class="article-body"><p>Interested in contributing to The Politic? Contact the editorial team for current opportunities, meeting information, and submission guidelines.</p><p><a class="button button-solid" href="mailto:thepolitic@yale.edu?subject=Joining%20The%20Politic">Email thepolitic@yale.edu →</a></p><p><a href="/page/contact/">Contact and social accounts</a> · <a href="/competition/">High school competition</a></p></div>');
}
async function fetchJson(url) {
  if('DecompressionStream' in window){
    try{const packed=await fetch(url+'.gz',{cache:'no-cache'});if(packed.ok){if((packed.headers.get('content-encoding')||'').includes('gzip'))return await packed.json();return await new Response(packed.body.pipeThrough(new DecompressionStream('gzip'))).json();}}catch{/* Hosts without gzip assets use the ordinary JSON below. */}
  }
  const response=await fetch(url,{cache:'no-cache'});if(!response.ok)throw new Error('Could not load '+url+' ('+response.status+').');return response.json();
}
async function loadArticleChunk(slug) {
  const post=state.posts.find(p=>p.slug===slug);if(!post)return;
  const year=post.date.slice(0,4);
  if(!chunkPromises.has(year))chunkPromises.set(year,fetchJson('/data/articles/'+year+'.json').then(data=>Object.assign(state.articles,data)).catch(error=>{chunkPromises.delete(year);throw error;}));
  await chunkPromises.get(year);
}
function renderRoute() {
  const {name,value}=route;
  preferredSection=name==='section'?(value==='us-politics'?'national':value):['world','culture','opinion','interviews','photojournalism'].includes(name)?name:'';
  if(!name)return home();
  if(['article','interview'].includes(name))return value?articlePage(value):sectionPage('interviews');
  if(name==='opinion')return value?articlePage(value):sectionPage('opinion');
  if(name==='section')return sectionPage(value);
  if(name==='topic')return topicPage(value);
  if(['world','culture','us-politics','photojournalism'].includes(name))return sectionPage(name);
  if(name==='interviews')return sectionPage('interviews');
  if(name==='multimedia')return multimedia();
  if(['archive','issues'].includes(name))return archive();
  if(name==='history')return historyPage();
  if(name==='issue')return issuePage(value);
  if(name==='author')return authorPage(value);
  if(name==='authors')return authorsPage();
  if(name==='alumni')return alumniPage();
  if(name==='team')return teamPage();
  if(['masthead','mastheads'].includes(name))return mastheadPage();
  if(name==='page')return pageContent(value);
  if(['competition','high-school-competition'].includes(name))return competitionPage();
  if(name==='search')return searchPage();
  if(name==='saved')return savedPage();
  if(name==='join')return joinPage();
  return notFound();
}
async function navigate() {
  const version=++routeVersion;
  renderedLocation=location.pathname+location.search;
  pdfCleanup();commentsCleanup();closeModal(false);
  try {
    route=parseRoute();
    if(['article','opinion','interview'].includes(route.name)&&route.value)await loadArticleChunk(route.value);
    if(route.name==='search'&&route.value&&(route.params.get('type')||'articles')==='articles'){
      app.setAttribute('aria-busy','true');await loadSearchShards(route.value);
    }
    if(version!==routeVersion)return;
    app.innerHTML=renderRoute();app.removeAttribute('aria-busy');bind();
    const heading=app.querySelector('main h1');if(heading){heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true});}
    if(route.anchor)requestAnimationFrame(()=>document.getElementById(route.anchor)?.scrollIntoView());
    else window.scrollTo(0,0);
  } catch(error) {
    if(version!==routeVersion)return;
    app.removeAttribute('aria-busy');
    app.innerHTML=shell('<div class="shell page empty-state"><h1>This page could not be loaded.</h1><p>Please try again. Your saved articles have not changed.</p><button class="button button-solid" data-retry>Retry</button> <a href="/">Return home</a></div>');
    app.querySelector('[data-retry]').addEventListener('click',navigate);console.error(error);
  }
}
function closeNavMenus(except) {
  document.querySelectorAll('[data-nav-item]').forEach(n=>{if(n!==except){n.classList.remove('open');n.querySelector('button')?.setAttribute('aria-expanded','false');const menu=n.querySelector('[data-nav-menu]');if(menu)menu.hidden=true;}});
}
function bindNavMenus() {
  document.querySelectorAll('[data-nav-item]').forEach(item=>{
    let timer;
    const toggle=item.querySelector('[data-nav-toggle]');
    const menu=item.querySelector('[data-nav-menu]');
    const set=open=>{clearTimeout(timer);if(open)closeNavMenus(item);item.classList.toggle('open',open);toggle?.setAttribute('aria-expanded',String(open));if(menu)menu.hidden=!open;};
    item.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')set(true);});
    item.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')timer=setTimeout(()=>set(false),120);});
    item.addEventListener('focusout',e=>{if(!item.contains(e.relatedTarget))set(false);});
    toggle?.addEventListener('click',()=>set(!item.classList.contains('open')));
    item.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{set(false);app.querySelector('.nav-links')?.classList.remove('open');app.querySelector('[data-menu]')?.setAttribute('aria-expanded','false');}));
    item.addEventListener('keydown',e=>{if(e.key==='Escape'){set(false);toggle?.focus();}if(e.key==='ArrowDown'){e.preventDefault();set(true);item.querySelector('[data-nav-menu] a')?.focus();}});
  });
}
function closeModal(restore=true) {if(!modalRoot.firstChild)return;modalRoot.innerHTML='';document.body.style.overflow='';if(restore)modalReturn?.focus();}
function openSearch() {
  modalReturn=document.activeElement;
  modalRoot.innerHTML='<div class="modal-backdrop"><div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="search-title"><button class="modal-close" aria-label="Close search">×</button><h2 id="search-title">Search The Politic</h2><form><label for="modal-query">Articles, authors, and ideas</label><input id="modal-query" name="q" type="search" required><button class="button button-solid">Search</button></form></div></div>';
  document.body.style.overflow='hidden';modalRoot.querySelector('input').focus();
  modalRoot.querySelector('form').addEventListener('submit',e=>{e.preventDefault();const q=e.currentTarget.elements.q.value.trim();closeModal();go(routeLink('search',q));});
  modalRoot.querySelector('.modal-close').addEventListener('click',()=>closeModal());
  modalRoot.querySelector('.modal-backdrop').addEventListener('click',e=>{if(e.target===e.currentTarget)closeModal();});
  modalRoot.querySelector('[role=dialog]').addEventListener('keydown',e=>{
    if(e.key==='Escape')closeModal();
    if(e.key==='Tab'){const nodes=[...modalRoot.querySelectorAll('button,input')];const first=nodes[0],last=nodes.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}
  });
}
async function mountPdfReader(node) {
  let disposed=false,reader;
  pdfCleanup=()=>{disposed=true;reader?.destroy();};
  try{
    const [pdfjs,book]=await Promise.all([import('/assets/pdfjs/pdf.min.mjs'),import('/magazine-reader.mjs?v=20260922-book')]);
    if(disposed)return;
    pdfjs.GlobalWorkerOptions.workerSrc='/assets/pdfjs/pdf.worker.min.mjs';
    reader=book.createMagazineReader(node,{pdfjs,coverPage:Number(node.dataset.pdfCover)||1});
    await reader.ready;
  }catch(error){
    if(!disposed){node.classList.add('pdf-reader-failed');node.innerHTML='<div class="issue-reader-empty"><h2>The reader could not load.</h2><p>Use “Open PDF / print” above to read the original PDF.</p></div>';}
  }
}
function loadIssuuReader(button) {
  const issue=issueCatalog.find(i=>i.id===button.dataset.loadIssuu),url=issue&&issueEmbedUrl(issue);
  if(!url)return;
  const slot=button.closest('.issuu-fallback')?.querySelector('.issuu-player-slot');if(!slot||slot.firstChild)return;
  const frame=document.createElement('iframe');frame.className='issue-issuu-frame';frame.title=issue.title+' — Issuu print reader';frame.src=url;
  frame.setAttribute('loading','lazy');frame.setAttribute('allow','fullscreen');frame.setAttribute('allowfullscreen','');
  slot.append(frame);button.disabled=true;button.textContent='Issuu reader loaded';
}
async function mountGuestComments(node) {
  let disposed=false,comments;
  commentsCleanup=()=>{disposed=true;comments?.destroy();};
  try {
    const module=await import('/comments.mjs?v=20260929-audit2');
    if(disposed)return;
    comments=module.mountComments(node);
  } catch(error) {
    if(!disposed)node.innerHTML='<h2 id="comments-heading">Join the conversation</h2><p>Comments could not load. Please refresh the page to try again.</p>';
  }
}
function bind() {
  bindNavMenus();
  app.querySelectorAll('[data-comments-post]').forEach(mountGuestComments);
  app.querySelectorAll('[data-search]').forEach(b=>b.addEventListener('click',openSearch));
  app.querySelectorAll('[data-join]').forEach(b=>b.addEventListener('click',()=>go('/join/')));
  const menu=app.querySelector('[data-menu]');menu?.setAttribute('aria-expanded','false');menu?.addEventListener('click',()=>{const links=app.querySelector('.nav-links');links.classList.toggle('open');const open=links.classList.contains('open');menu.setAttribute('aria-expanded',String(open));if(!open)closeNavMenus();});
  app.querySelector('[data-search-form]')?.addEventListener('submit',e=>{e.preventDefault();const params=Object.fromEntries(['type','year','section','text'].filter(k=>route.params.get(k)).map(k=>[k,route.params.get(k)]));go(routeLink('search',e.currentTarget.elements.q.value.trim(),params));});
  app.querySelector('[data-search-filters]')?.addEventListener('submit',e=>{e.preventDefault();const params=Object.fromEntries(new FormData(e.currentTarget));params.type='articles';go(routeLink('search',route.value,params));});
  app.querySelector('[data-archive-filter]')?.addEventListener('submit',e=>{e.preventDefault();go(routeLink('archive','',Object.fromEntries(new FormData(e.currentTarget))));});
  app.querySelector('[data-history-search]')?.addEventListener('submit',e=>{e.preventDefault();go(routeLink('search',e.currentTarget.elements.q.value.trim()));});
  app.querySelector('[data-staffer-search]')?.addEventListener('submit',e=>{e.preventDefault();go(routeLink('authors','',{q:e.currentTarget.elements.q.value.trim()}));});
  app.querySelector('[data-alumni-filter]')?.addEventListener('submit',e=>{e.preventDefault();const form=e.currentTarget;go(routeLink('alumni','',{q:form.elements.q.value.trim(),field:form.elements.field.value,role:form.elements.role?.value||'',era:form.elements.era?.value||''}));});
  app.querySelector('[data-copy]')?.addEventListener('click',async e=>{const url=location.origin+'/article/'+encodeURIComponent(route.value)+'/';try{await navigator.clipboard.writeText(url);e.target.textContent='Link copied';}catch{const status=app.querySelector('.share-status');status.textContent='Copy this address: '+url;}});
  app.querySelector('[data-save]')?.addEventListener('click',e=>{const id=Number(e.target.dataset.save);const list=readSaved();const saved=!list.includes(id);try{localStorage.setItem('politic-saved',JSON.stringify(saved?[...list,id]:list.filter(n=>n!==id)));e.target.textContent=saved?'Saved':'Save article';e.target.setAttribute('aria-pressed',String(saved));}catch{app.querySelector('.share-status').textContent='Saving is unavailable in this browser.';}});
  app.querySelectorAll('img').forEach(img=>{img.addEventListener('error',()=>{const note=document.createElement('span');note.className='image-unavailable';note.textContent='Image unavailable';img.replaceWith(note);},{once:true});});
  app.querySelectorAll('[data-pdf-url]').forEach(mountPdfReader);
  app.querySelectorAll('[data-load-issuu]').forEach(button=>button.addEventListener('click',()=>loadIssuuReader(button)));
  app.querySelector('[data-skip]')?.addEventListener('click',e=>{e.preventDefault();app.querySelector('main')?.focus();});
}
// Same-site page links render in place; files (PDFs, images, moderate.php) and the API load normally.
const isAppPath=pathname=>!/^\/(?:api|assets|data)\//.test(pathname)&&!/\.[a-z0-9]{2,5}$/i.test(pathname);
app.addEventListener('click',event=>{
  const link=event.target.closest('a[href]');
  if(!link||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||link.target||link.hasAttribute('download'))return;
  let url;try{url=new URL(link.href,location.href);}catch{return;}
  if(url.origin!==location.origin||!isAppPath(url.pathname))return;
  // An in-page anchor on the current page scrolls without re-rendering.
  if(url.pathname===location.pathname&&url.search===location.search&&url.hash&&!url.hash.startsWith('#/'))return;
  event.preventDefault();go(url.pathname+url.search+url.hash);
});
let renderedLocation='';
function locationChanged() {
  if(location.hash.startsWith('#/')){history.replaceState({},'',legacyHashPath(location.hash));navigate();return;}
  if(location.pathname+location.search===renderedLocation){
    if(location.hash.length>1)document.getElementById(decodedSlug(location.hash.slice(1)))?.scrollIntoView();
    return;
  }
  navigate();
}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('[data-nav-item]'))closeNavMenus();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeNavMenus();const menu=app.querySelector('[data-menu]');app.querySelector('.nav-links')?.classList.remove('open');menu?.setAttribute('aria-expanded','false');}});
// The published index stores each category, tag, and author once; posts refer to them by id.
// Keep in step with hydrateIndex() in scripts/site-index-format.mjs.
function hydrateIndex(index) {
  if(index.format!==2)return index;
  for(const post of index.posts){
    post.author=index.authors[post.author]||{id:post.author,name:'The Politic'};
    post.categories=post.categories.map(id=>index.categories[id]).filter(Boolean);
    post.tags=post.tags.map(id=>index.tags[id]).filter(Boolean);
    post.link='https://thepolitic.org/'+post.slug+'/';
  }
  delete index.format;
  return index;
}
async function init() {
  try {
    const [index,media,issues,covers]=await Promise.all([fetchJson('/data/site-index.json'),fetchJson('/data/media-map.json'),fetchJson('/data/issues.json'),fetchJson('/data/issue-covers.json').catch(()=>({}))]);
    const data=hydrateIndex(index);
    state={...data,articles:{},categoryIds:Object.fromEntries(Object.values(data.categories).map(c=>[c.slug,c.id]))};manifest=media;issueCatalog=issues;issueCovers=covers;
    // Bookmarks and shared links from the earlier #/ version open at their permanent address.
    if(location.hash.startsWith('#/'))history.replaceState({},'',legacyHashPath(location.hash));
    window.addEventListener('popstate',locationChanged);window.addEventListener('hashchange',locationChanged);
    await navigate();
  }catch(error){app.innerHTML='<div class="shell page"><h1>The site could not load its content.</h1><p>Please refresh to try again.</p><button onclick="location.reload()">Retry</button></div>';console.error(error);}
}
init();
