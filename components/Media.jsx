import Lift from './Lift';

// One media item: picks image, looping video or embed from the file extension.
// Handles GIF, WebP, AVIF, PNG, JPG, SVG, MP4, WebM, MOV, Vimeo and YouTube.
const IMG = /\.(jpe?g|png|webp|avif|gif|svg)(\?.*)?$/i;
const VID = /\.(mp4|webm|mov|m4v)(\?.*)?$/i;

export function mediaKind(src = '') {
  if (/vimeo\.com|youtube\.com|youtu\.be/.test(src)) return 'embed';
  if (VID.test(src)) return 'video';
  if (IMG.test(src)) return 'image';
  return 'image';
}

export function formatLabel(src = '') {
  if (mediaKind(src) === 'embed') return /vimeo/.test(src) ? 'Vimeo' : 'YouTube';
  const m = src.match(/\.([a-z0-9]+)(\?.*)?$/i);
  return m ? m[1].toUpperCase().replace('JPEG', 'JPG') : '';
}

function embedUrl(src) {
  const yt = src.match(/(?:youtu\.be\/|v=)([\w-]{6,})/);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}?rel=0`;
  const vm = src.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vm) return `https://player.vimeo.com/video/${vm[1]}?dnt=1`;
  return src;
}

export default function Media({ src, alt = '', ratio = '4 / 3', poster, caption, showFormat = false, priority = false, className = '', style: wrapStyle }) {
  const kind = mediaKind(src);
  const style = { aspectRatio: ratio };
  let el;
  if (kind === 'video') {
    el = (
      <Lift slotStyle={style}>
        <video src={src} poster={poster} autoPlay muted loop playsInline preload={priority ? 'auto' : 'metadata'} aria-label={alt} style={{ ...style, width: '100%', height: '100%' }} />
      </Lift>
    );
  } else if (kind === 'embed') {
    el = <iframe src={embedUrl(src)} title={alt || 'Video'} style={style} loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />;
  } else {
    // Plain <img> keeps animated GIF and WebP playing without re-encoding.
    // eslint-disable-next-line @next/next/no-img-element
    el = <img src={src} alt={alt} style={style} loading={priority ? 'eager' : 'lazy'} decoding="async" />;
  }
  el = <div className="mframe" data-px="">{el}</div>;
  if (!caption && !showFormat) return <div className={`media ${className}`} style={wrapStyle}>{el}</div>;
  return (
    <figure className={`media ${className}`} style={wrapStyle}>
      {el}
      <figcaption>
        <span>{caption}</span>
        {showFormat && <span className="fmt">{formatLabel(src)}</span>}
      </figcaption>
    </figure>
  );
}
