interface SearchArticleProps{
  searchParams: {searchText:string}
}

const SearchPage = ({searchParams}:SearchArticleProps) => {
  return (
    <div>
      <h1>Search text is {searchParams.searchText}</h1>
    </div>
  )
}

export default SearchPage