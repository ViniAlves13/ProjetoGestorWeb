import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Dropdown } from 'primereact/dropdown';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import Layout from '../components/Layout/Layout';
import { useAuth } from '../context/AuthContext';
import { canEdit } from '../utils/permissions';
import api from '../services/api';

const opcoesBusca = [
  { label: 'RG', value: 'rg' },
  { label: 'CPF', value: 'cpf' },
  { label: 'NOME', value: 'nome' },
  { label: 'NOME DE GUERRA', value: 'nome_guerra' },
  { label: 'MATRICULA', value: 'matricula' }
];

const ConsultarPessoas = () => {
  const [militares, setMilitares] = useState([]);
  const [loading, setLoading] = useState(false);
  const [opcao, setOpcao] = useState(null);
  const [busca, setBusca] = useState('');
  const navigate = useNavigate();
  const toast = useRef(null);
  const { user } = useAuth();

  const fetchMilitares = async (params = {}) => {
    setLoading(true);
    try {
      const query = new URLSearchParams();
      if (params.unidade) query.append('unidade', params.unidade);
      if (params.q) query.append('q', params.q);
      if (params.opcao) query.append('opcao', params.opcao);
      const res = await api.get(`/militares?${query.toString()}`);
      setMilitares(res.data.militares || []);
    } catch (err) {
      toast.current.show({ severity: 'error', summary: 'Erro', detail: 'Erro ao buscar militares', life: 3000 });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMilitares();
  }, []);

  const handleBusca = () => {
    if (busca && opcao) {
      fetchMilitares({ q: busca, opcao });
    } else {
      fetchMilitares();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleBusca();
  };

  // Nome completo no formato do sistema: "POSTO RG NUMERO NOME"
  const getDisplayName = (m) => {
    const parts = [];
    if (m.posto) parts.push(m.posto);
    if (m.rg) parts.push(`RG ${m.rg}`);
    parts.push(m.nome);
    return parts.join(' ');
  };

  return (
    <Layout>
      <Toast ref={toast} />
      <h2 className="page-title">Consultar Pessoas</h2>

      <div className="search-bar">
        <div className="search-col" style={{ flex: 2 }}>
          <label>Escolha a forma de consulta</label>
          <Dropdown
            value={opcao}
            options={opcoesBusca}
            onChange={(e) => setOpcao(e.value)}
            placeholder="Selecione a Opção"
            style={{ width: '100%' }}
          />
        </div>
        <div className="search-col" style={{ flex: 3 }}>
          <label>Digite no campo abaixo</label>
          <div style={{ display: 'flex', gap: 0 }}>
            <InputText
              value={busca}
              onChange={(e) => {
                setBusca(e.target.value);
                if (e.target.value === '') fetchMilitares();
              }}
              onKeyDown={handleKeyDown}
              disabled={!opcao}
              placeholder={opcao ? "Digite termo para buscar..." : "Selecione uma opção primeiro"}
              style={{ flex: 1, borderTopRightRadius: 0, borderBottomRightRadius: 0 }}
            />
            <Button
              icon="pi pi-search"
              onClick={handleBusca}
              disabled={!opcao}
              style={{
                background: '#ffc107',
                color: '#333',
                border: '1px solid #ffc107',
                borderRadius: 0,
                width: '45px',
                padding: '0'
              }}
            />
            <Button
              icon="pi pi-refresh"
              onClick={() => { setBusca(''); setOpcao(null); fetchMilitares(); }}
              title="Recarregar lista completa"
              style={{
                background: '#1a237e',
                color: 'white',
                border: '1px solid #1a237e',
                borderTopLeftRadius: 0,
                borderBottomLeftRadius: 0,
                width: '45px',
                padding: '0'
              }}
            />
          </div>
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 40 }}>
          <i className="pi pi-spin pi-spinner" style={{ fontSize: '2rem', color: '#1565c0' }} />
        </div>
      ) : (
        <div>
          {militares.map((m) => (
            <div key={m._id} className="militar-card">
              <div className="militar-info">
                <p>
                  <span className="field-label">Nome: </span>
                  <span className="field-value">{getDisplayName(m).toUpperCase()}</span>
                </p>
                <p>
                  <span className="field-label">CPF: </span>
                  <span className="field-value">{m.cpf}</span>
                </p>
                <p>
                  <span className="field-label">RG Militar: </span>
                  <span className="field-value">{m.rgMilitar || '—'}</span>
                </p>
                <p>
                  <span className="field-label">Unidade Lotação: </span>
                  <span className="field-value">{m.unidadeLotacao ? m.unidadeLotacao.toUpperCase() : '—'}</span>
                </p>
                <p>
                  <span className="field-label">Unidade Atividade: </span>
                  <span className="field-value">{m.unidadeAtividade ? m.unidadeAtividade.toUpperCase() : '—'}</span>
                </p>
                <p>
                  <span className="field-label">Função: </span>
                  <span className="field-value">{m.funcao ? m.funcao.toUpperCase() : '—'}</span>
                </p>
                <p>
                  <span className="field-label">Situação: </span>
                  <span className="field-value">{m.situacaoFuncional ? m.situacaoFuncional.toUpperCase() : '—'}</span>
                </p>
              </div>
              <div className="militar-actions">
                <Button
                  label="Visualizar"
                  icon="pi pi-id-card"
                  className="btn-visualizar"
                  size="small"
                  onClick={() => navigate(`/ficha/${m._id}`)}
                />
                {canEdit(user) && (
                  <Button
                    label="Editar"
                    icon="pi pi-pencil"
                    className="btn-editar"
                    size="small"
                    onClick={() => navigate(`/ficha/${m._id}?edit=true`)}
                  />
                )}
              </div>
            </div>
          ))}
          {militares.length === 0 && !loading && (
            <div style={{ textAlign: 'center', padding: 40, color: '#757575' }}>
              Nenhum militar encontrado.
            </div>
          )}
        </div>
      )}
    </Layout>
  );
};

export default ConsultarPessoas;
