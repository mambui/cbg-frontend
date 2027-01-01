import { useState, useEffect } from "react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceLine } from "recharts";
import CookieConsent from "react-cookie-consent";

const BACKEND_URL = 'https://cbg-backend-production-fdd7.up.railway.app';
const BYBIT_LINK = 'https://partner.bybit.com/b/ELEVANO';
const BYBIT_COPY_PROFILE = 'https://www.bybit.com/copyTrade/trade-center/detail?leaderMark=gOerGIfY7IJ5keZeX0RfBg%3D%3D&copyFrom=Search&profileDay=90';
const TWITTER_LINK = 'https://x.com/elevano_capital';
const TELEGRAM_LINK = 'https://t.me/elevano_capital';
const CONTACT_EMAIL = 'info@elevanocapital.com';

/* ── BTC benchmark data (static) ── */
const BTC_DATA = {
  "2026-01-01":1000.0,"2026-01-02":943.06,"2026-01-03":954.12,"2026-01-04":957.45,
  "2026-01-05":961.21,"2026-01-06":992.64,"2026-01-07":970.38,"2026-01-08":966.66,
  "2026-01-09":968.09,"2026-01-10":973.4,"2026-01-11":978.72,"2026-01-12":984.04,
  "2026-01-13":988.19,"2026-01-14":1001.9,"2026-01-15":1003.16,"2026-01-16":1004.36,
  "2026-01-17":1003.19,"2026-01-18":1001.56,"2026-01-19":978.72,"2026-01-20":964.37,
  "2026-01-21":957.45,"2026-01-22":955.32,"2026-01-23":952.27,"2026-01-24":946.81,
  "2026-01-25":941.49,"2026-01-26":935.62,"2026-01-27":938.94,"2026-01-28":949.33,
  "2026-01-29":932.71,"2026-01-30":882.98,"2026-01-31":848.82,"2026-02-01":827.51,
  "2026-02-02":821.98,"2026-02-03":815.65,"2026-02-04":779.99,"2026-02-05":729.24,
  "2026-02-06":662.53,"2026-02-07":741.0,"2026-02-08":750.4,"2026-02-09":744.68,
  "2026-02-10":739.4,"2026-02-11":709.59,"2026-02-12":718.56,"2026-02-13":717.03,
  "2026-02-14":726.31,"2026-02-15":725.53,"2026-02-16":724.47,"2026-02-17":724.24,
  "2026-02-18":719.1,"2026-02-19":720.21,"2026-02-20":721.24,"2026-02-21":718.09,
  "2026-02-22":711.7,"2026-02-23":704.86,"2026-02-24":673.57,"2026-02-25":691.49,
  "2026-02-26":716.03,"2026-02-27":704.13,"2026-02-28":678.61,"2026-03-01":706.14,
  "2026-03-02":715.9,"2026-03-03":723.35,"2026-03-04":745.64,"2026-03-05":758.56,
  "2026-03-06":754.85,"2026-03-07":729.96,"2026-03-08":728.72,"2026-03-09":728.0,
  "2026-03-10":738.91,"2026-03-11":743.0,"2026-03-12":743.11,"2026-03-13":753.97,
  "2026-03-14":750.88,"2026-03-15":755.04,"2026-03-16":772.99,"2026-03-17":774.62,
  "2026-03-18":766.98,"2026-03-19":752.24,"2026-03-20":740.84,"2026-03-22":739.36,
  "2026-03-23":753.3,"2026-03-24":746.61,"2026-03-25":758.78,"2026-03-26":745.07,
  "2026-03-27":725.24,"2026-03-29":717.43,"2026-03-30":717.5,"2026-03-31":714.89,
  "2026-04-01":718,"2026-04-02":721,"2026-04-03":713,
  "2026-04-04":702,"2026-04-05":691,"2026-04-06":713,
  "2026-04-07":734,"2026-04-08":745,"2026-04-09":766,
  "2026-04-10":766,"2026-04-11":774,"2026-04-12":777,
  "2026-04-13":753,
};

const FEATURES = [
  { icon:"brain", name:"Quantitative Intelligence", desc:"Mid-frequency systematic strategies built on rigorous quantitative models, stress-tested across multiple market regimes." },
  { icon:"shield", name:"Risk-First Approach", desc:"Every position is governed by hard drawdown limits and dynamic position sizing. Capital preservation is the first mandate." },
  { icon:"chart", name:"Consistent Returns", desc:"A mean-reversion and momentum framework delivering steady performance with controlled drawdowns, even in volatile markets." },
  { icon:"hash", name:"On-Chain Transparency", desc:"All operations executed and verifiable on Bybit. Real-time visibility into performance, trades, and fund flows — no black boxes." },
  { icon:"server", name:"Institutional Infrastructure", desc:"Automated execution, independent accounting, and battle-tested risk systems bringing professional-grade infrastructure to every user." },
  { icon:"globe", name:"Accessible to All", desc:"As a Bybit Copy Trading strategy, Elevano Capital opens institutional-quality systematic trading to users worldwide." },
];

const Ic = ({name}) => {
  const s = {width:22,height:22,stroke:"#c07a8a",strokeWidth:1.5,fill:"none"};
  if(name==="brain") return <svg viewBox="0 0 24 24" style={s}><path d="M12 2C8.5 2 6 4.5 6 7.5c0 1.5.5 2.8 1.4 3.8C6.5 12.3 6 13.6 6 15a6 6 0 0012 0c0-1.4-.5-2.7-1.4-3.7.9-1 1.4-2.3 1.4-3.8C18 4.5 15.5 2 12 2z"/><line x1="12" y1="2" x2="12" y2="22"/></svg>;
  if(name==="shield") return <svg viewBox="0 0 24 24" style={s}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;
  if(name==="chart") return <svg viewBox="0 0 24 24" style={s}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>;
  if(name==="hash") return <svg viewBox="0 0 24 24" style={s}><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/></svg>;
  if(name==="server") return <svg viewBox="0 0 24 24" style={s}><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/></svg>;
  if(name==="globe") return <svg viewBox="0 0 24 24" style={s}><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>;
  return null;
};

