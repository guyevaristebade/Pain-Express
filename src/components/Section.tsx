import React, { type ReactNode } from 'react'

type SectionProps = {
    children : ReactNode
}
const Section = ({children} : SectionProps) => {
    return (
        <section className='max-w-3xl m-auto'>
            {children}
        </section>
    )
}

export default Section