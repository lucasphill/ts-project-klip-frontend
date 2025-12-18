import './App.css'
import { useAuth0 } from '@auth0/auth0-react'
import Navbar from './components/Navbar';
import AllTasksTable from './components/AllTasksTable';
import Sidebar from './components/Sidebar';
import Loader from './components/Loader/Loader';
import Footer from './components/Footer';
import { BrowserRouter, Route, Routes } from 'react-router';
import ProjectTasksTable from './components/ProjectsTasksTable';
import { useEffect } from 'react';
import { attachAuthInterceptor } from './axios/apiClient';

function App() {
  const { isAuthenticated, loginWithRedirect, isLoading, getAccessTokenSilently, error } = useAuth0();

  useEffect(() => {

    if (!isLoading && !isAuthenticated) {
      loginWithRedirect();
    }

    const eject = attachAuthInterceptor(getAccessTokenSilently);
    return () => eject();

  }, [isLoading, isAuthenticated, loginWithRedirect, getAccessTokenSilently]);

  if (isLoading) {
    return (<Loader />);
  }

  if (error) {
    return (
      <div className="app-container">
        <div className="error-state">
          <div className="error-title">Oops!</div>
          <div className="error-message">Something went wrong</div>
          <div className="error-sub-message">{error.message}</div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    loginWithRedirect({
        appState: { targetUrl: window.location.pathname }, 
    });
    return (<Loader />);
  }

  const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <>
      <Navbar />
      <div className="pt-24 md:mx-4 grid md:grid-cols-4 grid-cols-1 gap-4">
        <div className="row-span-1 hidden md:block">
          <Sidebar />
        </div>
        <div className="row-span-1 grid grid-row-2 sm:col-span-3 col-span-1 gap-4">
          {children} 
        </div>
      </div>
      <Footer />
    </>
  );

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route 
            path="/" 
            element={
              <Layout>
                <div className='row-span-1'>
                  <AllTasksTable />
                </div>
              </Layout>
            } 
          />
          <Route 
            path="/projetos/:idProjeto" 
            element={
              <Layout>
                <div className='row-span-1'>
                  <ProjectTasksTable />
                </div>
              </Layout>
            }
          />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
