import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

export default function Layout() {
  return (
    <>
      <Header />  {/* Always visible */}
      
      <div style={{ minHeight: '60vh', padding: '20px' }}>
        <Outlet />  {/* This is where child routes will appear */}
      </div>
      
      <Footer />  {/* Always visible */}
    </>
  );
}
