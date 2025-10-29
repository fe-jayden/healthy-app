'use client';

import React from 'react';
import PhotoCard from './PhotoCard';
import Button from '@/components/common/Button';
import { Photo } from '@/types/top';

interface PhotoGalleryProps {
  photos: Photo[];
  onLoadMore?: () => void;
  isLoadMoreDisabled?: boolean;
}

const PhotoGallery: React.FC<PhotoGalleryProps> = ({ photos, onLoadMore, isLoadMoreDisabled }) => {
  return (
    <section className="w-full py-6">
      <div className="max-w-[960px] mx-auto ">
        <div className="grid grid-cols-4 gap-2">
          {photos.map((photo) => (
            <PhotoCard key={photo.id} photo={photo} repastTime={photo.repastTime} />
          ))}
        </div>
        <div className="flex justify-center mt-7">
          <Button onClick={onLoadMore} disabled={isLoadMoreDisabled}>
            記録をもっと見る
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PhotoGallery;

