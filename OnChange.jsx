//onChange = event handler used primarily with form elements
//           ex : <input>.<textarea>,<select>,<radio>
//           Triggers every function every time the value of input changes

import {useState} from "react";

function OnChange(){

    const [name,setName] = useState("Enter Name");
    const [quantity,setQuantity] = useState(1);
    const [comment,setComment] = useState();
    const [payment,setPayment] = useState("");
    const [shipping,setShipping] = useState();

    const handleNameChange = (event) =>{
        setName(event.target.value);
    }

    const handleSetQuantity = (event) => {
        setQuantity(event.target.value);
    }

    const handleSetComment = (event) => {
        setComment(event.target.value);
    }

    const handlePaymentChange = (event) => {
        setPayment(event.target.value);
    }

    const handleSetShipping = (event) =>{
        setShipping(event.target.value);
    }
    return(
        <div>
            <input value={name} onChange={handleNameChange}/>
            <p>Name : {name}</p>
            <input value={quantity} onChange={handleSetQuantity} type="number"/>
            <p>Quantity : {quantity}</p>
            <textarea value={comment} onChange={handleSetComment} placeholder="Enter instruction"/>
            <p>Comment : {comment}</p>
            <select value={payment} onChange={handlePaymentChange} >
                <option value="">Select an Option</option>
                <option value="Visa">Visa</option>
                <option value="MasterCard">MasterCard</option>
                <option value="GiftCard">GiftCard</option>
                <option value="UPI">UPI</option>
                <option value="Debit/Credit card">Debit/Credit card</option>
            </select>
            <p>Payment : {payment}</p>
            <label>
                <input type="radio" value="Delivery" checked={shipping === "Delivery"} onChange={handleSetShipping}/>Delivery
            </label><br/>
            <label>
                <input type="radio" value="PickUp" checked={shipping === "PickUp"} onChange={handleSetShipping}/>PickUp
            </label>
            <p>Shipping : {shipping}</p>
        </div>
    );
    //"checked" is used to hold the value selected and for state changes
    // without "checked" all are selected even we select other option/radio button after selecting one option
    //When the user clicks a radio button, the state changes, and React updates which one is selected.
}

export default OnChange;