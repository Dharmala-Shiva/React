import { useState,useEffect } from "react";

function DigtalClock(){

    const[time,setTime] =useState(new Date());

    useEffect(() => {
        const intervalId = setInterval(() => { 
            //setInterval() repeatedly runs a function at fixed time intervals (in milliseconds)
            setTime(new Date());
        },1000); //update time for every 1000ms = 1s

        return() => {
            clearInterval(intervalId); 
        }
    },[])

    function formatTime(){
        let hours = time.getHours();
        const minutes = time.getMinutes();
        const seconds = time.getSeconds();
        const meridiem = hours >= 12 ? "PM" : "AM"

        hours  = hours%12 || 12 //if we want to display time in 12 format 

        return `${padZero(hours)}:${padZero(minutes)}:${padZero(seconds)} ${meridiem}`
    }

    function padZero(number){ //to pad single digit with 0 ex : 9 --> 09
        return (number < 10 ? "0" : "")+number;
    }

    return(<div className="clock-container">
        <div className="clock">
            <span>{formatTime()}</span>
        </div>
    </div>)
}

export default DigtalClock;