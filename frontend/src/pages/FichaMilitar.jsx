import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { Accordion, AccordionTab } from 'primereact/accordion';
import { Button } from 'primereact/button';
import { Calendar } from 'primereact/calendar';
import { addLocale } from 'primereact/api';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Toast } from 'primereact/toast';
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';
import Layout from '../components/Layout/Layout';
import { useAuth } from '../context/AuthContext';
import { canEdit, canDelete, canCreate } from '../utils/permissions';
import api from '../services/api';

addLocale('pt', {
  firstDayOfWeek: 0,
  dayNames: ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'],
  dayNamesShort: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
  dayNamesMin: ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'],
  monthNames: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'],
  monthNamesShort: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
  today: 'Hoje',
  clear: 'Limpar',
});

const subSections = [
  'I - DADOS FUNCIONAIS',
  'II - SITUAÇÕES FUNCIONAIS',
  'III - INCLUSÃO NA INSTITUIÇÃO',
  'IV - PARTICULARIDADES FÍSICAS',
  'V - MOVIMENTAÇÕES',
  'VI - COMPOSIÇÃO DE CONSELHO DE JUSTIÇA JUNTO À JME',
  'VII - CONDECORAÇÕES',
  'VIII - DESLOCAMENTO EM SERVIÇO',
  'IX - DISPENSAS E LICENÇAS',
  'X - ELOGIOS',
  'XI - GRATIFICAÇÕES E INDENIZAÇÕES',
  'XII - QUALIFICAÇÕES PARA O CARGO POLICIAL MILITAR',
  'XIII - INTERNAÇÕES HOSPITALARES',
  'XIX - PROCESSOS E PROCEDIMENTOS ADMINISTRATIVOS',
  'XV - PROMOÇÃO',
  'XVI - PUNIÇÕES DISCIPLINARES',
  'XVII - TEMPO DE SERVIÇO',
  'XVIII - AVERBAÇÕES DE TEMPO DE SERVIÇO',
  'XIX - EQUIPAMENTO DE PROTEÇÃO INDIVIDUAL'
];

