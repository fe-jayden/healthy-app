import React from 'react';
import Image from 'next/image';
import { Photo } from '@/types/top';

interface PhotoCardProps {
  photo: Photo;
  repastTime: string;
}

const PhotoCard: React.FC<PhotoCardProps> = ({ photo,repastTime }) => {
  return (
    <div className="relative aspect-square overflow-hidden group cursor-pointer">
      <Image
        src={photo.imagePath}
        alt={photo.alt}
        fill
        className="object-cover transition-transform duration-300 group-hover:scale-110"
      />
    <div className='bg-[#FFCC21] flex-center w-32 h-8 absolute bottom-0 left-0'>
      <span
        className="text-white font-normal text-[15px] leading-[18px]"
      >
        {repastTime}
      </span>
    </div>
    </div>

  );
};

export default PhotoCard;

