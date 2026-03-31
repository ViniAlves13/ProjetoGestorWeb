import { useAuth } from '../../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { Button } from 'primereact/button';
import brasaoSm from '../../assets/brasao_pmpa_new.png';

const Layout = ({ children, sessionTime }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [gestaoOpen, setGestaoOpen] = useState(false);
  const [bapmOpen, setBapmOpen] = useState(false);
  const [menuModeloOpen, setMenuModeloOpen] = useState(false);
  const [timer, setTimer] = useState(3600);

  useEffect(() => {
    const t = setInterval(() => setTimer(p => p > 0 ? p - 1 : 0), 1000);
    return () => clearInterval(t);
  }, []);

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m} m  ${sec.toString().padStart(2,'0')} s`;
  };

  const getVCName = () => {
    if (!user?.nome) return 'VC';
    const parts = user.nome.split(' ');
    return 'VC';
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className="layout-wrapper">
      {/* Sidebar - Pega a altura inteira agora */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <img src={brasaoSm} alt="PMPA" className="sidebar-brand-logo" />
          <span className="sidebar-brand-text">Gestor.Web <strong>PMPA</strong></span>
        </div>
        <div className="sidebar-vc">
          {getVCName()} <i className="pi pi-cog" style={{ fontSize: '0.8rem', cursor: 'pointer' }} />
        </div>

        <nav className="sidebar-nav">
          <button className={`sidebar-item ${isActive('/home') ? 'active' : ''}`} onClick={() => navigate('/home')}>
              <i className="pi pi-home" />
              <span>Inicio</span>
            </button>

            <button className={`sidebar-item ${isActive('/minha-ficha') ? 'active' : ''}`} onClick={() => navigate('/minha-ficha')}>
              <i className="pi pi-id-card" />
              <span>Minha Ficha</span>
            </button>

            {/* Gestão de Pessoas */}
            <button className={`sidebar-parent ${gestaoOpen ? 'open' : ''}`} onClick={() => setGestaoOpen(!gestaoOpen)}>
              <div className="sidebar-parent-inner">
                <i className="pi pi-users" />
                <span>Gestão de Pessoas</span>
              </div>
              <i className={`pi pi-chevron-${gestaoOpen ? 'up' : 'down'} sidebar-chevron`} />
            </button>
            {gestaoOpen && (
              <div className="sidebar-submenu">
                <button className="sidebar-item" onClick={() => {}}>
                  <i className="pi pi-id-card" />
                  <span>Identificação</span>
                </button>
                <button className={`sidebar-item ${isActive('/consultar-pessoas') ? 'active' : ''}`} onClick={() => navigate('/consultar-pessoas')}>
                  <i className="pi pi-search" />
                  <span>Consultar Pessoas</span>
                </button>
                <button className="sidebar-item" onClick={() => {}}>
                  <i className="pi pi-user-plus" />
                  <span>Cadastrar Pessoas</span>
                </button>
                <button className="sidebar-item" onClick={() => {}}>
                  <i className="pi pi-map" />
                  <span>Mapa do Efetivo</span>
                </button>
                <button className="sidebar-item" onClick={() => navigate('/consultar-pessoas')}>
                  <i className="pi pi-list" />
                  <span>Buscar efetivo por unidade</span>
                </button>
                <button className="sidebar-item" onClick={() => {}}>
                  <i className="pi pi-eye" />
                  <span>Visualizar Mapa do Efetivo</span>
                </button>
                <button className="sidebar-item" onClick={() => {}}>
                  <i className="pi pi-file" />
                  <span>Declaração de Bens</span>
                </button>
                <button className="sidebar-item" onClick={() => {}}>
                  <i className="pi pi-file-export" />
                  <span>Relatórios</span>
                </button>
                <button className="sidebar-item" onClick={() => {}}>
                  <i className="pi pi-times" />
                  <span>Excluir Declarações</span>
                </button>
              </div>
            )}

            {/* BAPM Digital */}
            <button className={`sidebar-parent ${bapmOpen ? 'open' : ''}`} onClick={() => setBapmOpen(!bapmOpen)}>
              <div className="sidebar-parent-inner">
                <i className="pi pi-book" />
                <span>BAPM Digital</span>
              </div>
              <i className={`pi pi-chevron-${bapmOpen ? 'up' : 'down'} sidebar-chevron`} />
            </button>

            {/* Menu Modelo */}
            <button className={`sidebar-parent ${menuModeloOpen ? 'open' : ''}`} onClick={() => setMenuModeloOpen(!menuModeloOpen)}>
              <div className="sidebar-parent-inner">
                <i className="pi pi-th-large" />
                <span>Menu Modelo</span>
              </div>
              <i className={`pi pi-chevron-${menuModeloOpen ? 'up' : 'down'} sidebar-chevron`} />
            </button>

            <button className={`sidebar-item ${isActive('/renovar-senha') ? 'active' : ''}`} onClick={() => navigate('/renovar-senha')}>
              <i className="pi pi-key" />
              <span>Renovar Senha</span>
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="layout-main">
          <div className="topbar">
            {/* O lado esquerdo da topbar agora fica limpo ou reserva pra um menu hamburger, o brasão foi pra sidebar */}
            <div className="topbar-left"></div>
            <div className="topbar-right">
              <div className="session-timer">
                <span>Sessão expira em:</span>
                <strong>{sessionTime || formatTime(timer)}</strong>
                <i className="pi pi-clock" />
              </div>
              <Button
                label="Sair"
                icon="pi pi-sign-out"
                className="btn-sair"
                size="small"
                onClick={handleLogout}
              />
            </div>
          </div>

          <div className="layout-content">
            {children}
          </div>

          {/* Footer */}
          <footer className="layout-footer">
            <div className="footer-links">
              {[
                { icon: 'pi-shield', label: 'Site PMPA' },
                { icon: 'pi-user', label: 'Portal do Servidor' },
                { icon: 'pi-globe', label: 'PAE' },
                { icon: 'pi-star', label: 'SIGME  Sistema de Medalhas' },
                { icon: 'pi-book', label: 'Boletim Acadêmico' }
              ].map((link) => (
                <a key={link.label} href="#!" className="footer-link">
                  <i className={`pi ${link.icon}`} />
                  {link.label}
                </a>
              ))}
            </div>
            <span className="footer-version">Gestor.Web v1.3.83 © PMPA - DITEL</span>
          </footer>
        </main>
    </div>
  );
};

export default Layout;
