import React from 'react'
import assets from '../assets/assets'
import { useEffect } from 'react'

const ThemeToggleBtn = ({ theme, setTheme }) => {

      useEffect(() => {
        const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
            setTheme(theme || (prefersDarkMode ? 'dark' : 'light'));
      }, [])
      useEffect(() => {
        if(theme === 'dark') {
          document.documentElement.classList.add('dark')
        } else {
          document.documentElement.classList.remove('dark')
        }
        localStorage.setItem('theme', theme)
      }, [theme])
  return (
    <button>
      {theme === 'light' ? (
        <img onClick={() => setTheme('dark')} src={assets.moon_icon} className='size-8.5 p-1.5 border-2 border-gray-500 rounded-full' alt="" />
      ) : (
        <img onClick={() => setTheme('light')} src={assets.sun_icon} className='size-8.5 p-1.5' alt="" />
      )}
    </button>
  )
}

export default ThemeToggleBtn
