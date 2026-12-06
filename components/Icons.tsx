import type { ReactNode, SVGProps } from 'react';

type IconName = 'apple'|'android'|'check'|'chevron'|'devices'|'fire'|'grid'|'headphones'|'layers'|'lock'|'message'|'monitor'|'play'|'refresh'|'shield'|'sliders'|'tv'|'windows'|'zap';

const paths: Record<IconName, ReactNode> = {
  apple:<><path d="M16.7 13.4c0-2 1.6-3 1.7-3.1a3.7 3.7 0 0 0-2.9-1.6c-1.2-.1-2.4.7-3 .7-.7 0-1.7-.7-2.7-.7-1.4 0-2.7.8-3.4 2-1.5 2.5-.4 6.2 1 8.2.7 1 1.6 2.2 2.7 2.1 1.1 0 1.5-.7 2.8-.7s1.7.7 2.8.7c1.2 0 1.9-1 2.6-2.1.8-1.2 1.1-2.4 1.2-2.5-.1 0-2.8-1.1-2.8-3z"/><path d="M14.7 7.4c.6-.8 1-1.8.9-2.9-1 .1-2 .7-2.7 1.5-.6.7-1.1 1.7-1 2.8 1 .1 2.1-.5 2.8-1.4z"/></>,
  android:<><path d="M6 10h12v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z"/><path d="M8 10a4 4 0 0 1 8 0M8 4l-1.5-2M16 4l1.5-2M9 14h.01M15 14h.01M4 11v6M20 11v6M9 20v2M15 20v2"/></>,
  check:<path d="m5 12 4 4L19 6"/>, chevron:<path d="m6 9 6 6 6-6"/>,
  devices:<><rect x="2" y="4" width="14" height="11" rx="2"/><path d="M7 20h4M9 15v5"/><rect x="17" y="9" width="5" height="11" rx="1"/></>,
  fire:<path d="M12 22c4 0 7-3 7-7 0-5-4-8-6-12 0 4-3 5-3 8-1-1-2-3-2-4-2 2-3 5-3 8 0 4 3 7 7 7zM9 18c0-2 2-3 3-5 0 2 3 3 3 5a3 3 0 0 1-6 0z"/>,
  grid:<><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
  headphones:<><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><path d="M18 19h-1a2 2 0 0 1-2-2v-3h5v3a2 2 0 0 1-2 2zM6 19h1a2 2 0 0 0 2-2v-3H4v3a2 2 0 0 0 2 2z"/></>,
  layers:<><path d="m12 2 9 5-9 5-9-5z"/><path d="m3 12 9 5 9-5M3 17l9 5 9-5"/></>,
  lock:<><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></>,
  message:<path d="M21 15a4 4 0 0 1-4 4H8l-5 3 1.7-5A8 8 0 1 1 21 15z"/>,
  monitor:<><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></>,
  play:<><circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4z"/></>,
  refresh:<><path d="M20 7v5h-5M4 17v-5h5"/><path d="M18.5 9A7 7 0 0 0 6 6.5L4 9M5.5 15A7 7 0 0 0 18 17.5l2-2.5"/></>,
  shield:<><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-5"/></>,
  sliders:<><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3"/><path d="M1 14h6M9 8h6M17 16h6"/></>,
  tv:<><rect x="2" y="5" width="20" height="14" rx="2"/><path d="m8 2 4 3 4-3M9 22h6"/></>,
  windows:<path d="M3 5.5 10.5 4v7H3zM12 3.7 21 2v9h-9zM3 12.5h7.5v7L3 18zM12 12.5h9V22l-9-1.7z"/>,
  zap:<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>,
};

export function Icon({name,size=24,...props}:SVGProps<SVGSVGElement>&{name:IconName;size?:number}) {
  const filled = name === 'apple' || name === 'android' || name === 'windows';
  return <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false" fill={filled?'currentColor':'none'} stroke="currentColor" strokeWidth={filled?0:1.8} strokeLinecap="round" strokeLinejoin="round" {...props}>{paths[name]}</svg>;
}
