import { useEffect, useRef, useState } from "react";
import Title from "../Title/Title";
import styles from "./Music.module.css";
import "./Music.module.css";
import type { MusicProps } from "./Music.props";
import cn from "classnames";
import { api } from "../../config";
import useLoacalStorage from "../../hooks/useLocalStorage";
import type { Music as MusicType } from "../../types/music";



export function Music({ className, music, isInfity=true, autoStart=false, onNext }: MusicProps) {

    const [active, setActive] = useState(false);
    const [ musicForStorage ] = useLoacalStorage<MusicType>("actualMusic")
    const [infinity, setInfinity] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const trakInputRef = useRef<HTMLInputElement | null>(null);
    const [durationAudio, setDurationAudio] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);



    const timeParser = (seconds: number) => {
        const minutes = seconds / 60 >= 1 ? parseInt(String(seconds / 60)) : 0;
        const remains_seconds = seconds % 60 == 0 ? 0 : parseInt(String(seconds % 60));
        return `${minutes < 10 ? '0' + minutes : minutes}:${remains_seconds < 10 ? '0' + remains_seconds : remains_seconds}`;
    };

    const inputTimeAudio = () => {
        if (trakInputRef.current && audioRef.current) {
            audioRef.current.currentTime = Number(trakInputRef.current.value);
            setCurrentTime(Number(trakInputRef.current.value));
        }


    };

    const updateTrak = () => {
        if (audioRef.current && active) {
            setCurrentTime(audioRef.current.currentTime);
            if (audioRef.current.duration - audioRef.current.currentTime < 1 && !infinity) {
                console.log(durationAudio - audioRef.current.currentTime)
                setActive(false);
                setCurrentTime(0);
                if (onNext)
                    onNext();
            }
        }
    };

    useEffect(() => {
        if (autoStart){
            setActive(false)
            setActive(true);   
        } 
    }, [])

    useEffect(() => {

        if (!audioRef.current)
            return;
        
        let intervalID: number;

        if (active) {
            audioRef.current.play();
            intervalID = setInterval(updateTrak, 1000);
        }
        else 
            audioRef.current.pause();

        return () => {
            if (intervalID) {
                clearInterval(intervalID);
            }
        };

    }, [active]);


    useEffect(() => {
        if (audioRef.current)
            setDurationAudio(audioRef.current?.duration)
    },[audioRef.current?.duration!]);

    const musicInfo = music ? music : musicForStorage
    if (!musicInfo)
        return <p>Музыка не найдена</p>


    return (
        <div className={cn(styles["music"], className)}>
            <div 
            className={styles["music__head"]}
            style={{backgroundImage: `url('${api}/previews/${musicInfo.preview_id}.png')`}}
            >      
                <Title className={styles["music__title"]} text={musicInfo.title}/>
            </div>
            <div className={styles["music__control"]}>
                <audio  loop={infinity} ref={audioRef} src={`${api}/musics/${musicInfo.music_id}.mp3`} ></audio>
                <button
                style={{backgroundImage: `url('/${active ? 'pause-white-icon.svg' :'play-white-icon.svg'}')`}}
                onClick = {() => setActive(active => !active)} 
                className={styles["music__button"]}
                ></button>
                {isInfity && <button
                className={styles["music__button-infinity"]}
                style={{backgroundImage: `url('/${infinity ? 'infinity-white-icon.svg' : 'infinity-s-icon.svg'}')`}}
                onClick={() => setInfinity(status => !status)}
                ></button> }
                <input 
                className={styles['music__trak']}
                onMouseDown={() => setActive(false)}
                onMouseUp={() => setActive(true)}
                onTouchStart={() => setActive(false)}
                onTouchEnd={() => setActive(true)}
                ref={trakInputRef} 
                value={currentTime}
                type="range"
                step="1"
                min="0"
                onChange={inputTimeAudio}
                max={durationAudio == 0 ? 100 : durationAudio}
                >
                </input>
                <p className={styles["music__duration"]}>{timeParser(currentTime)}/{timeParser(durationAudio)}</p>
            </div>
        </div>
    );
}   
 
export default Music;