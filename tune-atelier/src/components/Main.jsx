// import Nav from './Nav'
import { useState } from "react";
import Library from "./library";
import Playlist from "./Playlist";
import Settings from "./Settings";

function Main({ onFileSelect, selectedTitle }) {
    const [activeTab, setActiveTab] = useState("Library");

    return (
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
                    {activeTab === "Library" && <Library />}
                    {activeTab === "Playlist" && <Playlist />}
                    {activeTab === "Settings" && (
                        <Settings
                            onFileSelect={onFileSelect}
                            selectedTitle={selectedTitle}
                        />
                    )}
                </div>
            </main>
        </>
    );
}

export default Main;