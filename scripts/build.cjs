const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const root=path.join(__dirname,'..'),context={window:{}};vm.createContext(context);
for(const name of ['content','checks','model'])vm.runInContext(fs.readFileSync(path.join(root,'assets',name+'.js'),'utf8'),context);
// Content hashes prevent old cached JS/CSS from mixing with a newly deployed page.
const html=fs.readFileSync(path.join(root,'index.html'),'utf8').replace(/((?:src|href)="\.\/assets\/([^"?]+\.(?:js|css)))(?:\?v=[^"]*)?"/g,(_,start,file)=>start+'?v='+crypto.createHash('sha256').update(fs.readFileSync(path.join(root,'assets',file))).digest('hex').slice(0,10)+'"');
fs.writeFileSync(path.join(root,'index.html'),html);
for(const node of context.window.SWIM.nodes){const p=path.join(root,node.path);fs.mkdirSync(p,{recursive:true});fs.writeFileSync(path.join(p,'index.html'),html);}
console.log('Generated',context.window.SWIM.nodes.length,'hierarchical routes.');
