import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import "swiper/css";
import "swiper/css/autoplay";
import { RouterProvider } from 'react-router-dom'
import { router } from './Router/Router.jsx'
import AOS from 'aos';
import 'aos/dist/aos.css';
import AuthProvider from './Contexts/AuthContext/AuthProvider.jsx';
import {
  
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'


AOS.init();
const queryClient = new QueryClient();
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className='urbanist max-w-7xl mx-auto'>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <RouterProvider router={router}></RouterProvider>
        </AuthProvider>
      </QueryClientProvider>
    </div>
      
    
  </StrictMode>
)