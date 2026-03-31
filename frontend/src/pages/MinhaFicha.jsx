import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout/Layout';
import { Button } from 'primereact/button';

const MinhaFicha = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  return (
    <Layout>
      <Button
        icon="pi pi-arrow-left"
        label="Voltar"
        text
        size="small"
        onClick={() => navigate('/home')}
        style={{ marginBottom: 12 }}
      />
      <div style={{ textAlign: 'center', marginBottom: 16 }}>
        <h2 style={{ color: '#0d1b4b', fontSize: '1.3rem' }}>Minha Ficha</h2>
      </div>
      <div style={{ background: 'white', borderRadius: 6, padding: 24, boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
        <div className="info-row"><span className="label">Nome</span><span className="value">{user.nome}</span></div>
        <div className="info-row"><span className="label">CPF</span><span className="value">{user.cpf}</span></div>
        <div className="info-row"><span className="label">Posto/Graduação</span><span className="value">{user.posto || '—'}</span></div>
        <div className="info-row"><span className="label">RG</span><span className="value">{user.rg || '—'}</span></div>
        <div className="info-row"><span className="label">Unidade de Lotação</span><span className="value">{user.unidadeLotacao || '—'}</span></div>
        <div className="info-row"><span className="label">Unidade de Atividade</span><span className="value">{user.unidadeAtividade || '—'}</span></div>
        <div className="info-row"><span className="label">Função</span><span className="value">{user.funcao || '—'}</span></div>
        <div className="info-row"><span className="label">Situação Funcional</span><span className="value">{user.situacaoFuncional || '—'}</span></div>
        <div className="info-row"><span className="label">Perfil</span><span className="value" style={{ textTransform: 'capitalize' }}>{user.role}</span></div>
      </div>
      <div style={{ textAlign: 'right', marginTop: 16 }}>
        <Button
          label="Ver Ficha Completa"
          icon="pi pi-external-link"
          onClick={() => navigate(`/ficha/${user.id}`)}
          style={{ background: '#1565c0', border: 'none' }}
        />
      </div>
    </Layout>
  );
};

export default MinhaFicha;