const FichaMilitar = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useRef(null);

  const isEditingRoute = new URLSearchParams(location.search).get('edit') === 'true';
  const hasEditMode = canEdit(user) && isEditingRoute;
  const hasCreateMode = canCreate(user) && isEditingRoute;
  const hasDeleteMode = canDelete(user) && isEditingRoute;

  const [militar, setMilitar] = useState(null);
  const [outrasInfos, setOutrasInfos] = useState([]);
  const [loadingMilitar, setLoadingMilitar] = useState(true);
  const [printAll, setPrintAll] = useState(false);
  const [funcionalOpen, setFuncionalOpen] = useState(false);
  const [searchTermOutras, setSearchTermOutras] = useState('');
  const [tempSearchOutras, setTempSearchOutras] = useState('');

  // Modal Editar Militar
  const [showEditModal, setShowEditModal] = useState(false);
  const [editData, setEditData] = useState({});

  // Modal Outras Informações
  const [showOutrasModal, setShowOutrasModal] = useState(false);
  const [outrasModalMode, setOutrasModalMode] = useState('create');
  const [outrasModalData, setOutrasModalData] = useState({ id: null, data: '', publicacao: '' });

  useEffect(() => {
    fetchMilitar();
    fetchOutrasInfos();
  }, [id]);

  const fetchMilitar = async () => {
    setLoadingMilitar(true);
    try {
      const res = await api.get(`/militares/${id}`);
      setMilitar(res.data.militar);
      setEditData(res.data.militar);
    } catch (err) {
      toast.current.show({ severity: 'error', summary: 'Erro', detail: 'Militar não encontrado', life: 3000 });
      navigate('/consultar-pessoas');
    } finally {
      setLoadingMilitar(false);
    }
  };

  const fetchOutrasInfos = async () => {
    try {
      const res = await api.get(`/outras-informacoes/${id}`);
      setOutrasInfos(res.data.infos || []);
    } catch (err) {
      console.error('Erro ao buscar outras informações');
    }
  };

  const parseDate = (str) => {
    if (!str) return new Date(0);
    const parts = str.split('/');
    if (parts.length === 3) {
      const [d, m, y] = parts;
      return new Date(`${y}-${m.padStart(2,'0')}-${d.padStart(2,'0')}`);
    }
    return new Date(0);
  };

  const filteredOutrasInfos = outrasInfos
    .filter(info => {
      if (!searchTermOutras) return true;
      const term = searchTermOutras.toLowerCase();
      const dataMatch = info.data && info.data.toLowerCase().includes(term);
      const pubMatch = info.publicacao && info.publicacao.toLowerCase().includes(term);
      return dataMatch || pubMatch;
    })
    .sort((a, b) => parseDate(b.data) - parseDate(a.data));

  const handleSearchOutras = () => {
    setSearchTermOutras(tempSearchOutras);
  };

  const handleDataChange = (e) => {
    let raw = e.target.value.replace(/\D/g, '').slice(0, 8); // only digits, max 8
    let formatted = raw;
    if (raw.length > 4) {
      formatted = raw.slice(0, 2) + '/' + raw.slice(2, 4) + '/' + raw.slice(4);
    } else if (raw.length > 2) {
      formatted = raw.slice(0, 2) + '/' + raw.slice(2);
    }
    setOutrasModalData(prev => ({ ...prev, data: formatted }));
  };

  // === Editar Militar ===
  const handleSaveEdit = async () => {
    try {
      await api.put(`/militares/${id}`, editData);
      toast.current.show({ severity: 'success', summary: 'Sucesso', detail: 'Dados atualizados!', life: 3000 });
      setShowEditModal(false);
      fetchMilitar();
    } catch (err) {
      toast.current.show({ severity: 'error', summary: 'Erro', detail: err.response?.data?.message || 'Erro ao atualizar', life: 3000 });
    }
  };

  // === Outras Informações ===
  const handleCreateOutras = () => {
    setOutrasModalMode('create');
    setOutrasModalData({ id: null, data: '', publicacao: '' });
    setShowOutrasModal(true);
  };

  const handleEditOutras = (info) => {
    setOutrasModalMode('edit');
    setOutrasModalData({ id: info._id, data: info.data, publicacao: info.publicacao });
    setShowOutrasModal(true);
  };

  const handleSaveOutras = async () => {
    try {
      if (outrasModalMode === 'create') {
        await api.post('/outras-informacoes', {
          militarId: id,
          data: outrasModalData.data,
          publicacao: outrasModalData.publicacao
        });
        toast.current.show({ severity: 'success', summary: 'Sucesso', detail: 'Informação cadastrada!', life: 3000 });
      } else {
        await api.put(`/outras-informacoes/${outrasModalData.id}`, {
          data: outrasModalData.data,
          publicacao: outrasModalData.publicacao
        });
        toast.current.show({ severity: 'success', summary: 'Sucesso', detail: 'Informação atualizada!', life: 3000 });
      }
      setShowOutrasModal(false);
      fetchOutrasInfos();
    } catch (err) {
      toast.current.show({ severity: 'error', summary: 'Erro', detail: err.response?.data?.message || 'Erro ao salvar', life: 3000 });
    }
  };

  const handleDeleteOutras = (infoId) => {
    confirmDialog({
      message: 'Esta ação não poderá ser desfeita. Deseja prosseguir com a exclusão desta informação?',
      header: 'Confirmar Exclusão',
      icon: 'pi pi-trash',
      acceptLabel: 'Sim, excluir',
      rejectLabel: 'Cancelar',
      acceptClassName: 'p-button-danger',
      rejectClassName: 'p-button-text',
      accept: async () => {
        try {
          await api.delete(`/outras-informacoes/${infoId}`);
          toast.current.show({ severity: 'success', summary: 'Excluído', detail: 'Informação removida!', life: 3000 });
          fetchOutrasInfos();
        } catch (err) {
          toast.current.show({ severity: 'error', summary: 'Erro', detail: 'Erro ao excluir', life: 3000 });
        }
      }
    });
  };

  const formatCPF = (cpf) => {
    if (!cpf) return '';
    const digits = cpf.replace(/\D/g, '');
    return digits.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1$2$3$4');
  };

  if (loadingMilitar) {
    return (
      <Layout>
        <div style={{ textAlign: 'center', padding: 60 }}>
          <i className="pi pi-spin pi-spinner" style={{ fontSize: '2rem', color: '#1565c0' }} />
        </div>
      </Layout>
    );
  }

  if (!militar) return null;

  return (
    <Layout>
      <Toast ref={toast} />
      <ConfirmDialog />

      {/* Top bar with PDF button and Voltar button */}
      <div className="ficha-top-bar">
        <div className="ficha-top-bar-left">
          <Button
            label="Gerar PDF único"
            icon="pi pi-file-pdf"
            className="btn-gerar-pdf"
            size="small"
          />
        </div>
        <div className="ficha-top-bar-right">
          <label className="checkbox-imprimir">
            <input type="checkbox" checked={printAll} onChange={(e) => setPrintAll(e.target.checked)} />
            Selecione para imprimir toda a ficha
          </label>
          <Button
            label="Voltar"
            className="btn-voltar"
            size="small"
            onClick={() => navigate(-1)}
          />
        </div>
      </div>

      {/* Title */}
      <h2 className="ficha-title">FICHA FUNCIONAL</h2>

      {/* Personal Info Card */}
      <div className="ficha-personal-card">
        <div className="ficha-personal-content">
          {/* Info Columns Sem a Foto */}

          {/* Info Columns */}
          <div className="ficha-info-columns">
            {/* Left Column */}
            <div className="ficha-info-col">
              <div className="ficha-info-row">
                <span className="fi-label">Nome Completo: </span>
                <span className="fi-value">{militar.nome || '—'}</span>
              </div>
              <div className="ficha-info-row">
                <span className="fi-label">CPF: </span>
                <span className="fi-value">{formatCPF(militar.cpf)}</span>
              </div>
              <div className="ficha-info-row">
                <span className="fi-label">RG Militar: </span>
                <span className="fi-value">{militar.rgMilitar || '—'}</span>
              </div>
              <div className="ficha-info-row">
                <span className="fi-label">RG/CIVIL: </span>
                <span className="fi-value">{militar.rg || '—'}</span>
              </div>
              <div className="ficha-info-row">
                <span className="fi-label">CNH: </span>
                <span className="fi-value">{militar.cnh || '—'}</span>
                {militar.cnhCategoria && (
                  <>
                    <span className="fi-label"> Categoria: </span>
                    <span className="fi-value">{militar.cnhCategoria}</span>
                  </>
                )}
                {militar.cnhValidade && (
                  <>
                    <span className="fi-label"> Validade: </span>
                    <span className="fi-value">{militar.cnhValidade}</span>
                  </>
                )}
              </div>
              <div className="ficha-info-row">
                <span className="fi-label">Cartão SUS: </span>
                <span className="fi-value">{militar.cartaoSUS || '—'}</span>
              </div>
              <div className="ficha-info-row">
                <span className="fi-label">Título de eleitor: </span>
                <span className="fi-value">{militar.tituloEleitor || '—'}</span>
                {militar.zonaEleitor && (
                  <>
                    <span className="fi-label"> Zona: </span>
                    <span className="fi-value">{militar.zonaEleitor}</span>
                  </>
                )}
                {militar.secaoEleitor && (
                  <>
                    <span className="fi-label"> Seção: </span>
                    <span className="fi-value">{militar.secaoEleitor}</span>
                  </>
                )}
              </div>
              <div className="ficha-info-row">
                <span className="fi-label">Data de nascimento: </span>
                <span className="fi-value">{militar.dataNascimento || '—'}</span>
              </div>
              <div className="ficha-info-row">
                <span className="fi-label">Naturalidade: </span>
                <span className="fi-value">{militar.naturalidade || '—'}</span>
              </div>
              <div className="ficha-info-row">
                <span className="fi-label">Nacionalidade: </span>
                <span className="fi-value">{militar.nacionalidade || 'BRASILEIRO'}</span>
              </div>
            </div>

            {/* Right Column */}
            <div className="ficha-info-col">
              <div className="ficha-info-row">
                <span className="fi-label">Estado civil: </span>
                <span className="fi-value">{militar.estadoCivil || '—'}</span>
              </div>
              <div className="ficha-info-row">
                <span className="fi-label">Religião: </span>
                <span className="fi-value">{militar.religiao || '—'}</span>
              </div>
              <div className="ficha-info-row">
                <span className="fi-label">Sexo: </span>
                <span className="fi-value">{militar.sexo || '—'}</span>
              </div>
              <div className="ficha-info-row">
                <span className="fi-label">Cor/raça: </span>
                <span className="fi-value">{militar.corRaca || '—'}</span>
              </div>
              <div className="ficha-info-row">
                <span className="fi-label">Escolaridade: </span>
                <span className="fi-value">{militar.escolaridade || '—'}</span>
              </div>
              <div className="ficha-info-row">
                <span className="fi-label">Habilidade Profissional: </span>
                <span className="fi-value">{militar.habilidadeProfissional || '—'}</span>
              </div>
              <div className="ficha-info-row">
                <span className="fi-label">Habilidade esportiva: </span>
                <span className="fi-value">{militar.habilidadeEsportiva || '—'}</span>
              </div>
              <div className="ficha-info-row">
                <span className="fi-label">Formação superior: </span>
                <span className="fi-value">{militar.formacaoSuperior || '—'}</span>
              </div>
              <div className="ficha-info-row">
                <span className="fi-label">Plano de saúde: </span>
                <span className="fi-value">{militar.planoSaude || '—'}</span>
              </div>
              <div className="ficha-info-row">
                <span className="fi-label">Sub judice: </span>
                <span className="fi-value">{militar.subJudice || 'NÃO'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Edit button */}
        {hasEditMode && (
          <div style={{ textAlign: 'right', marginTop: 10 }}>
            <Button
              icon="pi pi-pencil"
              label="Editar Informações"
              size="small"
              className="btn-editar"
              onClick={() => setShowEditModal(true)}
            />
          </div>
        )}
      </div>

      {/* I - INFORMAÇÕES PESSOAIS */}
      <Accordion multiple activeIndex={[]} className="accordion-blue" style={{ marginBottom: 2 }}>
        <AccordionTab header="I - INFORMAÇÕES PESSOAIS">
          <div style={{ padding: '14px 18px', fontSize: '0.82rem' }}>
            <div className="ficha-info-row">
              <span className="fi-label">Nome: </span>
              <span className="fi-value">{militar.nome}</span>
            </div>
            <div className="ficha-info-row">
              <span className="fi-label">CPF: </span>
              <span className="fi-value">{formatCPF(militar.cpf)}</span>
            </div>
            <div className="ficha-info-row">
              <span className="fi-label">Posto/Graduação: </span>
              <span className="fi-value">{militar.posto || '—'}</span>
            </div>
            <div className="ficha-info-row">
              <span className="fi-label">RG: </span>
              <span className="fi-value">{militar.rg || '—'}</span>
            </div>
          </div>
        </AccordionTab>
      </Accordion>

      {/* II - INFORMAÇÕES FUNCIONAIS */}
      <div style={{ marginBottom: 2 }}>
        <div
          className="funcional-header"
          onClick={() => setFuncionalOpen(!funcionalOpen)}
        >
          <i className={`pi pi-chevron-${funcionalOpen ? 'down' : 'right'}`} style={{ fontSize: '0.7rem' }} />
          <span>II - INFORMAÇÕES FUNCIONAIS</span>
        </div>
        {funcionalOpen && (
          <div style={{ background: 'white', border: '1px solid #e0e0e0', borderTop: 'none' }}>
            {/* Sub-sections within Informações Funcionais */}
            <Accordion multiple activeIndex={[]} className="accordion-blue">
              {subSections.map((section, idx) => (
                <AccordionTab key={idx} header={section}>
                  <div style={{ padding: '14px 18px', fontSize: '0.82rem', color: '#757575' }}>
                    Sem registros cadastrados.
                  </div>
                </AccordionTab>
              ))}
              <AccordionTab
                header={
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                    <span>XX - OUTRAS INFORMAÇÕES</span>
                    {hasCreateMode && (
                      <Button
                        icon="pi pi-plus"
                        label="Adicionar"
                        className="btn-adicionar"
                        onClick={(e) => { e.stopPropagation(); handleCreateOutras(); }}
                      />
                    )}
                  </div>
                }
              >
                <div style={{ background: 'white' }}>
                  {outrasInfos.length > 0 && (
                    <div style={{ padding: '10px 18px', borderBottom: '1px solid #e0e0e0', background: '#f8f9fa', display: 'flex', justifyContent: 'flex-start' }}>
                      <div className="p-inputgroup" style={{ width: '280px', maxWidth: '100%' }}>
                        <InputText
                          placeholder="Pesquisar..."
                          value={tempSearchOutras}
                          onChange={(e) => {
                            setTempSearchOutras(e.target.value);
                            if (e.target.value === '') setSearchTermOutras('');
                          }}
                          onKeyDown={(e) => { if (e.key === 'Enter') handleSearchOutras(); }}
                          style={{
                            borderTopLeftRadius: '25px',
                            borderBottomLeftRadius: '25px',
                            paddingLeft: '1rem',
                            height: '32px',
                            fontSize: '0.8rem',
                            lineHeight: '32px',
                            display: 'flex',
                            alignItems: 'center',
                          }}
                        />
                        <Button
                          icon="pi pi-search"
                          onClick={handleSearchOutras}
                          style={{
                            backgroundColor: '#1565c0',
                            borderColor: '#1565c0',
                            borderTopRightRadius: '25px',
                            borderBottomRightRadius: '25px',
                            width: '36px',
                            height: '32px',
                            padding: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        />
                      </div>
                    </div>
                  )}
                  {filteredOutrasInfos.length === 0 ? (
                    <div style={{ padding: '14px 18px', color: '#757575', fontSize: '0.82rem' }}>
                      Nenhuma informação encontrada.
                    </div>
                  ) : (
                    filteredOutrasInfos.map((info) => (
                      <div key={info._id} className="outras-info-item">
                        <div style={{ flex: 1 }}>
                          <div><strong>Data:</strong> {info.data}</div>
                          <div><strong>Publicação:</strong> {info.publicacao}</div>
                        </div>
                        {hasEditMode && (
                          <div className="outras-info-acoes">
                            <Button
                              icon="pi pi-pencil"
                              className="btn-action-edit"
                              onClick={() => handleEditOutras(info)}
                              tooltip="Editar"
                            />
                            {hasDeleteMode && (
                              <Button
                                icon="pi pi-trash"
                                className="btn-action-delete"
                                onClick={() => handleDeleteOutras(info._id)}
                                tooltip="Excluir"
                              />
                            )}
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </AccordionTab>
            </Accordion>
          </div>
        )}
      </div>

      {/* A seção XX - OUTRAS INFORMAÇÕES foi movida para dentro do menu II - INFORMAÇÕES FUNCIONAIS */}

      {/* Modal Editar Militar */}
      <Dialog
        header={
          <div className="edit-modal-header">
            <i className="pi pi-user-edit" />
            <span>Editar Informações Pessoais</span>
          </div>
        }
        visible={showEditModal}
        style={{ width: '860px' }}
        onHide={() => setShowEditModal(false)}
        className="edit-modal"
        footer={
          <div className="edit-modal-footer">
            <Button
              label="Cancelar"
              icon="pi pi-times"
              className="edit-modal-btn-cancel"
              onClick={() => setShowEditModal(false)}
            />
            <Button
              label="Salvar Alterações"
              icon="pi pi-check"
              className="edit-modal-btn-save"
              onClick={handleSaveEdit}
            />
          </div>
        }
      >
        <div className="edit-modal-body">
          {/* Seção 1: Dados Pessoais */}
          <div className="edit-section">
            <div className="edit-section-header">
              <i className="pi pi-user" />
              <span>Dados Pessoais</span>
            </div>
            <div className="edit-section-grid">
              <div className="edit-field full-width">
                <label>Nome Completo</label>
                <InputText value={editData.nome || ''} onChange={(e) => setEditData(prev => ({ ...prev, nome: e.target.value }))} />
              </div>
              <div className="edit-field">
                <label>Posto/Graduação</label>
                <InputText value={editData.posto || ''} onChange={(e) => setEditData(prev => ({ ...prev, posto: e.target.value }))} />
              </div>
              <div className="edit-field">
                <label>RG Civil</label>
                <InputText value={editData.rg || ''} onChange={(e) => setEditData(prev => ({ ...prev, rg: e.target.value }))} />
              </div>
              <div className="edit-field">
                <label>RG Militar</label>
                <InputText value={editData.rgMilitar || ''} onChange={(e) => setEditData(prev => ({ ...prev, rgMilitar: e.target.value }))} />
              </div>
              <div className="edit-field">
                <label>Data de Nascimento</label>
                <InputText value={editData.dataNascimento || ''} onChange={(e) => setEditData(prev => ({ ...prev, dataNascimento: e.target.value }))} placeholder="DD/MM/AAAA" />
              </div>
              <div className="edit-field">
                <label>Sexo</label>
                <InputText value={editData.sexo || ''} onChange={(e) => setEditData(prev => ({ ...prev, sexo: e.target.value }))} />
              </div>
              <div className="edit-field">
                <label>Estado Civil</label>
                <InputText value={editData.estadoCivil || ''} onChange={(e) => setEditData(prev => ({ ...prev, estadoCivil: e.target.value }))} />
              </div>
              <div className="edit-field">
                <label>Cor/Raça</label>
                <InputText value={editData.corRaca || ''} onChange={(e) => setEditData(prev => ({ ...prev, corRaca: e.target.value }))} />
              </div>
              <div className="edit-field">
                <label>Religião</label>
                <InputText value={editData.religiao || ''} onChange={(e) => setEditData(prev => ({ ...prev, religiao: e.target.value }))} />
              </div>
              <div className="edit-field">
                <label>Nacionalidade</label>
                <InputText value={editData.nacionalidade || ''} onChange={(e) => setEditData(prev => ({ ...prev, nacionalidade: e.target.value }))} />
              </div>
            </div>
          </div>

          {/* Seção 2: Documentos */}
          <div className="edit-section">
            <div className="edit-section-header blue">
              <i className="pi pi-id-card" />
              <span>Documentos</span>
            </div>
            <div className="edit-section-grid">
              <div className="edit-field">
                <label>CNH</label>
                <InputText value={editData.cnh || ''} onChange={(e) => setEditData(prev => ({ ...prev, cnh: e.target.value }))} />
              </div>
              <div className="edit-field">
                <label>Categoria CNH</label>
                <InputText value={editData.cnhCategoria || ''} onChange={(e) => setEditData(prev => ({ ...prev, cnhCategoria: e.target.value }))} />
              </div>
              <div className="edit-field">
                <label>Validade CNH</label>
                <InputText value={editData.cnhValidade || ''} onChange={(e) => setEditData(prev => ({ ...prev, cnhValidade: e.target.value }))} placeholder="DD/MM/AAAA" />
              </div>
              <div className="edit-field">
                <label>Cartão SUS</label>
                <InputText value={editData.cartaoSUS || ''} onChange={(e) => setEditData(prev => ({ ...prev, cartaoSUS: e.target.value }))} />
              </div>
              <div className="edit-field">
                <label>Título de Eleitor</label>
                <InputText value={editData.tituloEleitor || ''} onChange={(e) => setEditData(prev => ({ ...prev, tituloEleitor: e.target.value }))} />
              </div>
              <div className="edit-field">
                <label>Zona Eleitoral</label>
                <InputText value={editData.zonaEleitor || ''} onChange={(e) => setEditData(prev => ({ ...prev, zonaEleitor: e.target.value }))} />
              </div>
              <div className="edit-field">
                <label>Seção Eleitoral</label>
                <InputText value={editData.secaoEleitor || ''} onChange={(e) => setEditData(prev => ({ ...prev, secaoEleitor: e.target.value }))} />
              </div>
            </div>
          </div>

          {/* Seção 3: Localidade */}
          <div className="edit-section">
            <div className="edit-section-header green">
              <i className="pi pi-map-marker" />
              <span>Localidade</span>
            </div>
            <div className="edit-section-grid">
              <div className="edit-field">
                <label>Naturalidade</label>
                <InputText value={editData.naturalidade || ''} onChange={(e) => setEditData(prev => ({ ...prev, naturalidade: e.target.value }))} />
              </div>
              <div className="edit-field">
                <label>Plano de Saúde</label>
                <InputText value={editData.planoSaude || ''} onChange={(e) => setEditData(prev => ({ ...prev, planoSaude: e.target.value }))} />
              </div>
              <div className="edit-field">
                <label>Sub Judice</label>
                <InputText value={editData.subJudice || ''} onChange={(e) => setEditData(prev => ({ ...prev, subJudice: e.target.value }))} />
              </div>
            </div>
          </div>

          {/* Seção 4: Qualificações */}
          <div className="edit-section">
            <div className="edit-section-header amber">
              <i className="pi pi-star" />
              <span>Qualificações</span>
            </div>
            <div className="edit-section-grid">
              <div className="edit-field">
                <label>Escolaridade</label>
                <InputText value={editData.escolaridade || ''} onChange={(e) => setEditData(prev => ({ ...prev, escolaridade: e.target.value }))} />
              </div>
              <div className="edit-field">
                <label>Formação Superior</label>
                <InputText value={editData.formacaoSuperior || ''} onChange={(e) => setEditData(prev => ({ ...prev, formacaoSuperior: e.target.value }))} />
              </div>
              <div className="edit-field">
                <label>Habilidade Profissional</label>
                <InputText value={editData.habilidadeProfissional || ''} onChange={(e) => setEditData(prev => ({ ...prev, habilidadeProfissional: e.target.value }))} />
              </div>
              <div className="edit-field">
                <label>Habilidade Esportiva</label>
                <InputText value={editData.habilidadeEsportiva || ''} onChange={(e) => setEditData(prev => ({ ...prev, habilidadeEsportiva: e.target.value }))} />
              </div>
            </div>
          </div>

          {/* Seção 5: Dados Funcionais */}
          <div className="edit-section">
            <div className="edit-section-header red">
              <i className="pi pi-briefcase" />
              <span>Dados Funcionais</span>
            </div>
            <div className="edit-section-grid">
              <div className="edit-field">
                <label>Unidade de Lotação</label>
                <InputText value={editData.unidadeLotacao || ''} onChange={(e) => setEditData(prev => ({ ...prev, unidadeLotacao: e.target.value }))} />
              </div>
              <div className="edit-field">
                <label>Unidade de Atividade</label>
                <InputText value={editData.unidadeAtividade || ''} onChange={(e) => setEditData(prev => ({ ...prev, unidadeAtividade: e.target.value }))} />
              </div>
              <div className="edit-field full-width">
                <label>Função</label>
                <InputText value={editData.funcao || ''} onChange={(e) => setEditData(prev => ({ ...prev, funcao: e.target.value }))} />
              </div>
              <div className="edit-field">
                <label>Situação Funcional</label>
                <InputText value={editData.situacaoFuncional || ''} onChange={(e) => setEditData(prev => ({ ...prev, situacaoFuncional: e.target.value }))} />
              </div>
              <div className="edit-field">
                <label>Comportamento Disciplinar</label>
                <InputText value={editData.comportamentoDisciplinar || ''} onChange={(e) => setEditData(prev => ({ ...prev, comportamentoDisciplinar: e.target.value }))} />
              </div>
              <div className="edit-field">
                <label>Setor de Atividade</label>
                <InputText value={editData.setorAtividade || ''} onChange={(e) => setEditData(prev => ({ ...prev, setorAtividade: e.target.value }))} />
              </div>
              <div className="edit-field">
                <label>Função na Unidade</label>
                <InputText value={editData.funcaoUnidade || ''} onChange={(e) => setEditData(prev => ({ ...prev, funcaoUnidade: e.target.value }))} />
              </div>
            </div>
          </div>
        </div>
      </Dialog>

      {/* Modal Outras Informações */}
      <Dialog
        header={
          <div className="edit-modal-header">
            <i className={outrasModalMode === 'create' ? 'pi pi-file-plus' : 'pi pi-file-edit'} />
            <span>{outrasModalMode === 'create' ? 'Nova Informação' : 'Editar Informação'}</span>
          </div>
        }
        visible={showOutrasModal}
        style={{ width: '600px' }}
        onHide={() => setShowOutrasModal(false)}
        className="edit-modal"
        footer={
          <div className="edit-modal-footer">
            <Button
              label="Cancelar"
              icon="pi pi-times"
              className="edit-modal-btn-cancel"
              onClick={() => setShowOutrasModal(false)}
            />
            <Button
              label="Salvar"
              icon="pi pi-check"
              className="edit-modal-btn-save"
              onClick={handleSaveOutras}
            />
          </div>
        }
      >
        <div className="edit-modal-body">
          <div className="edit-section">
            <div className="edit-section-header blue">
              <i className="pi pi-align-left" />
              <span>Detalhes da Publicação</span>
            </div>
            <div className="edit-section-grid">
              <div className="edit-field full-width">
                <label>Data</label>
                <Calendar
                  value={outrasModalData.data
                    ? (() => {
                        const [d, m, y] = outrasModalData.data.split('/');
                        if (!d || !m || !y || y.length < 4) return null;
                        return new Date(parseInt(y), parseInt(m) - 1, parseInt(d));
                      })()
                    : null
                  }
                  onChange={(e) => {
                    if (e.value) {
                      const d = e.value;
                      const day = String(d.getDate()).padStart(2, '0');
                      const mon = String(d.getMonth() + 1).padStart(2, '0');
                      const yr = d.getFullYear();
                      setOutrasModalData(prev => ({ ...prev, data: `${day}/${mon}/${yr}` }));
                    } else {
                      setOutrasModalData(prev => ({ ...prev, data: '' }));
                    }
                  }}
                  dateFormat="dd/mm/yy"
                  locale="pt"
                  showIcon
                  showButtonBar
                  appendTo="self"
                  placeholder="DD/MM/AAAA"
                  panelClassName="calendar-compact"
                  style={{ width: '100%' }}
                  inputStyle={{ letterSpacing: '0.05em' }}
                />
              </div>
              <div className="edit-field full-width">
                <label style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Publicação</span>
                  <span style={{ fontWeight: 400, fontSize: '0.72rem', color: outrasModalData.publicacao.length >= 480 ? '#e53935' : '#999' }}>
                    {outrasModalData.publicacao.length}/500
                  </span>
                </label>
                <InputTextarea
                  value={outrasModalData.publicacao}
                  onChange={(e) => {
                    if (e.target.value.length <= 500) {
                      setOutrasModalData(prev => ({ ...prev, publicacao: e.target.value }));
                    }
                  }}
                  rows={10}
                  placeholder="Texto da publicação..."
                  style={{ width: '100%', resize: 'vertical', minHeight: '120px' }}
                />
              </div>
            </div>
          </div>
        </div>
      </Dialog>
    </Layout>
  );
};

export default FichaMilitar;
