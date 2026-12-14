'use client';
import { useEffect, useRef, useState, type CSSProperties } from 'react';

interface WwfClient {
  name: string;
  rot: string;
  img: string;
}

const imgStyle: CSSProperties = {
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  borderRadius: 'inherit',
};

function WwfCard({ name, rot, img }: WwfClient) {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // Cached images can finish before hydration, so onLoad never fires; sync once on mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (imgRef.current?.complete) setLoaded(true);
  }, []);

  return (
    <div className="wwf-card" style={{ '--rot': rot } as CSSProperties}>
      <div className={`wwf-img${loaded ? ' wwf-img--loaded' : ''}`}>
        <img ref={imgRef} src={img} alt={name} loading="lazy" style={imgStyle} onLoad={() => setLoaded(true)} />
        {!loaded && <div className="wwf-card-inner" />}
      </div>
      <span className="wwf-card-name">{name}</span>
    </div>
  );
}

export default function WwfTrack({ clients }: { clients: WwfClient[] }) {
  return (
    <div className="wwf-track-wrap" aria-hidden="true">
      <div className="wwf-track">
        {clients.map((c) => (
          <WwfCard key={c.name} {...c} />
        ))}
        {clients.map((c) => (
          <WwfCard key={`dup-${c.name}`} {...c} />
        ))}
      </div>
    </div>
  );
}
