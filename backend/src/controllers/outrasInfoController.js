const OutrasInformacoes = require('../models/OutrasInformacoes');

// @desc  Listar outras informações de um militar
// @route GET /api/outras-informacoes/:militarId
const getOutrasInfo = async (req, res) => {
  try {
    const infos = await OutrasInformacoes.find({ militarId: req.params.militarId })
      .populate('criadoPor', 'nome')
      .populate('atualizadoPor', 'nome')
      .sort({ data: -1 });
    res.json({ infos });
  } catch (error) {
    res.status(500).json({ message: 'Erro no servidor' });
  }
};

// @desc  Criar nova informação
// @route POST /api/outras-informacoes
const createOutrasInfo = async (req, res) => {
  try {
    const { militarId, data, publicacao } = req.body;

    if (!militarId || !data || !publicacao) {
      return res.status(400).json({ message: 'Campos obrigatórios: militarId, data, publicacao' });
    }

    const info = await OutrasInformacoes.create({
      militarId,
      data,
      publicacao,
      criadoPor: req.user._id
    });

    res.status(201).json({ info, message: 'Informação cadastrada com sucesso' });
  } catch (error) {
    res.status(500).json({ message: 'Erro no servidor' });
  }
};

// @desc  Atualizar informação
// @route PUT /api/outras-informacoes/:id
const updateOutrasInfo = async (req, res) => {
  try {
    const { data, publicacao } = req.body;
    const info = await OutrasInformacoes.findByIdAndUpdate(
      req.params.id,
      { data, publicacao, atualizadoPor: req.user._id, updatedAt: Date.now() },
      { new: true }
    );

    if (!info) {
      return res.status(404).json({ message: 'Informação não encontrada' });
    }

    res.json({ info, message: 'Informação atualizada com sucesso' });
  } catch (error) {
    res.status(500).json({ message: 'Erro no servidor' });
  }
};

// @desc  Deletar informação
// @route DELETE /api/outras-informacoes/:id
const deleteOutrasInfo = async (req, res) => {
  try {
    const info = await OutrasInformacoes.findByIdAndDelete(req.params.id);
    if (!info) {
      return res.status(404).json({ message: 'Informação não encontrada' });
    }
    res.json({ message: 'Informação removida com sucesso' });
  } catch (error) {
    res.status(500).json({ message: 'Erro no servidor' });
  }
};

module.exports = { getOutrasInfo, createOutrasInfo, updateOutrasInfo, deleteOutrasInfo };
