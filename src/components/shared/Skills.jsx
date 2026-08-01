import React from 'react'
import { HoverEffect } from '../ui/card-hover-effect';
import Title from './Title';
import { FaReact, FaPython, FaNodeJs, FaGitAlt, FaLinux } from 'react-icons/fa';
import { SiTailwindcss, SiMongodb, SiExpress, SiPandas, SiNumpy, SiScikitlearn, SiTensorflow, SiMysql, SiFlask } from "react-icons/si";
import { RiJavascriptFill } from "react-icons/ri";
import { BiLogoTypescript } from "react-icons/bi";


const Skills = () => {
    return (
        <div className='max-w-5xl mx-auto px-4 lg:pt-20'>
            <div className='flex justify-center'>
                <Title>SKILLS</Title>
            </div>

            <HoverEffect items={skills} />
        </div>
    )
}

export const skills = [
    {
        title: "Python",
        icon: <FaPython size='50px'/>,
    },
    {
        title: "Javascript",
        icon:<RiJavascriptFill size='50px' />,
    },
    {
        title: "TypeScript",
        icon: <BiLogoTypescript size='50px' /> ,
    },
    {
        title: "React",
        icon: <FaReact size='50px'/>,
    },
    {
        title: "Node.js",
        icon: <FaNodeJs size='50px' /> ,
    },
    {
        title: "Express.js",
        icon: <SiExpress size='50px' />,
    },
    {
        title: "MongoDb",
        icon: <SiMongodb size='50px' /> ,
    },
    {
        title: "MySQL",
        icon: <SiMysql size='50px' /> ,
    },
    {
        title: "Pandas",
        icon: <SiPandas size='50px' /> ,
    },
    {
        title: "NumPy",
        icon: <SiNumpy size='50px' /> ,
    },
    {
        title: "Scikit-learn",
        icon: <SiScikitlearn size='50px' /> ,
    },
    {
        title: "TensorFlow",
        icon: <SiTensorflow size='50px' /> ,
    },
    {
        title: "Flask",
        icon: <SiFlask size='50px' /> ,
    },
    {
        title: "Tailwind",
        icon: <SiTailwindcss size='50px' />,
    },
    {
        title: "Git",
        icon: <FaGitAlt size='50px' />,
    },
    {
        title: "Linux",
        icon: <FaLinux size='50px' />,
    },
];

export default Skills
