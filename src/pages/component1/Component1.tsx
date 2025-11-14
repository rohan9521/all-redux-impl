import { useDispatch, useSelector } from "react-redux";
import type { Product } from "../../redux/reducers/ProductReducer";
import { use, useState } from "react";

export const Component1 = () => {
    const products = useSelector((state: any) => state.products.products);  
    const dispatch = useDispatch();
    const [productQty,setProductQty] = useState(0)

    const [productName,setProductName] = useState('')

  return <>
    <div>Component1</div>
    <input type="text" placeholder="Product Name" value={productName} id="prodName" onChange={(e)=>setProductName(e.target.value)}/>
    <input type="number" placeholder="Product qty" value={productQty} id="prodQty" onChange={(e)=>setProductQty(parseInt(e.target.value))}/>
   <button onClick={()=> dispatch({type:'ADD_PRODUCT',payload:{id:products.length+1,name:productName,qty:productQty}})}>Add Product</button>
    <div>
      <ul>
        {products.map((item: Product) => (
          <li key={item.id}>
            Name = {item.name} - Quantity = {item.qty}
            <button onClick={()=> dispatch({type:'UPDATE_PRODUCT_QTY',payload:{...item,qty:item.qty+1}})}>Inc quantity</button>
            <button onClick={()=> dispatch({type:'UPDATE_PRODUCT_QTY',payload:{...item,qty:item.qty-1}})}>Dec quantity</button>
          </li>
        ))}
      </ul>
    </div>  

  </>
};