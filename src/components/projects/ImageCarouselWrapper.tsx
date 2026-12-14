import { useEffect, useState } from 'react';

import type { ImageItem } from '@/types/projects';

import ImageCarousel from './ImageCarousel';

interface ImageCarouselWrapperProps {
  images: ImageItem[];
}

const ImageCarouselWrapper = ({ images }: ImageCarouselWrapperProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [initialIndex, setInitialIndex] = useState(0);

  useEffect(() => {
    const imageContainers = document.querySelectorAll('.image-gallery');

    const handleImageClick = (e: Event) => {
      const container = e.currentTarget as HTMLElement;
      // 휴대폰용 그림이 따로 있으면 본문에서 이미 읽을 수 있는 크기라 크게 보기를 열지 않는다
      if (
        container.dataset.hasMobile === 'true' &&
        window.matchMedia('(max-width: 639px)').matches
      ) {
        return;
      }
      const index = parseInt(
        container.getAttribute('data-image-index') || '0',
        10,
      );
      setInitialIndex(index);
      setIsClosing(false);
      setIsOpen(true);
    };

    imageContainers.forEach((container) => {
      container.addEventListener('click', handleImageClick);
    });

    return () => {
      imageContainers.forEach((container) => {
        container.removeEventListener('click', handleImageClick);
      });
    };
  }, []);

  const handleClose = () => {
    setIsClosing(true);
  };

  const handleAnimationEnd = () => {
    if (isClosing) {
      setIsOpen(false);
      setIsClosing(false);
    }
  };

  return isOpen ? (
    <ImageCarousel
      images={images}
      initialIndex={initialIndex}
      isClosing={isClosing}
      onClose={handleClose}
      onAnimationEnd={handleAnimationEnd}
    />
  ) : null;
};

export default ImageCarouselWrapper;
