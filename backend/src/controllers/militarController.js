const User = require('../models/User');

// @desc  Listar todos os militares
// @route GET /api/militares
const getMilitares = async (req, res) => {
  try {
    const { unidade, opcao, q } = req.query;
    let filter = {};

    if (unidade) {
      filter.$or = [
        { unidadeLotacao: { $regex: unidade, $options: 'i' } },
        { unidadeAtividade: { $regex: unidade, $options: 'i' } }
      ];
    }

    if (q) {
      if (opcao === 'rg') {
        filter.$or = [
          { rgMilitar: { $regex: q, $options: 'i' } }
        ];
      } else if (opcao === 'cpf') {
        filter.$or = [
          { cpf: { $regex: q, $options: 'i' } }
        ];
      } else if (opcao === 'nome') {
        filter.$or = [
          { nome: { $regex: q, $options: 'i' } }
        ];
      } else if (opcao === 'nome_guerra') {
        filter.$or = [
          { nomeGuerra: { $regex: q, $options: 'i' } }
        ];
      } else if (opcao === 'matricula') {
        filter.$or = [
          { rgMilitar: { $regex: q, $options: 'i' } }
        ];
      } else {
        // busca geral sem opcao
        filter.$or = [
          { nome: { $regex: q, $options: 'i' } },
          { cpf: { $regex: q, $options: 'i' } },
          { rgMilitar: { $regex: q, $options: 'i' } }
        ];
      }
    }

    const militares = await User.find(filter).select('-password');
    res.json({ militares });
  } catch (error) {
    res.status(500).json({ message: 'Erro no servidor' });
  }
};

// @desc  Buscar militar por ID
// @route GET /api/militares/:id
const getMilitarById = async (req, res) => {
  try {
    const militar = await User.findById(req.params.id).select('-password');
    if (!militar) {
      return res.status(404).json({ message: 'Militar não encontrado' });
    }
    res.json({ militar });
  } catch (error) {
    res.status(500).json({ message: 'Erro no servidor' });
  }
};

// @desc  Atualizar dados do militar
// @route PUT /api/militares/:id
const updateMilitar = async (req, res) => {
  try {
    const allowedFields = [
      'nome', 'posto', 'rg', 'rgMilitar', 'funcao', 'situacaoFuncional',
      'comportamentoDisciplinar', 'unidadeLotacao', 'unidadeAtividade',
      'setorAtividade', 'funcaoUnidade', 'tempoServico', 'atividade', 'diariasInfo',
      'cnh', 'cnhCategoria', 'cnhValidade', 'cartaoSUS', 'tituloEleitor',
      'zonaEleitor', 'secaoEleitor', 'dataNascimento', 'naturalidade', 'nacionalidade',
      'estadoCivil', 'religiao', 'sexo', 'corRaca', 'escolaridade',
      'habilidadeProfissional', 'habilidadeEsportiva', 'formacaoSuperior',
      'planoSaude', 'subJudice'
    ];

    const updates = {};
    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });

    const militar = await User.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    ).select('-password');

    if (!militar) {
      return res.status(404).json({ message: 'Militar não encontrado' });
    }

    res.json({ militar, message: 'Dados atualizados com sucesso' });
  } catch (error) {
    res.status(500).json({ message: 'Erro no servidor' });
  }
};

// @desc  Deletar militar (apenas superuser)
// @route DELETE /api/militares/:id
const deleteMilitar = async (req, res) => {
  try {
    const militar = await User.findByIdAndDelete(req.params.id);
    if (!militar) {
      return res.status(404).json({ message: 'Militar não encontrado' });
    }
    res.json({ message: 'Militar removido com sucesso' });
  } catch (error) {
    res.status(500).json({ message: 'Erro no servidor' });
  }
};

module.exports = { getMilitares, getMilitarById, updateMilitar, deleteMilitar };
