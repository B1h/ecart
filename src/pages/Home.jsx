import React, { useEffect } from 'react'
import Header from '../components/Header'
import { Link } from "react-router-dom"
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../redux/slices/productSlice'
import { useState } from 'react'




const Home = () => {
  const dispatch = useDispatch()
  const { allProducts, loading, errorMsg } = useSelector(state => state.productReducer)
  console.log(allProducts, loading, errorMsg);

  // pagination
  const [currentPage,setCurrentPage] = useState(1)
  const productsPerPage = 8
  const totalPages = Math.ceil(allProducts?.length / productsPerPage)
  const currentPageLastIndex = currentPage * productsPerPage
  const currentPageFirstIndex = currentPageLastIndex - productsPerPage
  const visibleProducts = allProducts?.slice(currentPageFirstIndex,currentPageLastIndex)

  const navigateNext = ()=>{
    if(currentPage!=totalPages){
      setCurrentPage(currentPage+1)
    }
  }

  const navigateBack = ()=>{
    if(currentPage!=1){
      setCurrentPage(currentPage-1)
    }
  }

  useEffect(() => {
    dispatch(fetchProducts())
  }, [])
  return (
    <div>
      <Header insideHome={true} />
      <div style={{ paddingTop: '100px' }} className='container px-4 mx-auto'>
        {
          loading ?
            <div className='flex justify-center items-center my-5 text-lg'>
              <img width={'80px'} height={'80px'} src="https://static.vecteezy.com/system/resources/previews/022/417/165/original/icon-circle-loading-png.png" alt="" />
              Loading...
            </div>

            :
            <>
              <div className='grid grid-cols-4 gap-4'>
                {allProducts?.length > 0 ? (
                  visibleProducts?.map((product) => (
                    <div key={product?.id} className='rounded border p-2 shadow'>
                      <img width={'100%'} height={'200px'} src={product?.thumbnail} alt="" />
                      <div className='text-center'>
                        <h3 className='text-xl font-bold'>{product?.title}</h3>
                        <Link to={`/${product?.id}/view`} className='bg-amber-950  rounded p-1 mt-3 inline-block text-white'>View more..</Link>
                      </div>


                    </div>
                  ))
                 ) : (
                  <div className='flex justify-center items-center my-5 text-lg font-bold text-red-600'>
                    Product not found..
                  </div>)
                }
              </div>

              <div className='text-2xl text-center font-bold mt-20'>
                <span onClick={navigateBack} className='curser-pointer'><i class="fa-solid fa-backward"></i></span>
                <span>{currentPage} of {totalPages}</span>
                <span onClick={navigateNext} className='curser-pointer'><i class="fa-solid fa-forward"></i></span>

              </div>
            </>
        }
      </div>
    </div>
  )
}

export default Home