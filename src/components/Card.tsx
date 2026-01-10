import React, { type ReactNode } from 'react'

export type ContentCardProps = {
    icon : ReactNode;
    secondary_title : string;
    description : string;
}

export type CardProps = {
    primary_title : string; 
    bg_color : string;
    contents : ContentCardProps[]
}


const Card = ({primary_title, contents, bg_color} : CardProps) => {
    return (
        <div className="rounded-2xl shadow-2xl p-8 bg-white">
            <h2 className="text-2xl text-amber-900 font-bold mb-6">{primary_title}</h2> 
            <div className="flex flex-col gap-4">
                {contents.map((content, index) => (
                    <div key={index} className="inline-flex gap-4 mb-2">
                        <div className={`p-2 flex items-center rounded-lg ${bg_color}`}>
                        {content.icon}
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-800">{content.secondary_title}</h3>
                            <p className="text-gray-400 text-sm">{content.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Card