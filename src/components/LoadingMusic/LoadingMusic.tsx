import styles from "./LoadingMusic.module.css";
import type { LoadingMusicProps } from "./LoadingMusic.props";
import Title from "../Title/Title";
import { api } from "../../config";


function LoadingMusic({ musicInfo }: LoadingMusicProps) {

    return (
        <div className={styles["music-loading"]}>
            <div 
            className={styles["music__head"]}
            style={{backgroundImage: `url('${api}/previews/${musicInfo.preview_id}.png')`}}
            >      
                <Title className={styles["music__title"]} text={musicInfo.title}/>
            </div>
            <img className={styles["load"]} src="/load.gif" alt="" />

        </div>
    );
};


export default LoadingMusic;