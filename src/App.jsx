import { useState } from "react";

const BASE = 750;
const DATA = [
  [4000,0,0,750],[4500,50,50,800],[5000,50,100,850],[5500,100,200,950],
  [6000,100,300,1050],[6500,150,450,1200],[7000,150,600,1350],[7500,150,750,1500],
  [8000,50,800,1550],[8500,50,850,1600],[9000,50,900,1650],[9500,50,950,1700],
  [10000,50,1000,1750],[10500,100,1100,1850],[11000,100,1200,1950],
  [11500,100,1300,2050],[12000,100,1400,2150],[12500,150,1550,2300],
  [13000,150,1700,2450],[13500,150,1850,2600],[14000,150,2000,2750],
  [14500,200,2200,2950],[15000,200,2400,3150]
];
const T = DATA.map(([m,b,s,n]) => ({m,b,s,n}));
const MX = 15000;

function lerp(v) {
  if (v < T[0].m) return BASE;
  if (v >= T[T.length-1].m) return T[T.length-1].n;
  for (let i = 0; i < T.length-1; i++) {
    if (v >= T[i].m && v < T[i+1].m) {
      const p = (v - T[i].m) / (T[i+1].m - T[i].m);
      return T[i].n + p * (T[i+1].n - T[i].n);
    }
  }
  return BASE;
}

function getTramo(v) {
  if (v < T[0].m) return [null, T[0]];
  for (let i = 0; i < T.length-1; i++) {
    if (v >= T[i].m && v < T[i+1].m) return [T[i], T[i+1]];
  }
  return [T[T.length-1], null];
}

function fmt(n) {
  return n.toLocaleString("es-PE", {minimumFractionDigits:2, maximumFractionDigits:2});
}

