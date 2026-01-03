import { Link } from 'react-router-dom';
import Title from '../Title/Title';
import styles from './MusicPreview.module.css';
import type { MusicPreviewProps } from './MusicPreview.props';
import { api } from '../../config';
import useLoacalStorage from '../../hooks/useLocalStorage';
import type { Music } from '../../types/music';


function MusicPreview({ music, isLink=true, ...props }: MusicPreviewProps) {

    const [  , setMusic ] = useLoacalStorage<Music>("actualMusic");


    const preview = (
        <div 
        className={styles['preview']}
        style={{backgroundImage: `url('${api}/previews/${music.preview_id}.png')`}}
        >
        <Title className={styles['music_title']} text={music.title}/>
        </div>
    );


    if (isLink)
        return <Link onClick={() => setMusic({ ...music, lost: false })} to={`/music/${music.music_id}`} className={styles["music_preview"]}>{preview}</Link>;
    else
        return <div {...props} className={styles["music_preview"]}>{preview}</div>;
}

export default MusicPreview;