import React from 'react';
import Image from "next/image";
import {assets} from "@/assets/assets";
import {motion} from "motion/react"

const Header = () => {
    return (
        <section
            className={"w-11/12 max-w-3xl text-center mx-auto h-screen flex flex-col items-center justify-center gap-4"}
        >
            <motion.div
                initial={{scale: 0}}
                whileInView={{scale: 1}}
                transition={{duration: 0.8, type: "spring", stiffness: 100}}>
                <Image src={assets.profile_img} alt={"Profile image"} className={"rounded-full w-32"}/>
            </motion.div>
            <motion.h3
                initial={{y: -20, opacity: 0}}
                whileInView={{y: 0, opacity: 1}}
                transition={{duration: 0.6, delay: 0.3}}
                className={"flex items-end gap-2 text-xl md:text-2xl mb-3 font-inter"}>
                Hi! I'm Eurico Dande
                <Image src={assets.hand_icon} alt={"Hand icon"} className={"w-6"}/>
            </motion.h3>
            <motion.h1
                initial={{y: -30, opacity: 0}}
                whileInView={{y: 0, opacity: 1}}
                transition={{duration: 0.8, delay: 0.5}}
                className={"text-3xl sm:text-6xl lg:text-[66px] font-inter"}>
                Software developer based in Namibia.
            </motion.h1>
            <motion.p
                initial={{opacity: 0}}
                whileInView={{opacity: 1}}
                transition={{duration: 0.6, delay: 0.7}}
                className={"max-w-2xl mx-auto font-inter"}>
                I am an Angolan software developer with few years of experience in Software development and problem solving.
            </motion.p>
            <div className={"flex flex-col sm:flex-row items-center gap-4 mt-4"}>
                <motion.a href={"#contact"}
                   className={"px-10 py-3 border border-gray-500 rounded-full bg-black text-white flex " +
                       "items-center gap-2 dark:bg-transparent dark:hover:bg-dark-hover"}
                   initial={{y: 30, opacity: 0}}
                   whileInView={{y: 0, opacity: 1}}
                   transition={{duration: 0.6, delay: 1}}
                >
                    Contact me
                    <Image src={assets.right_arrow_white} alt={"Right arrow icon"} className={"w-4"}/>
                </motion.a>
                <motion.a href={"/Eurico_Dande_CV.pdf"}
                   download={true}
                   initial={{y: 30, opacity: 0}}
                   whileInView={{y: 0, opacity: 1}}
                   transition={{duration: 0.6, delay: 1.2}}
                   className={"px-10 py-3 border border-gray-500 rounded-full flex items-center gap-2 bg-white " +
                       "dark:text-black hover:bg-purple-300 dark:hover:border-dark-hover"}
                >
                    My resume
                    <Image src={assets.download_icon} alt={"Download icon"} className={"w-4"}/>
                </motion.a>
            </div>
        </section>
    );
};

export default Header;