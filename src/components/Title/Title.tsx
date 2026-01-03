import { useEffect, useRef, useState } from "react";
import styles from "./Title.module.css";
import type { TitleProps } from "./Title.props";
import cn from "classnames";



function Title({ text, className }: TitleProps){

    const [positionX, setPositionX] = useState(0);
    const [duration, setDuration] = useState(5);
    const titleRef = useRef<HTMLParagraphElement | null>(null);
    const wrapperRef = useRef<HTMLDivElement | null>(null);


    const animation = (
        newDuration: number,
        newPosition: number,
        fieldSize: number
    ) => {
        setPositionX(newPosition);
        setDuration(newDuration);
        setTimeout(() => {
            setDuration(0);
            setTimeout(() => {setPositionX(-fieldSize);},1000);
            setTimeout(() => {setDuration(5);},1200);
            setTimeout(() => {setPositionX(0);},1300);
        }, newDuration*800);
    };

    useEffect(() => {
        let intervalID: number;
        const stylesWrapper = window.getComputedStyle(wrapperRef.current!);
        const stylesTitle = window.getComputedStyle(titleRef.current!);
        const fontSize = Number(stylesTitle.fontSize.replace("px", ""));
        const widthWrapper = Number(stylesWrapper.width.replace("px", ""));

        const coefficientfontSize = fontSize / 20;
        const coefficientPosition = 110 * coefficientfontSize;
        const coefficientDuration = text.length < 25 ? 5 : 4;
        const lengthText = text.length;
        const newPosition = lengthText / 10 * coefficientPosition;
        const newDuration = lengthText / 20 * coefficientDuration;

        if (lengthText > 18) {
            animation(newDuration, newPosition, widthWrapper);
            intervalID = setInterval(() => animation(newDuration, newPosition, widthWrapper), newDuration*1000+4000);
        }

        return () => {
            clearInterval(intervalID);
            setPositionX(0);
        };

    }, [text]);

    return (
        <div  
        ref={wrapperRef}
        className={cn(styles["wrapper"], className)}
        >
            <p 
            ref={titleRef}
            className={cn(styles["title"])}
            style={{
                left: `${-positionX}px`,
                transition: `${duration}s`
            }}
            >
                {text}
            </p>
        </div>
    );
}


export default Title;