import React, { useEffect } from 'react'
import Header from '../components/Header'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { useState } from 'react'
import { emptyCart, incrementQuantity, removeCartItem ,decrementQuantity } from '../redux/slices/cartSlice'

const Cart = () => {
  const dispatch = useDispatch()
  const userCart = useSelector(state=>state.cartReducer)
  const [cartTotal,setCartTotal] = useState(0)
  const navigate = useNavigate()

  const handleDecrement = (product)=>{
    if(product?.quantity>1){
      dispatch(decrementQuantity(product?.id))
    }else{
      dispatch(removeCartItem(product?.id))
    }
  }

  const checkout =()=>{
    dispatch(emptyCart())
    alert("order confirmed....Thankyou for shopping...")
    navigate('/')
  }

  useEffect(()=>{
    if(userCart?.length>0){
      setCartTotal(userCart?.map(item=>item.totalPrice).reduce((a,b)=>a+b))
    }
  },[userCart])
  return (
    <>
      <Header />
      <div style={{ paddingTop: '100px' }} className='px-5'>
       {
        userCart?.length>0 ?
        <>
          <h1 className='text-5xl font-bold'>Cart Summary</h1>
          <div className="grid grid-cols-3 gap-4 mt-5">
            <div className="col-span-2 border rounded p-5 shadow">
              <table className='table-auto w-full'>
                <thead>
                  <tr>
                    <th className='font-semibold'>#</th>
                    <th  className='font-semibold'>Name</th>
                    <th  className='font-semibold'>Image</th>
                    <th  className='font-semibold'>Quantity</th>
                    <th  className='font-semibold'>Price</th>
                    <th  className='font-semibold'>....</th>
                  </tr>
                </thead>

                <tbody>
                { 
                userCart?.map((product,index)=>( 
                    <tr key={index}>
                    <td>{index+1}</td>
                    <td>{product?.title}</td>
                    <td><img src={product?.thumbnail} alt="" /></td>
                    <td>
                      <div className='d-flex'>
                        <button onClick={()=>handleDecrement(product)}>-</button>
                        <input value={product?.quantity} type="text" className='border p-1 rounded m-2' />
                        <button onClick={()=>dispatch(incrementQuantity(product?.id))}>+</button>
                      </div>
                    </td>
                    <td>${product?.totalPrice}</td>
                    <td><button onClick={()=>dispatch(removeCartItem(product?.id))}><i class="fa-solid fa-trash"></i></button></td>
                  </tr>
                ))
              }
                </tbody>
                

              </table>
              <div className='float-right mt-5'>
                <button onClick={()=>dispatch(emptyCart())} className='bg-red-700 rounded p-2'>Empty Cart</button>
                <Link to={'/'} className='bg-blue-700 rounded p-2 ms-3' >Shope more</Link>
              </div>

            </div>
            <div className='col-span-1'>
              <div className='border rounded shadow p-5' >
                <h2 className='text-2xl font-bold my-4'>Total amount: <span className='text-red-400'>${cartTotal}</span> </h2>
                <button onClick={checkout} className='bg-green-700 rounded p-2'>checkout</button>
              </div>
            </div>

          </div> 

        </>
        :
         <div className='flex justify-center items-center h-screen'>
          <img className='w-100 h-1/2' src="https://www.gospeedy.co.in/images/empty.gif" alt="" />
          <h1 className='text-3xl text-red-600'>Cart empty</h1>
        </div>
         }
      </div>
    </>
  )
}

export default Cart