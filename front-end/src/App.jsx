import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import './index.css'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import CafeListPage from './pages/CafeListPage' 
import CafePage, { loader as cafeLoader } from './pages/CafePage'
import Layout from './Layout'
import NotFoundPage from './pages/NotFoundPage'
import LoginPage from './pages/LoginPage'
import CreateAccountPage from './pages/CreateAccountPage'

const routes = [{
  path: '/',
  element: <Layout />,
  errorElement: <NotFoundPage />,
  children: [{
    path: '/',
    element: <HomePage />
  }, {
    path: '/about',
    element: <AboutPage />  
  }, {
    path: '/cafes',
    element: <CafeListPage />
  }, {
    path: '/cafes/:name',
    element: <CafePage />,
    loader: cafeLoader,    
  }, {
    path: '/login',
    element: <LoginPage />
  }, {
    path: '/create-account',
    element: <CreateAccountPage />
  }]
}];

const router = createBrowserRouter(routes);

function App() {
  return (
  <>
    <RouterProvider router={router} /> 
  </>
  )
}

export default App