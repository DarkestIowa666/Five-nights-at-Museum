import { useState, useRef } from 'react'
import './CameraComponent.css'

function CameraComponent({className, onSetXMov, operacion, cantidad}) {
    const intervalRef = useRef(null);
    function intervalFunction(){
        onSetXMov(prevValue => {
            prevValue = prevValue.slice(0,-1)
            let prevValueNumber = parseFloat(prevValue)
            if(operacion == 'restar'){
                prevValueNumber -= cantidad;
                if(prevValueNumber<0){
                    prevValueNumber = 0;
                }
            }
            if(operacion == 'sumar'){
                prevValueNumber += cantidad;
                if(prevValueNumber>100){
                    prevValueNumber = 100;
                }
            }
            let newValue = prevValueNumber+"%"
            return newValue;
        });
    }
    function handleMouseEnter(){
        clearInterval(intervalRef.current);
        intervalRef.current = setInterval(intervalFunction, 50)
    }
    function handleMouseLeave(){
        clearInterval(intervalRef.current);
    }
  return (
    <>
       <button className={className} onMouseEnter={()=> handleMouseEnter()} onMouseLeave={handleMouseLeave}>
    
        </button>
    </>
  )
}

export default CameraComponent