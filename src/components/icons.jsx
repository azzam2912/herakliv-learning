// Line icons, 24×24, stroke = currentColor.
const make = (children) => function Icon({ size = 18, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {children}
    </svg>
  );
};

export const HomeIcon = make(<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" />);
export const KanaIcon = make(<path d="M5 7h13M11 3.5c-.3 6 .2 11 1.5 15M16 10c-1.5 5-5 8.5-8 8.5-2 0-3-1.2-3-2.8 0-3 4-5.2 8-5.2 4 0 7 1.8 7 4.8 0 2.6-2 4.2-5 4.7" />);
export const CircuitIcon = make(<path d="M2 12h4l1.5-5 3 10 3-10 3 10L18 12h4" />);
export const InverterIcon = make(<><path d="M2 12h4M6 5.5v13L16 12zM20.6 12H22" /><circle cx="18.3" cy="12" r="2.1" /></>);
export const ChipIcon = make(<><rect x="7" y="7" width="10" height="10" rx="1.5" /><path d="M10 7V3.5M14 7V3.5M10 20.5V17M14 20.5V17M7 10H3.5M7 14H3.5M20.5 10H17M20.5 14H17" /></>);
export const WaveIcon = make(<path d="M2 12c2.5-9 4.5-9 7 0s4.5 9 7 0 3.5-6 6-3M2 20h20" />);
export const MatrixIcon = make(<path d="M7 4H4v16h3M17 4h3v16h-3M9 9h.01M15 9h.01M12 12h.01M9 15h.01M15 15h.01" />);
export const PendulumIcon = make(<><path d="M4 4h16M12 4l5 11M12 4v6" /><circle cx="18" cy="17.5" r="2.6" /></>);
export const AtomIcon = make(<><circle cx="12" cy="12" r="1.2" /><ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(45 12 12)" /><ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(-45 12 12)" /></>);
export const PencilIcon = make(<path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3" />);
export const LabIcon = make(<path d="M4 4v16h16M7 15c2-7 5-9 12-9" />);
export const CardsIcon = make(<><rect x="3" y="7" width="13" height="13" rx="2" /><path d="M8 4h11a2 2 0 0 1 2 2v10" /></>);
export const SpeakerIcon = make(<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" />);
export const ArrowIcon = make(<path d="M5 12h14M13 6l6 6-6 6" />);
export const CheckIcon = make(<path d="M5 12.5l4.5 4.5L19 7.5" />);
export const CrossIcon = make(<path d="M6 6l12 12M18 6L6 18" />);
export const MenuIcon = make(<path d="M4 6h16M4 12h16M4 18h16" />);
export const GlobeIcon = make(<><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></>);
