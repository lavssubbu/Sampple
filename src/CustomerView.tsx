import type {RootState} from "./store"
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteCustomer } from "./slices/customerSlice";


export default function CustomerView() {
    const customers = useSelector((state:RootState) => state.customers);
    const dispatch = useDispatch();

   function deletehandler(index:number){
      dispatch(deleteCustomer(index))
   }
   return <div>
                <h3>Customer List</h3>
                <ul style={{listStyle:'none'}}>
                    {
                        customers.map((customer,index) =><li>{customer.custname} <button onClick={()=>deletehandler(index)}>Delete</button></li> )
                    }
                </ul>
        </div>
}