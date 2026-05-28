import { useEffect, useState } from 'react'
import { media } from '../../constants/media'

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string
}

export function SafeImage({
  src,
  fallbackSrc = media.fallback,
  alt = '',
  ...props
}: SafeImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src ?? fallbackSrc)

  useEffect(() => {
    setCurrentSrc(src ?? fallbackSrc)
  }, [src, fallbackSrc])

  return (
    <img
      {...props}
      src={currentSrc}
      alt={alt}
      onError={() => {
        if (currentSrc !== fallbackSrc) setCurrentSrc(fallbackSrc)
      }}
    />
  )
}
