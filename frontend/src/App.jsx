import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { PrimeReactProvider } from 'primereact/api';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Home from './pages/Home';
import ConsultarPessoas from './pages/ConsultarPessoas';
import FichaMilitar from './pages/FichaMilitar';
import MinhaFicha from './pages/MinhaFicha';
import RenovarSenha from './pages/RenovarSenha';
import 'primereact/resources/themes/lara-light-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import 'primeflex/primeflex.css';
import './styles/base.css';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading-full"><i className="pi pi-spin pi-spinner" style={{ fontSize: '2rem', color: '#1a237e' }}></i></div>;
  return user ? children : <Navigate to="/" replace />;
};

function App() {
  return (
    <PrimeReactProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/home" element={<PrivateRoute><Home /></PrivateRoute>} />
            <Route path="/minha-ficha" element={<PrivateRoute><MinhaFicha /></PrivateRoute>} />
            <Route path="/consultar-pessoas" element={<PrivateRoute><ConsultarPessoas /></PrivateRoute>} />
            <Route path="/ficha/:id" element={<PrivateRoute><FichaMilitar /></PrivateRoute>} />
            <Route path="/renovar-senha" element={<PrivateRoute><RenovarSenha /></PrivateRoute>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </PrimeReactProvider>
  );
}

export default App;
