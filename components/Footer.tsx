import React from 'react';
import Image from "next/image";
import {assets} from "@/assets/assets";
import {useTheme} from "@/app/context/ThemeContext";

const Footer = () => {

    const {isDarkMode} = useTheme();
    const year = new Date().getFullYear();

    return (
        <footer className={"mt-20"}>
            <div className={"text-center"}>
                <Image src={isDarkMode ? assets.logo : assets.logo} alt={"Logo"} className={"w-36 mx-auto mb-2"}/>

                <div className={"w-max flex items-center gap-2 mx-auto"}>
                    <Image src={isDarkMode? assets.mail_icon_dark : assets.mail_icon} alt={"Mail icon"} className={"w-6"} />
                    euricodande12@gmail.com
                </div>
            </div>

            <div className={"text-center sm:flex items-center justify-between border-t border-gray-400 mx-[10%] m-12 py-6"}>
                <p>&copy; {year} Eurico Dande. All rights reserved.</p>
                <ul className={"flex items-center gap-10 justify-center mt-4 sm:mt-0"}>
                    <li><a target={"_blank"} href={"https://github.com/euricodande"}>GitHub</a></li>
                    <li><a target={"_blank"} href={"https://www.linkedin.com/in/eurico-dande-22237223b/"}>LinkedIn</a></li>
                    <li><a target={"_blank"} href={"https://www.instagram.com/iamedande12/"}>Instagram</a></li>
                </ul>
            </div>
        </footer>
    );
};

export default Footer;