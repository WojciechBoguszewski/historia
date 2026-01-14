import React, { useState } from 'react';
import { Search, ChevronLeft, MapPin, CheckCircle, MoreHorizontal, QrCode, FileText, Home, Grid } from 'lucide-react';

/* --- DANE --- */
const allCrossings = [
  {"id": 1, "name": "Zajezdnia Żoliborz", "district": "Żoliborz", "street": "ul. Słowackiego / Włościańska"},
  {"id": 2, "name": "Rondo Dmowskiego (Rotunda)", "district": "Śródmieście", "street": "Al. Jerozolimskie / Marszałkowska"},
  {"id": 3, "name": "Dworzec Centralny - Marriott", "district": "Śródmieście", "street": "Al. Jerozolimskie / Emilii Plater"},
  {"id": 4, "name": "Plac Bankowy", "district": "Śródmieście", "street": "Marszałkowska / Al. Solidarności"},
  {"id": 5, "name": "Metro Wilanowska", "district": "Mokotów", "street": "Al. Wilanowska / Puławska"},
  {"id": 6, "name": "Galeria Mokotów (Mordor)", "district": "Mokotów", "street": "ul. Wołoska / Domaniewska"},
  {"id": 7, "name": "Kino Femina", "district": "Wola", "street": "Al. Solidarności / Jana Pawła II"},
  {"id": 8, "name": "Rondo Waszyngtona", "district": "Praga-Południe", "street": "Al. Zieleniecka / Aleja Poniatowskiego"},
  {"id": 9, "name": "Dolinka Służewiecka / Nowoursynowska", "district": "Ursynów", "street": "Dolinka Służewiecka"},
  {"id": 10, "name": "Rondo Radosława (Arkadia)", "district": "Wola/Śródmieście", "street": "Al. Jana Pawła II / Okopowa"},
  {"id": 11, "name": "Plac Zawiszy", "district": "Ochota", "street": "Al. Jerozolimskie / Towarowa"},
  {"id": 12, "name": "Wileński (przy Cerkwi)", "district": "Praga-Północ", "street": "Al. Solidarności / Targowa"},
  {"id": 13, "name": "Płowiecka / Marsa", "district": "Wawer", "street": "Węzeł Marsa"},
  {"id": 14, "name": "Górczewska / Powstańców Śląskich", "district": "Bemowo", "street": "przy Ratuszu Bemowo"},
  {"id": 15, "name": "Sadyba Best Mall", "district": "Mokotów", "street": "ul. Powsińska / Św. Bonifacego"},
  {"id": 16, "name": "Hala Mirowska", "district": "Śródmieście", "street": "Al. Jana Pawła II / Plac Mirowski"},
  {"id": 17, "name": "Rondo ONZ", "district": "Wola/Śródmieście", "street": "Prosta / Jana Pawła II"},
  {"id": 18, "name": "Sobieskiego / Chełmska", "district": "Mokotów", "street": "ul. Jana III Sobieskiego"},
  {"id": 19, "name": "Grójecka / Banacha", "district": "Ochota", "street": "przy Hali Banacha"},
  {"id": 20, "name": "Puławska / Poleczki", "district": "Ursynów", "street": "ul. Puławska"},
  {"id": 21, "name": "Marymoncka / Podleśna", "district": "Bielany", "street": "przy AWF"},
  {"id": 22, "name": "Wał Miedzeszyński / Fieldorfa", "district": "Praga-Południe", "street": "Gocław"},
  {"id": 23, "name": "Kondratowicza / Św. Wincentego", "district": "Targówek", "street": "przy Szpitalu Bródnowskim"},
  {"id": 24, "name": "Lazurowa / Połczyńska", "district": "Bemowo", "street": "Jelonki"},
  {"id": 25, "name": "Wawelska / Niepodległości", "district": "Ochota", "street": "przy GUS"},
  {"id": 26, "name": "Muzeum Narodowe", "district": "Śródmieście", "street": "Al. Jerozolimskie / Nowy Świat"},
  {"id": 27, "name": "Plac Wilsona", "district": "Żoliborz", "street": "Słowackiego / Krasińskiego"},
  {"id": 28, "name": "Szwoleżerów / Czerniakowska", "district": "Mokotów", "street": "Wisłostrada"},
  {"id": 29, "name": "Modlińska / Światowida", "district": "Białołęka", "street": "Ratusz Białołęka"},
  {"id": 30, "name": "Radzymińska / Młodzieńcza", "district": "Targówek", "street": "Zacisze"}
];

