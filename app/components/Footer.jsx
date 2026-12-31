import Link from 'next/link';
import BrandLogo from './BrandLogo';
import {links,phones,email,tagline} from '../lib/data';
export default function Footer(){return(<footer className="border-t py-14"><div className="wrap grid gap-8 md:grid-cols-3">
 <div><BrandLogo className="h-20"/><p className="mt-4 max-w-xs">{tagline}</p></div>
 <ul className="space-y-2">{links.map(([t,h])=><li key={t}><Link href={h}>{t}</Link></li>)}</ul>
 <ul className="space-y-2"><li><a href={`mailto:${email}`} className="break-all">{email}</a></li>{phones.map(([l,t])=><li key={t}><a href={`tel:${t}`}>{l}</a></li>)}</ul>
 <p className="text-sm text-neutral-500 md:col-span-3">© 2026 Dhiman Enterprises. All rights reserved.</p></div></footer>);}
