import React, {useState } from 'react'
import axios from 'axios'
import {useEffect} from 'react';
import Card from './Card';
const Mainsection = () => {
    const [userData, setUserData] = useState([]);
     const [index, setIndex] = useState(1);

    const getData = async ()=>{
        const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=30`);
        setUserData(response.data);
    }

    useEffect(function(){
        getData();
    }, [index])

   
    let printUserData = <h3 className='text-xs text-gray-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold'>Loading...</h3>
        if(userData.length>0){
            printUserData=userData.map(function(elem, idx){
                return( 
                    <div key={idx}>
                     <Card elem={elem}/>
                    </div>
                 );
            })
        }
  return (
    <div className='bg-black overflow-auto text-white h-screen'>
      <div className='flex flex-wrap gap-5 p-5'>
        {printUserData}
    </div>
    <div className='flex justify-center items-center py-10 gap-4'>
        <button onClick={()=>{
            if(index>1){
                setIndex(index-1);
                setUserData([]);
            }
        }} style={{opacity: index==1?0.5:1} } 
        className='bg-yellow-300 text-black rounded px-2 py-2 font-semibold cursor-pointer text-sm active:scale-95'>&lt; Prev</button>
       <h4>Page {index}</h4>
        <button onClick={()=>{
            setIndex(index+1)
            setUserData([]);
        }} className='bg-yellow-300 text-black rounded px-2 py-2 font-semibold cursor-pointer text-sm active:scale-95'>Next &gt;</button>
    </div>
    </div>
    
  )
}

export default Mainsection
