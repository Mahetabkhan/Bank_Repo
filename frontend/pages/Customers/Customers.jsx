import React from 'react'
import './Customers.css'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import Card from '../../Components/Card/Card'
const Customers = () => {
  const[userdata,setuserData]=useState("")
  const[showModal,setShowModal]=useState(false)
  const[currentUser,setCurrentUser]=useState(null)
  const [filterdata, setFilterData] = useState("All");

  const getData=async()=>{
   try {

     const response=await axios.get(`${import.meta.env.VITE_API_URL}/bank/getAccountHolders`,{
      withCredentials: true,
      headers: {
        "Content-Type": "application/json"
      }
    })


    if(response.status===200){
        console.log("response in customers",response)
        setuserData(response.data.message)
      }
      else{
        console.log("error fetching data",response)
      }
   } catch (error) {
    console.log("error fetching data",error)
   }
  }

  useEffect(()=>{
    getData()
  },[])


const filteringData=filterdata==="All"?userdata:userdata.filter((user)=>{
  console.log("filtering data",user)
return user.payment_method===filterdata;
})


  // delete button start

const handleDelete=async(bank_id)=>{
  console.log("Delete button clicked");
try {
  const response=await axios.delete(`${import.meta.env.VITE_API_URL}/bank/deleteAccountHolder/${bank_id}`,{
  withCredentials: true,
  headers: {
    "Content-Type": "application/json"
  }
})
console.log("delete response:", response)
  if(response.status===200){
    console.log("User deleted successfully");
    alert(response.data.message)
    getData();
  } else {
    console.log("Error deleting user", response);
  }
} catch (error) {
  console.log("Error deleting user:", error);
  
}
}
// delete button end

// edit button start
const handleEdit = async(user) => {
  console.log("Edit button clicked", user.bank_id);
  setShowModal(true);
  setCurrentUser(user);
  
  
 
};
// edit button end

  return (
   
    <>
 
        <div className='searching'>
            <h4 className='text-center'>filter Data by payment method</h4>
        <select name="" id="" value={filterdata} onChange={(e) => setFilterData(e.target.value)}>
          <option value="All">All</option>
          <option value="Cash">Cash</option>
          <option value="Card">Card</option>
          <option value="UPI">Upi</option>
          <option value="Wallet">Wallet</option>
          <option value="Cheque">Cheque</option>
        </select>
        </div>

      <div className='customers'>
        {filteringData && filteringData.map((user, index) => {
          return <Card key={index} IFSC_code={user.IFSC_code} account_holder_name={user.account_holder_name} account_number={user.account_number} bank_id={user.bank_id} bank_name={user.bank_name} branch_name={user.branch_name} payment_method={user.payment_method} transaction_amount={user.transaction_amount} transaction_date={user.transaction_date} transaction_type={user.transaction_type} handleDelete={() => handleDelete(user.bank_id)} handleEdit={() => handleEdit(user)} showModal={showModal} setShowModal={()=>setShowModal()} currentUser={currentUser} getData={()=>getData()} /> 
        }
          
        )}

    </div>
     
    </>
   
  )
}

export default Customers
