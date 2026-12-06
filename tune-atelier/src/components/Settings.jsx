import ThemeOption from './ThemeOption.jsx'
import { useState } from 'react'


function Settings(){

    const [filePath, setFilePath] = useState('');

    return (
        <>
        <div id="settings">
            <div id="themeArea">
                <h2 className="settingTitles">Change Color Theme</h2>
                <div id="themes">
                    <ThemeOption theme="red"/>
                    <ThemeOption theme="blue"/>
                    <ThemeOption theme="yellow"/>
                    <ThemeOption theme="purple"/>
                    <ThemeOption theme="green"/>
                    <div id="customTheme">
                        <span className="material-symbols-outlined" id="plus"> add</span>
                    </div>
                </div>
            </div>
            <hr/>            

            <div id="config">
                <h3>File Path:</h3>
                <input 
                id="musicfiles" 
                type="file"
                onChange={(e) => setFilePath(e.target.value)}
                />

                <p>Selected: {filePath}</p>
            </div>
        </div>
        </>
    )

}

export default Settings;
