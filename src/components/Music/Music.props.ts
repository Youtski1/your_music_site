import type { Music } from "../../types/music";


export interface MusicProps {
    className?: string,
    music?: Music,
    isInfity?: boolean,
    autoStart?: boolean,
    onNext?: () => void 
}