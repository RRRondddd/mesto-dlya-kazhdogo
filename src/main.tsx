import React from 'react';
import {createRoot} from 'react-dom/client';
import {HashRouter, Routes, Route} from 'react-router-dom';
import '@fontsource-variable/jost';
import '@fontsource/bad-script/cyrillic-400.css';
import './styles/site.css';
import './styles/print.css';
import {Layout} from './components/Layout';
import {Home} from './pages/Home';
import {Campaign} from './pages/Campaign';
import {Guide} from './pages/Guide';

createRoot(document.getElementById('root')!).render(<React.StrictMode><HashRouter><Routes><Route element={<Layout/>}><Route index element={<Home/>}/><Route path="campaign" element={<Campaign/>}/><Route path="guide" element={<Guide/>}/><Route path="*" element={<Home/>}/></Route></Routes></HashRouter></React.StrictMode>);
