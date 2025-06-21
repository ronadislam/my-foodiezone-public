
import Navbar from '../components/Navbar';
import { Outlet } from 'react-router';
import Footer from '../components/Footer';
import { Toaster } from 'react-hot-toast';



const MainLayout = () => {
    return (
        <div>
            <Navbar></Navbar>
            <main className='main-h-screen'>
                <Outlet></Outlet>
                <Toaster position="top-center" />
            </main>
            <Footer></Footer>
        </div>
    );
};

export default MainLayout;