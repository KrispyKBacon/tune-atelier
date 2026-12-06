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

const [activeTab, setActiveTab] = useState("Library");

    return(
        <>
        <main>
            {/* <Nav/> */}
            <nav>
            <ul>
                <li onClick={() => setActiveTab("Library")}><a>Library</a></li>
                 <li onClick={() => setActiveTab("Playlist")}><a>Playlist</a></li>
                 <li onClick={() => setActiveTab("Settings")}><a>Settings</a></li>
             </ul>
            </nav>

        
            <div id="content">
                {activeTab == "Library" && <Library />}
                {activeTab == "Playlist" && <Playlist />}
                {activeTab === "Settings" && <Settings />}
            </div>
        </main>
        </>
    );
}

export default Main