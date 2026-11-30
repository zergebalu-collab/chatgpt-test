// 16:8 Ritmus Widget – Scriptable
// Widget szerkesztése > Parameter: az étkezési ablak kezdete (HH:mm), pl. 09:00.
// Ha a Parameter üres, 09:00 az alapértelmezés.
const EATING_START = (args.widgetParameter || "09:00").trim();
const FAST_HOURS = 16, EAT_HOURS = 8;
const C = {bg:"#0c100e",green:"#65d78d",orange:"#ffc987",text:"#f2f6f1",muted:"#9ba99f",line:"#303b34"};
function phaseInfo(now){
 const [h,m]=EATING_START.split(":").map(Number);const start=new Date(now);start.setHours(h,m,0,0);
 const end=new Date(start);end.setHours(end.getHours()+EAT_HOURS);
 const eating=now>=start&&now<end;let phaseStart,phaseEnd;
 if(eating){phaseStart=start;phaseEnd=end}
 else if(now<start){phaseEnd=start;phaseStart=new Date(start);phaseStart.setHours(phaseStart.getHours()-FAST_HOURS)}
 else{phaseStart=end;phaseEnd=new Date(start);phaseEnd.setDate(phaseEnd.getDate()+1)}
 return {eating,phaseStart,phaseEnd};
}
const now=new Date(),p=phaseInfo(now),progress=Math.max(0,Math.min(1,(now-p.phaseStart)/(p.phaseEnd-p.phaseStart)));
const w=new ListWidget();w.backgroundColor=new Color(C.bg);w.setPadding(16,16,16,16);
const top=w.addText("◷  16:8 RITMUS");top.font=Font.boldSystemFont(14);top.textColor=new Color(C.muted);
w.addSpacer(8);const state=w.addText(p.eating?"ÉTKEZÉSI ABLAK":"BÖJTÖLSZ");state.font=Font.boldSystemFont(13);state.textColor=new Color(p.eating?C.orange:C.green);
w.addSpacer(5);
// Stable numeric countdown instead of iOS timer style, which can truncate in widgets.
const remaining=Math.max(0,Math.floor((p.phaseEnd-now)/1000));
const hours=Math.floor(remaining/3600), minutes=Math.floor((remaining%3600)/60);
const timer=w.addText(String(hours).padStart(2,"0")+":"+String(minutes).padStart(2,"0"));
timer.font=Font.boldSystemFont(34);timer.textColor=new Color(C.text);
w.addSpacer(4);const sub=w.addText(p.eating?"az ablak végéig":"a böjt végéig");sub.font=Font.systemFont(12);sub.textColor=new Color(C.muted);
w.addSpacer(10);const bar=w.addStack();bar.backgroundColor=new Color(C.line);bar.cornerRadius=5;bar.size=new Size(0,7);bar.clipsToBounds=true;
const fill=bar.addStack();fill.backgroundColor=new Color(p.eating?C.orange:C.green);fill.size=new Size(140*progress,7);fill.cornerRadius=5;
w.addSpacer(8);const pct=w.addText(Math.round(progress*100)+"% · "+(p.eating?"8 órás ablak":"16 órás böjt"));pct.font=Font.systemFont(11);pct.textColor=new Color(C.muted);
w.addSpacer(4);const next=w.addText((p.eating?"Ablak vége: ":"Böjt vége: ")+p.phaseEnd.toLocaleTimeString("hu-HU",{hour:"2-digit",minute:"2-digit"}));next.font=Font.semiboldSystemFont(12);next.textColor=new Color(C.text);
// Tap the widget to open the PWA settings directly.
w.url = "https://zergebalu-collab.github.io/chatgpt-test/";
w.refreshAfterDate=new Date(Date.now()+5*60*1000);
if(config.runsInWidget)Script.setWidget(w);else await w.presentMedium();Script.complete();