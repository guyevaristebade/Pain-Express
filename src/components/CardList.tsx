import React from 'react'
import Card, { type CardProps } from './Card';


export type CardListProps = {
    cardInfos : CardProps[]
}

const CardList = ({cardInfos}  :CardListProps ) => {
    return (
        <div className="flex flex-col gap-10 ">
            {
                cardInfos.map((info, index) => (
                    <Card 
                        key={index}
                        primary_title={info.primary_title}
                        contents={info.contents}
                        bg_color={info.bg_color}
                    />
                ))
            }
        </div>
    )
}

export default CardList