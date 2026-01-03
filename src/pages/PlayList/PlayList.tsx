import Music from "../../components/Music/Music";
import type { Music as MusicType } from "../../types/music";
import styles from "./PlayList.module.css";
import type { PlayList as PlayListType } from "../../types/playList";
import { useEffect, useRef, useState } from "react";
import cn from "classnames";

import useLoacalStorage from "../../hooks/useLocalStorage";
import axios from "axios";
import { api } from "../../config";
import LoadingMusic from "../../components/LoadingMusic/LoadingMusic";
import useSessionStorage from "../../hooks/useSessionStorage";
import MusicPreview from "../../components/MusicPreview/MusicPreview";
import PlayListSetting from "../../components/PlayListSetting/PlayListSetting";



function PlayList() {

    const [ actualPlayList, setActualPlayList ] = useLoacalStorage<PlayListType>("actualPlaylist");
    const [ actualMusic, setActualMusic ] = useLoacalStorage<MusicType | null>("actualMusic");
    const [ settings, setSettings ] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [ downloadMusics, setDownloadMusics ] = useSessionStorage<string[]>("downloadMusics", []);
    const buttonSettingsRef = useRef<HTMLButtonElement | null>(null);
    const indexActualMusic = actualPlayList!.musics.findIndex(musicSearh => musicSearh.id == actualMusic?.id);

    const downloadMusic = async (music_id: string) => {
        await axios.post(`${api}/music/download_music`, {music_id: music_id});
        setDownloadMusics([...downloadMusics! , music_id]);
    
    };

    useEffect(() => {
        if (!actualPlayList)
            return;

        const initPlaylist = async () => { 
            setIsLoading(true);
            await downloadMusic(actualPlayList!.musics[0].music_id);
            setIsLoading(false);
        };

        setActualMusic(actualPlayList.musics[0]);
        if (downloadMusic.length == 0 || actualPlayList && downloadMusics?.indexOf(actualPlayList.musics[0].music_id) == -1)
            initPlaylist();
    }, []);

    useEffect(() => {
        const download = async (music_id: string) => {
            setIsLoading(true);
            await downloadMusic(music_id);
            setIsLoading(false);
        };
    
        if (actualMusic && (downloadMusics?.indexOf(actualMusic.music_id) == -1))
            download(actualMusic.music_id);
    }, [actualMusic]);


    const setMusic = (type: "left" | "right") => {

        if (!actualMusic || !actualPlayList)
            return;
        if (type == "left"){
            setActualMusic(music => {
                if (!music)
                    return null;
                const indexMusic = actualPlayList.musics.findIndex(musicSearh => musicSearh.id == music.id);
                const newIndexMusic = indexMusic == 0 ? 0 : indexMusic - 1;
                return {...actualPlayList.musics[newIndexMusic]};
            });
        }

        else if (type == "right"){
            setActualMusic(music => {
                if (!music)
                    return null;
                const indexMusic = actualPlayList.musics.findIndex(musicSearh => musicSearh.id == music.id);
                const newIndexMusic = indexMusic + 1 == actualPlayList.musics.length ? indexMusic : indexMusic + 1;
                return {...actualPlayList.musics[newIndexMusic]};
            });
        }
    };

    const openSettings = () => {
        setSettings(status => !status);
        if (buttonSettingsRef.current) {
            buttonSettingsRef.current.className = cn(styles["button_settings"], {[styles["active"]]: !!settings}, {[styles["deactive"]]: !settings});
        }
    };


    return (
        <>
            <div className={styles["play_list"]}>
                <div className={styles["play_list__head"]}>
                    <h1 className={styles["play_list__title"]}>{actualPlayList?.title}</h1>
                </div>
                <div className={styles["play_list__body"]}>
                    <div className={styles["play_list__control"]}>
                        <button onClick={() => setMusic("left")} className={styles["play_list__button-left"]}>
                        { actualPlayList?.musics[indexActualMusic - 1] &&
                            <MusicPreview isLink={false} 
                            music={actualPlayList?.musics[indexActualMusic - 1]}
                            />
                        }
                        </button>
                        
                        { !isLoading && 
                        <Music 
                            key={actualMusic?.id} 
                            autoStart={true} 
                            isInfity={false} 
                            music={actualMusic!}
                            onNext={() => setMusic('right')}
                        /> 
                        }
                        { isLoading && <LoadingMusic musicInfo={actualMusic!}/> }
                        <button onClick={() => setMusic("right")} className={styles["play_list__button-right"]}>
                        { 
                        actualPlayList?.musics[indexActualMusic + 1] &&
                            <MusicPreview isLink={false} 
                            music={actualPlayList?.musics[indexActualMusic + 1]}
                            />
                        }
                        </button>
                    </div>
                   <div className={styles["play_list__settings"]}>
                        <PlayListSetting 
                        setPlayList={setActualPlayList} 
                        playList={actualPlayList!} 
                        className={styles["settings"]} 
                        active={settings}
                        setActualMusic={setActualMusic}
                        />
                        <button 
                        onClick={openSettings} 
                        ref={buttonSettingsRef} 
                        className={styles["button_settings"]}>
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};



export default PlayList;