const G = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Bricolage+Grotesque:wght@300;400;500;600;700;800&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
    html{scroll-behavior:smooth;}
    body,#root{font-family:'Inter',sans-serif;background:#fdf8f8;color:#1a0f0f;min-height:100vh;}
    ::-webkit-scrollbar{width:4px;}
    ::-webkit-scrollbar-thumb{background:#e8c8cc;border-radius:2px;}
    @keyframes fadeUp{from{opacity:0;transform:translateY(14px);}to{opacity:1;transform:translateY(0);}}
    @keyframes floatCard{0%,100%{transform:translateY(0);}50%{transform:translateY(-4px);}}
    @keyframes pulse{0%,100%{opacity:1;}50%{opacity:0.4;}}
    .fade-up{animation:fadeUp 0.7s cubic-bezier(.16,1,.3,1) both;}
    .d1{animation-delay:.06s;}.d2{animation-delay:.14s;}.d3{animation-delay:.22s;}
    
    /* ═══ NAVIGATION ═══ */
    .nav{position:sticky;top:0;z-index:100;display:flex;align-items:center;justify-content:space-between;padding:14px 48px;background:rgba(253,248,248,0.92);backdrop-filter:blur(16px);border-bottom:1px solid rgba(210,180,185,0.35);}
    @media(max-width:768px){.nav{padding:12px 20px;}}
    @media(max-width:480px){.nav{padding:10px 16px;}}
    
    .nav-logo{display:flex;align-items:center;gap:10px;}
    .nav-logo img{width:32px;height:32px;border-radius:8px;object-fit:cover;}
    @media(max-width:480px){.nav-logo img{width:28px;height:28px;}}
    
    .nav-logo-text{font-family:'Bricolage Grotesque',sans-serif;font-size:14px;font-weight:700;color:#1a0f0f;letter-spacing:-0.02em;}
    @media(max-width:480px){.nav-logo-text{font-size:12px;}}
    .nav-logo-text span{color:#c07a8a;}
    
    .nav-right{display:flex;align-items:center;gap:14px;}
    @media(max-width:480px){.nav-right{gap:8px;}}
    
    .live-badge{display:flex;align-items:center;gap:6px;font-size:12px;color:#2da876;font-weight:700;background:rgba(45,168,118,0.08);border:1px solid rgba(45,168,118,0.25);border-radius:999px;padding:4px 12px;}
    @media(max-width:480px){.live-badge{padding:3px 8px;font-size:10px;gap:4px;}}
    
    .live-dot{width:8px;height:8px;border-radius:50%;background:#2da876;animation:pulse 1.2s infinite;box-shadow:0 0 0 0 rgba(45,168,118,0.4);}
    @media(max-width:480px){.live-dot{width:6px;height:6px;}}
    
    .nav-btn{background:linear-gradient(135deg,#c07a8a,#a05a8a);color:#fff;border:none;border-radius:999px;padding:8px 20px;font-size:13px;font-weight:600;cursor:pointer;font-family:'Inter',sans-serif;transition:opacity 0.2s;text-decoration:none;display:inline-flex;align-items:center;gap:6px;min-height:44px;}
    @media(max-width:480px){.nav-btn{padding:7px 14px;font-size:11px;min-height:40px;}}
    .nav-btn:hover{opacity:0.85;}
    
    /* ═══ COMMON ELEMENTS ═══ */
    .pill{display:inline-flex;align-items:center;gap:6px;background:#fff;border:1.5px solid #e8c8cc;border-radius:999px;padding:5px 14px;font-size:12px;font-weight:500;color:#c07a8a;}
    .pill-num{width:20px;height:20px;border-radius:50%;background:linear-gradient(135deg,#c07a8a,#a05a8a);color:#fff;font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center;}
    
    /* ═══ HERO SECTION ═══ */
    .hero{display:grid;grid-template-columns:1fr 1.3fr;gap:40px;align-items:center;padding:48px 48px 36px;max-width:1320px;margin:0 auto;}
    @media(max-width:900px){.hero{grid-template-columns:1fr;padding:32px 24px 24px;gap:32px;}}
    @media(max-width:480px){.hero{padding:24px 16px 20px;gap:24px;}}
    
    .hero-badge{margin-bottom:18px;}
    @media(max-width:480px){.hero-badge{margin-bottom:14px;}}
    
    .hero-handle{font-size:12px;color:#c07a8a;font-weight:500;margin-bottom:12px;letter-spacing:0.04em;}
    
    .hero-title{font-family:'Bricolage Grotesque',sans-serif;font-size:clamp(28px,5vw,52px);font-weight:800;line-height:1.08;letter-spacing:-0.03em;color:#1a0f0f;margin-bottom:14px;}
    @media(max-width:480px){.hero-title{line-height:1.1;margin-bottom:12px;}}
    .hero-title span{background:linear-gradient(135deg,#c07a8a,#8a5a9a);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
    
    .hero-sub{font-size:15px;line-height:1.7;color:#6b4a50;max-width:460px;margin-bottom:26px;}
    @media(max-width:480px){.hero-sub{font-size:14px;line-height:1.65;margin-bottom:20px;}}
    
    .btn-row{display:flex;gap:12px;flex-wrap:wrap;}
    @media(max-width:480px){.btn-row{gap:10px;}}
    
    .btn-primary{display:inline-flex;align-items:center;gap:7px;background:linear-gradient(135deg,#c07a8a,#a05a8a);color:#fff;border:none;border-radius:999px;padding:11px 24px;font-size:14px;font-weight:600;cursor:pointer;font-family:'Inter',sans-serif;transition:all 0.2s;text-decoration:none;min-height:44px;}
    @media(max-width:480px){.btn-primary{padding:10px 20px;font-size:13px;min-height:42px;}}
    .btn-primary:hover{transform:translateY(-1px);box-shadow:0 8px 20px rgba(192,122,138,0.35);}
    
    .btn-outline{display:inline-flex;align-items:center;gap:7px;background:#fff;color:#1a0f0f;border:1.5px solid #e0c0c4;border-radius:999px;padding:11px 24px;font-size:14px;font-weight:600;cursor:pointer;font-family:'Inter',sans-serif;transition:all 0.2s;text-decoration:none;min-height:44px;}
    @media(max-width:480px){.btn-outline{padding:10px 20px;font-size:13px;min-height:42px;}}
    .btn-outline:hover{border-color:#c07a8a;color:#c07a8a;}
    
    /* ═══ PERFORMANCE CARD ═══ */
    .perf-card{background:#fff;border-radius:20px;border:1px solid #f0d8dc;padding:24px;animation:floatCard 5s ease-in-out infinite;box-shadow:0 4px 28px rgba(192,122,138,0.1),0 1px 4px rgba(0,0,0,0.03);}
    @media(max-width:768px){.perf-card{padding:20px;border-radius:16px;}}
    @media(max-width:480px){.perf-card{padding:16px;border-radius:14px;animation:none;}}
    
    .perf-header{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:4px;gap:12px;flex-wrap:wrap;}
    .perf-title{font-size:14px;font-weight:600;color:#1a0f0f;}
    @media(max-width:480px){.perf-title{font-size:13px;}}
    
    .perf-sub{font-size:11px;color:#b09098;margin-top:2px;}
    @media(max-width:480px){.perf-sub{font-size:10px;}}
    
    .nav-dot{display:flex;align-items:center;gap:5px;font-size:11px;color:#c07a8a;font-weight:500;}
    @media(max-width:480px){.nav-dot{font-size:10px;}}
    .nav-dot::before{content:'';display:block;width:6px;height:6px;border-radius:50%;background:#c07a8a;}
    
    .perf-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:14px 0;}
    @media(max-width:768px){.perf-stats{grid-template-columns:repeat(2,1fr);gap:12px;}}
    @media(max-width:480px){.perf-stats{gap:10px;}}
    
    .pstat-val{font-size:20px;font-weight:700;color:#1a0f0f;letter-spacing:-0.02em;}
    @media(max-width:768px){.pstat-val{font-size:18px;}}
    @media(max-width:480px){.pstat-val{font-size:16px;}}
    .pstat-val.pos{color:#1a9e6e;}.pstat-val.neg{color:#e05050;}
    
    .pstat-label{font-size:10px;color:#1a9e6e;font-weight:500;margin-top:2px;}
    @media(max-width:480px){.pstat-label{font-size:9px;}}
    .pstat-label.gray{color:#b09098;}.pstat-label.neg{color:#e05050;}
    
    .chart-legend{display:flex;gap:16px;margin-bottom:8px;flex-wrap:wrap;}
    @media(max-width:480px){.chart-legend{gap:10px;}}
    
    .legend-item{display:flex;align-items:center;gap:6px;font-size:11px;color:#8a6a70;font-weight:500;}
    @media(max-width:480px){.legend-item{font-size:10px;gap:4px;}}
    .legend-dot{width:12px;height:3px;border-radius:2px;}
    
    .chart-caption{text-align:center;font-size:10px;color:#b09098;margin-top:6px;padding-top:8px;border-top:1px solid #f8eef0;}
    @media(max-width:480px){.chart-caption{font-size:9px;}}
    
    .perf-footer{background:linear-gradient(135deg,rgba(192,122,138,0.07),rgba(160,90,138,0.05));border-radius:10px;padding:12px 14px;margin-top:12px;font-size:11px;color:#8a5a6a;line-height:1.7;}
    @media(max-width:480px){.perf-footer{padding:10px 12px;font-size:10px;}}
    .perf-footer strong{color:#1a9e6e;}.perf-footer .neg{color:#e05050;}
    
    .monthly-pills{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;}
    @media(max-width:480px){.monthly-pills{gap:4px;}}
    .m-pill{background:#fff;border:1px solid #f0d8dc;border-radius:8px;padding:4px 10px;font-size:10px;font-weight:600;color:#1a9e6e;}
    @media(max-width:480px){.m-pill{padding:3px 6px;font-size:8px;border-radius:6px;}}
    
    /* ═══ STATS BAR ═══ */
    .stats-bar{background:#fff;border-top:1px solid #f0d8dc;border-bottom:1px solid #f0d8dc;padding:24px 48px;}
    @media(max-width:900px){.stats-bar{padding:20px 24px;}}
    @media(max-width:480px){.stats-bar{padding:16px;}}
    
    .stats-inner{max-width:1100px;margin:0 auto;display:grid;grid-template-columns:repeat(8,1fr);gap:0;}
    @media(max-width:900px){.stats-inner{grid-template-columns:repeat(4,1fr);}}
    @media(max-width:640px){.stats-inner{grid-template-columns:repeat(2,1fr);}}
    @media(max-width:480px){.stats-inner{grid-template-columns:1fr;}}
    
    .stat-item{padding:10px 14px;border-right:1px solid #f0d8dc;text-align:center;}
    @media(max-width:640px){.stat-item{padding:12px 10px;border-right:none;border-bottom:1px solid #f0d8dc;}}
    @media(max-width:640px){.stat-item:nth-child(2n){border-right:none;}}
    @media(max-width:480px){.stat-item{border-right:none;}}
    .stat-item:last-child{border-right:none;border-bottom:none;}
    
    .stat-v{font-family:'Bricolage Grotesque',sans-serif;font-size:19px;font-weight:700;color:#1a0f0f;letter-spacing:-0.02em;}
    @media(max-width:768px){.stat-v{font-size:17px;}}
    @media(max-width:480px){.stat-v{font-size:16px;}}
    .stat-v.pos{color:#1a9e6e;}.stat-v.neg{color:#e05050;}
    
    .stat-l{font-size:10px;color:#b09098;margin-top:2px;font-weight:500;}
    @media(max-width:480px){.stat-l{font-size:9px;}}
    
    /* ═══ SECTIONS ═══ */
    .section2{padding:40px 48px 32px;max-width:1200px;margin:0 auto;}
    @media(max-width:900px){.section2{padding:32px 24px 24px;}}
    @media(max-width:480px){.section2{padding:24px 16px 20px;}}
    
    .gradient-headline{font-family:'Bricolage Grotesque',sans-serif;font-size:clamp(20px,3.5vw,40px);font-weight:700;line-height:1.15;letter-spacing:-0.02em;background:linear-gradient(135deg,#c07a8a 0%,#8a5a9a 40%,#5a6aaa 80%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;margin-bottom:28px;}
    @media(max-width:480px){.gradient-headline{margin-bottom:20px;}}
    
    .features-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;}
    @media(max-width:900px){.features-grid{grid-template-columns:1fr;gap:12px;}}
    
    .feat-card{background:#fff;border-radius:14px;border:1.5px solid #f0d8dc;padding:22px 18px;transition:all 0.2s;}
    @media(max-width:480px){.feat-card{padding:18px 16px;border-radius:12px;}}
    .feat-card:hover{border-color:#c07a8a;transform:translateY(-2px);box-shadow:0 6px 20px rgba(192,122,138,0.1);}
    @media(max-width:480px){.feat-card:hover{transform:none;}}
    
    .feat-icon{margin-bottom:12px;}
    .feat-name{font-size:13px;font-weight:700;color:#1a0f0f;margin-bottom:6px;}
    .feat-desc{font-size:12px;line-height:1.65;color:#7a5060;}
    @media(max-width:480px){.feat-desc{font-size:11px;}}
    
    .section3-wrap{background:linear-gradient(180deg,#fdf8f8 0%,#faf0f2 100%);border-top:1px solid #f0d8dc;padding:40px 48px 32px;}
    @media(max-width:900px){.section3-wrap{padding:32px 24px 24px;}}
    @media(max-width:480px){.section3-wrap{padding:24px 16px 20px;}}
    
    .section3{max-width:860px;margin:0 auto;}
    .s3-title{font-family:'Bricolage Grotesque',sans-serif;font-size:clamp(20px,3.5vw,36px);font-weight:700;letter-spacing:-0.02em;color:#1a0f0f;text-align:center;margin-bottom:8px;line-height:1.15;}
    .s3-sub{text-align:center;font-size:14px;color:#7a5060;max-width:500px;margin:0 auto 28px;line-height:1.6;}
    @media(max-width:480px){.s3-sub{font-size:13px;margin-bottom:20px;}}
    
    .socials{display:flex;justify-content:center;gap:14px;margin-bottom:32px;flex-wrap:wrap;}
    @media(max-width:480px){.socials{gap:12px;margin-bottom:24px;}}
    
    .social-btn{width:48px;height:48px;border-radius:13px;background:#fff;border:1.5px solid #f0d8dc;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all 0.2s;text-decoration:none;min-height:48px;}
    @media(max-width:480px){.social-btn{width:44px;height:44px;min-height:44px;}}
    .social-btn:hover{border-color:#c07a8a;transform:translateY(-2px);box-shadow:0 5px 16px rgba(192,122,138,0.18);}
    
    .contact-card{background:linear-gradient(135deg,#c07a8a,#9a6a9a,#7a6aaa);border-radius:18px;padding:36px;display:grid;grid-template-columns:1fr 1fr;gap:36px;align-items:center;}
    @media(max-width:768px){.contact-card{grid-template-columns:1fr;gap:24px;padding:28px 24px;}}
    @media(max-width:480px){.contact-card{padding:24px 20px;gap:20px;border-radius:14px;}}
    
    .contact-left{color:#fff;}
    .contact-badge{display:inline-block;background:rgba(255,255,255,0.2);border:1px solid rgba(255,255,255,0.35);border-radius:999px;padding:4px 14px;font-size:11px;font-weight:500;color:#fff;margin-bottom:14px;}
    @media(max-width:480px){.contact-badge{font-size:10px;padding:3px 12px;}}
    
    .contact-title{font-family:'Bricolage Grotesque',sans-serif;font-size:22px;font-weight:700;margin-bottom:8px;letter-spacing:-0.02em;}
    @media(max-width:480px){.contact-title{font-size:19px;}}
    
    .contact-desc{font-size:13px;line-height:1.65;color:rgba(255,255,255,0.82);}
    @media(max-width:480px){.contact-desc{font-size:12px;}}
    
    .contact-form{background:#fff;border-radius:13px;padding:22px;display:flex;flex-direction:column;gap:10px;}
    @media(max-width:480px){.contact-form{padding:18px;gap:8px;}}
    
    .form-input{width:100%;padding:10px 13px;border:1.5px solid #f0d8dc;border-radius:8px;font-size:13px;font-family:'Inter',sans-serif;color:#1a0f0f;outline:none;transition:border-color 0.2s;min-height:44px;}
    @media(max-width:480px){.form-input{font-size:14px;min-height:42px;}}
    .form-input::placeholder{color:#c0a0a8;}
    .form-input:focus{border-color:#c07a8a;}
    
    .form-submit{width:100%;padding:10px;border:none;border-radius:999px;background:linear-gradient(135deg,#c07a8a,#9a6a9a);color:#fff;font-size:13px;font-weight:600;font-family:'Inter',sans-serif;cursor:pointer;transition:all 0.2s;min-height:44px;}
    @media(max-width:480px){.form-submit{font-size:14px;min-height:42px;}}
    .form-submit:hover{opacity:0.88;}.form-submit.sent{background:#1a9e6e;}
    
    .data-notice{background:#fff8f9;border:1px solid #f0d8dc;border-radius:10px;padding:14px 18px;margin-top:20px;font-size:11px;color:#8a6a70;line-height:1.6;}
    @media(max-width:480px){.data-notice{padding:12px 14px;font-size:10px;}}
    .data-notice strong{color:#c07a8a;}
    
    .footer{text-align:center;padding:40px 24px;font-size:10px;color:#c0a0a8;border-top:1px solid #f0d8dc;line-height:1.9;background:#fdfbfb;}
    @media(max-width:480px){.footer{padding:32px 16px;font-size:9px;line-height:1.7;}}
    .footer a{color:#c07a8a;text-decoration:none;}
    .footer strong{color:#8a6a70;font-weight:600;}
    
    /* ═══ FLOW DIAGRAM ═══ */
    .flow-arrow{display:block;}
    @media(max-width:640px){.flow-arrow{display:none;}}
    .flow-card{margin:0 auto;}
    @media(max-width:640px){.flow-card{margin:8px auto !important;max-width:100% !important;}}
    
    /* ═══ FEE STRUCTURE ═══ */
    @media(max-width:640px){.fee-card{flex:1 1 100% !important;max-width:100% !important;}}
  `}</style>
);

const ChartTip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{background:"#fff",border:"1px solid #f0d8dc",borderRadius:8,padding:"10px 14px",fontFamily:"Inter,sans-serif",fontSize:11,minWidth:150}}>
      <div style={{color:"#b09098",marginBottom:6,fontWeight:600}}>{label}</div>
      {payload.map((p,i) => (
        <div key={i} style={{display:"flex",justifyContent:"space-between",gap:16,marginBottom:3}}>
          <span style={{color:p.color,fontWeight:600}}>{p.dataKey==="bt"?"Backtest":p.dataKey==="btc"?"Bitcoin":"Live"}</span>
          <span style={{color:"#1a0f0f",fontWeight:700}}>${Number(p.value).toFixed(2)}</span>
        </div>
      ))}
    </div>
  );
};

function extractLive(data) {
  try {
    const coin = data?.wallet?.list?.[0]?.coin?.find(c => c.coin==='USDT');
    if (!coin) return null;
    return { equity: parseFloat(coin.equity).toFixed(2), unrealisedPnl: parseFloat(coin.unrealisedPnl).toFixed(2) };
  } catch { return null; }
}

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{borderBottom:"1px solid #f0d8dc",padding:"18px 0",cursor:"pointer"}} onClick={()=>setOpen(!open)}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:16}}>
        <div style={{fontFamily:"'Bricolage Grotesque',sans-serif",fontWeight:700,fontSize:14,color:"#1a0f0f",lineHeight:1.4}}>{q}</div>
        <div style={{fontSize:18,color:"#c07a8a",flexShrink:0,transition:"transform 0.2s",transform:open?"rotate(45deg)":"rotate(0deg)"}}>+</div>
      </div>
      {open && <div style={{marginTop:12,fontSize:13,color:"#7a5060",lineHeight:1.7,whiteSpace:"pre-line"}}>{a}</div>}
    </div>
  );
}

export default function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [sent, setSent] = useState(false);
  const [liveData, setLiveData] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [navHistory, setNavHistory] = useState([]);
  const [closedTrades, setClosedTrades] = useState(null);
  const [apiWinRate, setApiWinRate] = useState(null);
  const [chartFilter, setChartFilter] = useState("Max"); // MAX-DEFAULT-V1
  const [backtest, setBacktest] = useState(null); // BACKTEST-TAB-V1: strategy backtest from /api/backtest

  // Build CURVE from live Supabase data
  const CURVE = (() => {
    if (!navHistory.length) return [];
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    const withBtc = navHistory.filter(r => r.btc_price);
    const btcStart = withBtc.length ? withBtc[0].btc_price : null;
    return navHistory.map(row => {
      const d = new Date(row.date);
      const label = `${months[d.getUTCMonth()]} ${d.getUTCDate()}`;
      const btc = btcStart && row.btc_price
        ? parseFloat((row.btc_price / btcStart * 1000).toFixed(2))
        : BTC_DATA[row.date] || null;
      return { iso: row.date, date: label, nav: parseFloat(row.nav), btc };
    }).filter(d => d.btc !== null);
  })();

  // ── BACKTEST tab: strategy backtest (dashed) chained with the live NAV (solid) ──
  // /api/backtest returns the backtest index rebased to 1000, ending on the first live
  // date (junction). Sparse points are densified to daily here, and the live NAV is
  // rescaled so it continues from the junction value.
  const BT_CURVE = (() => {
    if (!backtest?.points?.length || !navHistory.length) return [];
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    const label = (t) => { const d = new Date(t); return `${months[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`; };
    const DAY = 86400000;
    const pts = backtest.points;
    const rows = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const ta = Date.parse(a.date), tb = Date.parse(b.date);
      if (!(tb > ta)) continue;
      for (let t = ta; t < tb; t += DAY) {
        const v = parseFloat((a.nav + (b.nav - a.nav) * ((t - ta) / (tb - ta))).toFixed(2));
        rows.push({ iso: new Date(t).toISOString().slice(0, 10), date: label(t), nav: v, bt: v, liveNav: null, btc: null, phase: "backtest" });
      }
    }
    const junction = pts[pts.length - 1];
    const liveRows = navHistory.filter(r => r.date >= junction.date).sort((a, b) => a.date.localeCompare(b.date));
    const base = parseFloat(liveRows[0]?.nav) || 1000;
    liveRows.forEach((r, i) => {
      const v = parseFloat((junction.nav * parseFloat(r.nav) / base).toFixed(2));
      rows.push({ iso: r.date, date: label(Date.parse(r.date)), nav: v, bt: i === 0 ? v : null, liveNav: v, btc: null, phase: i === 0 ? "junction" : "live" });
    });
    // BTC benchmark rebased to 1000 at the backtest start: backend prices for the
    // backtest period, nav_history btc_price for the live period, forward-filled.
    // Backend prices win where both exist (they follow the 00:00 UTC convention;
    // the early nav_history rows were backfilled with the day's close instead).
    const price = {};
    for (const r of navHistory) if (r.btc_price) price[r.date] = parseFloat(r.btc_price);
    for (const b of backtest.btc || []) price[b.date] = parseFloat(b.price);
    let btcBase = null, last = null;
    for (const row of rows) {
      if (price[row.iso]) last = price[row.iso];
      if (last && btcBase === null) btcBase = last;
      row.btc = last && btcBase ? parseFloat((last / btcBase * 1000).toFixed(2)) : null;
    }
    return rows;
  })();
  // Yearly returns on the Backtest tab, for the strategy and for BTC (the series
  // spans several years, so monthly pills would be too long). Every value in the
  // series is sampled at 00:00 UTC of its date (the NAV cron instant; BTC is the
  // previous day's close), so a year runs from its Jan 1 row to the next Jan 1
  // row — i.e. Dec 31 close to Dec 31 close — and the current year ends on the
  // latest row. Years entirely in the backtest get a dashed pill.
  const yearlyFromCurve = (rows, key) => {
    const byYear = {};
    for (const r of rows) {
      if (r[key] === null || r[key] === undefined) continue;
      const y = r.iso.slice(0, 4);
      if (!byYear[y]) byYear[y] = [];
      byYear[y].push(r);
    }
    const years = Object.keys(byYear).sort();
    return years.map((y, i) => {
      const cur = byYear[y];
      const next = byYear[years[i + 1]];
      const start = cur[0][key];
      const end = next ? next[0][key] : cur[cur.length - 1][key];
      const ret = ((end - start) / start * 100).toFixed(2);
      const pos = parseFloat(ret) >= 0;
      const endRow = next ? next[0] : cur[cur.length - 1];
      return { label: `${y} ${pos ? "+" : ""}${ret}%`, pos, bt: endRow.phase === "backtest" || endRow.phase === "junction" };
    });
  };
  const btNavPills = BT_CURVE.length ? yearlyFromCurve(BT_CURVE, "nav") : [];
  const btBtcPills = BT_CURVE.length ? yearlyFromCurve(BT_CURVE, "btc") : [];
  const btJunctionLabel = BT_CURVE.find(r => r.phase === "junction")?.date;
  const btTicks = (() => {
    const seen = new Set(); const ticks = [];
    for (const r of BT_CURVE) { const y = r.iso.slice(0, 4); if (!seen.has(y)) { seen.add(y); ticks.push(r.date); } }
    return ticks;
  })();
  const btStartLabel = BT_CURVE[0] ? BT_CURVE[0].date.replace(/^(\w+) \d+, /, "$1 ") : "";
  const isBacktest = chartFilter === "Backtest";

  // Dynamic track record — months from first date to today
  const trackRecord = (() => {
    const start = new Date('2026-01-01');
    const now = new Date();
    const months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth()) + 1;
    return months <= 1 ? "1 month" : `${months} months`;
  })();

  const FILTERS = ["5D","1M","6M","YTD","1Y","Max","Backtest"];
  // Year of the last close: the row dated D holds the close of D-1, so the 1 January row still belongs to the year
  // that just ended. YTD starts at that year's 1 January row, i.e. the close of the previous 31 December.
  const ytdYear = (() => {
    const last = CURVE[CURVE.length - 1]?.iso;
    if (!last) return new Date().getUTCFullYear();
    const d = new Date(`${last}T00:00:00Z`); d.setUTCDate(d.getUTCDate() - 1);
    return d.getUTCFullYear();
  })();

  const getRawSlice = () => {
    if (chartFilter === "Backtest") return BT_CURVE;
    if (chartFilter === "5D") return CURVE.slice(-5);
    if (chartFilter === "1M") return CURVE.slice(-30);
    if (chartFilter === "6M") return CURVE.slice(-180);
    if (chartFilter === "1Y") return CURVE.slice(-366);
    if (chartFilter === "YTD") return CURVE.filter(d => d.iso >= `${ytdYear}-01-01`);
    return CURVE;
  };

  // Normalize both lines to start at 1000
  const rawSlice = getRawSlice();
  const navBase = rawSlice[0]?.nav || 1000;
  const btcBase = rawSlice[0]?.btc || 1000;
  const filteredCurve = isBacktest ? rawSlice : rawSlice.map(d => ({
    ...d,
    nav: parseFloat((d.nav / navBase * 1000).toFixed(2)),
    btc: parseFloat((d.btc / btcBase * 1000).toFixed(2)),
  }));

  // ── Dynamic metrics computed from rawSlice ──
  const n = rawSlice.length;
  const navStart = rawSlice[0]?.nav || 1000;
  const navEnd = rawSlice[n-1]?.nav || 1000;
  const btcStart = rawSlice[0]?.btc || 1000;
  const btcEnd = rawSlice[n-1]?.btc || 1000;

  const navReturn = n > 1 ? ((navEnd - navStart) / navStart * 100).toFixed(2) : "0.00";
  const btcReturn = n > 1 ? ((btcEnd - btcStart) / btcStart * 100).toFixed(2) : "0.00";
  const navReturnLabel = parseFloat(navReturn) >= 0 ? `+${navReturn}%` : `${navReturn}%`;
  const btcReturnLabel = parseFloat(btcReturn) >= 0 ? `+${btcReturn}%` : `${btcReturn}%`;

  // Max drawdown
  let peak = rawSlice[0]?.nav || 1000, maxDD = 0;
  for (const d of rawSlice) {
    if (d.nav > peak) peak = d.nav;
    const dd = (peak - d.nav) / peak;
    if (dd > maxDD) maxDD = dd;
  }
  const maxDDLabel = (maxDD * 100).toFixed(1) + "%";

  // Daily returns from rawSlice (for win rate only - filter-dependent)
  const dailyRets = rawSlice.slice(1).map((d, i) =>
    (d.nav - rawSlice[i].nav) / rawSlice[i].nav
  );

  // ── FROZEN METRICS — always computed on full CURVE (YTD), independent of filter ──
  const sharpe = (() => {
    if (CURVE.length < 2) return "—";
    const rets = CURVE.slice(1).map((d, i) => (d.nav - CURVE[i].nav) / CURVE[i].nav);
    const mean = rets.reduce((a,b)=>a+b,0)/rets.length;
    const std = Math.sqrt(rets.reduce((a,b)=>a+(b-mean)**2,0)/rets.length);
    return std > 0 ? ((mean / std) * Math.sqrt(365)).toFixed(2) : "—";
  })();

  const apy = (() => {
    if (CURVE.length < 2) return "—";
    const ytdReturn = ((CURVE[CURVE.length-1].nav - CURVE[0].nav) / CURVE[0].nav) * 100;
    return (ytdReturn / CURVE.length * 365).toFixed(0) + "%";
  })();

  const { alpha, beta: betaVal } = (() => {
    if (CURVE.length < 5) return { alpha: "—", beta: "—" };
    const navR = CURVE.slice(1).map((d,i) => (d.nav - CURVE[i].nav) / CURVE[i].nav);
    const btcR = CURVE.slice(1).map((d,i) => d.btc && CURVE[i].btc ? (d.btc - CURVE[i].btc) / CURVE[i].btc : null).filter(v => v !== null);
    const n = Math.min(navR.length, btcR.length);
    if (n < 2) return { alpha: "—", beta: "—" };
    const meanNav = navR.slice(0,n).reduce((a,b)=>a+b,0)/n;
    const meanBtc = btcR.slice(0,n).reduce((a,b)=>a+b,0)/n;
    const cov = navR.slice(0,n).reduce((a,r,i)=>a+(r-meanNav)*(btcR[i]-meanBtc),0)/n;
    const varBtc = btcR.slice(0,n).reduce((a,r)=>a+(r-meanBtc)**2,0)/n;
    if (varBtc === 0) return { alpha: "—", beta: "—" };
    const b = cov/varBtc;
    const dailyAlpha = meanNav - b * meanBtc;
    const annAlpha = (dailyAlpha * 365 * 100).toFixed(2);
    return { alpha: parseFloat(annAlpha) >= 0 ? `+${annAlpha}%` : `${annAlpha}%`, beta: b.toFixed(2) };
  })();

  // Win rate (filter-dependent, based on rawSlice)
  const winDays = dailyRets.filter(r => r > 0).length;
  const winRate = dailyRets.length ? ((winDays / dailyRets.length) * 100).toFixed(1) + "%" : "—";

  // Dynamic monthly returns from navHistory — last day of prev month as base
  const monthlyPills = (() => {
    if (!navHistory.length) return [];
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    
    // Group by month
    const byMonth = {};
    for (const row of navHistory) {
      const d = new Date(row.date);
      const key = `${d.getUTCFullYear()}-${String(d.getUTCMonth()).padStart(2,'0')}`;
      if (!byMonth[key]) byMonth[key] = [];
      byMonth[key].push({ date: row.date, nav: parseFloat(row.nav) });
    }
    
    const sortedMonths = Object.keys(byMonth).sort();
    return sortedMonths.map((key, i) => {
      const rows = byMonth[key].sort((a,b) => a.date.localeCompare(b.date));
      const label = months[parseInt(key.split('-')[1])];
      
      // Use last day of previous month as start, or first day of current month if no prev
      let startNav;
      if (i === 0) {
        startNav = rows[0].nav;
      } else {
        const prevKey = sortedMonths[i-1];
        const prevRows = byMonth[prevKey].sort((a,b) => a.date.localeCompare(b.date));
        startNav = prevRows[prevRows.length-1].nav;
      }
      
      const endNav = rows[rows.length-1].nav;
      const ret = ((endNav - startNav) / startNav * 100).toFixed(2);
      const pos = parseFloat(ret) >= 0;
      return { label: `${label} ${pos?'+':''}${ret}%`, pos };
    });
  })();

  // BTC stats (max drawdown + sharpe)
  const { btcMaxDD, btcSharpe } = (() => {
    const btcNavs = rawSlice.map(d => d.btc).filter(Boolean);
    if (btcNavs.length < 2) return { btcMaxDD: "—", btcSharpe: "—" };
    let peak = btcNavs[0], maxDD = 0;
    for (const v of btcNavs) {
      if (v > peak) peak = v;
      const dd = (peak - v) / peak;
      if (dd > maxDD) maxDD = dd;
    }
    const rets = btcNavs.slice(1).map((v,i) => (v - btcNavs[i]) / btcNavs[i]);
    const mean = rets.reduce((a,b)=>a+b,0)/rets.length;
    const std = Math.sqrt(rets.reduce((a,r)=>a+(r-mean)**2,0)/rets.length);
    const sh = std > 0 ? ((mean/std)*Math.sqrt(365)).toFixed(2) : "—";
    return { btcMaxDD: (maxDD*100).toFixed(1)+"%", btcSharpe: sh };
  })();

  // BTC monthly pills from navHistory btc_price
  // BTC monthly returns — fully dynamic, uses Dec 31 2025 as Jan base
  const btcMonthlyPills = (() => {
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    const withBtc = navHistory.filter(r => r.btc_price).sort((a,b) => a.date.localeCompare(b.date));

    const hardcoded = [
      { label: "Jan -10.17%", pos: false },
      { label: "Feb -14.94%", pos: false },
      { label: "Mar +1.81%", pos: true },
    ];

    if (!withBtc.length) return hardcoded;

    // Build month groups including Mar 31 as base for Apr
    const byMonth = {};
    for (const row of withBtc) {
      if (row.date < "2026-03-31") continue;
      const d = new Date(row.date + "T00:00:00Z");
      const year = d.getUTCFullYear();
      const month = d.getUTCMonth(); // 0=Jan, 2=Mar, 3=Apr
      const key = `${year}-${String(month).padStart(2,'0')}`;
      if (!byMonth[key]) byMonth[key] = [];
      byMonth[key].push({ date: row.date, price: parseFloat(row.btc_price) });
    }

    // Mar 31 is in key "2026-02" (month index 2)
    // Apr data is in key "2026-03" (month index 3)
    const sortedKeys = Object.keys(byMonth).sort();
    const results = [...hardcoded];

    for (let i = 1; i < sortedKeys.length; i++) {
      const key = sortedKeys[i];
      const monthIdx = parseInt(key.split('-')[1]);
      const label = months[monthIdx];
      const rows = byMonth[key].sort((a,b) => a.date.localeCompare(b.date));
      const prevKey = sortedKeys[i-1];
      const prevRows = byMonth[prevKey].sort((a,b) => a.date.localeCompare(b.date));
      const startPrice = prevRows[prevRows.length-1].price;
      const endPrice = rows[rows.length-1].price;
      const ret = ((endPrice - startPrice) / startPrice * 100).toFixed(2);
      const pos = parseFloat(ret) >= 0;
      results.push({ label: `${label} ${pos?'+':''}${ret}%`, pos });
    }
    return results;
  })();

  const periodLabel = chartFilter === "YTD" ? `Since Jan ${ytdYear}` : chartFilter === "Max" ? "All time" : chartFilter === "Backtest" ? "Backtest + live" : `Last ${chartFilter}`;

  useEffect(() => {
    const fetch_ = async () => {
      try {
        const res = await fetch(`${BACKEND_URL}/api/stats`);
        const data = await res.json();
        setLiveData(data); setLastUpdated(data.lastUpdated);
      } catch {}
    };
    const fetchNav = async () => {
      try {
        const res = await fetch(`${BACKEND_URL}/api/nav-history`);
        const data = await res.json();
        setNavHistory(data);
      } catch {}
    };
    const fetchBacktest = async () => {
      try {
        const res = await fetch(`${BACKEND_URL}/api/backtest`);
        const data = await res.json();
        if (data?.points?.length) setBacktest(data);
      } catch {}
    };
    const fetchClosedTrades = async () => {
      try {
        const res = await fetch(`${BACKEND_URL}/api/closed-trades`);
        const data = await res.json();
        if (data.total) setClosedTrades(data.total.toLocaleString());
        if (data.winRate) setApiWinRate(data.winRate + "%");
      } catch {}
    };
    fetch_(); fetchNav(); fetchClosedTrades(); fetchBacktest();
    const iv = setInterval(fetch_, 60000);
    const ivNav = setInterval(fetchNav, 3600000);
    return () => { clearInterval(iv); clearInterval(ivNav); };
  }, []);

  const live = extractLive(liveData);
  const minVal = Math.min(...filteredCurve.map(d => Math.min(d.nav, d.btc ?? d.nav)));
  const maxVal = Math.max(...filteredCurve.map(d => Math.max(d.nav, d.btc ?? d.nav)));

  const [sending, setSending] = useState(false);

  const handleSubmit = async () => {
    if (!name || !email) return;
    setSending(true);
    try {
      const res = await fetch("https://formspree.io/f/myklykel", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ name, email, message: company }),
      });
      if (res.ok) { setSent(true); }
      else { alert("Error. Please email us at " + CONTACT_EMAIL); }
    } catch {
      alert("Error. Please email us at " + CONTACT_EMAIL);
    }
    setSending(false);
  };

  return (
    <>
      <G />

      {/* NAV */}
      <nav className="nav">
        <div className="nav-logo">
          <span className="nav-logo-text">Elevano <span>Capital</span></span>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:6,fontSize:11,color:"#b09098",fontWeight:500}}>
          <span>Swiss made</span>
          {/* Official Swiss flag proportions (32x32 grid, arms 6 wide by 20 long) and federal red */}
          <svg viewBox="0 0 32 32" width="16" height="16" style={{borderRadius:2,flexShrink:0}}>
            <rect width="32" height="32" fill="#DA291C"/>
            <rect x="13" y="6" width="6" height="20" fill="white"/>
            <rect x="6" y="13" width="20" height="6" fill="white"/>
          </svg>
        </div>
        <div className="nav-right">
          {lastUpdated && <div className="live-badge"><span className="live-dot"/>Live</div>}
          <a href={BYBIT_LINK} target="_blank" rel="noreferrer" className="nav-btn">Copy Trade →</a>
        </div>
      </nav>

      {/* SECTION 1 */}
      <div className="hero">
        <div>
          <div className="hero-badge fade-up">
            <div className="pill"><span className="pill-num">1</span>Purpose</div>
          </div>
          <div className="fade-up d1" style={{display:"flex",alignItems:"center",gap:8,margin:"12px 0 16px",fontSize:13,color:"#8a6a70",fontWeight:500,flexWrap:"wrap"}}>
            <span>Operating in</span>
            <a href={BYBIT_LINK} target="_blank" rel="noreferrer" style={{display:"flex",alignItems:"center",gap:6,background:"#fff",border:"1.5px solid #f0d8dc",borderRadius:999,padding:"5px 16px",textDecoration:"none",cursor:"pointer"}}>
              <svg viewBox="0 0 80 24" style={{height:18,width:"auto"}} xmlns="http://www.w3.org/2000/svg">
                <text x="0" y="18" fontFamily="Arial Black, sans-serif" fontWeight="900" fontSize="20" fill="#0f1117" letterSpacing="-1">BYB</text>
                <rect x="52" y="2" width="4" height="20" fill="#f7931a"/>
                <text x="57" y="18" fontFamily="Arial Black, sans-serif" fontWeight="900" fontSize="20" fill="#0f1117">T</text>
              </svg>
            </a>
          </div>
          <h1 className="hero-title fade-up d2">
            Elevano<br/>Capital<br/>
            <span style={{fontSize:"0.55em",fontWeight:700,letterSpacing:"-0.01em"}}>Crypto Hedge Fund</span>
          </h1>
          <p className="hero-sub fade-up d3" style={{fontStyle:"normal",marginBottom:26}}>
            First of its kind, a fully automated crypto hedge fund deploying mid-frequency long/short systematic strategies, <strong style={{color:"#c07a8a"}}>without leverage</strong>. Combining trend following, mean reversion, and whales tracking, giving you institutional-grade returns, directly into your own Bybit (Tier-1 crypto exchange) account.
          </p>
          <div className="btn-row fade-up d3">
            <a href={BYBIT_LINK} target="_blank" rel="noreferrer" className="btn-primary">Copy Trade →</a>
            <a href={TELEGRAM_LINK} target="_blank" rel="noreferrer" className="btn-outline">Join Channel</a>
            <a href="https://factsheet.elevanocapital.com" target="_blank" rel="noreferrer" className="btn-outline">Performance Report</a>
          </div>
        </div>

        <div className="fade-up d2">
          <div className="perf-card">
            <div className="perf-header">
              <div>
                <div className="perf-title">Performance vs Bitcoin</div>
                <div className="perf-sub" style={{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"}}>
                  {lastUpdated
                    ? <><span className="live-dot" style={{width:6,height:6,flexShrink:0}}/><span style={{color:"#2da876",fontWeight:600}}>Live</span><span style={{color:"#b09098"}}>· {new Date(lastUpdated).toLocaleTimeString()}</span></>
                    : "Since Jan 2026 · $1,000 base"
                  }
                </div>
              </div>
              <div className="nav-dot">NAV</div>
            </div>

            <div className="perf-stats" style={{gridTemplateColumns:"repeat(4,1fr)"}}>
              <div>
                <div className={`pstat-val ${parseFloat(navReturn)>=0?"pos":"neg"}`}>{navReturnLabel}</div>
                <div className="pstat-label">Elevano Capital</div>
                <div style={{fontSize:9,color:"#c0a0a8",marginTop:1}}>{periodLabel} · net of fees</div>
              </div>
              <div>
                <div className={`pstat-val ${parseFloat(btcReturn)>=0?"pos":"neg"}`}>{btcReturnLabel}</div>
                <div className={`pstat-label ${parseFloat(btcReturn)>=0?"":"neg"}`}>Bitcoin</div>
                <div style={{fontSize:9,color:"#c0a0a8",marginTop:1}}>Same period</div>
              </div>
              <div>
                <div className="pstat-val">{sharpe}</div>
                <div className="pstat-label gray">Sharpe Ratio</div>
                <div style={{fontSize:9,color:"#c0a0a8",marginTop:1}}>Annualised</div>
              </div>
              <div>
                <div className="pstat-val">{apy}</div>
                <div className="pstat-label gray">Annual APY</div>
                <div style={{fontSize:9,color:"#c0a0a8",marginTop:1}}>Annualised</div>
              </div>
            </div>

            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6,flexWrap:"wrap",gap:8}}>
              <div className="chart-legend" style={{margin:0}}>
                {isBacktest ? (<>
                  <div className="legend-item"><div className="legend-dot" style={{background:"transparent",border:"1.5px dashed #c07a8a"}}/>Backtest</div>
                  <div className="legend-item"><div className="legend-dot" style={{background:"#c07a8a"}}/>Live</div>
                  <div className="legend-item"><div className="legend-dot" style={{background:"#f7931a",opacity:0.7}}/>Bitcoin (BTC)</div>
                </>) : (<>
                <div className="legend-item"><div className="legend-dot" style={{background:"#c07a8a"}}/>Return Since Inception</div>
                <div className="legend-item"><div className="legend-dot" style={{background:"#f7931a",opacity:0.7}}/>Bitcoin (BTC)</div>
                </>)}
              </div>
              <div style={{display:"flex",gap:3,flexWrap:"wrap"}}>
                {FILTERS.map(f => (
                  <button key={f} onClick={()=>setChartFilter(f)} style={{
                    padding:"2px 7px",borderRadius:5,border:"1px solid",fontSize:9,fontWeight:600,cursor:"pointer",
                    fontFamily:"Inter,sans-serif",transition:"all 0.15s",
                    background: chartFilter===f ? "#c07a8a" : "transparent",
                    color: chartFilter===f ? "#fff" : "#b09098",
                    borderColor: chartFilter===f ? "#c07a8a" : "#f0d8dc",
                  }}>{f}</button>
                ))}
              </div>
            </div>

            <ResponsiveContainer width="100%" height={typeof window !== 'undefined' && window.innerWidth < 480 ? 140 : 160}>
              <AreaChart data={filteredCurve} margin={{top:4,right:4,left:0,bottom:0}}>
                <defs>
                  <linearGradient id="gNav" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#c07a8a" stopOpacity={0.22}/>
                    <stop offset="90%" stopColor="#c07a8a" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="gBtc" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f7931a" stopOpacity={0.12}/>
                    <stop offset="90%" stopColor="#f7931a" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f8eef0" vertical={false}/>
                <XAxis dataKey="date" tick={{fill:"#d0b0b8",fontSize:9,fontFamily:"Inter,sans-serif"}}
                  axisLine={false} tickLine={false} ticks={isBacktest ? btTicks : ["Jan 1","Feb 1","Mar 1","Mar 31"]}/>
                <YAxis domain={[minVal*0.93, maxVal*1.02]} hide/>
                <Tooltip content={<ChartTip/>}/>
                {isBacktest ? (<>
                  {btJunctionLabel && <ReferenceLine x={btJunctionLabel} stroke="#b09098" strokeDasharray="4 3"
                    label={{value:"Live",position:"insideTopRight",fill:"#b09098",fontSize:9,fontFamily:"Inter,sans-serif"}}/>}
                  <Area type="monotone" dataKey="btc" stroke="#f7931a" strokeWidth={1.5}
                    fill="url(#gBtc)" dot={false} strokeDasharray="4 2" connectNulls
                    activeDot={{r:3,fill:"#f7931a",strokeWidth:0}}/>
                  <Area type="monotone" dataKey="bt" stroke="#c07a8a" strokeWidth={1.8} strokeDasharray="5 3"
                    fill="url(#gNav)" dot={false} connectNulls={false}
                    activeDot={{r:3,fill:"#c07a8a",strokeWidth:0}}/>
                  <Area type="monotone" dataKey="liveNav" stroke="#c07a8a" strokeWidth={2.5}
                    fill="url(#gNav)" dot={false} connectNulls={false}
                    activeDot={{r:4,fill:"#c07a8a",strokeWidth:0}}/>
                </>) : (<>
                <Area type="monotone" dataKey="btc" stroke="#f7931a" strokeWidth={1.5}
                  fill="url(#gBtc)" dot={false} strokeDasharray="4 2"
                  activeDot={{r:3,fill:"#f7931a",strokeWidth:0}}/>
                <Area type="monotone" dataKey="nav" stroke="#c07a8a" strokeWidth={2.5}
                  fill="url(#gNav)" dot={false}
                  activeDot={{r:4,fill:"#c07a8a",strokeWidth:0}}/>
                </>)}
              </AreaChart>
            </ResponsiveContainer>

            <div className="chart-caption">{isBacktest
              ? `$1,000 invested in Elevano Capital since ${btStartLabel} — backtest (dashed) until Jan 2026, live (solid) since · BTC over the same period`
              : "$1,000 invested in Elevano Capital — since Jan 2026"}</div>

            <div className="perf-footer">
              <div style={{color:"#b09098",marginBottom:8,fontWeight:600}}>{periodLabel}</div>

              {/* Elevano row */}
              <div style={{marginBottom:6}}>
                <strong style={{color:"#1a0f0f"}}>Elevano Capital:</strong>
                {" "}<strong style={{color: parseFloat(navReturn)>=0 ? "#1a9e6e" : "#e05050"}}>{navReturnLabel}</strong>
                {" · "}Max drawdown <strong style={{color:"#1a0f0f"}}>{maxDDLabel}</strong>
              </div>
              <div className="monthly-pills" style={{marginBottom:10}}>
                {(isBacktest ? btNavPills : monthlyPills).map((p,i) => (
                  <span key={i} className="m-pill" style={{color: p.pos ? "#1a9e6e" : "#e05050", borderStyle: p.bt ? "dashed" : "solid"}}>{p.label}</span>
                ))}
              </div>

              {/* BTC row */}
              <div style={{marginBottom:6}}>
                <strong style={{color:"#1a0f0f"}}>BTC:</strong>
                {" "}<strong style={{color: parseFloat(btcReturn)>=0 ? "#1a9e6e" : "#e05050"}}>{btcReturnLabel}</strong>
                {" · "}Max drawdown <strong style={{color:"#1a0f0f"}}>{btcMaxDD}</strong>
              </div>
              <div className="monthly-pills">
                {(isBacktest ? btBtcPills : btcMonthlyPills).map((p,i) => (
                  <span key={i} className="m-pill" style={{color: p.pos ? "#1a9e6e" : "#e05050", borderStyle: p.bt ? "dashed" : "solid"}}>{p.label}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* STATS BAR */}
      <div className="stats-bar">
        <div className="stats-inner">
          {[
            {v:navReturnLabel, l:`Elevano · ${periodLabel}`, pos:parseFloat(navReturn)>=0, neg:parseFloat(navReturn)<0},
            {v:btcReturnLabel, l:`BTC · ${periodLabel}`, pos:parseFloat(btcReturn)>=0, neg:parseFloat(btcReturn)<0},
            {v:trackRecord, l:"Track Record"},
            {v:alpha, l:"Alpha (ann.)", pos:true},
            {v:betaVal, l:"Beta vs BTC"},
            {v:maxDDLabel, l:"Max Drawdown"},
            {v:apiWinRate || winRate, l:"Win Rate"},
            {v:closedTrades || "—", l:"Closed Trades"},
          ].map((s,i)=>(
            <div className="stat-item" key={i}>
              <div className={`stat-v ${s.pos?"pos":s.neg?"neg":""}`}>{s.v}</div>
              <div className="stat-l">{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* WHY COPY ELEVANO */}
      <section style={{padding:"48px 48px 40px",background:"#fff",borderTop:"1px solid #f0d8dc"}}>
        <div style={{maxWidth:1100,margin:"0 auto",textAlign:"center"}}>
          <h2 style={{fontFamily:"'Bricolage Grotesque',sans-serif",fontSize:"clamp(22px,3vw,36px)",fontWeight:700,letterSpacing:"-0.02em",color:"#1a0f0f",marginBottom:10}}>
            Why copy Elevano Capital?
          </h2>
          <p style={{fontSize:14,color:"#7a5060",marginBottom:40,maxWidth:600,margin:"0 auto 40px"}}>
            Simply allocate funds to Elevano Capital on Bybit — when we trade, so do you, automatically and in real time.
          </p>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:32}}>
            {[
              { icon:<svg viewBox="0 0 24 24" style={{width:28,height:28,stroke:"#fff",strokeWidth:1.5,fill:"none"}}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>, title:"Systematic & Automated", desc:"Our strategies run 24/7 without emotion. Every trade is rule-based, tested, and executed automatically." },
              { icon:<svg viewBox="0 0 24 24" style={{width:28,height:28,stroke:"#fff",strokeWidth:1.5,fill:"none"}}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>, title:"Real-time execution", desc:"Copied trades are mirrored in your account in under a second. No delay, no slippage, no manual action needed." },
              { icon:<svg viewBox="0 0 24 24" style={{width:28,height:28,stroke:"#fff",strokeWidth:1.5,fill:"none"}}><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>, title:"Invest alongside the trader", desc:"Elevano Capital trades its own capital using the same strategy. When you win, we win. Full alignment of interests." },
              { icon:<svg viewBox="0 0 24 24" style={{width:28,height:28,stroke:"#fff",strokeWidth:1.5,fill:"none"}}><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>, title:"Full custody, always", desc:"Your funds never leave your Bybit account. We only trade — you keep full control and ownership at all times." },
              { icon:<svg viewBox="0 0 24 24" style={{width:28,height:28,stroke:"#fff",strokeWidth:1.5,fill:"none"}}><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>, title:"Performance fee only", desc:"No management fee. No subscription. 10% only on profits. If you don't win, we don't earn — period." },
              { icon:<svg viewBox="0 0 24 24" style={{width:28,height:28,stroke:"#fff",strokeWidth:1.5,fill:"none"}}><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>, title:"Proven track record", desc:`${navReturnLabel} since January 2026, Sharpe ratio of ${sharpe}, max drawdown of ${maxDDLabel} — auditable directly on Bybit.` },
            ].map((item, i) => (
              <div key={i} className="fade-up" style={{display:"flex",flexDirection:"column",alignItems:"center",gap:16,animationDelay:`${i*0.08}s`}}>
                <div style={{width:64,height:64,borderRadius:"50%",background:"linear-gradient(135deg,#c07a8a,#a05a8a)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                  {item.icon}
                </div>
                <div style={{fontFamily:"'Bricolage Grotesque',sans-serif",fontWeight:700,fontSize:15,color:"#1a0f0f"}}>{item.title}</div>
                <div style={{fontSize:13,color:"#7a5060",lineHeight:1.65,textAlign:"center",maxWidth:240}}>{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2 */}
      <section className="section2">
        <div className="fade-up" style={{marginBottom:18}}>
          <div className="pill"><span className="pill-num">2</span>Features</div>
        </div>
        <div className="gradient-headline fade-up d1">
          Applied to futures contracts on a diverse portfolio of cryptocurrencies, the strategy leverages long and short positions to turn market volatility into its greatest advantage.
        </div>
        <div className="features-grid">
          {FEATURES.map((f,i)=>(
            <div className="feat-card fade-up" key={f.name} style={{animationDelay:`${0.05*i}s`}}>
              <div className="feat-icon"><Ic name={f.icon}/></div>
              <div className="feat-name">{f.name}</div>
              <div className="feat-desc">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3 — HOW IT WORKS */}
      <section style={{padding:"40px 48px 32px",background:"#fff",borderTop:"1px solid #f0d8dc"}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <div className="fade-up" style={{marginBottom:18}}>
            <div className="pill"><span className="pill-num">3</span>How it works</div>
          </div>
          <div className="gradient-headline fade-up d1" style={{marginBottom:40}}>
            Simple. Transparent. Yours.
          </div>

          {/* Flow diagram */}
          <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:0,flexWrap:"wrap",marginBottom:40}}>
            {[
              { icon:"🏦", label:"Elevano Capital", sub:"trades on Bybit" },
              { arrow:"→" },
              { icon:"⚡", label:"Instant Mirror", sub:"under 1 second" },
              { arrow:"→" },
              { icon:"👤", label:"Your Bybit Account", sub:"your funds, your custody" },
            ].map((item, i) => item.arrow ? (
              <div key={i} style={{fontSize:28,color:"#e0c0c4",padding:"0 16px",fontWeight:300}} className="flow-arrow">→</div>
            ) : (
              <div key={i} className="fade-up flow-card" style={{
                background:"#fdf8f8",border:"1.5px solid #f0d8dc",borderRadius:16,
                padding:"24px 28px",textAlign:"center",minWidth:180,width:"100%",maxWidth:280,
                animationDelay:`${i*0.1}s`
              }}>
                <div style={{fontSize:32,marginBottom:10}}>{item.icon}</div>
                <div style={{fontFamily:"'Bricolage Grotesque',sans-serif",fontWeight:700,fontSize:14,color:"#1a0f0f",marginBottom:4}}>{item.label}</div>
                <div style={{fontSize:11,color:"#b09098"}}>{item.sub}</div>
              </div>
            ))}
          </div>

          {/* Fee structure */}
          <div style={{display:"flex",flexWrap:"wrap",justifyContent:"center",gap:16,maxWidth:1200,margin:"0 auto"}} className="fee-grid">
            {[
              { icon:"💰", title:"You keep 90%", desc:"of all profits generated in your account." },
              { icon:"🤝", title:"10% performance fee", desc:"Only when you profit. If you don't win, we don't earn. See FAQ for practical examples." },
              { icon:"🚫", title:"No other fees", desc:"No management fee, no hidden charges, no subscriptions." },
              { icon:"🔒", title:"Full custody", desc:"Your funds stay in your Bybit account at all times. We never touch them." },
            ].map((item, i) => (
              <div key={i} className="fade-up fee-card" style={{
                background:"#fdf8f8",border:"1.5px solid #f0d8dc",borderRadius:14,
                padding:"20px",animationDelay:`${i*0.08}s`,
                flex:"1 1 240px",maxWidth:280,minWidth:240,
                textAlign:"center"
              }}>
                <div style={{fontSize:24,marginBottom:10}}>{item.icon}</div>
                <div style={{fontWeight:700,fontSize:13,color:"#1a0f0f",marginBottom:6}}>{item.title}</div>
                <div style={{fontSize:12,color:"#7a5060",lineHeight:1.6}}>{item.desc}</div>
              </div>
            ))}
          </div>

          {/* Risk warning */}
          <div style={{
            marginTop:24,
            background:"rgba(192,122,138,0.06)",
            border:"1.5px solid rgba(192,122,138,0.25)",
            borderRadius:14,
            padding:"16px 20px",
            display:"flex",
            alignItems:"flex-start",
            gap:12,
          }}>
            <span style={{fontSize:20,flexShrink:0}}>⚠️</span>
            <div style={{fontSize:13,color:"#7a5060",lineHeight:1.7}}>
              <strong style={{color:"#c07a8a"}}>Important risk notice:</strong> We highly encourage users to follow Elevano Capital <strong>1-to-1</strong> using <strong>Fixed Ratio</strong> copy mode — this ensures all trades are sized proportionally to your account equity. Do not add extra leverage beyond our own position sizing, as this can lead to <strong>liquidation in case of severe market movements</strong>. Copy us as-is — that's how the strategy is designed to work.
            </div>
          </div>
        </div>
      </section>

      {/* SECTION — HOW TO JOIN */}
      <section style={{padding:"40px 48px 32px",background:"#fff",borderTop:"1px solid #f0d8dc"}}>
        <div style={{maxWidth:800,margin:"0 auto"}}>
          <div className="fade-up" style={{marginBottom:18}}>
            <div className="pill"><span className="pill-num">4</span>How to join</div>
          </div>
          <h2 style={{fontFamily:"'Bricolage Grotesque',sans-serif",fontSize:"clamp(24px,3vw,36px)",fontWeight:700,letterSpacing:"-0.02em",color:"#1a0f0f",marginBottom:8,lineHeight:1.15}}>
            Start copying in 4 steps
          </h2>
          <p style={{fontSize:14,color:"#7a5060",marginBottom:36,lineHeight:1.6}}>
            No experience needed. Setup takes less than 5 minutes.
          </p>

          <div style={{display:"flex",flexDirection:"column",gap:24}}>

            {/* Step 1 */}
            <div className="fade-up" style={{background:"#fdf8f8",border:"1.5px solid #f0d8dc",borderRadius:16,padding:"24px",}}>
              <div style={{display:"flex",gap:16,alignItems:"flex-start",marginBottom:16}}>
                <div style={{minWidth:44,height:44,borderRadius:"50%",background:"linear-gradient(135deg,#c07a8a,#a05a8a)",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:13,color:"#fff",flexShrink:0}}>01</div>
                <div>
                  <div style={{fontFamily:"'Bricolage Grotesque',sans-serif",fontWeight:700,fontSize:15,color:"#1a0f0f",marginBottom:4}}>Create your Bybit account</div>
                  <div style={{fontSize:13,color:"#7a5060",lineHeight:1.65,marginBottom:8}}>Go to Bybit and create a free account. Use our referral link to get exclusive benefits.</div>
                  <a href={BYBIT_LINK} target="_blank" rel="noreferrer" style={{display:"inline-flex",alignItems:"center",gap:6,fontSize:12,fontWeight:600,color:"#c07a8a",textDecoration:"none",borderBottom:"1px solid rgba(192,122,138,0.3)",paddingBottom:1}}>Create account on Bybit →</a>
                  <div style={{fontSize:11,color:"#b09098",fontStyle:"italic",marginTop:6}}>Bybit is a Tier-1 crypto exchange — regulated, secure, trusted by 50M+ users worldwide.</div>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="fade-up" style={{background:"#fdf8f8",border:"1.5px solid #f0d8dc",borderRadius:16,padding:"24px",}}>
              <div style={{display:"flex",gap:16,alignItems:"flex-start",marginBottom:16}}>
                <div style={{minWidth:44,height:44,borderRadius:"50%",background:"linear-gradient(135deg,#c07a8a,#a05a8a)",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:13,color:"#fff",flexShrink:0}}>02</div>
                <div>
                  <div style={{fontFamily:"'Bricolage Grotesque',sans-serif",fontWeight:700,fontSize:15,color:"#1a0f0f",marginBottom:4}}>Deposit funds</div>
                  <div style={{fontSize:13,color:"#7a5060",lineHeight:1.65}}>Fund your Bybit account via bank transfer (fiat) or crypto. Minimum to start copy trading is $200.</div>
                  <div style={{fontSize:11,color:"#b09098",fontStyle:"italic",marginTop:6}}>You can deposit in USD, EUR, or any major cryptocurrency.</div>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="fade-up" style={{background:"#fdf8f8",border:"1.5px solid #f0d8dc",borderRadius:16,padding:"24px",}}>
              <div style={{display:"flex",gap:16,alignItems:"flex-start",marginBottom:16}}>
                <div style={{minWidth:44,height:44,borderRadius:"50%",background:"linear-gradient(135deg,#c07a8a,#a05a8a)",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:13,color:"#fff",flexShrink:0}}>03</div>
                <div style={{width:"100%"}}>
                  <div style={{fontFamily:"'Bricolage Grotesque',sans-serif",fontWeight:700,fontSize:15,color:"#1a0f0f",marginBottom:4}}>Go to Copy Trading</div>
                  <div style={{fontSize:13,color:"#7a5060",lineHeight:1.65,marginBottom:12}}>In Bybit, navigate to <strong>Tools → Copy Trading → Copy Trading Classic</strong>. Search for <strong>"Elevano Capital"</strong> and click on the card.</div>
                  <img src="https://www.bybit.com/common-static/cht-static/help-center-svc/article/ff375cfe4b1c2ade9d7d3e84d7a89b5a.png" alt="Bybit Copy Trading navigation" style={{width:"100%",borderRadius:10,border:"1px solid #f0d8dc",marginBottom:10}}/>
                  <img src="https://www.bybit.com/common-static/cht-static/help-center-svc/article/17ca150a5c7f90e8a549e877eca0762b.png" alt="Find master trader" style={{width:"100%",borderRadius:10,border:"1px solid #f0d8dc",marginBottom:10}}/>
                  <a href={BYBIT_COPY_PROFILE} target="_blank" rel="noreferrer" style={{display:"inline-flex",alignItems:"center",gap:6,fontSize:12,fontWeight:600,color:"#c07a8a",textDecoration:"none",borderBottom:"1px solid rgba(192,122,138,0.3)",paddingBottom:1}}>View Elevano Capital on Bybit →</a>
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="fade-up" style={{background:"rgba(192,122,138,0.04)",border:"1.5px solid rgba(192,122,138,0.25)",borderRadius:16,padding:"24px",}}>
              <div style={{display:"flex",gap:16,alignItems:"flex-start",marginBottom:16}}>
                <div style={{minWidth:44,height:44,borderRadius:"50%",background:"linear-gradient(135deg,#c07a8a,#a05a8a)",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:13,color:"#fff",flexShrink:0}}>04</div>
                <div style={{width:"100%"}}>
                  <div style={{fontFamily:"'Bricolage Grotesque',sans-serif",fontWeight:700,fontSize:15,color:"#1a0f0f",marginBottom:4}}>Copy with 1-to-1 settings</div>
                  <div style={{fontSize:13,color:"#7a5060",lineHeight:1.65,marginBottom:12}}>Set your investment amount, select <strong>Fixed Ratio</strong> copy mode, and keep leverage at <strong>1-to-1</strong>. Check the agreement box and click <strong>Copy Now</strong>. Note: the <strong>Trailing Stop</strong> boxes can be left unticked — stop loss management is already handled at the strategy level.</div>
                  <img src="https://www.bybit.com/common-static/cht-static/help-center-svc/article/538931b93676f335299975857c14ce9b.png" alt="Set investment amount" style={{width:"100%",borderRadius:10,border:"1px solid #f0d8dc",marginBottom:10}}/>
                  <img src="https://www.bybit.com/common-static/cht-static/help-center-svc/article/fcf7cb6e6201a447c14ed550aba22ddb.png" alt="Copy Now" style={{width:"100%",borderRadius:10,border:"1px solid #f0d8dc",marginBottom:12}}/>
                  <div style={{display:"flex",alignItems:"flex-start",gap:8,background:"rgba(192,122,138,0.08)",borderRadius:10,padding:"12px 14px"}}>
                    <span style={{fontSize:16,flexShrink:0}}>⚠️</span>
                    <div style={{fontSize:12,color:"#c07a8a",lineHeight:1.6}}>
                      <strong>Important:</strong> Select <strong>Fixed Ratio</strong> copy mode so all trades are sized proportionally to your account equity. Do not change the leverage — copy us 1-to-1 exactly as-is, adding leverage can lead to <strong>liquidation in case of severe market movements</strong>. The <strong>Trailing Stop</strong> boxes can be left unticked — stop loss management is already handled at the strategy level.
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>

          <div style={{marginTop:28,textAlign:"center"}}>
            <a href={BYBIT_LINK} target="_blank" rel="noreferrer" className="btn-primary" style={{display:"inline-flex"}}>
              Get started on Bybit →
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 5 — FAQ */}
      <section style={{padding:"40px 48px 32px",background:"#fdf8f8",borderTop:"1px solid #f0d8dc"}}>
        <div style={{maxWidth:800,margin:"0 auto"}}>
          <div className="fade-up" style={{marginBottom:18}}>
            <div className="pill"><span className="pill-num">5</span>FAQ</div>
          </div>
          <h2 style={{fontFamily:"'Bricolage Grotesque',sans-serif",fontSize:"clamp(24px,3vw,36px)",fontWeight:700,letterSpacing:"-0.02em",color:"#1a0f0f",marginBottom:32,lineHeight:1.15}}>
            Frequently asked questions
          </h2>
          <div style={{display:"flex",flexDirection:"column",gap:2}}>
            {[
              {
                q:"Why share a strategy if it's a winning one?",
                a:"Fair question. Elevano Capital's strategy operates across a diversified portfolio of large and mid-cap crypto assets, giving it an estimated capacity of ~$47M before execution quality can potentially degrade. We are still very far from that limit. Sharing the strategy lets us scale AUM — we benefit from returns on our own capital, making it a win-win until that capacity constraint is reached."
              },
              {
                q:"What is Elevano Capital's edge?",
                a:"We exploit the asymmetry between volatility spikes and subsequent crypto returns. When volatility and market structure signal favorable forward expectancy, we take concentrated risk. When the regime deteriorates, we systematically rotate into defensive positions. A machine-learning layer helps filter false signals by estimating forward return probabilities across multiple timeframes."
              },
              {
                q:"How much does copy trading cost?",
                a:"There are no additional fees to copy Elevano Capital beyond Bybit's standard trading spreads and transaction fees. You keep 90% of your profits — 10% is our performance fee. No management fee, no hidden charges. If you win, we win."
              },
              {
                q:"How and when is the 10% performance fee charged?",
                a:"The 10% fee is managed entirely by Bybit — you never send anything manually.\n\nHOW IT WORKS\n\nThe mechanism:\nBybit runs weekly settlement cycles from Saturday 00:00 UTC to Friday 23:59 UTC. Throughout the week, 10% of your daily gains are pre-deducted and held in reserve.\n\nEvery Monday at 3AM UTC, Bybit settles:\n• If your net weekly P&L is positive → Elevano Capital receives 10% of the net profit\n• If your net weekly P&L is negative → all pre-deducted amounts are fully refunded to you. Elevano Capital receives $0.\n\nExample — Gains then sudden loss:\n\nYou start the week with $1,000:\n• Mon–Thu: gains accumulate to $1,500 → $50 pre-deducted by Bybit\n• Friday: market drops, account falls to $750\n• Net result: -$250 for the week\n• Monday settlement: the $50 is fully refunded to you. Elevano Capital earns $0.\n\nExample — Recovering from a loss:\n\nNext week starts at $750:\n• Account recovers to $1,000 by Friday (+$250 gain)\n• Net result: +$250 for the week\n• Monday settlement: Elevano Capital receives $25 (10% of $250)\n\nIMPORTANT:\nEach week is an independent cycle. There is no high water mark between weeks. If you lost money last week and recover this week, the fee applies to this week's net gain — regardless of your overall account history."
              },
              {
                q:"What is the minimum amount to start?",
                a:"The minimum to copy Elevano Capital on Bybit is $200. Each copied position requires a minimum of $1 — positions below this threshold will not be opened. We strongly encourage users to select Fixed Ratio copy mode — this ensures all trades are sized proportionally to your account equity. Do not add extra leverage beyond our own position sizing, as this can lead to liquidation in case of severe market movements."
              },
              {
                q:"How does copy trading work?",
                a:"Go to Bybit Copy Trading, find Elevano Capital, enter the amount you want to allocate, and click Copy. Select Fixed Ratio copy mode — all trades will be sized proportionally to your account equity. Do not change the leverage. The Trailing Stop boxes can be left unticked — stop loss management is already handled at the strategy level. You can start, pause, or stop copying at any time. Trades are typically executed in under a second. ⚠️ Copy 1-to-1 only — adding extra leverage can lead to liquidation in case of severe market movements."
              },
              {
                q:"Is my money safe?",
                a:"Your funds stay in your own Bybit account at all times. Elevano Capital never holds or controls your capital — we only trade, you keep full custody. Bybit is a Tier-1 crypto exchange with institutional-grade security infrastructure."
              },
            ].map((item, i) => <FAQItem key={i} q={item.q} a={item.a} />)}
          </div>
        </div>
      </section>

      {/* SECTION 5 — CONTACT */}
      <div className="section3-wrap">
        <div className="section3">
          <div style={{textAlign:"center",marginBottom:14}} className="fade-up">
            <div className="pill" style={{display:"inline-flex"}}><span className="pill-num">6</span>Contact</div>
          </div>
          <h2 className="s3-title fade-up d1">Maximum value through<br/>direct communication</h2>
          <p className="s3-sub fade-up d2">Connect with us through our preferred channels. Elevano Capital believes in transparent, direct communication to deliver the best value to its users.</p>

          <div className="socials fade-up d3">
            <a href={TWITTER_LINK} target="_blank" rel="noreferrer" className="social-btn" title="X / Twitter">
              <svg viewBox="0 0 24 24" style={{width:17,height:17,fill:"#1a0f0f"}}>
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.259 5.632L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/>
              </svg>
            </a>
            <a href={TELEGRAM_LINK} target="_blank" rel="noreferrer" className="social-btn" title="Telegram">
              <svg viewBox="0 0 24 24" style={{width:19,height:19,fill:"#0088cc"}}>
                <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
              </svg>
            </a>
            <a href={BYBIT_LINK} target="_blank" rel="noreferrer" className="social-btn" title="Bybit Copy Trading">
              <svg viewBox="0 0 80 24" style={{height:11,width:"auto"}} xmlns="http://www.w3.org/2000/svg">
                <text x="0" y="18" fontFamily="Arial Black, sans-serif" fontWeight="900" fontSize="20" fill="#0f1117" letterSpacing="-1">BYB</text>
                <rect x="52" y="2" width="4" height="20" fill="#f7931a"/>
                <text x="57" y="18" fontFamily="Arial Black, sans-serif" fontWeight="900" fontSize="20" fill="#0f1117">T</text>
              </svg>
            </a>
          </div>

          <div className="contact-card fade-up d2">
            <div className="contact-left">
              <div className="contact-badge">Speak with the founders</div>
              <h3 className="contact-title">For Institutions</h3>
              <p className="contact-desc">Elevano Capital provides solutions to institutions and family offices. We are open to partnerships, managed accounts, and collaborative opportunities.</p>
            </div>
            <div className="contact-form">
              <input className="form-input" placeholder="Full name" value={name} onChange={e=>setName(e.target.value)}/>
              <input className="form-input" placeholder="Email address" type="email" value={email} onChange={e=>setEmail(e.target.value)}/>
              <textarea className="form-input" placeholder="Your message or inquiry..." value={company} onChange={e=>setCompany(e.target.value)}
                style={{resize:"none",height:80,lineHeight:1.5}}/>
              <button className={`form-submit${sent?" sent":""}`} onClick={handleSubmit} disabled={sent||sending}>
                {sent?"✓ Message received":sending?"Sending...":"Let's talk"}
              </button>
            </div>
          </div>

          <div className="data-notice">
            <strong>Data Protection (nDSG / Swiss FADP)</strong> — By submitting this form, you agree that your name, email, and company name will be used solely to respond to your inquiry. Your data is stored securely, never shared with third parties, and will be deleted upon request. Contact <a href={`mailto:${CONTACT_EMAIL}`} style={{color:"#c07a8a"}}>{CONTACT_EMAIL}</a> to exercise your rights under Swiss law.{" "}
            <span style={{cursor:"pointer",textDecoration:"underline",color:"#c07a8a"}} onClick={()=>setPrivacyOpen(!privacyOpen)}>{privacyOpen?"Hide":"Learn more"}</span>
            {privacyOpen && <div style={{marginTop:8,paddingTop:8,borderTop:"1px solid #f0d8dc"}}>We process your data on the basis of your consent (Art. 6 nDSG). Data is stored on EU-region servers compliant with Swiss FADP and GDPR. No automated decision-making or profiling. Retention: 12 months from last contact. Documentary evidence of server compliance is maintained on file.</div>}
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div className="footer">
        <div style={{marginBottom:24}}>
          © {new Date().getFullYear()} Elevano Capital · <a href={TWITTER_LINK} target="_blank" rel="noreferrer">@elevano_capital</a> · <a href={TELEGRAM_LINK} target="_blank" rel="noreferrer">Telegram</a>
        </div>

        <div style={{maxWidth:1100,margin:"0 auto",textAlign:"left",lineHeight:1.8}}>
          <div style={{fontWeight:700,fontSize:11,marginBottom:16,textAlign:"center",color:"#8a6a70"}}>IMPORTANT RISK DISCLOSURE AND DISCLAIMERS</div>
          
          <div style={{marginBottom:14}}>
            <strong>HIGH RISK INVESTMENT WARNING</strong><br/>
            Trading cryptocurrencies, futures contracts, and leveraged instruments carries a high level of risk and may result in the loss of all your invested capital. Cryptocurrency markets are extremely volatile and can be affected by regulatory changes, market manipulation, and technological vulnerabilities. You should not invest money you cannot afford to lose.
          </div>

          <div style={{marginBottom:14}}>
            <strong>PAST PERFORMANCE DISCLAIMER</strong><br/>
            Past performance results shown on this website are historical and do not guarantee future returns. Simulated or hypothetical performance results have certain limitations and do not represent actual trading. No representation is being made that any account will or is likely to achieve profits or losses similar to those shown.
          </div>

          <div style={{marginBottom:14}}>
            <strong>NO FINANCIAL ADVICE</strong><br/>
            Elevano Capital does not provide personalized investment, legal, tax, or financial advice. The content on this website is for general informational and educational purposes only. You should conduct your own research and consult with qualified financial, legal, and tax advisors before making any investment decisions.
          </div>

          <div style={{marginBottom:14}}>
            <strong>NO GUARANTEES</strong><br/>
            There are no guarantees of profit. Markets can move against positions, and losses can exceed initial deposits when using leverage or derivatives. Elevano Capital makes no representations or warranties regarding the accuracy, reliability, or completeness of information provided on this website.
          </div>

          <div style={{marginBottom:14}}>
            <strong>COPY TRADING RISKS</strong><br/>
            Copy trading involves automatically replicating trades from another trader. Past success of a trader does not guarantee future performance. You are responsible for monitoring your account, understanding the risks, and ensuring adequate capitalization. Stop-loss mechanisms may not execute at desired levels during periods of extreme volatility or market gaps.
          </div>

          <div style={{marginBottom:14}}>
            <strong>REGULATORY STATUS</strong><br/>
            Elevano Capital is not a registered investment advisor, broker-dealer, or financial institution. We operate as a trading strategy on Bybit's Copy Trading platform. This website does not constitute an offer to sell or solicitation of an offer to buy any securities or financial instruments in any jurisdiction where such offer or solicitation would be unlawful.
          </div>

          <div style={{marginBottom:14}}>
            <strong>JURISDICTION</strong><br/>
            Services may not be available in all jurisdictions. It is your responsibility to ensure compliance with local laws and regulations. U.S. persons and residents of restricted jurisdictions may be prohibited from using these services.
          </div>

          <div style={{marginBottom:14}}>
            <strong>COOKIES & THIRD-PARTY ANALYTICS</strong><br/>
            This website uses Google Analytics, a web analytics service provided by Google LLC. Google Analytics uses cookies and transfers personal data (including IP addresses) to servers in the United States. The USA does not provide an adequate level of data protection under Swiss FADP and EU GDPR. Google Analytics is only activated with your explicit consent via the cookie banner. You can withdraw your consent at any time by clearing your browser cookies or adjusting your cookie preferences.
          </div>

          <div style={{marginTop:20,paddingTop:14,borderTop:"1px solid #f0d8dc",fontSize:9,fontStyle:"italic",textAlign:"center"}}>
            By accessing this website and using our services, you acknowledge that you have read, understood, and agree to these risk disclosures and disclaimers.
          </div>
        </div>
      </div>

      {/* Cookie Consent Banner */}
      <CookieConsent
        location="bottom"
        buttonText="Accept"
        declineButtonText="Decline"
        enableDeclineButton
        onAccept={() => {
          // Load Google Analytics only after explicit consent
          if (typeof window !== 'undefined' && window.gtag) {
            window.gtag('consent', 'update', {
              'analytics_storage': 'granted'
            });
          }
        }}
        onDecline={() => {
          // Ensure GA remains blocked
          if (typeof window !== 'undefined' && window.gtag) {
            window.gtag('consent', 'update', {
              'analytics_storage': 'denied'
            });
          }
        }}
        style={{
          background: "#1a0f0f",
          padding: "16px 24px",
          alignItems: "center",
          fontFamily: "Inter, sans-serif",
          fontSize: "12px",
          lineHeight: "1.6"
        }}
        buttonStyle={{
          background: "linear-gradient(135deg, #c07a8a, #a05a8a)",
          color: "#fff",
          fontSize: "13px",
          fontWeight: "600",
          borderRadius: "8px",
          padding: "10px 24px",
          border: "none",
          cursor: "pointer"
        }}
        declineButtonStyle={{
          background: "transparent",
          color: "#fff",
          fontSize: "13px",
          fontWeight: "600",
          borderRadius: "8px",
          padding: "10px 24px",
          border: "1.5px solid #c07a8a",
          cursor: "pointer"
        }}
        expires={365}
      >
        This website uses Google Analytics, which transfers personal data (including IP addresses) to servers in the United States. The USA does not provide an adequate level of data protection under Swiss FADP and EU GDPR. By clicking "Accept", you consent to this data transfer.
      </CookieConsent>
    </>
  );
}