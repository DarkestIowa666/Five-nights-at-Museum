import { useState } from 'react'
import './MarcoComponent.css'
import CameraComponent from './CameraComponent';
import WindowComponent from './WindowComponent';
function MarcoComponent() {
const [xmov, setXmov] = useState('50%');
  return (
    <>
       <div id="marco"  style={
    { 
        backgroundPositionX: xmov
    }
        }>
        <CameraComponent className="izquierda" onSetXMov={setXmov} operacion={'restar'} cantidad = {3}></CameraComponent>
        <CameraComponent className="izquierda" onSetXMov={setXmov} operacion={'restar'} cantidad = {2}></CameraComponent>
        <CameraComponent className="izquierda" onSetXMov={setXmov} operacion={'restar'} cantidad = {1}></CameraComponent>

        <CameraComponent className="derecha" onSetXMov={setXmov} operacion={'sumar'} cantidad = {3}></CameraComponent>   
        <CameraComponent className="derecha" onSetXMov={setXmov} operacion={'sumar'} cantidad = {2}></CameraComponent>
        <CameraComponent className="derecha" onSetXMov={setXmov} operacion={'sumar'} cantidad = {1}></CameraComponent>
        
        <WindowComponent id="ventana"></WindowComponent>
        </div> 
    </>
  )
}
        // <CameraComponent onSetXMov={setXmov} operacion={restar}></CameraComponent>
        // <CameraComponent onSetXMov={setXmov} operacion={sumar}></CameraComponent>
export default MarcoComponent