import type { PlayListSettingProps } from "./PlayListSetting.props";
import cn from "classnames";
import styles from "./PlayListSetting.module.css";
import { useEffect, useRef, useState } from "react";
import type { PlayList } from "../../types/playList";
import useSessionStorage from "../../hooks/useSessionStorage";
import { Link } from "react-router-dom";
import { api } from "../../config";
import axios from "axios";
import type { Music } from "../../types/music";


function shuffleArray(array: Music[]) {
    const shuffledArray = [...array]; 
    for (let i = shuffledArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledArray[i], shuffledArray[j]] = [shuffledArray[j], shuffledArray[i]];
    }
    
    return shuffledArray;
}


function PlayListSetting({ active=false, className, playList, setPlayList, setActualMusic }: PlayListSettingProps) {

    const settingsRef = useRef<HTMLDivElement | null>(null);
    const [ , setPlayLists ] = useSessionStorage<PlayList[]>("play_lists", []);
    const [ appearance, setAppearance] = useState(true);

    useEffect(() => {
        if (!settingsRef.current)
            return;

        if (active)
            setAppearance(false);

        settingsRef.current.className= cn(styles["settings"], className, {[styles["fadeIn"]]: active}, {[styles["fadeOut"]]: !active});

    }, [active]);


    const removePlayList = () => {
        const deletePlayList = async () => {
            await axios.post(`${api}/play_list/delete_play_list`, {play_list_id: playList.id});
        };

        setPlayLists(playlists => playlists!.filter(playlist => playlist.id != playList.id));
        deletePlayList();
    };

    const randomPlayList = () => {
        if (playList) {
            const shuffled = shuffleArray(playList.musics);
            setPlayList({id: playList.id, title: playList.title, musics: shuffled});
            setActualMusic(shuffled[0]);
        }
    };

    return (
        <div style={{animation: appearance ? 'none' : ""}}ref={settingsRef} className={cn(styles["settings"], className)}>
            {playList.id != 0 && 
                <>
                    <Link to="/playlists" onClick={removePlayList}>
                    <button  className={cn(styles["settings__remove"], styles["button"])}></button>
                    </Link>
                    <Link to={`/new_playlist/${playList.id}`}>
                    <button  className={cn(styles["settings__editing"], styles["button"])}></button>
                    </Link>
                </>
            }
            <button onClick={randomPlayList} className={cn(styles["settings__random"], styles["button"])}></button>
        </div>
    );
};


export default PlayListSetting;