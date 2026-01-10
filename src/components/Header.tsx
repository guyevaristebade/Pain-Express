import React from 'react'

const Header = () => {
    return (
        <header className='text-center p-8 mb-4'>
            <h1 className='space-x-4 text-4xl md:text-5xl font-bold text-amber-900 mb-4'>
                <span>🥖</span>
                <span>Pain Express</span>
            </h1>
            <p className='text-xl text-amber-700 text-center'>Votre boulangerie de quartier, livrée chez vous</p>
        </header>
    )
}

export default Header