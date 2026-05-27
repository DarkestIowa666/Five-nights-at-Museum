import { useState, useRef } from 'react'
import './WindowComponent.css'

function WindowComponent({id}) {
    const intervalRef = useRef(null);
    function handleMouseEnter(){
        
    }
    function handleMouseLeave(){
        
    }
  return (
    <>
       <button id={id}>
        </button>
    </>
  )
}

export default WindowComponent