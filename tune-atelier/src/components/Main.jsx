// import Nav from './Nav'
import { useState } from "react";
import Library from "./library";
import Playlist from "./Playlist";
import Settings from "./Settings";

function Main(){
const mainArea = document.getElementById("content");

const libraryPage = Library;
const playlistPage = Playlist;
const settingsPage = Settings;

const [area, areaContent] = useState(libraryPage);

    return(
        <>
        <main>
            {/* <Nav/> */}
            <nav>
            <ul>
                <li onClick={() => areaContent(libraryPage)}><a>Library</a></li>
                 <li onClick={() => areaContent(playlistPage)}><a>Playlist</a></li>
                 <li onClick={() => areaContent(settingsPage)}><a>Settings</a></li>
             </ul>
            </nav>

        
            <div id="content">
            {area}
            </div>
        </main>
        </>
    );
}

export default Main