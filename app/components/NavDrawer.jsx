'use client';
import {useEffect} from 'react';
import Link from 'next/link';
import {X} from 'lucide-react';
import {links} from '../lib/data';
import {useLenis} from './SmoothScrollProvider';
const ease='ease-[cubic-bezier(0.16,1,0.3,1)]';
export default function NavDrawer({open,close}){
 const lenis=useLenis();
 useEffect(()=>{if(!open||!lenis)return;lenis.stop();return()=>lenis.start()},[open,lenis]);
 useEffect(()=>{if(!open)return;const key=e=>e.key==='Escape'&&close();document.body.style.overflow='hidden';window.addEventListener('keydown',key);
  return()=>{document.body.style.overflow='';window.removeEventListener('keydown',key)}},[open,close]);
 return(<div inert={!open} className={`fixed inset-0 z-50 ${open?'':'pointer-events-none'}`}>
  <div onClick={close} className={`absolute inset-0 bg-black/30 transition-opacity duration-500 ${open?'opacity-100':'opacity-0'}`}/>
  <nav data-lenis-prevent className={`absolute right-0 flex h-full w-full flex-col overflow-y-auto bg-white px-4 py-8 md:px-12 transition-transform duration-700 sm:max-w-sm ${ease} ${open?'':'translate-x-full'}`}>
   <button onClick={close} aria-label="Close menu" className={`self-end transition-transform duration-700 ${open?'rotate-0':'-rotate-90'}`}><X strokeWidth={1}/></button>
   <ul className="mt-10 space-y-5">{links.map(([t,h],i)=><li key={t} style={{transitionDelay:open?`${150+i*60}ms`:'0ms'}} className={`transition-all duration-700 ${ease} ${open?'':'translate-x-8 opacity-0'}`}><Link href={h} onClick={close} className="text-2xl">{t}</Link></li>)}</ul>
   <Link href="/contact" onClick={close} className="btn mt-auto text-center">Get a Quote</Link>
  </nav></div>);
}
