import React from 'react';

// Fix: Create a reusable props type for all icons that includes an optional style property.
type IconProps = {
  className?: string;
  style?: React.CSSProperties;
};

export const PumpkinLogo: React.FC<IconProps> = ({ className, style }) => (
  <svg className={className} style={style} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    {/* This is the placeholder logo. You can replace the content of this SVG with your own logo's SVG code. */}
    <path d="M21.5 12c0-5.238-4.262-9.5-9.5-9.5S2.5 6.762 2.5 12c0 4.542 3.193 8.358 7.5 9.29V12h-2.25V9.75H10V7.875C10 5.655 11.366 4.5 13.38 4.5c.574 0 1.152.043 1.724.1V6.5h-1.1c-1.103 0-1.25.524-1.25 1.228V9.75h2.475l-.32 2.25H12.75v9.29c4.307-.932 7.5-4.748 7.5-9.29z" opacity="0"/>
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
    <path d="M12.5 6h-1C11.22 6 11 5.78 11 5.5v-2c0-.28.22-.5.5-.5h1c.28 0 .5.22.5.5v2c0 .28-.22.5-.5.5z"/>
    <path d="M16 12.5c-1.18 0-2.24-.55-2.92-1.42-.5-.63-.78-1.41-.78-2.24v-.01c0-.82.27-1.58.75-2.19.1-.12.08-.31-.04-.42s-.31-.08-.42.04c-.58.7-..9 1.58-.9 2.57v.01c0 .98.34 1.9.95 2.68.78.98 1.99 1.57 3.25 1.57.17 0 .33 0 .49-.02.16-.02.29-.16.27-.32s-.16-.29-.32-.27c-.14.01-.28.02-.42.02z" opacity="0.6" />
    <circle cx="8.5" cy="12.5" r="1"/>
    <circle cx="15.5" cy="12.5" r="1"/>
    <path d="M14.28 16.65c-.29.29-.77.29-1.06 0-.36-.36-.88-.55-1.42-.55s-1.06.19-1.42.55c-.29.29-.77.29-1.06 0-.29-.29-.29-.77 0-1.06.6-.6 1.39-.94 2.28-.94h.4c.89 0 1.68.34 2.28.94.29.29.29.77 0 1.06z"/>
  </svg>
);

export const TwitterIcon: React.FC<IconProps> = ({ className, style }) => (
    <svg className={className} style={style} viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg>
);

export const TelegramIcon: React.FC<IconProps> = ({ className, style }) => (
    <svg className={className} style={style} viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.17.91-.494 1.208-.822 1.23-.696.04-1.22-.46-1.864-.902-1.056-.712-1.656-1.15-2.678-1.8-1.185-.728-.417-1.135.267-1.785.178-.163 3.247-2.977 3.307-3.23.007-.03-.013-.078-.05-.095-.037-.017-.084.004-.124.026-.16.09-.277.158-2.652 1.757-.59.38-1.115.568-1.54.552-.46-.017-.933-.13-1.39-.243-.595-.144-1.077-.215-1.055-.66.014-.28.32-.544.896-.79 2.84-1.214 4.76-1.95 5.61-2.285.83-.327 1.513-.48 1.78-.475z"></path></svg>
);

export const GhostIcon: React.FC<IconProps> = ({ className, style }) => (
  <svg className={className} style={style} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C7.9 2 4.4 5.2 4.1 9.3C2.8 10.4 2 12.1 2 14v4c0 1.1 0.9 2 2 2h1.3c0.4-1.7 2-3 3.7-3s3.3 1.3 3.7 3h2.6 c0.4-1.7 2-3 3.7-3s3.3 1.3 3.7 3H20c1.1 0 2-0.9 2-2v-4c0-1.9-0.8-3.6-2.1-4.7C19.6 5.2 16.1 2 12 2zM9 13c-0.8 0-1.5-0.7-1.5-1.5S8.2 10 9 10s1.5 0.7 1.5 1.5S9.8 13 9 13zM15 13c-0.8 0-1.5-0.7-1.5-1.5S14.2 10 15 10s1.5 0.7 1.5 1.5S15.8 13 15 13z" />
  </svg>
);

export const LoadingSpinner: React.FC<IconProps> = ({ className, style }) => (
    <svg className={`animate-spin ${className}`} style={style} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

export const CopyIcon: React.FC<IconProps> = ({ className, style }) => (
    <svg className={className} style={style} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
    </svg>
);
