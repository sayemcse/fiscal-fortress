import React, { useState, useMemo, useEffect } from "react";

const MEMBERS = ["Anayet","Akib","Sayem","Sangit","Muddasser","Riduan","Naim"];
const CONTRIBUTION = 5000;
const START = { year: 2024, month: 8 };
const NOW = { year: 2026, month: 2 };
const MONTH_NAMES = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const SHORT = MONTH_NAMES.map(m=>m.slice(0,3));
const GROUP_PASS = "NBOX";
const ALL_MONTHS = (()=>{
  const arr=[]; let y=START.year,m=START.month;
  while(y<NOW.year||(y===NOW.year&&m<=NOW.month)){arr.push({year:y,month:m});m++;if(m>11){m=0;y++;}}
  return arr;
})();
const MK=(y,m)=>`${y}-${m}`;
const SK="ff_v5";
const CUR_KEY=MK(NOW.year,NOW.month);
const MC=["#818CF8","#34D399","#F87171","#FBBF24","#60A5FA","#C084FC","#FB923C"];
const AVATARS={
  "Anayet":"https://i.ibb.co.com/6RPhz1VN/570218055-1906743176852740-7826847863197475681-n.jpg",
  "Akib":"https://i.ibb.co.com/LjLMBVB/472336354-8872912919483589-1427287058839753883-n.jpg",
  "Sayem":"https://i.ibb.co.com/QjpZLcTX/489786328-122199799604146851-8674194414510408467-n.jpg",
  "Sangit":"https://i.ibb.co.com/C3mshVkN/480549494-2545154535680638-5198076826939598570-n.jpg",
  "Muddasser":"https://i.ibb.co.com/PvfJdXYm/444964806-7736909529664917-161550048306552536-n.jpg",
  "Riduan":"https://i.ibb.co.com/LdHgSDMC/45040027-1962293837196866-4613153625932300288-n.jpg",
  "Naim":"https://i.ibb.co.com/kggS3P5f/502949629-4319898181563537-8920272040992880598-n.jpg",
};

function genTxId(){return "FF-"+Date.now().toString(36).toUpperCase()+"-"+Math.random().toString(36).slice(2,5).toUpperCase();}
function fmtDate(iso){if(!iso)return"—";const d=new Date(iso);return d.toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"})+" "+d.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"});}

function initData(){
  try{const s=localStorage.getItem(SK);if(s)return JSON.parse(s);}catch{}
  const payments={};
  ALL_MONTHS.forEach(({year,month})=>{
    const k=MK(year,month);payments[k]={};
    MEMBERS.forEach(mem=>{payments[k][mem]=year<NOW.year||(year===NOW.year&&month<NOW.month)?{paid:true,date:null,txId:null}:{paid:false,date:null,txId:null};});
  });
  return{payments};
}
function save(d){try{localStorage.setItem(SK,JSON.stringify(d));}catch{}}

const GLOBAL_CSS=`
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
body{font-family:'Inter',system-ui,sans-serif;}
::-webkit-scrollbar{width:3px;height:3px;}
::-webkit-scrollbar-track{background:#080A0E;}
::-webkit-scrollbar-thumb{background:#1C2030;border-radius:99px;}
.ff-input{background:#0A0C14;border:1px solid #1C2030;border-radius:10px;padding:12px 14px;color:#F1F5F9;font-size:14px;font-family:'Inter',system-ui,sans-serif;width:100%;outline:none;transition:border 0.2s,box-shadow 0.2s;}
.ff-input:focus{border-color:#6366F1;box-shadow:0 0 0 3px rgba(99,102,241,0.1);}
.ff-input::placeholder{color:#2D3550;}
.btn-primary{background:linear-gradient(135deg,#6366F1,#818CF8);border:none;border-radius:10px;padding:13px 20px;color:#fff;font-size:14px;font-weight:600;cursor:pointer;font-family:'Inter',system-ui,sans-serif;transition:opacity 0.2s,transform 0.15s;}
.btn-primary:hover{opacity:0.9;}
.btn-primary:active{transform:scale(0.98);}
.btn-primary:disabled{opacity:0.5;cursor:not-allowed;}
.btn-ghost{background:transparent;border:1px solid #1C2030;border-radius:8px;padding:9px 18px;color:#64748B;font-size:13px;cursor:pointer;font-family:'Inter',system-ui,sans-serif;transition:all 0.2s;}
.btn-ghost:hover{border-color:#2D3550;color:#94A3B8;}
.tog{border:none;cursor:pointer;transition:all 0.18s;font-family:'Inter',system-ui,sans-serif;}
.tog:active{transform:scale(0.94);}
.ff-card{background:#10131A;border:1px solid #1C2030;border-radius:14px;}
.ff-inset{background:#0C0E15;border:1px solid #171B27;border-radius:10px;}
.shimmer{position:relative;overflow:hidden;}
.shimmer::after{content:'';position:absolute;inset:0;background:linear-gradient(105deg,transparent 40%,rgba(255,255,255,0.025) 50%,transparent 60%);animation:sh 3.5s infinite;}
@keyframes sh{0%{transform:translateX(-100%);}100%{transform:translateX(100%)}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes fadeIn{from{opacity:0;transform:translateY(8px);}to{opacity:1;transform:translateY(0);}}
.fade-in{animation:fadeIn 0.3s ease forwards;}
.dash-nav-btn{background:transparent;border:none;border-radius:7px;font-size:13px;cursor:pointer;transition:all 0.2s;color:#4B5670;font-family:'Inter',system-ui,sans-serif;font-weight:500;padding:6px 13px;}
.dash-nav-btn.on{background:#1C2030;color:#E2E8F0;}
.dash-nav-btn:hover{color:#94A3B8;}
.bottom-nav{display:none;}
.top-nav-tabs{display:flex;}
.header-actions{display:flex;gap:6px;}
  .login-left-panel{display:flex;}
  @media(max-width:640px){
    .bottom-nav{display:flex;position:fixed;bottom:0;left:0;right:0;background:#0D1018;border-top:1px solid #1C2030;padding:8px 0 12px;z-index:100;justify-content:space-around;}
    .top-nav-tabs{display:none;}
    .header-actions{display:none;}
    .ff-main{padding-bottom:80px !important;}
    .kpi-grid{grid-template-columns:1fr 1fr !important;}
    .two-col{grid-template-columns:1fr !important;}
    .member-grid{grid-template-columns:1fr !important;}
    .mobile-tagline{display:block;}
    .login-left-panel{display:none !important;}
    .login-grid{grid-template-columns:1fr !important;}
  }
`;

