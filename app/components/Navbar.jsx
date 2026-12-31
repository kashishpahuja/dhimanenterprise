'use client';
import {useState,useEffect} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import BrandLogo from './BrandLogo';
import NavDrawer from './NavDrawer';
export default function Navbar(){
 const [open,setOpen]=useState(false);const path=usePathname();
 useEffect(()=>setOpen(false),[path]);
 return(<><header className="relative inset-x-0 top-0 z-40 flex h-20 bg-white/90 backdrop-blur"><div className="wrap relative flex h-full items-center justify-between">
  <Link href="/"><BrandLogo className="h-14"/></Link>
  <button onClick={()=>setOpen(true)} aria-label="Open menu" aria-expanded={open} className="group absolute left-1/2 flex h-10 w-10 -translate-x-1/2 flex-col items-center justify-center gap-2">
   {[0,1].map(i=><span key={i} className="h-px w-8 bg-neutral-900 transition-all group-hover:w-5"/>)}</button>
  <Link href="/contact" className="btn !px-4"><span className="sm:hidden">Quote</span><span className="hidden sm:inline">Book a Consultation</span></Link>
 </div></header><NavDrawer open={open} close={()=>setOpen(false)}/></>);
}
