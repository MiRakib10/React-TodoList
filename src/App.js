import React from 'react';
import Card from './Components/Card'
import Data from './data.json'

let items=[];
items=Data.map((item)=> <Card text={item.text} des={item.des} />)

function App(){
    return <div>
<h1 className='headingstyle'>Todo App</h1>
{items}
  </div>
    
    
}
export default App; 