export default function App(){
  const [loggedIn,setLoggedIn]=useState(()=>!!sessionStorage.getItem("ff_user"));
  const [currentUser,setCurrentUser]=useState(()=>sessionStorage.getItem("ff_user")||"");
  const handleLogin=(u)=>{setCurrentUser(u);setLoggedIn(true);sessionStorage.setItem("ff_user",u);};
  const handleLogout=()=>{sessionStorage.removeItem("ff_user");setLoggedIn(false);setCurrentUser("");};
  if(!loggedIn)return React.createElement(LoginScreen,{onLogin:handleLogin});
  return React.createElement(Dashboard,{currentUser,onLogout:handleLogout});
}

function LoginScreen({onLogin}){
  const [username,setUsername]=useState("");
  const [pass,setPass]=useState("");
  const [err,setErr]=useState("");
  const [showPass,setShowPass]=useState(false);
  const [loading,setLoading]=useState(false);
  const submit=()=>{
    const matched=MEMBERS.find(m=>m.toLowerCase()===username.trim().toLowerCase());
    if(!matched){setErr("Name not recognised. Tap your photo.");return;}
    if(pass.trim().toUpperCase()!==GROUP_PASS){setErr("Incorrect password. Try again.");return;}
    setLoading(true);
    setTimeout(()=>onLogin(matched),600);
  };
  return (
    <div style={{minHeight:"100vh",background:"#060810",fontFamily:"'Inter',system-ui,sans-serif",display:"flex",flexDirection:"column"}}>
      <style>{GLOBAL_CSS}</style>
      <div style={{position:"fixed",width:500,height:500,borderRadius:"50%",background:"radial-gradient(circle,rgba(99,102,241,0.1) 0%,transparent 70%)",top:-150,left:"50%",transform:"translateX(-50%)",pointerEvents:"none",zIndex:0}}/>
      <div style={{display:"flex",flexDirection:"column",alignItems:"center",padding:"28px 20px 0",position:"relative",zIndex:1,gap:16}}>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <div style={{width:32,height:32,borderRadius:9,background:"linear-gradient(135deg,#818CF8,#6366F1)",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 0 18px rgba(99,102,241,0.45)"}}>
            <svg width="15" height="15" viewBox="0 0 14 14" fill="none"><rect x="1" y="7" width="3" height="6" rx="1" fill="white"/><rect x="5.5" y="4" width="3" height="9" rx="1" fill="white"/><rect x="10" y="1" width="3" height="12" rx="1" fill="white"/></svg>
          </div>
          <span style={{fontSize:17,fontWeight:600,color:"#F1F5F9",letterSpacing:"-0.3px"}}>Fiscal Fortress</span>
          <span style={{fontSize:9,color:"#818CF8",background:"rgba(129,140,248,0.1)",border:"1px solid rgba(129,140,248,0.22)",borderRadius:99,padding:"2px 7px",letterSpacing:"0.4px",fontWeight:600}}>SOMOTI</span>
        </div>
        {/* Mobile tagline — only visible on small screens */}
        <div className="mobile-tagline" style={{textAlign:"center"}}>
          <div style={{fontSize:22,fontWeight:600,color:"#F1F5F9",letterSpacing:"-0.4px",lineHeight:1.3,marginBottom:8}}>Seven friends, one goal,<br/>zero excuses.</div>
          <div style={{fontSize:12,color:"#3D4663",lineHeight:1.7,maxWidth:300}}>Because real bonds are built on trust, and trust starts with knowing who paid this month.</div>
        </div>
      </div>
      <div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",padding:"24px 16px 32px",position:"relative",zIndex:1}}>
        <div className="login-grid" style={{width:"100%",maxWidth:820,display:"grid",gridTemplateColumns:"1fr 1fr",gap:0,background:"#0D0F18",border:"1px solid #1C2030",borderRadius:20,overflow:"hidden",minHeight:520}}>
          <div className="login-left-panel" style={{padding:"44px 40px",flexDirection:"column",justifyContent:"space-between",borderRight:"1px solid #1C2030",background:"linear-gradient(160deg,#0D0F18 60%,rgba(99,102,241,0.04))"}}>
            <div>
              <div style={{fontSize:28,fontWeight:600,color:"#F1F5F9",lineHeight:1.3,letterSpacing:"-0.5px",marginBottom:14}}>Seven friends,<br/>one goal,<br/>zero excuses.</div>
              <div style={{fontSize:13,color:"#3D4663",lineHeight:1.8}}>Because real bonds are built on trust, and trust starts with knowing who paid this month.</div>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:10}}>
              {[{icon:"👥",label:"Group Members",val:"7"},{icon:"💰",label:"Monthly Target",val:"৳35,000"},{icon:"📅",label:"Active Since",val:"Sep 2024"}].map(({icon,label,val})=>(
                <div key={label} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"10px 14px",background:"rgba(255,255,255,0.02)",border:"1px solid #1C2030",borderRadius:10}}>
                  <div style={{display:"flex",alignItems:"center",gap:8}}>
                    <span style={{fontSize:14}}>{icon}</span>
                    <span style={{fontSize:12,color:"#475569"}}>{label}</span>
                  </div>
                  <span style={{fontSize:12,fontWeight:600,color:"#94A3B8"}}>{val}</span>
                </div>
              ))}
            </div>
            <div style={{fontSize:10,color:"#1E2330"}}>Private · {new Date().getFullYear()}</div>
          </div>
          <div style={{padding:"40px 36px",display:"flex",flexDirection:"column",justifyContent:"center"}}>
            <div style={{marginBottom:24}}>
              <div style={{fontSize:20,fontWeight:600,color:"#F1F5F9",letterSpacing:"-0.3px",marginBottom:5}}>Welcome back</div>
              <div style={{fontSize:12,color:"#3D4663"}}>Tap your photo or type your name</div>
            </div>
            <div style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:22}}>
              {MEMBERS.map((mem,i)=>{
                const sel=username.toLowerCase()===mem.toLowerCase();
                return(
                  <button key={mem} className="tog" onClick={()=>{setUsername(mem);setErr("");}}
                    style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4,background:"transparent",border:"none",cursor:"pointer"}}>
                    <div style={{position:"relative"}}>
                      <img src={AVATARS[mem]} style={{width:40,height:40,borderRadius:"50%",objectFit:"cover",border:`2px solid ${sel?MC[i]:"#1C2030"}`,opacity:sel?1:0.4,transition:"all 0.2s",boxShadow:sel?`0 0 14px ${MC[i]}55`:"none"}}/>
                      {sel&&<div style={{position:"absolute",bottom:-1,right:-1,width:13,height:13,borderRadius:"50%",background:MC[i],border:"2px solid #0D0F18",display:"flex",alignItems:"center",justifyContent:"center"}}>
                        <svg width="6" height="6" viewBox="0 0 8 8" fill="none"><path d="M1.5 4L3.5 6L6.5 2" stroke="#080A0E" strokeWidth="1.5" strokeLinecap="round"/></svg>
                      </div>}
                    </div>
                    <span style={{fontSize:8,color:sel?MC[i]:"#2D3550",fontWeight:sel?600:400,transition:"all 0.2s"}}>{mem}</span>
                  </button>
                );
              })}
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:12,marginBottom:4}}>
              <div>
                <div style={{fontSize:10,color:"#475569",textTransform:"uppercase",letterSpacing:"0.6px",marginBottom:7,fontWeight:600}}>Your Name</div>
                <input className="ff-input" type="text" placeholder="e.g. Sayem" value={username}
                  onChange={e=>{setUsername(e.target.value);setErr("");}} onKeyDown={e=>e.key==="Enter"&&submit()}/>
              </div>
              <div>
                <div style={{fontSize:10,color:"#475569",textTransform:"uppercase",letterSpacing:"0.6px",marginBottom:7,fontWeight:600}}>Password</div>
                <div style={{position:"relative"}}>
                  <input className="ff-input" type={showPass?"text":"password"} placeholder="Group password" value={pass}
                    onChange={e=>{setPass(e.target.value);setErr("");}} onKeyDown={e=>e.key==="Enter"&&submit()} style={{paddingRight:42}}/>
                  <button className="tog" onClick={()=>setShowPass(!showPass)} style={{position:"absolute",right:12,top:"50%",transform:"translateY(-50%)",background:"transparent",border:"none",color:"#3D4663",display:"flex",padding:4}}>
                    <svg width="15" height="15" viewBox="0 0 20 20" fill="none"><path d="M2 10s3-6 8-6 8 6 8 6-3 6-8 6-8-6-8-6z" stroke="currentColor" strokeWidth="1.5"/><circle cx="10" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5"/>{showPass&&<path d="M3 3l14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>}</svg>
                  </button>
                </div>
              </div>
            </div>
            {err&&<div style={{fontSize:11,color:"#F87171",margin:"10px 0",padding:"9px 12px",background:"rgba(248,113,113,0.07)",border:"1px solid rgba(248,113,113,0.18)",borderRadius:8,display:"flex",alignItems:"center",gap:6}}>
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="7" stroke="#F87171" strokeWidth="1.5"/><path d="M8 5v4M8 11v.5" stroke="#F87171" strokeWidth="1.5" strokeLinecap="round"/></svg>{err}</div>}
            <button className="btn-primary" style={{width:"100%",marginTop:14}} onClick={submit} disabled={loading}>
              {loading
                ?<span style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{animation:"spin 0.8s linear infinite"}}><circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.3)" strokeWidth="3"/><path d="M12 2a10 10 0 0 1 10 10" stroke="white" strokeWidth="3" strokeLinecap="round"/></svg>Signing in...
                </span>
                :"Sign In →"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Dashboard({currentUser,onLogout}){
  const [tab,setTab]=useState("overview");
  const [data,setData]=useState(initData);
  const [modal,setModal]=useState(null);
  const [authModal,setAuthModal]=useState(false);
  const [pendingAction,setPendingAction]=useState(null);

  const requestToggle=(monthKey,member)=>{
    setPendingAction({monthKey,member,action:data.payments[monthKey]?.[member]?.paid?"unpay":"pay"});
    setAuthModal(true);
  };
  const handleAuth=(pass)=>{
    if(pass.trim().toUpperCase()!==GROUP_PASS)return false;
    setAuthModal(false);
    if(pendingAction?.monthKey===CUR_KEY&&pendingAction?.action==="pay"){setModal(pendingAction);setPendingAction(null);}
    else if(pendingAction){
      const nd={...data,payments:{...data.payments,[pendingAction.monthKey]:{...data.payments[pendingAction.monthKey],[pendingAction.member]:pendingAction.action==="pay"?{paid:true,date:new Date().toISOString(),txId:genTxId()}:{paid:false,date:null,txId:null}}}};
      setData(nd);save(nd);setPendingAction(null);
    }
    return true;
  };
  const commitPay=(monthKey,member,date,txId)=>{
    const nd={...data,payments:{...data.payments,[monthKey]:{...data.payments[monthKey],[member]:{paid:true,date,txId}}}};
    setData(nd);save(nd);
  };
  const stats=useMemo(()=>{
    let total=0;
    ALL_MONTHS.forEach(({year,month})=>MEMBERS.forEach(m=>{if(data.payments[MK(year,month)]?.[m]?.paid)total+=CONTRIBUTION;}));
    const curCount=MEMBERS.filter(m=>data.payments[CUR_KEY]?.[m]?.paid).length;
    return{total,curPaid:curCount*CONTRIBUTION,curCount,months:ALL_MONTHS.length};
  },[data]);
  const exportCSV=()=>{
    const rows=[["Month","Member","Paid","Date","Transaction ID","Amount"]];
    ALL_MONTHS.forEach(({year,month})=>MEMBERS.forEach(mem=>{
      const e=data.payments[MK(year,month)]?.[mem];
      rows.push([`${SHORT[month]} ${year}`,mem,e?.paid?"Yes":"No",e?.date?new Date(e.date).toLocaleDateString("en-GB"):"—",e?.txId||"—",e?.paid?CONTRIBUTION:0]);
    }));
    const a=document.createElement("a");a.href="data:text/csv,"+encodeURIComponent(rows.map(r=>r.join(",")).join("\n"));a.download="fiscal_fortress.csv";a.click();
  };
  const userIdx=MEMBERS.indexOf(currentUser);

  return(
    <div style={{fontFamily:"'Inter',system-ui,sans-serif",minHeight:"100vh",background:"#080A0E",color:"#F1F5F9"}}>
      <style>{GLOBAL_CSS}</style>
      {authModal&&<AuthModal onAuth={handleAuth} onClose={()=>{setAuthModal(false);setPendingAction(null);}}/>}
      {modal&&<PayModal member={modal.member} monthKey={modal.monthKey} onConfirm={(d,t)=>{commitPay(modal.monthKey,modal.member,d,t);setModal(null);}} onClose={()=>setModal(null)}/>}
      <div style={{background:"#0D1018",borderBottom:"1px solid #1C2030",padding:"0 20px",display:"flex",alignItems:"center",justifyContent:"space-between",height:56,position:"sticky",top:0,zIndex:50}}>
        <div style={{display:"flex",alignItems:"center",gap:9}}>
          <div style={{width:28,height:28,borderRadius:8,background:"linear-gradient(135deg,#818CF8,#6366F1)",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 0 14px rgba(99,102,241,0.45)",flexShrink:0}}>
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none"><rect x="1" y="7" width="3" height="6" rx="1" fill="white"/><rect x="5.5" y="4" width="3" height="9" rx="1" fill="white"/><rect x="10" y="1" width="3" height="12" rx="1" fill="white"/></svg>
          </div>
          <span style={{fontSize:15,fontWeight:600,letterSpacing:"-0.3px"}}>Fiscal Fortress</span>
          <span style={{fontSize:9,color:"#818CF8",background:"rgba(129,140,248,0.1)",border:"1px solid rgba(129,140,248,0.22)",borderRadius:99,padding:"2px 7px",letterSpacing:"0.4px",fontWeight:600}}>SOMOTI</span>
          {userIdx>=0&&<img src={AVATARS[currentUser]} style={{width:22,height:22,borderRadius:"50%",objectFit:"cover",border:`1.5px solid ${MC[userIdx]}60`,marginLeft:4}}/>}
        </div>
        <div className="top-nav-tabs" style={{gap:2}}>
          {["overview","members","history"].map(t=>(
            <button key={t} className={`dash-nav-btn${tab===t?" on":""}`} onClick={()=>setTab(t)}>{t.charAt(0).toUpperCase()+t.slice(1)}</button>
          ))}
        </div>
        <div className="header-actions">
          <button className="tog" onClick={exportCSV} style={{display:"flex",alignItems:"center",gap:5,background:"rgba(129,140,248,0.07)",border:"1px solid rgba(129,140,248,0.18)",borderRadius:7,padding:"5px 11px",fontSize:11,color:"#818CF8",fontFamily:"'Inter',system-ui,sans-serif",fontWeight:500}}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M6 1v7M3 6l3 3 3-3M1 10h10" stroke="#818CF8" strokeWidth="1.5" strokeLinecap="round"/></svg>Export
          </button>
          <button className="tog" onClick={onLogout} style={{display:"flex",alignItems:"center",gap:5,background:"rgba(248,113,113,0.07)",border:"1px solid rgba(248,113,113,0.18)",borderRadius:7,padding:"5px 11px",fontSize:11,color:"#F87171",fontFamily:"'Inter',system-ui,sans-serif",fontWeight:500}}>
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M8 6H2M5 3l-3 3 3 3M10 1v10" stroke="#F87171" strokeWidth="1.5" strokeLinecap="round"/></svg>Logout
          </button>
        </div>
      </div>
      <div className="ff-main" style={{maxWidth:980,margin:"0 auto",padding:"20px 14px"}}>
        {tab==="overview"&&<Overview data={data} stats={stats} requestToggle={requestToggle}/>}
        {tab==="members"&&<Members data={data} stats={stats} requestToggle={requestToggle}/>}
        {tab==="history"&&<History data={data} requestToggle={requestToggle}/>}
      </div>
      <div className="bottom-nav">
        {[{id:"overview",label:"Overview"},{id:"members",label:"Members"},{id:"history",label:"History"}].map(({id,label})=>(
          <button key={id} className="tog" onClick={()=>setTab(id)} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:3,background:"transparent",border:"none",color:tab===id?"#818CF8":"#3D4663",minWidth:56,fontFamily:"'Inter',system-ui,sans-serif",padding:"4px 8px"}}>
            <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
              {id==="overview"&&<><rect x="1" y="9" width="4" height="8" rx="1.5" fill="currentColor" opacity=".5"/><rect x="7" y="5" width="4" height="12" rx="1.5" fill="currentColor" opacity=".75"/><rect x="13" y="1" width="4" height="16" rx="1.5" fill="currentColor"/></>}
              {id==="members"&&<><circle cx="7" cy="6" r="3" fill="currentColor"/><path d="M1 15c0-3.314 2.686-5 6-5s6 1.686 6 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><circle cx="13" cy="5" r="2.5" fill="currentColor" opacity=".5"/><path d="M13 11c1.657 0 4 .895 4 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity=".5"/></>}
              {id==="history"&&<><rect x="2" y="3" width="14" height="12" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M2 7h14" stroke="currentColor" strokeWidth="1.5"/><path d="M6 2v2M12 2v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></>}
            </svg>
            <span style={{fontSize:10,fontWeight:500}}>{label}</span>
          </button>
        ))}
        <button className="tog" onClick={exportCSV} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:3,background:"transparent",border:"none",color:"#3D4663",minWidth:56,fontFamily:"'Inter',system-ui,sans-serif",padding:"4px 8px"}}>
          <svg width="16" height="16" viewBox="0 0 18 18" fill="none"><path d="M9 2v10M5 8l4 4 4-4M2 15h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
          <span style={{fontSize:10,fontWeight:500}}>Export</span>
        </button>
        <button className="tog" onClick={onLogout} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:3,background:"transparent",border:"none",color:"#F87171",minWidth:56,fontFamily:"'Inter',system-ui,sans-serif",padding:"4px 8px"}}>
          <svg width="16" height="16" viewBox="0 0 18 18" fill="none"><path d="M10 9H3M6 6l-3 3 3 3M13 2v14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
          <span style={{fontSize:10,fontWeight:500}}>Logout</span>
        </button>
      </div>
    </div>
  );
}

