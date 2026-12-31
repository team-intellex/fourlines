const line = { width: "1em", height: "1em", viewBox: "0 0 25 25", fill: "none", stroke: "currentColor", strokeWidth: 1.2, strokeLinejoin: "round", strokeLinecap: "round" } as const;

export const ProductIcon = () => (
  <svg {...line}>
    <path d="M12.5 4.5 20 8.5v8l-7.5 4-7.5-4v-8zM5 8.5l7.5 4 7.5-4M12.5 12.5v8" />
  </svg>
);

export const CategoryIcon = () => (
  <svg {...line}>
    <path d="M5.5 5.5h5v5h-5zM14.5 5.5h5v5h-5zM5.5 14.5h5v5h-5zM14.5 14.5h5v5h-5z" />
  </svg>
);

export const BlogIcon = () => (
  <svg {...line}>
    <path d="M6.5 4.5h12v16h-12zM9.5 8.5h6M9.5 12.5h6M9.5 16.5h3" />
  </svg>
);

export const GalleryIcon = () => (
  <svg {...line}>
    <path d="M4.5 6.5h16v12h-16zM4.5 16l4.5-4.5 4 4 2.5-2.5 5 5M15.5 9.5h.01" />
  </svg>
);

export const CertificateIcon = () => (
  <svg {...line}>
    <path d="M12.5 4.5a5 5 0 1 1 0 10 5 5 0 0 1 0-10M9.5 13.5l-1.5 7 4.5-2.5 4.5 2.5-1.5-7" />
  </svg>
);

/** The divisions' own colours, as on the website. */
const COLOR: Record<string, string> = { mobility: "#250c78", storage: "#cbe635", enclosure: "#0b7328", rental: "#ec642a" };

export const divisionIcon = (division: string) =>
  function DivisionIcon() {
    return (
      <svg width="1em" height="1em" viewBox="0 0 25 25">
        <rect x="6" y="6" width="13" height="13" rx="3" fill={COLOR[division]} stroke="currentColor" strokeOpacity="0.35" />
      </svg>
    );
  };

export const Logo = () => <img src="/static/favicon.png" alt="" width="100%" height="100%" />;
