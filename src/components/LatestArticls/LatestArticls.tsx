import React from 'react'

import ArticleCard from './ArticleCard';
import articles from '../Info/articles';
import Heading from '../elements/Heading/Heading';
import { Article } from '@/constans/interfaces';

const showLatestArticles = (articlesInfo: Article[]) => {
  return articlesInfo
    .slice(0, 3) 
    .map((article, key) => (
      <ArticleCard
        key={key}
        articleId={article.id}
        articleImage={article.image}
        title={article.title}
        date={article.date}
        desc={article.desc}
      />
    ));
};

const LatestArticles = () => {
  return (
    <div className="latest-articles my-20 w-11/12 mx-auto">
      <Heading
        title={'Latest Articles'}
        desc={'Explore our Free Articles'}
        buttonText={'All Articles'}
        buttonTo={"/blog"}
      />
      <div className="courses-cards flex flex-wrap justify-between my-14 gap-12 max-xl:justify-center">
        {showLatestArticles(articles)}
      </div>
    </div>
  )
}

export default LatestArticles