function Overview({data,stats,requestToggle}){
  const pct=Math.round(stats.curPaid/(MEMBERS.length*CONTRIBUTION)*100);
  const trend=ALL_MONTHS.slice(-8).map(({year,month})=>({label:SHORT[month],val:MEMBERS.filter(m=>data.payments[MK(year,month)]?.[m]?.paid).length*CONTRIBUTION,cur:year===NOW.year&&month===NOW.month}));
  const maxVal=Math.max(...trend.map(t=>t.val),1);
  const r=24,circ=2*Math.PI*r;
  return(
    <div style={{display:"flex",flexDirection:"column",gap:12}}>
      <div className="kpi-grid" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10}}>
        {[
          {label:"Group Balance",value:`৳${(stats.total/1000).toFixed(0)}k`,sub:"Since Sep 2024",glow:true},
          {label:"Months Active",value:stats.months,sub:"Sep 2024 → now"},
          {label:"March 2026",value:`৳${(stats.curPaid/1000).toFixed(0)}k`,sub:`${stats.curCount}/7 paid`,accent:"#34D399"},
          {label:"Monthly Target",value:"৳35k",sub:"7 × ৳5,000"},
        ].map(({label,value,sub,accent,glow})=>(
          <div key={label} className="ff-card shimmer" style={{padding:"16px 18px",boxShadow:glow?"0 0 22px rgba(129,140,248,0.12)":"none"}}>
            <div style={{fontSize:9,color:"#3D4663",textTransform:"uppercase",letterSpacing:"0.7px",marginBottom:9,fontWeight:600}}>{label}</div>
            <div style={{fontSize:22,fontWeight:600,letterSpacing:"-0.6px",color:accent||"#F1F5F9",marginBottom:3,lineHeight:1}}>{value}</div>
            <div style={{fontSize:10,color:"#3D4663"}}>{sub}</div>
          </div>
        ))}
      </div>
      <div className="two-col" style={{display:"grid",gridTemplateColumns:"1.15fr 0.85fr",gap:12}}>
        <div className="ff-card" style={{padding:"20px 22px"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6}}>
            <div>
              <div style={{fontSize:9,color:"#3D4663",textTransform:"uppercase",letterSpacing:"0.6px",marginBottom:8,fontWeight:600}}>March 2026 · Current</div>
              <div style={{fontSize:28,fontWeight:600,letterSpacing:"-0.8px"}}>৳{stats.curPaid.toLocaleString()}</div>
              <div style={{fontSize:11,color:"#3D4663",marginTop:3}}>of ৳35,000 target</div>
            </div>
            <svg width="56" height="56" viewBox="0 0 56 56" style={{flexShrink:0}}>
              <circle cx="28" cy="28" r={r} fill="none" stroke="#1C2030" strokeWidth="4"/>
              <circle cx="28" cy="28" r={r} fill="none" stroke="#818CF8" strokeWidth="4"
                strokeDasharray={circ} strokeDashoffset={circ*(1-pct/100)}
                strokeLinecap="round" transform="rotate(-90 28 28)"
                style={{transition:"stroke-dashoffset 0.6s ease",filter:"drop-shadow(0 0 5px rgba(129,140,248,0.7))"}}/>
              <text x="28" y="32" textAnchor="middle" fill="#F1F5F9" fontSize="10" fontWeight="600" fontFamily="Inter,system-ui,sans-serif">{pct}%</text>
            </svg>
          </div>
          <div style={{height:2,background:"#1C2030",borderRadius:99,margin:"14px 0 16px",overflow:"hidden"}}>
            <div style={{height:"100%",width:`${pct}%`,background:"linear-gradient(90deg,#6366F1,#818CF8)",borderRadius:99,transition:"width 0.5s"}}/>
          </div>
          <div style={{display:"flex",flexWrap:"wrap",gap:5}}>
            {MEMBERS.map((mem,i)=>{
              const paid=data.payments[CUR_KEY]?.[mem]?.paid;
              return(
                <button key={mem} className="tog" onClick={()=>requestToggle(CUR_KEY,mem)}
                  style={{display:"flex",alignItems:"center",gap:4,padding:"4px 9px 4px 4px",borderRadius:99,border:`1px solid ${paid?MC[i]+"55":"#1C2030"}`,background:paid?MC[i]+"13":"transparent",color:paid?MC[i]:"#3D4663",fontSize:11,fontWeight:500,lineHeight:1}}>
                  <img src={AVATARS[mem]} style={{width:15,height:15,borderRadius:"50%",objectFit:"cover",flexShrink:0,border:`1px solid ${MC[i]}55`}}/>
                  {mem}
                </button>
              );
            })}
          </div>
        </div>
        <div className="ff-card" style={{padding:"20px 22px"}}>
          <div style={{fontSize:9,color:"#3D4663",textTransform:"uppercase",letterSpacing:"0.6px",marginBottom:16,fontWeight:600}}>8-month trend</div>
          <div style={{display:"flex",alignItems:"flex-end",gap:4,height:80,marginBottom:16}}>
            {trend.map(({label,val,cur},i)=>{
              const h=Math.max(3,Math.round(val/maxVal*66));
              return(
                <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
                  <div style={{width:"100%",height:h,borderRadius:"3px 3px 0 0",background:cur?"linear-gradient(180deg,#818CF8,#5254a3)":"#1C2030",border:`1px solid ${cur?"#818CF8":"#222838"}`,boxShadow:cur?"0 0 9px rgba(129,140,248,0.35)":"none",transition:"height 0.35s"}}/>
                  <div style={{fontSize:7,color:cur?"#818CF8":"#3D4663",fontWeight:cur?600:400}}>{label}</div>
                </div>
              );
            })}
          </div>
          <div style={{borderTop:"1px solid #171B27",paddingTop:13,display:"flex",flexDirection:"column",gap:7}}>
            {MEMBERS.map((mem,i)=>{
              const p=Math.round(ALL_MONTHS.filter(({year,month})=>data.payments[MK(year,month)]?.[mem]?.paid).length/ALL_MONTHS.length*100);
              return(
                <div key={mem} style={{display:"flex",alignItems:"center",gap:7}}>
                  <img src={AVATARS[mem]} style={{width:16,height:16,borderRadius:"50%",objectFit:"cover",flexShrink:0,border:`1px solid ${MC[i]}40`}}/>
                  <div style={{fontSize:10,color:"#64748B",width:52,flexShrink:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{mem}</div>
                  <div style={{flex:1,height:2,background:"#171B27",borderRadius:99,overflow:"hidden"}}>
                    <div style={{height:"100%",width:`${p}%`,background:MC[i],borderRadius:99}}/>
                  </div>
                  <div style={{fontSize:9,color:MC[i],width:26,textAlign:"right",fontWeight:600}}>{p}%</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function Members({data,stats,requestToggle}){
  return(
    <div>
      <div style={{fontSize:11,color:"#3D4663",marginBottom:14}}>7 members · ৳5,000/month each · tap to record payment</div>
      <div className="member-grid" style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:10}}>
        {MEMBERS.map((mem,i)=>{
          const total=ALL_MONTHS.reduce((s,{year,month})=>s+(data.payments[MK(year,month)]?.[mem]?.paid?CONTRIBUTION:0),0);
          const paidM=ALL_MONTHS.filter(({year,month})=>data.payments[MK(year,month)]?.[mem]?.paid).length;
          const missed=ALL_MONTHS.length-paidM;
          const p=Math.round(paidM/ALL_MONTHS.length*100);
          const curEntry=data.payments[CUR_KEY]?.[mem];
          const curPaid=curEntry?.paid;
          return(
            <div key={mem} className="ff-card" style={{padding:"18px 20px"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <img src={AVATARS[mem]} style={{width:38,height:38,borderRadius:"50%",objectFit:"cover",border:`1.5px solid ${MC[i]}50`,flexShrink:0}}/>
                  <div>
                    <div style={{fontSize:14,fontWeight:600,color:"#F1F5F9"}}>{mem}</div>
                    <div style={{fontSize:10,color:"#3D4663",marginTop:1}}>৳{CONTRIBUTION.toLocaleString()} / mo</div>
                  </div>
                </div>
                <button className="tog" onClick={()=>requestToggle(CUR_KEY,mem)}
                  style={{fontSize:9,padding:"4px 10px",borderRadius:99,border:`1px solid ${curPaid?MC[i]+"55":"#1C2030"}`,background:curPaid?`${MC[i]}13`:"transparent",color:curPaid?MC[i]:"#3D4663",fontWeight:700,letterSpacing:"0.4px"}}>
                  {curPaid?"✓ PAID":"UNPAID"}
                </button>
              </div>
              {curPaid&&curEntry?.txId&&(
                <div className="ff-inset" style={{padding:"8px 10px",marginBottom:12}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
                    <span style={{fontSize:9,color:"#3D4663",textTransform:"uppercase",letterSpacing:"0.4px"}}>Tx ID</span>
                    <span style={{fontSize:9,color:"#818CF8",fontWeight:600,fontFamily:"monospace"}}>{curEntry.txId}</span>
                  </div>
                  <div style={{display:"flex",justifyContent:"space-between"}}>
                    <span style={{fontSize:9,color:"#3D4663",textTransform:"uppercase",letterSpacing:"0.4px"}}>Date</span>
                    <span style={{fontSize:9,color:"#64748B"}}>{fmtDate(curEntry.date)}</span>
                  </div>
                </div>
              )}
              <div style={{display:"flex",gap:7,marginBottom:13}}>
                {[{l:"Total",v:`৳${(total/1000).toFixed(0)}k`},{l:"Months",v:`${paidM}/${ALL_MONTHS.length}`},{l:"Missed",v:missed,warn:missed>0}].map(({l,v,warn})=>(
                  <div key={l} className="ff-inset" style={{flex:1,padding:"8px 10px"}}>
                    <div style={{fontSize:8,color:"#3D4663",marginBottom:4,textTransform:"uppercase",letterSpacing:"0.4px",fontWeight:600}}>{l}</div>
                    <div style={{fontSize:15,fontWeight:600,color:warn?"#F87171":"#E2E8F0"}}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <div style={{flex:1,height:2,background:"#171B27",borderRadius:99,overflow:"hidden"}}>
                  <div style={{height:"100%",width:`${p}%`,background:MC[i],borderRadius:99}}/>
                </div>
                <span style={{fontSize:10,color:MC[i],fontWeight:600,minWidth:28,textAlign:"right"}}>{p}%</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function History({data,requestToggle}){
  const [filter,setFilter]=useState("all");
  const [isMobile,setIsMobile]=useState(window.innerWidth<=640);
  useEffect(()=>{const fn=()=>setIsMobile(window.innerWidth<=640);window.addEventListener("resize",fn);return()=>window.removeEventListener("resize",fn);},[]);
  const months=filter==="incomplete"?ALL_MONTHS.filter(({year,month})=>MEMBERS.some(m=>!data.payments[MK(year,month)]?.[m]?.paid)):ALL_MONTHS;
  return(
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
        <div style={{fontSize:11,color:"#3D4663"}}>{ALL_MONTHS.length} months · Sep 2024 → Mar 2026</div>
        <div style={{display:"flex",gap:4}}>
          {["all","incomplete"].map(f=>(
            <button key={f} className={`dash-nav-btn${filter===f?" on":""}`} onClick={()=>setFilter(f)}
              style={{padding:"4px 10px",fontSize:10,border:`1px solid ${filter===f?"#1C2030":"transparent"}`,color:filter===f?"#818CF8":"#3D4663"}}>
              {f==="all"?"All":"Incomplete"}
            </button>
          ))}
        </div>
      </div>
      {isMobile?(
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {[...months].reverse().map(({year,month})=>{
            const k=MK(year,month),cur=year===NOW.year&&month===NOW.month;
            const paidC=MEMBERS.filter(m=>data.payments[k]?.[m]?.paid).length;
            const collected=paidC*CONTRIBUTION,gap=(MEMBERS.length-paidC)*CONTRIBUTION;
            const pct=Math.round(paidC/MEMBERS.length*100);
            return(
              <div key={k} className="ff-card" style={{padding:"14px 16px",border:cur?"1px solid rgba(129,140,248,0.3)":"1px solid #1C2030",background:cur?"rgba(99,102,241,0.05)":"#10131A"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
                  <div style={{display:"flex",alignItems:"center",gap:7}}>
                    <span style={{fontSize:14,fontWeight:cur?600:500,color:cur?"#818CF8":"#E2E8F0"}}>{SHORT[month]} {year}</span>
                    {cur&&<span style={{fontSize:8,background:"rgba(129,140,248,0.14)",color:"#818CF8",border:"1px solid rgba(129,140,248,0.28)",borderRadius:99,padding:"1px 6px",fontWeight:700}}>LIVE</span>}
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:8}}>
                    <span style={{fontSize:12,fontWeight:600,color:"#34D399"}}>৳{collected.toLocaleString()}</span>
                    {gap>0&&<span style={{fontSize:11,color:"#F87171"}}>-৳{gap.toLocaleString()}</span>}
                  </div>
                </div>
                <div style={{height:2,background:"#1C2030",borderRadius:99,overflow:"hidden",marginBottom:12}}>
                  <div style={{height:"100%",width:`${pct}%`,background:pct===100?"#34D399":cur?"#818CF8":"#2D3550",borderRadius:99}}/>
                </div>
                <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                  {MEMBERS.map((mem,i)=>{
                    const paid=data.payments[k]?.[mem]?.paid;
                    return(
                      <button key={mem} className="tog" onClick={()=>requestToggle(k,mem)}
                        style={{display:"flex",alignItems:"center",gap:5,padding:"5px 9px 5px 5px",borderRadius:99,border:`1px solid ${paid?MC[i]+"55":"#1C2030"}`,background:paid?`${MC[i]}13`:"transparent",color:paid?MC[i]:"#3D4663",fontSize:11,fontWeight:500}}>
                        <img src={AVATARS[mem]} style={{width:18,height:18,borderRadius:"50%",objectFit:"cover",flexShrink:0,border:`1px solid ${MC[i]}55`,opacity:paid?1:0.4}}/>
                        {mem}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      ):(
        <div className="ff-card" style={{overflow:"hidden"}}>
          <div style={{overflowX:"auto",WebkitOverflowScrolling:"touch"}}>
            <table style={{width:"100%",borderCollapse:"collapse",fontSize:11,minWidth:600}}>
              <thead>
                <tr style={{borderBottom:"1px solid #171B27"}}>
                  <th style={{padding:"10px 16px",textAlign:"left",fontWeight:600,color:"#3D4663",fontSize:9,textTransform:"uppercase",letterSpacing:"0.5px",whiteSpace:"nowrap"}}>Month</th>
                  {MEMBERS.map((m,i)=>(
                    <th key={m} style={{padding:"10px 8px",textAlign:"center",fontWeight:700,color:MC[i],fontSize:9}}>{m.slice(0,3).toUpperCase()}</th>
                  ))}
                  <th style={{padding:"10px 16px",textAlign:"right",fontWeight:600,color:"#3D4663",fontSize:9,textTransform:"uppercase",letterSpacing:"0.5px"}}>Total</th>
                  <th style={{padding:"10px 16px",textAlign:"right",fontWeight:600,color:"#3D4663",fontSize:9,textTransform:"uppercase",letterSpacing:"0.5px"}}>Gap</th>
                </tr>
              </thead>
              <tbody>
                {[...months].reverse().map(({year,month})=>{
                  const k=MK(year,month),cur=year===NOW.year&&month===NOW.month;
                  const paidC=MEMBERS.filter(m=>data.payments[k]?.[m]?.paid).length;
                  const collected=paidC*CONTRIBUTION,gap=(MEMBERS.length-paidC)*CONTRIBUTION;
                  return(
                    <tr key={k} style={{borderBottom:"1px solid #111520",background:cur?"rgba(99,102,241,0.05)":"transparent"}}>
                      <td style={{padding:"8px 16px",whiteSpace:"nowrap"}}>
                        <div style={{display:"flex",alignItems:"center",gap:6}}>
                          <span style={{fontSize:11,fontWeight:cur?600:400,color:cur?"#818CF8":"#94A3B8"}}>{SHORT[month]} {year}</span>
                          {cur&&<span style={{fontSize:8,background:"rgba(129,140,248,0.14)",color:"#818CF8",border:"1px solid rgba(129,140,248,0.28)",borderRadius:99,padding:"1px 6px",fontWeight:700}}>LIVE</span>}
                        </div>
                      </td>
                      {MEMBERS.map((mem,i)=>{
                        const entry=data.payments[k]?.[mem];const paid=entry?.paid;
                        return(
                          <td key={mem} style={{padding:"8px 8px",textAlign:"center"}}>
                            <button className="tog" onClick={()=>requestToggle(k,mem)} title={paid?`${entry.txId} · ${fmtDate(entry.date)}`:"Unpaid"}
                              style={{width:24,height:24,borderRadius:"50%",border:`1px solid ${paid?MC[i]+"55":"#1C2030"}`,background:paid?`${MC[i]}1A`:"transparent",display:"inline-flex",alignItems:"center",justifyContent:"center",overflow:"hidden",boxShadow:paid?`0 0 7px ${MC[i]}28`:"none"}}>
                              {paid?<img src={AVATARS[mem]} style={{width:"100%",height:"100%",objectFit:"cover"}}/>:<span style={{fontSize:8,color:"#222838",fontWeight:700}}>•</span>}
                            </button>
                          </td>
                        );
                      })}
                      <td style={{padding:"8px 16px",textAlign:"right",fontSize:11,fontWeight:600,color:"#34D399"}}>৳{collected.toLocaleString()}</td>
                      <td style={{padding:"8px 16px",textAlign:"right",fontSize:11,color:gap>0?"#F87171":"#222838",fontWeight:gap>0?500:400}}>{gap>0?`৳${gap.toLocaleString()}`:"—"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

function AuthModal({onAuth,onClose}){
  const [pass,setPass]=useState("");const [err,setErr]=useState("");
  const submit=()=>{if(!onAuth(pass))setErr("Wrong password. Try again.");};
  return(
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.7)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:200,padding:16,backdropFilter:"blur(4px)"}} onClick={onClose}>
      <div className="ff-card" style={{padding:"28px 24px",width:"100%",maxWidth:360}} onClick={e=>e.stopPropagation()}>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:20}}>
          <div style={{width:36,height:36,borderRadius:9,background:"rgba(129,140,248,0.12)",border:"1px solid rgba(129,140,248,0.25)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none"><rect x="4" y="9" width="12" height="9" rx="2" stroke="#818CF8" strokeWidth="1.5"/><path d="M7 9V6a3 3 0 0 1 6 0v3" stroke="#818CF8" strokeWidth="1.5" strokeLinecap="round"/><circle cx="10" cy="14" r="1.5" fill="#818CF8"/></svg>
          </div>
          <div>
            <div style={{fontSize:15,fontWeight:600,color:"#F1F5F9"}}>Authentication</div>
            <div style={{fontSize:11,color:"#3D4663",marginTop:2}}>Enter group password to continue</div>
          </div>
        </div>
        <input className="ff-input" type="password" placeholder="Group password" value={pass}
          onChange={e=>{setPass(e.target.value);setErr("");}} onKeyDown={e=>e.key==="Enter"&&submit()} autoFocus/>
        {err&&<div style={{fontSize:11,color:"#F87171",marginTop:8}}>{err}</div>}
        <div style={{display:"flex",gap:8,marginTop:16}}>
          <button className="btn-ghost" style={{flex:1}} onClick={onClose}>Cancel</button>
          <button className="btn-primary" style={{flex:1}} onClick={submit}>Verify</button>
        </div>
      </div>
    </div>
  );
}

function PayModal({member,monthKey,onConfirm,onClose}){
  const [year,month]=monthKey.split("-").map(Number);
  const today=new Date().toISOString().slice(0,10);
  const [date,setDate]=useState(today);const [txId,setTxId]=useState(genTxId());const [err,setErr]=useState("");
  const submit=()=>{
    if(!date){setErr("Please select a payment date.");return;}
    if(!txId.trim()){setErr("Transaction ID is required.");return;}
    onConfirm(new Date(date).toISOString(),txId.trim().toUpperCase());
  };
  const mi=MEMBERS.indexOf(member);
  return(
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.7)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:200,padding:16,backdropFilter:"blur(4px)"}} onClick={onClose}>
      <div className="ff-card" style={{padding:"24px",width:"100%",maxWidth:380}} onClick={e=>e.stopPropagation()}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <img src={AVATARS[member]} style={{width:38,height:38,borderRadius:"50%",objectFit:"cover",border:`1.5px solid ${MC[mi]}50`}}/>
            <div>
              <div style={{fontSize:15,fontWeight:600,color:"#F1F5F9"}}>Record Payment</div>
              <div style={{fontSize:11,color:"#3D4663",marginTop:2}}>{member} · {SHORT[month]} {year} · ৳{CONTRIBUTION.toLocaleString()}</div>
            </div>
          </div>
          <button className="tog" onClick={onClose} style={{color:"#3D4663",background:"transparent",border:"none",fontSize:20,lineHeight:1,padding:2}}>×</button>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:12}}>
          <div>
            <div style={{fontSize:10,color:"#64748B",textTransform:"uppercase",letterSpacing:"0.5px",marginBottom:6,fontWeight:600}}>Payment Date</div>
            <input className="ff-input" type="date" value={date} max={today} onChange={e=>{setDate(e.target.value);setErr("");}}/>
          </div>
          <div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
              <div style={{fontSize:10,color:"#64748B",textTransform:"uppercase",letterSpacing:"0.5px",fontWeight:600}}>Transaction ID</div>
              <button className="tog" onClick={()=>setTxId(genTxId())} style={{fontSize:9,color:"#818CF8",background:"rgba(129,140,248,0.08)",border:"1px solid rgba(129,140,248,0.2)",borderRadius:5,padding:"2px 8px",fontFamily:"'Inter',system-ui,sans-serif"}}>Regenerate</button>
            </div>
            <input className="ff-input" type="text" value={txId} onChange={e=>{setTxId(e.target.value);setErr("");}} placeholder="e.g. FF-ABC123"/>
          </div>
          <div className="ff-inset" style={{padding:"12px 14px"}}>
            {[{l:"Member",v:member},{l:"Month",v:`${SHORT[month]} ${year}`}].map(({l,v})=>(
              <div key={l} style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                <span style={{fontSize:11,color:"#3D4663"}}>{l}</span>
                <span style={{fontSize:11,color:"#E2E8F0",fontWeight:500}}>{v}</span>
              </div>
            ))}
            <div style={{display:"flex",justifyContent:"space-between",borderTop:"1px solid #1C2030",paddingTop:8,marginTop:2}}>
              <span style={{fontSize:11,color:"#3D4663"}}>Amount</span>
              <span style={{fontSize:13,color:"#34D399",fontWeight:700}}>৳{CONTRIBUTION.toLocaleString()}</span>
            </div>
          </div>
        </div>
        {err&&<div style={{fontSize:11,color:"#F87171",marginTop:8}}>{err}</div>}
        <div style={{display:"flex",gap:8,marginTop:16}}>
          <button className="btn-ghost" style={{flex:1}} onClick={onClose}>Cancel</button>
          <button className="btn-primary" style={{flex:1}} onClick={submit}>Confirm Payment</button>
        </div>
      </div>
    </div>
  );
}