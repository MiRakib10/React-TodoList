
import React from "react";

const date=new Date().toLocaleDateString();
const time=new Date().toLocaleTimeString();
const today = new Date();
const todayDay = today.toLocaleDateString('en-US', { weekday: 'long' });



function Card(props){
    console.log(props)
   const {text, des}=props;
    return <div id='card'>
  <h3 className='cardtitle'>{text}</h3>
  <p className='carddescriptiion'>{des}</p>
  <p className='datetime'>{date +"        " +todayDay+"           " +time}</p>


</div>
}

export default Card;