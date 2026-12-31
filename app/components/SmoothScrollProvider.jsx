'use client';
import {createContext,useContext,useEffect,useState} from 'react';
import {usePathname} from 'next/navigation';
import Lenis from 'lenis';
const Ctx=createContext(null);
export const useLenis=()=>useContext(Ctx);
export default function SmoothScrollProvider({children}){
 const [lenis,setLenis]=useState(null);const path=usePathname();
 useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const l=new Lenis({lerp:0.1,anchors:{offset:-96}});let id=requestAnimationFrame(function raf(t){l.raf(t);id=requestAnimationFrame(raf)});setLenis(l);
  return()=>{cancelAnimationFrame(id);l.destroy();setLenis(null)}},[]);
 useEffect(()=>{if(!lenis)return;lenis.start();lenis.resize();const el=location.hash&&document.getElementById(location.hash.slice(1));lenis.scrollTo(el||0,{immediate:true,force:true,offset:el?-96:0})},[path,lenis]);
 return <Ctx.Provider value={lenis}>{children}</Ctx.Provider>;
}
