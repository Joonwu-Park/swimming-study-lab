const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const root=path.join(__dirname,'..'),ctx={window:{},URL};vm.createContext(ctx);
for(const name of ['content','checks','model','visuals','view'])vm.runInContext(fs.readFileSync(path.join(root,'assets',name+'.js'),'utf8'),ctx);
const M=ctx.window.SWIM,state=M.initial(),base=new URL('https://example.test/swimming-study-lab/');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const renderer=open=>ctx.window.createSwimView({M,state,base,url:id=>id==='home'?base.pathname:base.pathname+M.byId[id].path+'/',esc,isOpen:()=>open,isDisclosureOpen:()=>open,visible:()=>true});
test('the original 33-problem / 26-drill source is byte-for-byte preserved',()=>{
  const b=fs.readFileSync(path.join(root,'assets/content.js'));const sha=crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');assert.equal(sha,'715ab15a9d3c29ab4e50081e351fb100b0d5eff9');
});
test('document summaries toggle all 74 nodes and every node has a separate detail link',()=>{
  const html=renderer(false).tree(M.roots);assert.equal((html.match(/data-node=/g)||[]).length,74);assert.equal((html.match(/class="detail-link"/g)||[]).length,74);assert.equal((html.match(/aria-expanded="false"/g)||[]).length,74);assert.equal((html.match(/data-problem-body=/g)||[]).length,0);
  assert.ok(!/<summary[^>]*>\s*<a/.test(html));
});
test('all leaves expose full learning content without visiting a focus page',()=>{
  const V=renderer(true),html=V.tree(M.roots);assert.equal((html.match(/data-problem-body=/g)||[]).length,33);assert.ok(html.includes('data-log-form'));assert.ok(html.includes('data-list="track"'));
  for(const p of M.problems){assert.ok(html.includes('data-note="'+p.id+'"'));assert.ok(V.detail(p).includes(V.problemBody(p)));for(const id of p.drills)assert.ok(V.problemBody(p).includes(M.drills[id].method));}
});
test('leaf expansion state and explicit collapsed ancestor survive v1 normalization',()=>{
  const s=M.initial();s.opened=['folder:freestyle/body-position','0-0','single'];s.lastProblem='0-0';s.disclosures=['0-0:drill:stream'];const n=M.normalize(s);
  assert.equal(n.opened.join(','),s.opened.join(','));assert.ok(!n.opened.includes('folder:freestyle'));assert.equal(n.lastProblem,'0-0');assert.equal(n.disclosures[0],s.disclosures[0]);
});
test('visual mapping resolves all 33 problems, 26 drills and ten priority drill diagrams',()=>{
  const visuals=ctx.window.SWIM_VISUALS;assert.equal(Object.keys(visuals.specific).length,10);
  for(const [kind,list]of [['problem',M.problems],['drill',Object.values(M.drills)]])for(const n of list){const html=visuals.render(kind,n.id,{base,esc});const refs=[...html.matchAll(/src="([^"]+)"/g)].map(x=>x[1]);assert.ok(refs.length);for(const src of refs){const rel=new URL(src).pathname.replace(base.pathname,'');assert.ok(fs.existsSync(path.join(root,rel)),rel);}assert.ok(html.includes('alt="'));}
});
test('private memo text is escaped in both the index and focus renderer',()=>{
  state.notes['0-0']='<img src=x onerror=alert(1)>';const html=renderer(true).problemBody(M.byId['0-0']);assert.ok(!html.includes('<img src=x'));assert.ok(html.includes('&lt;img src=x'));delete state.notes['0-0'];
});
test('entry pages pin scripts and styles to their content hash',()=>{
  const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
  const assets=[...html.matchAll(/(?:src|href)="\.\/assets\/([^"?]+)\?v=([a-f0-9]{10})"/g)];assert.ok(assets.length>=9);
  for(const [,file,hash]of assets)assert.equal(hash,crypto.createHash('sha256').update(fs.readFileSync(path.join(root,'assets',file))).digest('hex').slice(0,10));
});
