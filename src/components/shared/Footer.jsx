import React from 'react'
import Portfolio2 from '../../assets/Portfolio.png'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'

const Footer = () => {
    const Links = [
        {
            link: "https://github.com/devdoxxxed",
            label: "GitHub",
            icon: <FaGithub size='25px' />
        },
        {
            link: "https://www.linkedin.com/in/devaansh-pareek",
            label: "LinkedIn",
            icon: <FaLinkedin size='25px' />
        },
    ]
    return (
        <div>
            <img src={Portfolio2} alt="Portfolio" className='px-5' />
            <div className='border-t border-gray-700 py-10 space-y-3 flex justify-between px-5'>
                <div className='flex items-center gap-2 justify-center'>
                    <div className='h-8 w-8 flex items-center justify-center rounded-full bg-[#1AD46F] text-black font-bold text-sm'>DP</div>
                    <h1 className='text-2xl font-bold capitalize underline underline-offset-4 decoration-[#1AD46F]'>Devaansh Pareek</h1>
                </div>
                <div className='flex items-center justify-center space-x-2'>
                    {
                        Links.map((link) => (
                            <a href={link.link} target="_blank" rel="noopener noreferrer" key={link.label}>
                                {link.icon}
                            </a>
                        ))
                    }
                </div>
            </div>
        </div>

    )
}

export default Footer
