import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface DeviceShellProps {
  children: React.ReactNode;
  label?: string;
  sublabel?: string;
  className?: string;
}

/**
 * Lightweight, realistic CSS-crafted laptop shell with dark display housing,
 * camera dot, inner specular border, tapered metallic base deck, and thumb recess.
 */
export const LaptopShell: React.FC<DeviceShellProps> = ({
  children,
  label,
  sublabel,
  className = '',
}) => {
  return (
    <div className={`relative select-none ${className}`}>
      {/* Display Lid */}
      <div className="relative rounded-t-[14px] sm:rounded-t-[18px] bg-[#161B18] p-[6px] sm:p-[9px] pb-[10px] sm:pb-[14px] border border-white/15 shadow-[0_32px_70px_-12px_rgba(7,12,9,0.72)]">
        {/* Top bezel bar + webcam */}
        <div className="flex items-center justify-between px-2 pb-1.5 sm:pb-2 text-[9px] uppercase tracking-[0.16em] text-ivory/70">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-white/25 inline-block" aria-hidden="true" />
            <span className="w-1.5 h-1.5 rounded-full bg-white/15 inline-block" aria-hidden="true" />
          </div>
          <span className="w-1.5 h-1.5 rounded-full bg-[#2A332E] ring-1 ring-white/15 inline-block" aria-hidden="true" />
          <div className="flex items-center gap-1 text-sage/90 truncate max-w-[140px]">
            {sublabel && <span>{sublabel}</span>}
          </div>
        </div>

        {/* Viewport Screen */}
        <div className="relative rounded-[6px] sm:rounded-[8px] overflow-hidden bg-[#0B100D] ring-1 ring-white/10 aspect-[16/10]">
          {children}
        </div>
      </div>

      {/* Laptop Lower Chassis / Hinge Lip */}
      <div className="relative mx-[-4%] h-[10px] sm:h-[13px] rounded-b-[10px] bg-gradient-to-b from-[#333C37] via-[#222925] to-[#111714] border-x border-b border-white/12 shadow-[0_18px_36px_-10px_rgba(7,12,9,0.85)]">
        <div className="mx-auto w-[16%] h-[3px] sm:h-[4px] rounded-b-md bg-[#0E1411] border-x border-b border-white/10" />
      </div>

      {label && (
        <div className="mt-2.5 flex items-center justify-between px-1 text-[11px] font-medium text-ivory/85">
          <span>{label}</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-sage" />
        </div>
      )}
    </div>
  );
};

/**
 * Slim anodized slate/tablet frame for layered architectural or campaign displays.
 */
export const TabletShell: React.FC<DeviceShellProps> = ({
  children,
  label,
  className = '',
}) => {
  return (
    <div
      className={`relative rounded-[14px] sm:rounded-[18px] bg-[#141A17] p-[6px] sm:p-[8px] border border-white/15 shadow-[0_26px_55px_-12px_rgba(7,12,9,0.7)] ${className}`}
    >
      <div className="relative rounded-[8px] sm:rounded-[10px] overflow-hidden bg-[#0B100D] ring-1 ring-white/10 aspect-[16/10]">
        {children}
      </div>
      {label && (
        <div className="px-2 pt-1.5 pb-0.5 flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-sage">
          <span className="truncate">{label}</span>
          <ArrowUpRight className="w-3 h-3 shrink-0" />
        </div>
      )}
    </div>
  );
};

/**
 * Slim vertical smartphone frame for social content reels and mobile listings.
 */
export const PhoneShell: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  return (
    <div
      className={`relative rounded-[28px] bg-[#131916] p-[8px] border border-white/18 shadow-[0_28px_60px_-15px_rgba(7,12,9,0.65)] ${className}`}
    >
      {/* Subtle earpiece notch */}
      <div
        aria-hidden="true"
        className="mx-auto mb-1.5 w-14 h-1 rounded-full bg-white/15"
      />
      <div className="relative rounded-[20px] overflow-hidden bg-[#0B100D] ring-1 ring-white/10">
        {children}
      </div>
      {/* Home indicator bar */}
      <div
        aria-hidden="true"
        className="mx-auto mt-1.5 w-16 h-1 rounded-full bg-white/20"
      />
    </div>
  );
};
