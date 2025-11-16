
import { useAppDispatch, useAppSelector } from "../../redux-toolkit/hooks/rtkHooks";
import { addProduct, updateProductQty } from "../../redux-toolkit/slices/productSlice";
import type { Product } from "../../redux/reducers/ProductReducer";
import {  useState } from "react";

export const Component1 = () => {
  //classic redux way
    // const products = useSelector((state: any) => state.products.products);  
    // const dispatch = useDispatch();

    //redux toolkit way
    const products = useAppSelector((state) => state.products.products);
    const dispatch = useAppDispatch();
    const [productQty,setProductQty] = useState(0)

    const [productName,setProductName] = useState('')

  return <>
    <div>Component1</div>
    <input type="text" placeholder="Product Name" value={productName} id="prodName" onChange={(e)=>setProductName(e.target.value)}/>

    <input type="number" placeholder="Product qty" value={productQty} id="prodQty" onChange={(e)=>setProductQty(parseInt(e.target.value))}/>

   <button onClick={()=> dispatch(addProduct({id:products.length+1,name:productName,qty:productQty}))}>Add Product</button>

    <div>
      <ul>
        {products.map((item: Product) => (
          <li key={item.id}>
            Name = {item.name} - Quantity = {item.qty}
            <button onClick={()=> dispatch(updateProductQty({...item,qty:item.qty+1}))}>Inc quantity</button>
            <button onClick={()=> dispatch(updateProductQty({...item,qty:item.qty-1}))}>Dec quantity</button>
          </li>
        ))}
      </ul>
    </div>  

  </>
};