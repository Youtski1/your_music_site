import type { Dispatch, SetStateAction } from "react";
import type { PlayList } from "../../types/playList";
import type { Music } from "../../types/music";


export interface PlayListSettingProps {
    active?: boolean,
    className?: string,
    playList: PlayList,
    setPlayList: Dispatch<SetStateAction<PlayList | null>>,
    setActualMusic: Dispatch<SetStateAction<Music | null>>,
}