import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { Toast } from 'primereact/toast';
import Layout from '../components/Layout/Layout';

const Home = () => {
  const { user } = useAuth();
  const toast = useRef(null);
  const [sessionTime, setSessionTime] = useState(3600);

  useEffect(() => {
    const timer = setInterval(() => {
      setSessionTime(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m} m  ${s.toString().padStart(2,'0')} s`;
  };

  return (
    <Layout sessionTime={formatTime(sessionTime)}>
      <Toast ref={toast} />

      {/* Cards superiores */}
      <div className="home-cards">
        <div className="home-card missao">
          <div className="home-card-header">
            <h3>MISSÃO</h3>
          </div>
          <div className="home-card-body">
            {/* Gráfico à esquerda do corpo branco */}
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '3px' }}>
              {[1,2,3,4,5].map(i => (
                <div key={i} style={{
                  width: i === 1 ? 6 : i <= 3 ? 10 : 8,
                  height: 16 + i * 4,
                  background: 'var(--pmpa-dark-blue, #001f3f)',
                  borderRadius: '1px'
                }}/>
              ))}
            </div>
          </div>
        </div>

        <div className="home-card tempo-servico">
          <div className="home-card-header">
            <h3>Tempo de Serviço</h3>
          </div>
          <div className="home-card-body">
            <p style={{ margin: 0, marginBottom: '2px', fontSize: '0.75rem', color: '#555' }}>Efetivo Serviço:</p>
            <p style={{ margin: 0, fontWeight: 700, fontSize: '0.85rem', color: '#333' }}>{user?.tempoServico || '30 anos, 8 meses e 15 dias'}</p>
          </div>
        </div>

        <div className="home-card extraordinario">
          <div className="home-card-header">
            <h3>Extraordinário</h3>
          </div>
          <div className="home-card-body">
            <p style={{ margin: 0, fontSize: '0.75rem', color: '#555' }}>
              Você tirou <strong style={{color: '#333'}}>Extraordinários</strong> referente ao <strong style={{color: '#333'}}>Mês Atual</strong>
            </p>
          </div>
        </div>
      </div>

      {/* Info Grid */}
      <div className="home-info-grid">
        <div className="home-info-panel">
          <h4>Informações funcional</h4>
          <div className="home-info-field">
            <span className="home-info-label">SITUAÇÃO FUNCIONAL</span>
            <span className="home-info-value">{user?.situacaoFuncional || 'PRONTO PARA EXERCÍCIO DAS ATRIBUIÇÕES'}</span>
          </div>
          <div className="home-info-field">
            <span className="home-info-label">COMPORTAMENTO DISCIPLINAR</span>
            <span className="home-info-value">{user?.comportamentoDisciplinar || ''}</span>
          </div>
          <div className="home-info-field">
            <span className="home-info-label">SETOR DE ATIVIDADE NA UNIDADE</span>
            <span className="home-info-value">{user?.setorAtividade || '—'}</span>
          </div>
          <div className="home-info-field">
            <span className="home-info-label">FUNÇÃO DE ATIVIDADE NA UNIDADE</span>
            <span className="home-info-value">{user?.funcaoUnidade || '—'}</span>
          </div>
        </div>

        <div className="home-info-panel">
          <h4>Diárias Pendentes</h4>
          <p className="diarias-success">
            {user?.diariasInfo || 'Parabéns, você não possui nenhuma pendência no SIAFE.'}
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default Home;
