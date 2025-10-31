import React from 'react'
import Header from '../components/Header'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromWishlist } from '../redux/slices/wishlistSlice'
import { addToCart } from '../redux/slices/cartSlice'


const Wishlist = () => {
  const dispatch = useDispatch()
  const userWishlist = useSelector(state => state.wishlistReducer)
    const userCart = useSelector(state=>state.cartReducer)


  const handleCart = (product)=>{
      dispatch(addToCart(product))
      const existingProduct = userCart?.find(item=>item?.id == product.id)
      if(existingProduct){
        alert("Product quantity incremented")
      }else{
        alert("product added to your cart")
      }
    }
  

  return (
    <>
      <Header />
      <div style={{ paddingTop: '100px' }} className='px-5'>
        <h1 className='text-4xl font-bold'>My wishlist</h1>
       { userWishlist?.length > 0 ?
        <div className='grid grid-cols-4 gap-4'>
         { userWishlist?.map(product=>(
             <div key={product?.id} className='rounded border p-2 shadow'>
            <img width={'100%'} height={'200px'} src={product?.thumbnail} alt="" />
            <div className='text-center'>
              <h3 className='text-xl font-bold'>{product?.title}</h3>
              <div className='flex justify-evenly mt-3'>
                <button onClick={()=>dispatch(removeFromWishlist(product?.id))} className='text-xl bg-red-600'><i class="fa-solid fa-heart-circle-xmark"></i></button>
                <button onClick={()=>handleCart(product)} className='text-xl bg-green-800'><i class="fa-solid fa-cart-shopping"></i></button>
              </div>
            </div>
          </div>
         ))
        }
        </div> 
        :
        <div className='flex justify-center items-center h-screen'>
          <img className='w-100 h-1/2' src="https://www.gospeedy.co.in/images/empty.gif" alt="" />
          <h1 className='text-3xl text-red-600'>Wishlist empty</h1>
        </div>
        }

      </div>
    </>
  )
}

export default Wishlist