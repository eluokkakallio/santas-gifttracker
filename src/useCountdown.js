import { useEffect, useState } from "react";

const useCountdown = (targetDate ) => {
    const countDownDate = new Date(targetDate).getTime();

    const [countDown, setCountDown] = useState(countDownDate - new Date().getTime() );
    useEffect(() => {
        const interval = setInterval(() => {
            setCountDown(countDownDate - new Date().getTime());
        }, 1000);

        return () => clearInterval(interval);
    }, [countDownDate]);
    console.log('countDownDate:', countDownDate, 'now:', new Date().getTime(), 'countDown:', countDown);

    return getReturnValues(countDown);
};

    const getReturnValues = (countDown) => {
        const days = Math.floor(countDown / (1000 * 60 * 60 * 24) || 0);
        const hours = Math.floor((countDown % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60) || 0);
        const minutes = Math.floor((countDown % (1000 * 60 * 60)) / (1000 * 60) || 0);
        const seconds = Math.floor((countDown % (1000 * 60)) / 1000 || 0);

        return [days, hours, minutes, seconds];
    };

    export {useCountdown};

