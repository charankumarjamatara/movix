export default function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Dynamic SVG representation of the Movix Play Button Logo in Blue */}
      <svg width="40" height="40" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0 drop-shadow-md">
         <path d="M40 50C40 35 55 25 68 32L150 78C165 86 165 108 150 116L68 162C55 169 40 159 40 144V50Z" fill="url(#grad1)" />
         <path d="M40 97L150 116L68 162C55 169 40 159 40 144V97Z" fill="url(#grad2)" opacity="0.85" />
         <defs>
           <linearGradient id="grad1" x1="40" y1="97" x2="150" y2="97" gradientUnits="userSpaceOnUse">
             <stop stopColor="#E50914" />
             <stop offset="1" stopColor="#E50914" />
           </linearGradient>
           <linearGradient id="grad2" x1="40" y1="130" x2="150" y2="130" gradientUnits="userSpaceOnUse">
             <stop stopColor="#B20710" />
             <stop offset="1" stopColor="#B20710" />
           </linearGradient>
         </defs>
      </svg>
      <span className="font-heading font-bold text-[32px] tracking-tight text-foreground mb-0.5">Movix</span>
    </div>
  );
}
