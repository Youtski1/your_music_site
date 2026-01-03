import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { createBrowserRouter } from 'react-router-dom';
import './index.css';
import Navigation from './layouts/Navigation';
import Home from './pages/Home/Home';
import Music from './pages/Music/Music';
import axios from 'axios';
import { api } from './config';
import PlayLists from './pages/PlayLists/PlayLists';
import PlayListFrom from './pages/PlayListForm/PlayListForm';
import PlayList from './pages/PlayList/PlayList';


const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigation/>,
    children: [
      {
        path: "/",
        element: <Home/>
      },
      {
        path: "/music/:music_id",
        element: <Music/>,
        loader: ({ params }) => {
          const data = { music_id: params.music_id };
          return axios.post(`${api}/music/download_music`, data);
        }
      },
      {
        path: "/playlists",
        element: <PlayLists/>
      },
      {
        path: "/new_playlist/:id",
        element: <PlayListFrom/>,
      },
      {
        path: "/playlist",
        element: <PlayList/>
      }
    ]
  }
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>
);
