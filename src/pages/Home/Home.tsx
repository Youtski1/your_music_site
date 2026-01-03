import { useEffect, useState } from "react";
import MusicPreview from "../../components/MusicPreview/MusicPreview";
import "./../../index.css";
import styles from "./Home.module.css";
import type { Music } from "../../types/music";
import { api } from "../../config";
import axios from "axios";
import useSessionStorage from "../../hooks/useSessionStorage";
import type { PlayList } from "../../types/playList";



function Home() {

    const [musics, setMusics] = useState<Music[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [ musicsStorage , setMusicsStorage ] = useSessionStorage<Music[]>("musics", []);
    const [ , setPlayLists ] = useSessionStorage<PlayList[]>("play_lists", []);


    const downloadPreview = async () => {
        const response = await axios.post(`${api}/music/download_previews`);
        if (response.status)
            console.log(response.status);
    };

    const getMusics = async () => {
        try {
        const { data } = await axios.get(`${api}/music/get_musics`);
        const musics = data.musics as Music[];
        setMusics(musics);
        setMusicsStorage(musics);

        } catch(e) {
            console.error(`Error ${e}`);
        }
    
    };

    const getPlayLists = async () => {
        try {
            const { data } = await axios.get(`${api}/play_list/get_play_lists`);
            const play_lists = data.play_lists as PlayList[];
            setPlayLists(play_lists);

        } catch(e) {
            console.error(`Error ${e}`);
        }
    };

    useEffect(() => {

        const initialData = async () => {
            setIsLoading(true);
            await downloadPreview();
            await getMusics();
            await getPlayLists();
            setIsLoading(false);
        };

        if (musicsStorage?.length == 0) 
            initialData();
        else
            getMusics();
            getPlayLists();

    }, []);

    return (
        <>
            <header>
                <h1 className={styles["header__title"]}>Ваша любимая музыка</h1>
            </header>
            <main>
                <section className={styles["musics"]}>
                    {!isLoading && musics.map(music => (
                        <MusicPreview
                        key={music.music_id}
                        music={music}
                        />
                    ))}
                    {isLoading && <p>Загрузка...</p>}
                </section>
            </main>
        </>
    );
}


export default Home;