import React, { type ReactNode } from 'react'

type ContentCardType = {
    icon : ReactNode;
    title : string;
    description : string;
}

type CardType = {
    icon : string;
    title : string; 
    content : ContentCardType
}


const Card = ({icon, title, content} : CardType) => {
    return (
        <div className='bg-amber-200 rounded-sm shadow-md p-4'>
            <h2 className='text-3xl text-amber-900 space-x-2 mb-2'>
                <span>{icon}</span>
                {title}
            </h2>

            <div className='flex gap-4'>
                <div className='bg-amber-100 p-2 text-amber-700 rounded'>{icon}</div>
                <div className='flex flex-col gap-1'>
                    <span className='font-bold text-gray-800'>{content.title}</span>
                    <span className='text-gray-600'>{content.description}</span>
                </div>
            </div>
        </div>
    )
}

export default Card