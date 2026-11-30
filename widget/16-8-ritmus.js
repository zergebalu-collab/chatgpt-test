// 16:8 Ritmus Widget – Scriptable
// A Scriptable appban ezt a scriptet mentsd "16:8 Ritmus" néven.
// A kezdési időt az EATING_START változóban állítsd be (24 órás HH:mm).
const EATING_START = "12:00";
const FAST_HOURS = 16;
const EAT_HOURS = 8;
const COLORS = { bg:"#0c100e", card:"#171e1a", green:"#65d78d", orange:"#ffc987", text:"#f2f6f1", muted:"#9ba99f", line:"#303b34" };

function phaseInfo(now) {
  const [h,m] = EATING_START.split(":").map(Number);
  const start = new Date(now); start.setHours(h,m,0,0);
  const end = new Date(start); end.setHours(end.getHours()+EAT_HOURS);
  let eating = now >= start && now < end;
  let phaseStart, phaseEnd;
  if (eating) { phaseStart=start; phaseEnd=end; }
  else if (now < start) { phaseEnd=start; phaseStart=new Date(start); phaseStart.setHours(phaseStart.getHours()-FAST_HOURS); }
  else { phaseStart=end; phaseEnd=new Date(start); phaseEnd.setDate(phaseEnd.getDate()+1); }
  return {eating,phaseStart,phaseEnd};
}
const now=new Date(),p=phaseInfo(now),remaining=Math.max(0,p.phaseEnd-now);
const hours=Math.floor(remaining/3600000),minutes=Math.floor((remaining%3600000)/60000),seconds=Math.floor((remaining%60000)/1000);
const countdown=[hours,minutes,seconds].map(v=>String(v).padStart(2,"0")).join(":");
const progress=Math.min(1,Math.max(0,(now-p.phaseStart)/(p.phaseEnd-p.phaseStart)));
const w=new ListWidget();w.backgroundColor=new Color(COLORS.bg);w.setPadding(16,16,16,16);
const top=w.addText("◷  16:8 RITMUS");top.font=Font.boldSystemFont(14);top.textColor=new Color(COLORS.muted);
w.addSpacer(8);
const state=w.addText(p.eating?"ÉTKEZÉSI ABLAK":"BÖJTÖLSZ");state.font=Font.boldSystemFont(13);state.textColor=new Color(p.eating?COLORS.orange:COLORS.green);
w.addSpacer(5);
const timer=w.addText(countdown);timer.font=Font.boldSystemFont(34);timer.textColor=new Color(COLORS.text);timer.minimumScaleFactor=0.65;
w.addSpacer(4);
const sub=w.addText(p.eating?"az ablak végéig":"a böjt végéig");sub.font=Font.systemFont(12);sub.textColor=new Color(COLORS.muted);
w.addSpacer(10);
const bar=w.addStack();bar.backgroundColor=new Color(COLORS.line);bar.cornerRadius=5;bar.size=new Size(0,7);bar.clipsToBounds=true;
const fill=bar.addStack();fill.backgroundColor=new Color(p.eating?COLORS.orange:COLORS.green);fill.size=new Size(Math.max(3, (Device.screenSize().width>0? 140:140)*progress),7);fill.cornerRadius=5;
w.addSpacer(8);
const pct=w.addText(Math.round(progress*100)+"% · "+(p.eating?"8 órás ablak":"16 órás böjt"));pct.font=Font.systemFont(11);pct.textColor=new Color(COLORS.muted);
w.addSpacer(4);
const next=w.addText((p.eating?"Ablak vége: ":"Böjt vége: ")+p.phaseEnd.toLocaleTimeString("hu-HU",{hour:"2-digit",minute:"2-digit"}));next.font=Font.semiboldSystemFont(12);next.textColor=new Color(COLORS.text);
w.url="https://zergebalu-collab.github.io/chatgpt-test/";
w.refreshAfterDate=new Date(Date.now()+60*1000);
if(config.runsInWidget)Script.setWidget(w);else await w.presentMedium();
Script.complete();