const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Gerar JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE
  });
};

// @desc  Login com CPF e senha
// @route POST /api/auth/login
const login = async (req, res) => {
  try {
    const { cpf, password } = req.body;

    if (!cpf || !password) {
      return res.status(400).json({ message: 'CPF e senha são obrigatórios' });
    }

    // Buscar usuário pelo CPF (incluindo o campo password)
    const user = await User.findOne({ cpf: cpf.replace(/\D/g, '') }).select('+password');

    if (!user) {
      return res.status(401).json({ message: 'CPF ou senha inválidos' });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'CPF ou senha inválidos' });
    }

    const token = generateToken(user._id);

    res.json({
      token,
      user: {
        id: user._id,
        nome: user.nome,
        cpf: user.cpf,
        role: user.role,
        posto: user.posto,
        rg: user.rg,
        unidadeLotacao: user.unidadeLotacao,
        unidadeAtividade: user.unidadeAtividade,
        funcao: user.funcao,
        situacaoFuncional: user.situacaoFuncional,
        comportamentoDisciplinar: user.comportamentoDisciplinar,
        setorAtividade: user.setorAtividade,
        funcaoUnidade: user.funcaoUnidade,
        diariasInfo: user.diariasInfo,
        tempoServico: user.tempoServico,
        atividade: user.atividade
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erro no servidor' });
  }
};

// @desc  Obter usuário logado
// @route GET /api/auth/me
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.json({ user });
  } catch (error) {
    res.status(500).json({ message: 'Erro no servidor' });
  }
};

// @desc  Renovar senha
// @route PUT /api/auth/renew-password
const renewPassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user.id).select('+password');

    const isMatch = await user.matchPassword(currentPassword);
    if (!isMatch) {
      return res.status(400).json({ message: 'Senha atual incorreta' });
    }

    user.password = newPassword;
    await user.save();

    res.json({ message: 'Senha alterada com sucesso' });
  } catch (error) {
    res.status(500).json({ message: 'Erro no servidor' });
  }
};

module.exports = { login, getMe, renewPassword };