export default function App() {
  const [ventas, setVentas] = useState(4000);
  const [txt, setTxt] = useState("4000");
  const [show, setShow] = useState(false);

  const neto = lerp(ventas);
  const bono = Math.max(neto - BASE, 0);
  const [desde, hasta] = getTramo(ventas);
  const pct = ventas <= T[0].m ? 0 : ventas >= MX ? 100 : ((ventas - T[0].m) / (MX - T[0].m)) * 100;

  const segs = T.slice(1).map((c,i) => {
    const p = T[i];
    const w = ((c.m - p.m) / (MX - T[0].m)) * 100;
    const f = ventas >= c.m ? 100 : ventas <= p.m ? 0 : ((ventas - p.m) / (c.m - p.m)) * 100;
    return {w, f};
  });

  return (
    <div style={{minHeight:"100vh",background:"linear-gradient(145deg,#0a0a1a,#111128 40%,#0d0d20)",color:"#e8e8f0",fontFamily:"'Segoe UI',system-ui,sans-serif",padding:20,display:"flex",justifyContent:"center"}}>
      <div style={{maxWidth:520,width:"100%"}}>

        <div style={{textAlign:"center",marginBottom:20,opacity:.6,fontSize:13,letterSpacing:1.5,textTransform:"uppercase"}}>Calculadora de Comisiones</div>

        <div style={{background:ventas<T[0].m?"linear-gradient(135deg,#8B4513,#A0522D,#CD853F)":"linear-gradient(135deg,#e65100,#ff6d00 30%,#ff9100 60%,#ffab00)",borderRadius:16,padding:"28px 24px 22px",textAlign:"center",marginBottom:20,boxShadow:"0 8px 32px rgba(255,109,0,0.3)",position:"relative",overflow:"hidden"}}>
          <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at 30% 20%,rgba(255,255,255,.12),transparent 60%)"}}/>
          <div style={{position:"relative"}}>
            <div style={{display:"inline-block",background:"rgba(0,0,0,.2)",borderRadius:20,padding:"4px 16px",fontSize:12,fontWeight:600,letterSpacing:1.5,marginBottom:8}}>💼 COMISIONES</div>
            <div style={{fontSize:13,opacity:.9,marginBottom:2}}>SUELDO NETO</div>
            <div style={{fontSize:48,fontWeight:800,letterSpacing:-1,textShadow:"0 2px 8px rgba(0,0,0,.2)"}}>S/ {fmt(neto)}</div>
            <div style={{display:"flex",justifyContent:"center",alignItems:"center",gap:24,marginTop:8,fontSize:14,opacity:.95}}>
              <div><div style={{fontSize:11,opacity:.8}}>Base</div><div style={{fontWeight:700}}>S/ {fmt(BASE)}</div></div>
              <div style={{fontSize:18,opacity:.6}}>+</div>
              <div><div style={{fontSize:11,opacity:.8}}>Bono</div><div style={{fontWeight:700}}>S/ {fmt(bono)}</div></div>
            </div>
          </div>
        </div>

        {ventas >= T[0].m && (
          <div style={{border:"1px solid rgba(255,255,255,.08)",borderRadius:14,padding:"18px 20px",marginBottom:16,background:"rgba(255,255,255,.02)"}}>
            <div style={{fontSize:13,marginBottom:14,fontWeight:600}}>📍 Tramo actual:</div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
              <div>
                <div style={{fontSize:11,opacity:.5}}>Desde</div>
                <div style={{fontSize:18,fontWeight:700}}>S/ {desde?desde.m.toLocaleString()+".00":"—"}</div>
                <div style={{color:"#ff9100",fontSize:13,fontWeight:600}}>Neto: S/ {desde?fmt(desde.n):fmt(BASE)}</div>
              </div>
              <div style={{flex:1,height:4,background:"rgba(255,255,255,.08)",borderRadius:2,margin:"14px 16px 0",overflow:"hidden"}}>
                <div style={{height:"100%",borderRadius:2,background:"#ff9100",width:desde&&hasta?`${((ventas-desde.m)/(hasta.m-desde.m))*100}%`:"100%",transition:"width .3s"}}/>
              </div>
              <div style={{textAlign:"right"}}>
                <div style={{fontSize:11,opacity:.5}}>Hasta</div>
                <div style={{fontSize:18,fontWeight:700}}>S/ {hasta?hasta.m.toLocaleString()+".00":"—"}</div>
                <div style={{color:"#ff9100",fontSize:13,fontWeight:600}}>Neto: S/ {hasta?fmt(hasta.n):"—"}</div>
              </div>
            </div>
          </div>
        )}

        <div style={{marginBottom:24,padding:"0 4px"}}>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:12,opacity:.5,marginBottom:6}}>
            <span>Mín: S/ {T[0].m.toLocaleString()}.00</span><span>Máx: S/ {MX.toLocaleString()}.00</span>
          </div>
          <div style={{height:10,background:"rgba(255,255,255,.06)",borderRadius:5,overflow:"hidden",display:"flex"}}>
            {segs.map((sg,i) => (
              <div key={i} style={{width:`${sg.w}%`,height:"100%",position:"relative",borderRight:i<segs.length-1?"1px solid rgba(255,255,255,.1)":"none"}}>
                <div style={{position:"absolute",left:0,top:0,bottom:0,width:`${sg.f}%`,background:"linear-gradient(90deg,#e65100,#ff9100)",transition:"width .3s"}}/>
              </div>
            ))}
          </div>
          <div style={{display:"flex",justifyContent:"space-between",marginTop:6,fontSize:13}}>
            <span style={{color:ventas<T[0].m?"#ff6b6b":"#ff9100",fontWeight:700}}>{ventas<T[0].m?"⚠️ Bajo mínimo":"En progreso"}</span>
            <span style={{fontWeight:600}}>{pct.toFixed(1)}%</span>
          </div>
        </div>

        <div style={{marginBottom:24}}>
          <div style={{fontSize:16,fontWeight:700,marginBottom:12}}>💰 Ventas del mes</div>
          <div style={{background:"rgba(255,255,255,.04)",border:"1px solid rgba(255,255,255,.08)",borderRadius:12,padding:"14px 20px",display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
            <span style={{opacity:.5,fontSize:16}}>S/</span>
            <input type="text" value={txt} onChange={e=>{const r=e.target.value.replace(/[^0-9]/g,"");setTxt(r);const v=+r;if(!isNaN(v))setVentas(Math.min(Math.max(v,0),20000));}} style={{background:"none",border:"none",color:"#e8e8f0",fontSize:28,fontWeight:800,outline:"none",width:"100%",fontFamily:"inherit"}}/>
          </div>
          <input type="range" min={0} max={MX} step={100} value={Math.min(ventas,MX)} onChange={e=>{const v=+e.target.value;setVentas(v);setTxt(String(v));}} style={{width:"100%",accentColor:"#ff9100",height:6,cursor:"pointer"}}/>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:11,opacity:.4,marginTop:4}}><span>S/ 0</span><span>S/ 15,000</span></div>
        </div>

        <div style={{marginBottom:24}}>
          <button onClick={()=>setShow(!show)} style={{background:"none",border:"none",color:"#e8e8f0",fontSize:15,fontWeight:700,cursor:"pointer",padding:"8px 0",display:"flex",alignItems:"center",gap:8,fontFamily:"inherit"}}>
            <span style={{transform:show?"rotate(90deg)":"rotate(0)",transition:"transform .2s",display:"inline-block"}}>▶</span>📊 Ver tabla completa
          </button>
          {show && (
            <div style={{marginTop:12,border:"1px solid rgba(255,255,255,.08)",borderRadius:12,overflow:"hidden"}}>
              <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
                <thead><tr style={{background:"rgba(255,255,255,.06)"}}>
                  {["Meta","Bono","Σ Bonos","Neto"].map(h=><th key={h} style={{padding:"10px 12px",textAlign:"right",fontWeight:600,opacity:.7}}>{h}</th>)}
                </tr></thead>
                <tbody>{T.map((r,i)=>{
                  const act=ventas>=r.m&&(i===T.length-1||ventas<T[i+1].m);
                  return <tr key={i} style={{background:act?"rgba(255,145,0,.12)":ventas>=r.m?"rgba(255,255,255,.02)":"transparent",borderLeft:act?"3px solid #ff9100":"3px solid transparent"}}>
                    <td style={{padding:"9px 12px",textAlign:"right",fontWeight:act?700:600,color:act?"#ff9100":"inherit",borderBottom:"1px solid rgba(255,255,255,.04)"}}>{`S/ ${r.m.toLocaleString()}`}</td>
                    <td style={{padding:"9px 12px",textAlign:"right",borderBottom:"1px solid rgba(255,255,255,.04)"}}>{`S/ ${r.b.toLocaleString()}`}</td>
                    <td style={{padding:"9px 12px",textAlign:"right",color:"#ff9100",fontWeight:600,borderBottom:"1px solid rgba(255,255,255,.04)"}}>{`S/ ${r.s.toLocaleString()}`}</td>
                    <td style={{padding:"9px 12px",textAlign:"right",fontWeight:700,color:"#ffeb3b",borderBottom:"1px solid rgba(255,255,255,.04)"}}>{`S/ ${r.n.toLocaleString()}`}</td>
                  </tr>;
                })}</tbody>
              </table>
            </div>
          )}
        </div>

        <div style={{border:"1px solid rgba(255,255,255,.08)",borderRadius:14,padding:"18px 20px",background:"rgba(255,255,255,.02)"}}>
          <div style={{fontSize:14,fontWeight:700,marginBottom:10}}>📈 ¿Cómo funciona?</div>
          <p style={{fontSize:13,lineHeight:1.7,opacity:.75,margin:0}}>El sueldo neto se calcula interpolando linealmente entre los puntos de la tabla. Por ejemplo, si vendes <strong style={{color:"#ffeb3b"}}>S/ 4,250</strong> (entre S/ 4,000 y S/ 4,500), tu sueldo neto será <strong style={{color:"#ffeb3b"}}>S/ 775.00</strong> (mitad entre S/ 750 y S/ 800).</p>
          <p style={{fontSize:12,opacity:.45,marginTop:10,marginBottom:0}}>* Ventas por debajo de S/ 4,000 no generan bono. Sueldo base: S/ 750.</p>
        </div>

        <div style={{textAlign:"center",marginTop:24,fontSize:11,opacity:.25}}>Calculadora de Comisiones — Base S/ 750</div>
      </div>
    </div>
  );
}
