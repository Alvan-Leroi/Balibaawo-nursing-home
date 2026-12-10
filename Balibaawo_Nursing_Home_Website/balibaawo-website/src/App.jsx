import { useEffect } from 'react';
import { Routes, Route, useLocation, Link } from 'react-router-dom';
import { Header, Footer, FloatingContact } from './components/Layout.jsx';
import { routes } from './lib/site.js';
import Home from './pages/Home.jsx';
import { About, Services, Team, Privacy } from './pages/Information.jsx';
import { Appointments, Contact } from './pages/ContactPages.jsx';
function PageMeta(){
  const { pathname } = useLocation();
  useEffect(()=>{
    const route = routes.find(r=>r.path===pathname);
    document.title = route?.title || 'Page not found | Balibaawo Nursing Home';
    document.querySelector('meta[name="description"]')?.setAttribute('content', route?.description || 'Page not found');
    const base = import.meta.env.VITE_SITE_URL?.replace(/\/$/,'');
    const old = document.querySelector('link[rel="canonical"]'); old?.remove();
    if(base && route){const link=document.createElement('link');link.rel='canonical';link.href=base+pathname;document.head.append(link);}
    window.scrollTo(0,0); document.getElementById('main')?.focus({preventScroll:true});
  },[pathname]);
  return null;
}
export default function App(){return <><a href="#main" className="skip">Skip to content</a><Header/><PageMeta/><main id="main" tabIndex={-1}><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/services" element={<Services/>}/><Route path="/team" element={<Team/>}/><Route path="/appointments" element={<Appointments/>}/><Route path="/contact" element={<Contact/>}/><Route path="/privacy" element={<Privacy/>}/><Route path="*" element={<section className="wrap section"><h1>Page not found</h1><Link className="btn primary mt-6" to="/">Return home</Link></section>}/></Routes></main><Footer/><FloatingContact/></>}
