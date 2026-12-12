/* Sidebar interaction adapted from logic-study-labs/fol-syntax-study-lab/app.js. */
window.setupSidebar = function({state,save,$,workspace,handle}) {
 const DEFAULT_WIDTH=300; const mobile=matchMedia("(max-width:700px)");
  function isCollapsed(){return mobile.matches?state.mobileCollapsed:state.collapsed;}
  function maxWidth(){return Math.max(200,Math.min(500,mobile.matches?window.innerWidth*.88:window.innerWidth-340));}
  function syncSidebar(){
    const collapsed=isCollapsed();const width=Math.min(maxWidth(),state.sidebarWidth);
    workspace.style.setProperty("--sidebar-width",collapsed?"0px":width+"px");
    workspace.classList.toggle("collapsed",collapsed);
    $("sidebar").inert=collapsed;$("sidebar").setAttribute("aria-hidden",String(collapsed));
    $("sidebar-toggle").setAttribute("aria-expanded",String(!collapsed));
    const label=collapsed?"목차 펼치기":"목차 접기";
    $("sidebar-toggle").setAttribute("aria-label",label);$("sidebar-toggle").title=label;
    $("backdrop").hidden=collapsed||!mobile.matches;handle.setAttribute("aria-valuenow",String(collapsed?0:Math.round(width)));handle.setAttribute("aria-valuemax",String(Math.round(maxWidth())));
  }
  function setCollapsed(value,persist=true){if(mobile.matches)state.mobileCollapsed=value;else state.collapsed=value;syncSidebar();if(persist)save();}
  $("sidebar-toggle").addEventListener("click",()=>setCollapsed(!isCollapsed()));
  $("backdrop").addEventListener("click",()=>setCollapsed(true));
  mobile.addEventListener("change",syncSidebar);window.addEventListener("resize",syncSidebar);
  let drag=null;
  handle.addEventListener("pointerdown",e=>{
    if(e.button!==0||drag)return;
    e.preventDefault();handle.setPointerCapture(e.pointerId);
    drag={pointer:e.pointerId,start:e.clientX,width:isCollapsed()?0:Math.min(state.sidebarWidth,maxWidth()),moved:false};
    handle.classList.add("dragging");document.body.classList.add("dragging");
  });
  handle.addEventListener("pointermove",e=>{
    if(!drag||e.pointerId!==drag.pointer)return;
    const delta=e.clientX-drag.start;if(Math.abs(delta)>3)drag.moved=true;if(!drag.moved)return;
    const w=drag.width+delta;
    if(w<100){setCollapsed(true,false);}
    else{state.sidebarWidth=Math.round(Math.max(200,Math.min(maxWidth(),w)));setCollapsed(false,false);}
  });
  function endDrag(e){if(!drag||e.pointerId!==drag.pointer)return;drag=null;handle.classList.remove("dragging");document.body.classList.remove("dragging");save();}
  handle.addEventListener("pointerup",endDrag);handle.addEventListener("pointercancel",endDrag);handle.addEventListener("lostpointercapture",endDrag);
  handle.addEventListener("dblclick",()=>{state.sidebarWidth=DEFAULT_WIDTH;setCollapsed(false);});
  handle.addEventListener("keydown",e=>{
    if(!["ArrowLeft","ArrowRight","Home","End","Enter"].includes(e.key))return;
    e.preventDefault();if(e.key==="Home")setCollapsed(true);else if(e.key==="Enter"||e.key==="End"){state.sidebarWidth=DEFAULT_WIDTH;setCollapsed(false);}
    else if(e.key==="ArrowLeft"){if(state.sidebarWidth<=210)setCollapsed(true);else{state.sidebarWidth-=20;setCollapsed(false);}}else{if(isCollapsed())state.sidebarWidth=DEFAULT_WIDTH;else state.sidebarWidth=Math.min(maxWidth(),state.sidebarWidth+20);setCollapsed(false);}
  });
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&mobile.matches&&!isCollapsed())setCollapsed(true);});

 syncSidebar(); return {setCollapsed,mobile};
};
