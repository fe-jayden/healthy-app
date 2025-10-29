import React from 'react';
import ColumnCard from './ColumnCard';
import Button from '@/components/common/Button';
import { ColumnArticle } from '@/types/column';

interface ColumnGridProps {
  articles: ColumnArticle[];
  onLoadMore: () => void;
  isLoadMoreDisabled: boolean;
}

const ColumnGrid: React.FC<ColumnGridProps> = ({ articles, onLoadMore, isLoadMoreDisabled }) => {
  return (
    <section className="bg-white py-14">
      <div className="max-w-[1280px] mx-auto px-[160px]">
        <div className="grid grid-cols-4 gap-2 mb-6">
          {articles.map((article) => (
            <ColumnCard key={article.id} article={article} />
          ))}
        </div>

        <div className="flex justify-center">
          <Button onClick={onLoadMore} disabled={isLoadMoreDisabled} variant="primary">
            コラムをもっと見る
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ColumnGrid;

