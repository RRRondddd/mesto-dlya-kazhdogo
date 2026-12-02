import React from 'react';
import {createRoot} from 'react-dom/client';
import {createHashRouter, RouterProvider} from 'react-router-dom';
import '@fontsource-variable/jost';
import '@fontsource/bad-script/cyrillic-400.css';
import './styles/site.css';
import './styles/responsive.css';
import './styles/motion.css';
import './styles/print.css';
import {Layout} from './components/Layout';
import {Home} from './pages/Home';
import {Campaign} from './pages/Campaign';
import {Guide} from './pages/Guide';

const router = createHashRouter([{
  element: <Layout/>,
  children: [
    {index: true, element: <Home/>},
    {path: 'campaign', element: <Campaign/>},
    {path: 'guide', element: <Guide/>},
    {path: '*', element: <Home/>},
  ],
}]);

createRoot(document.getElementById('root')!).render(<React.StrictMode><RouterProvider router={router}/></React.StrictMode>);
