
import styles from './PlayListForm.module.css';
import type { Music } from "../../types/music";
import MusicPreview from "../../components/MusicPreview/MusicPreview";
import { useEffect, useState } from "react";
import cn from "classnames";
import axios from "axios";
import { api } from "../../config";
import useSessionStorage from "../../hooks/useSessionStorage";
import { useParams } from 'react-router-dom';
import type { PlayList } from '../../types/playList';



function PlayListFrom() {
    const { id }  = useParams<{ id: string}>();
    const [ musics ] = useSessionStorage<Music[]>("musics", []);
    const [ playLists] = useSessionStorage<PlayList[]>("play_lists");
    const [ inputMusics, setInputMusics ] = useState<Music[]>(musics ?? []);
    const [ validate, setValidate ] = useState(true);
    const [ titlePlayList, setTitlePlayList ] = useState<string>();
    const [ playListMusics, setPlayListMusics] = useState<Music[]>([]);


    useEffect(() => {
        if (Number(id) != 0 && playLists){
            const settingPlayList = playLists.find(playlist => playlist.id === Number(id));
            const playListIds = new Set(settingPlayList?.musics.map(music => music.id))
            if (settingPlayList) {
                setInputMusics(musics => musics.filter(music => !playListIds.has(music.id)));
                setTitlePlayList(settingPlayList.title);
                setPlayListMusics(settingPlayList.musics);
            }
        }
    }, []);

    useEffect(() => {
        let timerId: number;
        if (!validate)
            timerId = setTimeout(() => setValidate(true), 3000);
        return () => clearTimeout(timerId);
    }, [validate]);

    if (!musics) {
        return <p>У вас нет добавленной музыки</p>;
    }

    const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTitlePlayList(e.target.value);
    };

    const addMusicPlayList = (newMusic: Music) => {
        setPlayListMusics(musics => [...musics, newMusic]);
        setInputMusics(musics => musics.filter(music => music.id != newMusic.id));
    };

    const addMusicInput = (removeMusic: Music) => {
        setPlayListMusics(musics => musics.filter(music => music.id != removeMusic.id));
        setInputMusics(musics => [...musics, removeMusic]);
    };


    const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!onChange || playListMusics.length == 0) {
            setValidate(false);
            return;
        }

        if (Number(id) == 0) {
            const newPlayList = async () => {
                await axios.post(`${api}/play_list/new_play_list`, {title: titlePlayList, musics: playListMusics});
            };
            newPlayList();
        }
        else {
            const setPlayList = async () => {
                await axios.post(`${api}/play_list/update_play_list`, {id: Number(id), title: titlePlayList, musics: playListMusics});
            };
            setPlayList();
        }

        setPlayListMusics([]);
        setTitlePlayList('');
        setInputMusics(musics);

        
    };

    return (
        <form className={styles["form"]} onSubmit={onSubmit}>
            <div className={styles["form__head"]}>
                <input 
                className={cn(styles["title_playlist"], {[styles["invalid"]]: !titlePlayList && !validate})} 
                value={titlePlayList} 
                placeholder="Введите название..."
                onChange={onChange}
                />
                <button className={styles["add_play-list"]}></button>
            </div>
            <div className={styles["form__body"]}>
                <div className={cn(styles["play-list__musics"], {[styles["invalid"]]: playListMusics.length == 0 && !validate})}>
                    {playListMusics.map(music => (
                        <MusicPreview
                        key={music.id}
                        onClick={() => addMusicInput(music)}
                        isLink={false}
                        music={music}
                        />
                    ))}
                </div>
                <div className={styles["input__musics"]}>
                    <p className={styles["section__title"]}>Выберите музыку</p>
                    <div 
                    className={styles["musics"]}
                    >
                        {inputMusics!.map(music => (
                            <MusicPreview
                            key={music.music_id}
                            onClick={() => addMusicPlayList(music)}
                            music={music}
                            isLink={false}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </form>
    );
};


export default PlayListFrom;