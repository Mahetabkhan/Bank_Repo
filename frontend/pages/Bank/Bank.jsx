import React, { useState } from 'react'
import './Bank.css'
import jsPDF from 'jspdf'
import autoTable from "jspdf-autotable";

import axios from 'axios'
const Bank = () => {
  const[accoutNumber,setAccountNumber]=useState("")
  const[transactionsdata,setTransactionsData]=useState([])
  const handleClick=async ()=>{
   try {
    const response = await axios.get(`${import.meta.env.VITE_API_URL}/bank/getAllTransaction/${accoutNumber}`,{
      withCredentials: true,
      headers: {
        "Content-Type": "application/json"
      }
    } )

    console.log(response)
    if (response.status === 200) {
      const data = response.data.data;
      // alert(response.data.message)
      setTransactionsData(data);
      console.log("Transactions fetched successfully:", data);
      
    } else {
      console.error("Failed to fetch transactions:", response.statusText);
    }
   
   } catch (error) {
    console.log("error in fetching transactions",error)
    
   }
  }

  // download pdf
  const handleDownloadPDF = () => {
    const doc=new jsPDF();
    doc.text("Transactions Report", 20, 10);
    const tableColumn=["Account Number","Amount","Date","Transaction Type"];
    const tableRows = [];
    transactionsdata.forEach(transaction => {
      const transactionData = [
        transaction.account_number,
        transaction.transaction_amount,
        new Date(transaction.transaction_date).toLocaleDateString(),
        transaction.transaction_type
      ];
    return tableRows.push(transactionData);
    });
    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 20,
      theme: 'grid',
    });
    doc.save(`transactions_${accoutNumber}.pdf`);
  }
  
  return (
    <>
      <div>
        <h1 className='text-center'>Download Your Transactions By Account Number</h1>
      </div>
      <div className="text-center d-flex gap-3 justify-content-center">
       <div className='input-control'>
         <input value={accoutNumber} onChange={(e)=>setAccountNumber(e.target.value)} className='form-control account-input' type="text" placeholder="Enter Account Number" />
       </div>
       <div>
         <button onClick={handleClick} className='btn btn-primary mybtn'>Preview</button>
       </div>
      </div>

      <div className="transaction_download">
        <h2 className='text-center'>Transactions</h2>
        <div className="table-responsive">
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>Account Number</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Transaction Type</th>
              </tr>
            </thead>
            <tbody>
              {transactionsdata.map((transaction, index) => (
                <tr key={index}>
                  
                  <td>{transaction.account_number}</td>
                  <td>{transaction.transaction_amount}</td>
                  <td>{new Date(transaction.transaction_date).toLocaleDateString()}</td>
                  <td>{transaction.transaction_type}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {transactionsdata.length > 0 && (
  <div className="text-center my-3">
    <button onClick={handleDownloadPDF} className="btn btn-success">
      Download PDF
    </button>
  </div>
)}

    </>
    
  )
}

export default Bank
