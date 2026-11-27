const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.join(__dirname,'dist'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const html=read('index.html'),css=read('style.css'),js=read('app.js');
const passed=[];
function check(name,fn){try{fn();passed.push(name)}catch(e){console.error('FAIL: '+name+' — '+e.message);process.exit(1)}}

check('asset references',()=>{
  for(const ref of [...html.matchAll(/(?:src|href)="(assets\/[^"#]+|[\w.-]+\.(?:css|js))"/g)].map(m=>m[1]))assert(fs.existsSync(path.join(root,ref)),ref+' missing');
  for(const ref of [...css.matchAll(/url\(['"]?(assets\/[^'"\)]+)['"]?\)/g)].map(m=>m[1]))assert(fs.existsSync(path.join(root,ref)),ref+' missing');
});
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
check('unique IDs',()=>assert.equal(new Set(ids).size,ids.length,'duplicate IDs'));
check('anchors',()=>{for(const m of html.matchAll(/href="#([^"]+)"/g))assert(ids.includes(m[1]),'broken anchor '+m[1])});
check('4 animals',()=>assert.equal((html.match(/data-animal=/g)||[]).length,4,'data-animal count'));
check('development disclosures',()=>{assert(html.includes('확장 후보'),'"확장 후보" missing');assert(html.includes('출시일 및 지원 플랫폼 미정'),'"출시일 및 지원 플랫폼 미정" missing')});
check('JS syntax',()=>new Function(js));

// 움직임 끔: CSS 에 prefers-reduced-motion: reduce 미디어 블록이 있어야 한다
const stripCss=s=>s.replace(/\/\*[\s\S]*?\*\//g,'');
check('reduced-motion CSS',()=>assert(/@media[^{]*\(\s*prefers-reduced-motion\s*:\s*reduce\s*\)[^{]*\{/.test(stripCss(css)),'style.css has no @media (prefers-reduced-motion: reduce) block'));

// 움직임 끔: app.js 가 matchMedia 로 prefers-reduced-motion 을 읽어야 한다 (주석 안의 문자열은 제외)
const stripJs=s=>s.replace(/\/\*[\s\S]*?\*\//g,'').replace(/^\s*\/\/.*$/gm,'');
check('reduced-motion JS',()=>assert(/matchMedia\s*\(\s*['"`]\s*\(\s*prefers-reduced-motion\s*:\s*reduce\s*\)\s*['"`]/.test(stripJs(js)),"app.js does not read matchMedia('(prefers-reduced-motion: reduce)')"));

// 외부 로드 0: 스크립트·스타일·폰트를 http(s):// 또는 // 주소에서 불러오지 않는다 (일반 <a> 링크는 대상 아님)
const EXT=String.raw`(?:https?:)?\/\/`;
function cssExternal(s,where){
  s=stripCss(s);const hits=[];
  for(const m of s.matchAll(new RegExp(String.raw`@import\s+(?:url\(\s*)?['"]?(${EXT}[^'")\s]+)`,'gi')))hits.push(where+' @import '+m[1]);
  for(const m of s.matchAll(new RegExp(String.raw`url\(\s*['"]?(${EXT}[^'")\s]+)`,'gi')))if(!hits.some(h=>h.endsWith(' '+m[1])))hits.push(where+' url() '+m[1]);
  return hits;
}
check('no external loads',()=>{
  const hits=[];
  for(const m of html.matchAll(/<script\b[^>]*\ssrc\s*=\s*["']?([^"'\s>]+)/gi))if(new RegExp('^'+EXT,'i').test(m[1]))hits.push('index.html <script src> '+m[1]);
  for(const m of html.matchAll(/<link\b[^>]*>/gi)){const h=m[0].match(/\shref\s*=\s*["']?([^"'\s>]+)/i);if(h&&new RegExp('^'+EXT,'i').test(h[1]))hits.push('index.html <link href> '+h[1])}
  for(const m of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi))hits.push(...cssExternal(m[1],'index.html <style>'));
  for(const m of html.matchAll(/\sstyle\s*=\s*"([^"]*)"/gi))hits.push(...cssExternal(m[1],'index.html style=""'));
  hits.push(...cssExternal(css,'style.css'));
  const jsLoad=new RegExp(String.raw`(?:\bimport\s*\(\s*|\bfrom\s*|\bimport\s+|\bfetch\s*\(\s*|\bimportScripts\s*\(\s*|\bFontFace\s*\([^)]*?|\.src\s*=\s*|\.href\s*=\s*|setAttribute\s*\(\s*['"](?:src|href)['"]\s*,\s*)['"\`](${EXT}[^'"\`\s]+)`,'g');
  for(const m of stripJs(js).matchAll(jsLoad))hits.push('app.js '+m[1]);
  assert(hits.length===0,'external load(s): '+hits.join(', '));
});

// 외부 패키지 0: package.json 에 의존성 목록이 없어야 한다
check('no package dependencies',()=>{
  const pkg=JSON.parse(fs.readFileSync(path.join(__dirname,'package.json'),'utf8'));
  const bad=['dependencies','devDependencies','optionalDependencies','peerDependencies'].filter(k=>k in pkg&&Object.keys(pkg[k]||{}).length>0);
  assert(bad.length===0,'package.json declares '+bad.map(k=>k+' ('+Object.keys(pkg[k]).join(', ')+')').join(', '));
});

console.log('PASS: '+passed.join(', '));
