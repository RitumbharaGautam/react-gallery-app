import React from 'react'

const Card = (props) => {
  return (
    <div>
      <a href={props.elem.url} target='_blank'>
                          <div className='h-40 w-44 bg-white rounded-xl overflow-hidden'>
                    <img src={props.elem.download_url} alt="" className='h-full w-full object-cover'/>
                    </div>
                    <h2 className='text-lg font-bold'>
                          {props.elem.author}
                    </h2>
                    </a>
    </div>
  )
}

export default Card
