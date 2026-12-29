import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { TransitionProvider } from './components/Transitions'
import Shell from './components/Shell'
import Home from './components/Home'
import CaseStudy from './components/CaseStudy'
import Journal from './components/Journal'

const App = () => (
    <TransitionProvider>
        <Shell />
        <div className='page'>
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/work/:slug' element={<CaseStudy />} />
                <Route path='/journal' element={<Journal />} />
                <Route path='/articles' element={<Navigate to='/journal' replace />} />
                <Route path='*' element={<Navigate to='/' replace />} />
            </Routes>
        </div>
    </TransitionProvider>
)

export default App
