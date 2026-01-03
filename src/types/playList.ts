import type { Music } from "./music";


export interface PlayList {
    id: number,
    title: string,
    musics: Music[]
}