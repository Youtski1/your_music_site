import PlayListPreview from '../../components/PlayListPreview/PlayListPreview';
import useSessionStorage from '../../hooks/useSessionStorage';
import type { Music } from '../../types/music';
import type { PlayList } from '../../types/playList';
import styles from './PlayLists.module.css';
import { Link } from 'react-router-dom';

function PlayLists() {
    const [ musics ] = useSessionStorage<Music[]>("musics", []);
    const [ playLists ] = useSessionStorage<PlayList[]>("play_lists", []);

    return (
        <>
            <header>
                <h1>Ваши плейлисты</h1>
                {!playLists && <h2>Пока что тут пусто, создайте что то</h2>}
            </header>
            <main>
                <section className={styles["play_lists"]}>
                    <Link to="/new_playlist/0">
                        <button className={styles["button-add"]}>+</button>
                    </Link>
                    <PlayListPreview playlist={{id: 0, title: "Вся музыка", musics: musics!}}/>
                    {
                        playLists && playLists.map(playlist => (
                            <PlayListPreview
                            key={playlist.id}
                            playlist={playlist}
                            />
                        )) 
                    }
                </section>
            </main>
        </>
    );
};



export default PlayLists;