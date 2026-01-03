import type { PlayListPreviewProps } from "./PlayListPreview.props";
import styles from "./PlayListPreview.module.css";
import { api } from "../../config";
import { useEffect, useState } from "react";
import Title from "../Title/Title";
import useLoacalStorage from "../../hooks/useLocalStorage";
import type { PlayList } from "../../types/playList";
import { Link } from "react-router-dom";




function PlayListPreview({ playlist }: PlayListPreviewProps) {

    const [previewActualId, setPreviewActualId] = useState(0);
    const [,  setItem ] = useLoacalStorage<PlayList>("actualPlaylist");

    useEffect(() => {   
        const intervalId = setInterval(() => {
            setPreviewActualId(previewId => playlist.musics.length == previewId + 1 ? 0 : previewId + 1);
        }, 2500);

        return () => clearInterval(intervalId);
    }, []);

    const preview = (
        <>
            <div 
            className={styles["musics_preview"]}
            style={{backgroundImage: `url('${api}/previews/${playlist.musics[previewActualId].preview_id}.png')`}}
            >
            </div>
            <Title className={styles["playlist_title"]} text={playlist.title}/>
        </>
    );

    return (
        <Link to="/playlist" onClick={() => setItem(playlist)} className={styles["playlist_preview"]}>
            {preview}
        </Link>
    );
}

export default PlayListPreview;