import { useContext } from 'react'
import { SettingsContext } from '../context/SettingsContext'

function SettingsPanel() {
  const { setTheme, setLanguage, resetSettings } =
    useContext(SettingsContext)

  return (
    <div className="panel">
      <h3>Settings</h3>

      <div>
        <button onClick={() => setTheme('light')}>Light</button>
        <button onClick={() => setTheme('dark')}>Dark</button>
      </div>

      <div>
        <button onClick={() => setLanguage('en')}>EN</button>
        <button onClick={() => setLanguage('th')}>TH</button>
      </div>

      <button onClick={resetSettings}>Reset</button>
    </div>
  )
}

export default SettingsPanel
