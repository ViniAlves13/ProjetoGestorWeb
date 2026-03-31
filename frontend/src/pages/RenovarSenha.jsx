import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import Layout from '../components/Layout/Layout';
import api from '../services/api';

const RenovarSenha = () => {
  const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);
  const toast = useRef(null);
  const navigate = useNavigate();

  const handleChange = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.newPassword !== form.confirmPassword) {
      toast.current.show({ severity: 'error', summary: 'Erro', detail: 'As senhas não conferem', life: 3000 });
      return;
    }
    if (form.newPassword.length < 6) {
      toast.current.show({ severity: 'warn', summary: 'Aviso', detail: 'A nova senha deve ter pelo menos 6 caracteres', life: 3000 });
      return;
    }
    setLoading(true);
    try {
      await api.put('/auth/renew-password', {
        currentPassword: form.currentPassword,
        newPassword: form.newPassword
      });
      toast.current.show({ severity: 'success', summary: 'Sucesso', detail: 'Senha alterada com sucesso!', life: 3000 });
      setForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setTimeout(() => navigate('/home'), 2000);
    } catch (err) {
      toast.current.show({ severity: 'error', summary: 'Erro', detail: err.response?.data?.message || 'Erro ao alterar senha', life: 3000 });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <Toast ref={toast} />
      <div className="renovar-senha-card">
        <h2><i className="pi pi-key" style={{ marginRight: 8 }} />Renovar Senha</h2>
        <form onSubmit={handleSubmit}>
          <div className="modal-field-group">
            <div>
              <label>Senha Atual</label>
              <Password
                value={form.currentPassword}
                onChange={(e) => handleChange('currentPassword', e.target.value)}
                feedback={false}
                toggleMask
                inputStyle={{ width: '100%' }}
                style={{ width: '100%' }}
              />
            </div>
            <div>
              <label>Nova Senha</label>
              <Password
                value={form.newPassword}
                onChange={(e) => handleChange('newPassword', e.target.value)}
                toggleMask
                inputStyle={{ width: '100%' }}
                style={{ width: '100%' }}
              />
            </div>
            <div>
              <label>Confirmar Nova Senha</label>
              <Password
                value={form.confirmPassword}
                onChange={(e) => handleChange('confirmPassword', e.target.value)}
                feedback={false}
                toggleMask
                inputStyle={{ width: '100%' }}
                style={{ width: '100%' }}
              />
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
              <Button label="Cancelar" icon="pi pi-times" text type="button" onClick={() => navigate('/home')} />
              <Button label="Alterar Senha" icon="pi pi-check" type="submit" loading={loading} style={{ background: '#1565c0', border: 'none' }} />
            </div>
          </div>
        </form>
      </div>
    </Layout>
  );
};

export default RenovarSenha;
