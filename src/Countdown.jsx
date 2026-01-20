import {useState, useEffect} from 'react';
import { useCountdown } from './useCountdown.js';


const Countdown = ({targetDate}) => {
    const [days, hours, minutes, seconds] = useCountdown(targetDate);
    console.log(days)

    const expired = days + hours + minutes + seconds <= 0;

     return (
        <div style= {{backgroundColor: "rgba(30, 33, 29, 0.5)",
                      color: "white",
                      padding: "20px",
                      borderRadius: "10px",
        }}>
            <h2> {expired ? `Let's go Christman is here!` : `${days} days left until Christmas!`} </h2>

        </div>
      )
};





export default Countdown;