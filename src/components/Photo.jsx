/**
 * Photo frame. Drop your own image into public/images/ using the same
 * file name (or change the path in src/config.js).
 */
export default function Photo({ src, alt, width, height, priority = false, position = 'center' }) {
  return (
    <img
      className="photo"
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      style={{ objectPosition: position }}
    />
  )
}
