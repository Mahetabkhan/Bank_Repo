import React, { useState } from 'react'
import './Purchase.css'
import axios from 'axios'
import { useForm } from 'react-hook-form'
const Purchase = () => {
  const [message, setMessage] = useState("")
  const { register, handleSubmit, reset, formState: { errors } } = useForm(" ")
  const onSubmit = async (data) => {
    console.log(data)

    try {

      const response = await axios.post(`${import.meta.env.VITE_API_URL}/bank/accountHolder`, 
        data
      ,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json"
          }
        }
      
    )
    
  console.log("purchase response", response)
 if(response.status===201){
 alert(response.data.message)
  }else{
  }
  console.log("error in purchase")
  reset()
} catch (error) {
  console.error("Error in purchase:", error)
  


    alert("Error in purchase, please try again later")
  }
  
}
return (
  <>
    <div className="purchase container">
      <h1 className="text-center">Purchase Page</h1>
      <div className="purchase-form-container">
        <div className="purchase-form mx-auto">
          <form onSubmit={handleSubmit(onSubmit)}>

            <div className="mb-3">
              <label for="bankname" className="form-label">Bank Name</label>
              <input className="form-control" id="bankname" {...register("bank_name", { required: "Bank Name is required" })} />
              {errors.bank_name && <span className="text-danger">{errors.bank_name.message}</span>}
            </div>
            <div className="mb-3">
              <label for="accountHolderName" className="form-label">Account Holder Name</label>
              <input className="form-control" id="accountHolderName" {...register("account_holder_name", { required: "Account Holder Name is required" })} />
              {errors.account_holder_name && <span className="text-danger">{errors.account_holder_name.message}</span>}
            </div>
            <div className="mb-3">
              <label for="accountNumber" className="form-label">Account Number</label>
              <input className="form-control" id="accountNumber" {...register("account_number", { required: "Account Number is required" })} />
              {errors.account_number && <span className="text-danger">{errors.account_number.message}</span>}
            </div>
            <div className="mb-3">
              <label for="ifscCode" className="form-label">IFSC Code</label>
              <input className="form-control" id="ifscCode" {...register("IFSC_code", { required: "IFSC Code is required" })} />
              {errors.IFSC_code && <span className="text-danger">{errors.IFSC_code.message}</span>}
            </div>
            <div className="mb-3">
              <label for="branchName" className="form-label">Branch Name</label>
              <input className="form-control" id="branchName" {...register("branch_name", { required: "Branch Name is required" })} />
              {errors.branch_name && <span className="text-danger">{errors.branch_name.message}</span>}
            </div>
            <div className="mb-3">
              <label for="paymentMethod" className="form-label">Payment Method</label>

              <select className="form-control" id="paymentMethod" {...register("payment_method", { required: "Payment Method is required" })}>
                <option value="">-------------------------------Select Payment Method----------------------------&darr;</option>
                <option value="Cash">Cash</option>
                <option value="Card"> Card</option>
                <option value="Upi">Upi</option>
                <option value="Wallet">Wallet</option>
                <option value="Cheque">Cheque</option>

              </select>
              {errors.payment_method && <span className="text-danger">{errors.payment_method.message}</span>}
            </div>
            <div className="mb-3">
              <label for="transactionType" className="form-label">Transaction Type</label>

              <select className="form-control" id="transactionType" {...register("transaction_type", { required: "Transaction Type is required" })}>
                <option value="">-------------------------------Select Transaction Type----------------------------&darr;</option>
                <option value="Credit">Credit</option>
                <option value="Debit">Debit</option>
              </select>
              {errors.transaction_type && <span className="text-danger">{errors.transaction_type.message}</span>}
            </div>
            <div className="mb-3">
              <label for="transactionAmount" className="form-label">Transaction Amount</label>
              <input className="form-control" id="transactionAmount" {...register("transaction_amount", { required: "Transaction Amount is required" })} />
            </div>

            {errors.transaction_amount && <span className="text-danger">{errors.transaction_amount.message}</span>}
            <button type="submit" className="btn btn-success">Submit</button>
          </form>
        </div>
      </div>

    </div>
  </>

)
}

export default Purchase