const MObywatelApp = () => {
  const [screen, setScreen] = useState('home'); 
  const [votes, setVotes] = useState({ 3: null, 2: null, 1: null });
  const [searchTerm, setSearchTerm] = useState('');

  const handleVote = (points, crossing) => {
    setVotes(prev => ({ ...prev, [points]: crossing }));
  };

  /* --- STYLE CSS (Wstrzyknięte dla łatwego użycia) --- */
  const styles = `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

    :root {
      --bg-app: #F2F4F8;
      --primary-red: #D32F2F;
      --text-main: #1F2937;
      --text-sub: #6B7280;
      --white: #FFFFFF;
      --warsaw-yellow: #FFD700;
      --warsaw-red: #DC143C;
    }

    .app-container {
      font-family: 'Inter', sans-serif;
      background-color: var(--bg-app);
      color: var(--text-main);
      max-width: 400px; /* Symulacja szerokości telefonu */
      margin: 0 auto;
      min-height: 100vh;
      position: relative;
      box-shadow: 0 0 50px rgba(0,0,0,0.1);
      padding-bottom: 80px; /* Miejsce na dolne menu */
      overflow-x: hidden;
    }

    /* HEADER */
    .app-header {
      background: var(--white);
      padding: 16px 20px;
      padding-top: 48px; /* Status bar space */
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: sticky;
      top: 0;
      z-index: 50;
      box-shadow: 0 2px 10px rgba(0,0,0,0.03);
    }

    .logo-text {
      font-size: 20px;
      font-weight: 700;
      color: var(--primary-red);
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .logo-ver {
      color: #9CA3AF;
      font-weight: 400;
      font-size: 14px;
    }
    
    .profile-icon {
      width: 36px;
      height: 36px;
      background: #F3F4F6;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      color: var(--primary-red);
    }

    /* CARDS & SECTIONS */
    .section-title {
      font-size: 18px;
      font-weight: 700;
      margin: 24px 20px 12px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .link-all {
      font-size: 14px;
      color: #2563EB;
      font-weight: 500;
    }

    .id-card {
      margin: 0 20px;
      background: linear-gradient(135deg, #EFF6FF 0%, #FFFFFF 100%);
      border: 1px solid #DBEAFE;
      border-radius: 16px;
      padding: 16px;
      position: relative;
      box-shadow: 0 4px 15px rgba(37, 99, 235, 0.08);
      overflow: hidden;
    }
    
    .id-card::before {
      content: '';
      position: absolute;
      top: -50px;
      right: -50px;
      width: 200px;
      height: 200px;
      background: radial-gradient(circle, rgba(255,0,0,0.05) 0%, rgba(255,255,255,0) 70%);
      border-radius: 50%;
    }

    .grid-services {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      padding: 0 20px;
    }

    .service-tile {
      background: var(--white);
      border-radius: 16px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 10px;
      box-shadow: 0 2px 5px rgba(0,0,0,0.02);
      border: 1px solid #F3F4F6;
      height: 110px;
      transition: transform 0.1s;
    }
    .service-tile:active {
      transform: scale(0.98);
    }
    
    .warsaw-tile {
      border: 2px solid #FFE4E6;
      background: linear-gradient(180deg, #FFFFFF 0%, #FFF1F2 100%);
    }

    .icon-circle {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
    }

    /* VOTING SCREEN */
    .vote-header {
      background: var(--warsaw-yellow);
      padding: 16px 20px;
      padding-top: 50px;
      border-bottom-left-radius: 24px;
      border-bottom-right-radius: 24px;
      box-shadow: 0 4px 12px rgba(220, 20, 60, 0.15);
      margin-bottom: 20px;
    }
    .vote-title {
      font-size: 22px;
      font-weight: 800;
      color: var(--warsaw-red);
    }
    
    .slot-container {
      margin: 0 20px 24px;
      background: var(--white);
      border-radius: 16px;
      padding: 16px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.05);
    }

    .vote-slot {
      display: flex;
      align-items: center;
      padding: 12px;
      border-radius: 12px;
      background: #FAFAFA;
      border: 1px solid #E5E7EB;
      margin-bottom: 8px;
    }
    .vote-slot.filled {
      background: #FEF2F2;
      border-color: #FECACA;
    }

    .points-badge {
      width: 42px;
      height: 42px;
      border-radius: 10px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      font-weight: 800;
      color: white;
      margin-right: 12px;
      font-size: 16px;
      line-height: 1;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .points-badge span { font-size: 9px; font-weight: 500; opacity: 0.9; }
    
    .badge-3 { background: linear-gradient(135deg, #D4AF37, #C5A028); } /* Gold */
    .badge-2 { background: linear-gradient(135deg, #C0C0C0, #A9A9A9); } /* Silver */
    .badge-1 { background: linear-gradient(135deg, #CD7F32, #B87333); } /* Bronze */

    .search-bar {
      margin: 0 20px 16px;
      position: relative;
    }
    .search-input {
      width: 100%;
      padding: 12px 12px 12px 40px;
      border-radius: 12px;
      border: 1px solid #E5E7EB;
      font-size: 14px;
      background: var(--white);
    }
    
    .crossing-item {
      background: var(--white);
      margin: 0 20px 10px;
      padding: 16px;
      border-radius: 12px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.05);
      border: 1px solid #F3F4F6;
    }

    /* BOTTOM NAV */
    .bottom-nav {
      position: absolute;
      bottom: 0;
      width: 100%;
      background: var(--white);
      border-top: 1px solid #E5E7EB;
      display: flex;
      justify-content: space-around;
      padding: 10px 0 20px; /* Extra padding for iOS home bar */
      z-index: 100;
    }
    .nav-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      font-size: 10px;
      color: #9CA3AF;
      gap: 4px;
      cursor: pointer;
    }
    .nav-item.active {
      color: var(--primary-red);
    }
  `;

  // --- EKRAN GŁÓWNY ---
  const renderHome = () => (
    <>
      <div className="app-header">
        <div className="logo-text">
           <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Godlo_Polski_oficjalne.png/800px-Godlo_Polski_oficjalne.png" alt="" style={{height: '24px'}}/>
           mObywatel <span className="logo-ver">2.0</span>
        </div>
        <div className="profile-icon">JK</div>
      </div>

      {/* mDowód */}
      <div className="section-title">Dokumenty <span className="link-all">Wszystkie</span></div>
      <div className="id-card">
        <div style={{display:'flex', justifyContent:'space-between', marginBottom: '10px'}}>
           <div style={{width:'40px', height:'40px', background:'#FEE2E2', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', color:'#DC2626', fontSize:'10px', fontWeight:'700'}}>
             mDowód
           </div>
           <div style={{background:'#ECFDF5', color:'#047857', padding:'4px 8px', borderRadius:'6px', fontSize:'11px', fontWeight:'700', display:'flex', alignItems:'center', gap:'4px'}}>
             <CheckCircle size={12}/> WAŻNY
           </div>
        </div>
        <h3 style={{fontSize:'18px', fontWeight:'700', margin:0}}>Jan Kowalski</h3>
        <p style={{fontSize:'12px', color:'#6B7280', margin:'4px 0'}}>PESEL: 98021512345</p>
        <div style={{marginTop:'15px', display:'flex', gap:'8px'}}>
           <img src="https://upload.wikimedia.org/wikipedia/en/1/12/Flag_of_Poland.svg" style={{height:'14px', borderRadius:'2px', border:'1px solid #E5E7EB'}} alt="PL"/>
           <span style={{fontSize:'10px', color:'#9CA3AF', letterSpacing:'1px'}}>RZECZPOSPOLITA POLSKA</span>
        </div>
      </div>

      {/* Usługi */}
      <div className="section-title">Usługi <span className="link-all">Wszystkie</span></div>
      <div className="grid-services">
        <div className="service-tile">
           <div className="icon-circle" style={{background:'#DBEAFE', color:'#2563EB'}}>🚌</div>
           <span style={{fontSize:'12px', fontWeight:'600'}}>Bilety</span>
        </div>
        
        {/* NASZA FUNKCJA */}
        <div className="service-tile warsaw-tile" onClick={() => setScreen('voting')} style={{cursor:'pointer'}}>
           <div className="icon-circle" style={{background:'#DC143C', color:'white', boxShadow:'0 4px 10px rgba(220,20,60,0.3)'}}>
             !
           </div>
           <span style={{fontSize:'12px', fontWeight:'700', color:'#DC143C', textAlign:'center', lineHeight:'1.2'}}>Głosowanie<br/>Warszawa</span>
        </div>

        <div className="service-tile">
           <div className="icon-circle" style={{background:'#D1FAE5', color:'#059669'}}>🌳</div>
           <span style={{fontSize:'12px', fontWeight:'600', textAlign:'center'}}>Naruszenie<br/>środowiska</span>
        </div>
        <div className="service-tile">
           <div className="icon-circle" style={{background:'#F3F4F6', color:'#4B5563'}}><MoreHorizontal size={20}/></div>
           <span style={{fontSize:'12px', fontWeight:'600'}}>Więcej</span>
        </div>
      </div>
    </>
  );

  // --- EKRAN GŁOSOWANIA ---
  const renderVoting = () => (
    <div style={{background:'#F9FAFB', minHeight:'100vh'}}>
      <div className="vote-header">
        <div style={{display:'flex', alignItems:'center', gap:'10px', marginBottom:'15px'}}>
          <button onClick={() => setScreen('home')} style={{background:'rgba(255,255,255,0.5)', border:'none', borderRadius:'50%', width:'32px', height:'32px', display:'flex', alignItems:'center', justifyContent:'center'}}>
            <ChevronLeft size={20} color="#DC143C"/>
          </button>
          <span style={{fontSize:'12px', fontWeight:'700', textTransform:'uppercase', letterSpacing:'1px', color:'#DC143C'}}>Urząd m.st. Warszawy</span>
        </div>
        <h1 className="vote-title">Gdzie budujemy<br/>kładkę?</h1>
        <p style={{fontSize:'13px', marginTop:'5px', opacity:0.8}}>Wskaż najbardziej uciążliwe przejścia.</p>
      </div>

      <div className="section-title" style={{marginTop:0}}>Twoje głosy (Waga)</div>
      <div className="slot-container">
        {[3, 2, 1].map(weight => (
          <div key={weight} className={`vote-slot ${votes[weight] ? 'filled' : ''}`}>
             <div className={`points-badge badge-${weight}`}>
               {weight}<span>PKT</span>
             </div>
             <div style={{flex:1}}>
               {votes[weight] ? (
                 <>
                   <div style={{fontSize:'13px', fontWeight:'700'}}>{votes[weight].name}</div>
                   <div style={{fontSize:'11px', color:'#6B7280'}}>{votes[weight].street}</div>
                 </>
               ) : (
                 <span style={{fontSize:'13px', color:'#9CA3AF', fontStyle:'italic'}}>Wybierz z listy poniżej...</span>
               )}
             </div>
             {votes[weight] && (
               <button onClick={() => handleVote(weight, null)} style={{color:'#DC2626', background:'none', border:'none', fontSize:'18px', fontWeight:'bold'}}>×</button>
             )}
          </div>
        ))}
      </div>

      <div className="section-title">Lista przejść</div>
      <div className="search-bar">
        <Search className="text-gray-400" size={18} style={{position:'absolute', top:'12px', left:'12px'}} />
        <input 
          type="text" 
          placeholder="Szukaj ulicy, dzielnicy..." 
          className="search-input"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div style={{paddingBottom:'20px'}}>
        {allCrossings
          .filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()) || c.street.toLowerCase().includes(searchTerm.toLowerCase()))
          .map(crossing => (
          <div key={crossing.id} className="crossing-item">
             <div style={{display:'flex', justifyContent:'space-between'}}>
               <h4 style={{fontSize:'14px', fontWeight:'700', margin:0}}>{crossing.name}</h4>
               <span style={{fontSize:'10px', background:'#F3F4F6', padding:'2px 6px', borderRadius:'4px', color:'#4B5563', textTransform:'uppercase'}}>{crossing.district}</span>
             </div>
             <p style={{fontSize:'11px', color:'#6B7280', display:'flex', alignItems:'center', gap:'4px', marginTop:'4px'}}>
               <MapPin size={10}/> {crossing.street}
             </p>
             <div style={{display:'flex', gap:'8px', marginTop:'12px'}}>
               {[3, 2, 1].map(w => (
                 <button 
                   key={w}
                   disabled={votes[w]?.id === crossing.id}
                   onClick={() => handleVote(w, crossing)}
                   style={{
                     flex:1, 
                     padding:'8px', 
                     borderRadius:'6px', 
                     border:'none', 
                     background: votes[w]?.id === crossing.id ? '#E5E7EB' : (w===3?'#FEF2F2':w===2?'#FFF7ED':'#FEFCE8'), 
                     color: votes[w]?.id === crossing.id ? '#9CA3AF' : (w===3?'#DC2626':w===2?'#C2410C':'#854D0E'),
                     fontWeight:'700',
                     fontSize:'11px',
                     cursor: votes[w]?.id === crossing.id ? 'default' : 'pointer'
                   }}
                 >
                   {w} pkt
                 </button>
               ))}
             </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="app-container">
      <style>{styles}</style>
      
      {screen === 'home' ? renderHome() : renderVoting()}

      {/* BOTTOM NAV - ZAWSZE WIDOCZNY */}
      <div className="bottom-nav">
         <div className={`nav-item ${screen === 'home' ? 'active' : ''}`} onClick={() => setScreen('home')}>
           <Home size={24} strokeWidth={screen === 'home' ? 2.5 : 2} />
           <span>Start</span>
         </div>
         <div className="nav-item">
           <FileText size={24} strokeWidth={2} />
           <span>Dokumenty</span>
         </div>
         <div className="nav-item">
           <Grid size={24} strokeWidth={2} />
           <span>Usługi</span>
         </div>
         <div className="nav-item">
           <QrCode size={24} strokeWidth={2} />
           <span>Kod QR</span>
         </div>
         <div className="nav-item">
           <MoreHorizontal size={24} strokeWidth={2} />
           <span>Więcej</span>
         </div>
      </div>
    </div>
  );
};

export default MObywatelApp;