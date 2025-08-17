import React, { useEffect } from 'react'
import './Card.css'
import { useForm } from 'react-hook-form'
import axios from 'axios';
const Card = ({ IFSC_code, account_holder_name, account_number, bank_id, bank_name, branch_name, payment_method, transaction_amount, transaction_date, transaction_type, handleDelete, handleEdit, showModal,setShowModal,currentUser,getData }) => {

    const { register, handleSubmit, formState: { errors }, reset } = useForm();

    useEffect(() => {
  if (currentUser) {
    reset(currentUser);
  }
}, [currentUser]);

    
        const onSubmit = async(data) => {
      console.log("Form submitted:", data);
      // Implement your submit logic here
      try {
    const response= await axios.put(`${import.meta.env.VITE_API_URL}/bank/updateAccountHolder/${currentUser.bank_id}`, data, {
    withCredentials: true,
    headers: {
      "Content-Type": "application/json"
    }
  });
  if(response.status===200){    
    alert(response.data.message)
  }
  else{
    alert("Error updating user")
  }

  setShowModal(false)
  getData();


  } catch (error) {
    console.log("Error updating user:", error);
  }
    };
   

  return (
    <>
    <div className="card" >
  <div className="card-header bg-primary text-white">
    {account_holder_name}
  </div>
  <ul className="list-group list-group-flush">
    {/* <li className="list-group-item">Bank_Id: <span>{bank_id}</span></li> */}
    <li className="list-group-item">Bank_Name: <span>{bank_name}</span></li>
    <li className="list-group-item">Account_Holder_Name: <span>{account_holder_name}</span></li>
    <li className="list-group-item">Account_Number: <span>{account_number}</span></li>
    <li className="list-group-item">IFSC_code: <span>{IFSC_code}</span></li>
    <li className="list-group-item">Branch_Name: <span>{branch_name}</span></li>
    <li className="list-group-item">Payment_Methods: <span>{payment_method}</span></li>
    <li className="list-group-item">Transaction_Type: <span>{transaction_type}</span></li>
    <li className="list-group-item">Transaction_Amount: <span>{transaction_amount}</span></li>
    <li className="list-group-item">Transaction_Date: <span>{transaction_date}</span></li>
  </ul>
  <div class="btn-group" role="group" aria-label="Basic mixed styles example">
  <button onClick={handleDelete} type="button" class="btn btn-danger">Delete</button>
  {/* <button type="button" class="btn btn-warning">Middle</button> */}
  <button onClick={handleEdit} type="button" class="btn btn-success">Edit</button>
</div>
<div className="modal" style={{ display: showModal ? 'block' : 'none' }}>
{showModal && (
    <div>
        <h2 className='text-center'>Edit User</h2>
        <form onSubmit={handleSubmit(onSubmit)}>

            <div className="mb-3">
              <label for="bankname" className="form-label">Bank Name</label>
              <input className="form-control" value={currentUser.bank_name} id="bankname" {...register("bank_name", { required: "Bank Name is required" })} />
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
        <button className="btn btn-danger" onClick={() => setShowModal(false)}>Cancel</button>
    </div>
)}
</div>
</div>
    </>
    
  )
}

export default Card
