'use client';
import {useEffect,useState} from 'react';
import {ArrowUp} from 'lucide-react';
import {useLenis} from './SmoothScrollProvider';
export default function ScrollToTop(){
 const lenis=useLenis();
 const [s,setS]=useState({show:false,p:0});
 useEffect(()=>{const on=()=>{const max=document.documentElement.scrollHeight-innerHeight;setS({show:scrollY>300,p:max>0?scrollY/max:0})};on();addEventListener('scroll',on,{passive:true});addEventListener('resize',on);return()=>{removeEventListener('scroll',on);removeEventListener('resize',on)}},[]);
 return(<button aria-label="Scroll to top" tabIndex={s.show?0:-1} onClick={()=>lenis?lenis.scrollTo(0,{immediate:false}):window.scrollTo(0,0)} className={`fixed bottom-5 right-5 z-30 grid h-12 w-12 place-items-center rounded-full bg-white shadow-lg transition-opacity ${s.show?'opacity-100':'pointer-events-none opacity-0'}`}>
  <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90"><circle cx="24" cy="24" r="22" fill="none" stroke="#171717" strokeWidth="2" pathLength="1" strokeDasharray="1" strokeDashoffset={1-s.p}/></svg><ArrowUp size={18}/></button>);
}
