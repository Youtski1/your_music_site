import {Music as MusicComponent} from "../../components/Music/Music";
import { Await, useLoaderData } from "react-router-dom";
import styles from "./Music.module.css";
import { Suspense } from "react";


function Music() {

    const dataLoadMusic = useLoaderData();

    return (
        <Suspense fallback={<>ddde</>}>
            <Await resolve={dataLoadMusic}>
                {() => (
                    <div className={styles['music_page']}>
                        <MusicComponent autoStart={true} className={styles["music"]}/>
                    </div>
                )
                }
            </Await>
        </Suspense>
    );
}


export default Music;