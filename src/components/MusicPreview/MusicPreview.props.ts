import type { HTMLAttributes } from "react";
import type { Music } from "../../types/music";


export interface MusicPreviewProps extends HTMLAttributes<HTMLDivElement> {
    music: Music,
    isLink?: boolean,
}