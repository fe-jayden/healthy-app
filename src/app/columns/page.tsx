'use client';

import React, { useState, useMemo } from 'react';
import CategoryTab from '@/components/column/CategoryTab';
import ColumnGrid from '@/components/column/ColumnGrid';
import { ColumnCategory } from '@/types/column';
import { articlesData } from '@/data/column/articlesData';

export default function ColumnsPage() {
  const [activeCategory, setActiveCategory] = useState<ColumnCategory>('recommended');
  const [visibleCount, setVisibleCount] = useState(8);
  
  const PAGE_SIZE = 4;

  const categories = [
    { 
      label: 'RECOMMENDED COLUMN', 
      subtitle: 'オススメ', 
      category: 'recommended'
    },
    { 
      label: 'RECOMMENDED DIET', 
      subtitle: 'ダイエット', 
      category: 'diet'
    },
    { 
      label: 'RECOMMENDED BEAUTY', 
      subtitle: '美容', 
      category: 'beauty'
    },
    { 
      label: 'RECOMMENDED HEALTH', 
      subtitle: '健康', 
      category: 'health'
    },
  ] as const;

  const filteredArticles = useMemo(() => {
    return articlesData.filter(article => article.category === activeCategory);
  }, [activeCategory]);

  const visibleArticles = filteredArticles.slice(0, visibleCount);

  const loadMore = () => {
    setVisibleCount(prev => {
      const nextCount = prev + PAGE_SIZE;
      return nextCount >= filteredArticles.length ? filteredArticles.length : nextCount;
    });
  };

  const isLoadMoreDisabled = visibleCount >= filteredArticles.length;

  const handleCategoryChange = (category: ColumnCategory) => {
    setActiveCategory(category);
    setVisibleCount(8);
  };

  return (
    <div className="bg-[#FFFFFF] min-h-[calc(100vh-64px)] flex flex-col">
      <main className="flex-1">
        <section className="bg-white py-14">
          <div className="max-w-[1280px] mx-auto px-[160px]">
            <div className="flex gap-8 justify-center">
              {categories.map((cat) => (
                <CategoryTab
                  key={cat.category}
                  label={cat.label}
                  subtitle={cat.subtitle}
                  category={cat.category}
                  isActive={activeCategory === cat.category}
                  onClick={() => handleCategoryChange(cat.category)}
                />
              ))}
            </div>
          </div>
        </section>

        <ColumnGrid 
          articles={visibleArticles}
          onLoadMore={loadMore}
          isLoadMoreDisabled={isLoadMoreDisabled}
        />
      </main>
    </div>
  );
}

