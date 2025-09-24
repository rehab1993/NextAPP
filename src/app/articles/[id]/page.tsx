
import AddCommentForm from '@/components/comments/AddCommentForm'
import {Article} from '@/utils/types'
import CommentItem from '@/components/comments/CommentItem'


interface SingleArticlePageProps {
    params:{id:string}
}
const SingleArticlePage =async  ({params}:SingleArticlePageProps) => {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${params.id}`)
    if(!response.ok){
        throw new Error ('faile to fetch article')
    }

    const article:Article =await response.json();
    
    
return (
  <section className="fix-height container mx-auto w-full my-10 px-5 md:w-3/4">
    <div className="p-8 rounded-xl shadow-lg bg-white flex flex-col gap-5">
      
      <h1 className="text-3xl font-bold text-gray-800 border-b pb-3">
        {article.title}
      </h1>

      <p className="text-gray-600 leading-relaxed">{article.body}</p>
    </div>

  
    <div className="mt-8">
      <AddCommentForm />
      <h4>
        comments
      </h4>
      <CommentItem />
      <CommentItem />
      <CommentItem />
    </div>

  </section>
);
}

export default SingleArticlePage