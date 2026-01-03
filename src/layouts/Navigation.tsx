import styles from './Navigation.module.css';
import { Outlet } from 'react-router-dom';
import { NavLink } from 'react-router-dom';
import cn from 'classnames';
import axios from 'axios';
import { api } from '../config';
import { useEffect } from 'react';
import type { PlayList } from '../types/playList';
import useSessionStorage from '../hooks/useSessionStorage';


function Navigation() {

    const [ , setPlayLists ] = useSessionStorage<PlayList[]>("play_lists", []);

    const downloadPreview = async () => {
        const response = await axios.post(`${api}/music/download_previews`);
        if (response.status)
            console.log(response.status);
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
        getPlayLists();
        const deleteData = async () => navigator.sendBeacon(`${api}/music/delete_data`);
        downloadPreview();
        window.addEventListener("beforeunload", deleteData);
        return () => window.removeEventListener("beforeunload", deleteData);
    }, []);

    return (
        <div className={styles["page"]}>
            <nav className={styles["navigation"]}>
                <NavLink className={({ isActive }) => (cn(styles["navigatuin_btn"], {[styles["active"]]: isActive}))} to="/">
                    <img className={styles["music-icon"]} src="/music-icon.svg" alt="" />
                </NavLink>
                <NavLink className={({ isActive }) => (cn(styles["navigatuin_btn"], {[styles["active"]]: isActive}))} to="/playlists">Плейлисты</NavLink>
            </nav>
            <div className={styles["content"]}>
                <Outlet/>
            </div>
        </div>
    );
}

export default Navigation;