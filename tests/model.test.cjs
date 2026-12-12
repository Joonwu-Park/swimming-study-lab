const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),ctx={window:{}};vm.createContext(ctx);
for(const name of ['content','checks','model'])vm.runInContext(fs.readFileSync(path.join(root,'assets',name+'.js'),'utf8'),ctx);
const M=ctx.window.SWIM;
test('all original learning content and IDs have a complete connected route',()=>{
  assert.equal(M.problems.length,33);assert.equal(Object.keys(M.drills).length,26);
  assert.equal(new Set(M.nodes.map(n=>n.id)).size,M.nodes.length);
  assert.equal(new Set(M.nodes.map(n=>n.path)).size,M.nodes.length);
  for(const p of M.problems){assert.ok(p.check&&p.verify&&p.goal&&p.cause);for(const d of p.drills)assert.ok(M.drills[d]);}
  for(const n of M.nodes)assert.ok(fs.existsSync(path.join(root,n.path,'index.html')));
});
test('backup rejects foreign shapes and safely filters stale IDs',()=>{
  assert.equal(M.validState({track:[],done:[],logs:[{id:'bad',obs:'missing fields'}]}),false);
  const s=M.initial();s.track=['2-0-0','missing','2-0-0'];s.sidebarWidth=9999;
  const normalized=M.normalize(s);assert.equal(normalized.track.join(','),'2-0-0');assert.equal(normalized.sidebarWidth,500);
  assert.throws(()=>M.normalize({track:{},done:[],logs:[]}));
});
test('backup merge preserves existing notes and journal entries on collision',()=>{
  const a=M.initial(),b=M.initial(),log={id:'same',date:'2026-01-01',obs:'existing',hyp:'',practice:'',result:''};
  a.logs=[log];a.notes['2-0-0']='existing';b.logs=[{...log,obs:'imported'},{...log,id:'new'}];b.notes['2-0-0']='imported';b.done=['2-0-0'];
  const merged=M.merge(a,b);assert.equal(merged.logs.length,2);assert.equal(merged.logs[0].obs,'existing');assert.equal(merged.notes['2-0-0'],'existing');assert.equal(merged.done[0],'2-0-0');
});
test('original v1 drill position and folder states migrate without changing problem IDs',()=>{
  const s=M.initial();s.view='d:spear';s.opened=['cat-2','sub-2-0'];s.done=['2-0-0'];
  const n=M.normalize(s);assert.equal(n.view,'spear');assert.ok(n.opened.includes('folder:freestyle/stroke/entry'));assert.ok(n.opened.includes('folder:freestyle'));assert.equal(n.done[0],'2-0-0');
});
