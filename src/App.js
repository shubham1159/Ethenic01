import './App.css';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

import Layout from './Layout';
import Wrapper from './Wrapper';
import Contact from './Pages/Contact';
import About from './Pages/About';
import ShopPage from './Pages/ShopPage';
import ProductDetail from './Pages/ProductDetail';
import ProfilePage from './Pages/ProfilePage';
import MainCart from './Pages/MainCart';
import CheckOut from './Pages/CheckOut';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout/>,
    children: [
      {
        path: '/',
        element: <Wrapper/>
      },
      {
        path: '/contact',
        element: <Contact/>
      },
      {
        path: '/about',
        element: <About/>
      },
      {
        path: '/shop',
        element: <ShopPage/>
      },
      {
        path:'/productDetail',
        element: <ProductDetail/>
      },
      {
        path: '/myProfile',
        element: <ProfilePage/>
      },
      {
        path: '/myCart',
        element: <MainCart/>
      },
      {
        path: '/checkout',
        element: <CheckOut/>
      }
    ]
    
  }
],
)

function App() {
  return (
    <RouterProvider router={router}/>
  );
}

export default App;
