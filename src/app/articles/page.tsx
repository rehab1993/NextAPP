
import ArticleItem from '@/components/articles/articleItem'
import SearchArticleInput from '@/components/articles/SearchArticleInput';
import {Article } from '@/utils/types'
import Pagination from '@/components/articles/pagination';

const ArticlesPage =async () => {
  const response =await fetch(
    "https://jsonplaceholder.typicode.com/posts"

    // {cache:'force-cache'} //default
    // {cache:'no-store'} //apply no cache
    // {next:{revalidate:50}} //revalidate date every 50s 
  );
  if(!response.ok){
    throw new Error("Failed to fetch articles")
  }
  const articles:Article[] = await response.json();
  
  
  return (

    <section className="container m-auto px-5">
      <SearchArticleInput />
      <div className='flex items-center py-6  justify-center flex-wrap gap-7'>
      {articles.slice(0,12).map(item=>(
        <ArticleItem article={item} key ={item.id}/>
      
      ))}
      </div>
      <Pagination />

    </section>
  )
}

export default ArticlesPage