interface ProductPageProps{
  params:{products: string[]}
}
const ProductPage = ({params}:ProductPageProps) => {
  return (
    <>
    <div>ProductPage</div>
    <ul>
      {params.products.map((product)=><li key={product}>{product}</li>)}
    </ul>
    </>
  )
}

export default ProductPage