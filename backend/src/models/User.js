const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  cpf: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    select: false
  },
  role: {
    type: String,
    enum: ['superuser', 'admin', 'user'],
    default: 'user'
  },
  nome: { type: String, required: true },
  posto: { type: String },
  rg: { type: String },
  rgMilitar: { type: String },
  graduacao: { type: String },
  unidadeLotacao: { type: String },
  unidadeAtividade: { type: String },
  funcao: { type: String },
  situacaoFuncional: { type: String },
  comportamentoDisciplinar: { type: String },
  setorAtividade: { type: String },
  funcaoUnidade: { type: String },
  diariasInfo: { type: String, default: 'Parabéns, você não possui nenhuma pendência no SIAFE.' },
  atividade: { type: String },
  tempoServico: { type: String },
  // Campos pessoais da Ficha Funcional
  cnh: { type: String },
  cnhCategoria: { type: String },
  cnhValidade: { type: String },
  cartaoSUS: { type: String },
  tituloEleitor: { type: String },
  zonaEleitor: { type: String },
  secaoEleitor: { type: String },
  dataNascimento: { type: String },
  naturalidade: { type: String },
  nacionalidade: { type: String, default: 'BRASILEIRO' },
  estadoCivil: { type: String },
  religiao: { type: String },
  sexo: { type: String },
  corRaca: { type: String },
  escolaridade: { type: String },
  habilidadeProfissional: { type: String },
  habilidadeEsportiva: { type: String },
  formacaoSuperior: { type: String },
  planoSaude: { type: String },
  subJudice: { type: String, default: 'NÃO' },
  createdAt: { type: Date, default: Date.now }
});

// Hash senha antes de salvar
UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Método para comparar senha
UserSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', UserSchema);
