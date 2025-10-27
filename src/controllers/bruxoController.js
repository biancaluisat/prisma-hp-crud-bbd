import * as BruxoModel from './../models/bruxoModel.js'

export const listarTodos = async (req, res) => {
    try {
        const bruxos = await BruxoModel.encontreTodos();

        if (!bruxos || bruxos.length === 0) {
            res.status(404).json({
                total: bruxos.length,
                mensagem: 'Não há bruxos na lista',
                bruxos
            })
        }

        res.status(200).json({
            total: bruxos.length,
            mensagem: 'Lista de bruxos',
            bruxos
        })

    } catch (error) {
        res.status(500).json({
            erro: 'Erro interno de servidor',
            detalhes: error.message,
            status: 500
        })
    }
}

export const listarUm = async (req, res) => {
    try {
        const id = req.params.id;
        const bruxo = await BruxoModel.encontreUm(id);

        if (!bruxo) {
            return res.status(404).json({
                erro: 'Bruxo não encontrado!',
                mensagem: 'Verifique se o id do bruxo existe',
                id: id
            })
        }

        res.status(200).json({
            mensagem: 'Bruxo encontrado',
            bruxo
        })

    } catch (error) {
        res.status(500).json({
            erro: 'Erro ao buscar bruxo por id',
            detalhes: error.message
        })
    }
}

export const criar = async (req, res) => {
    try {
        const { nome, casa, patrono, varinha, anoMatricula } = req.body;
        
        const dado = { nome, casa, patrono, varinha, anoMatricula }

        const camposObrigatorios = ['nome', 'casa', 'varinha', 'anoMatricula'];

        const faltando = camposObrigatorios.filter(campo => !dado[campo]);

        if (faltando.length > 0) {
        return res.status(400).json({
            erro: `Os seguintes campos são obrigatórios: ${faltando.join(', ')}.`
        });
        }

        const casasValidas = ['Grifinória', 'Sonserina', 'Corvinal', 'Lufa-Lufa'];
    if (!casasValidas.includes(casa)) {
      return res.status(400).json({
        erro: 'Casa inválida! O Chapéu Seletor só reconhece as 4 casas',
        casasValidas
      });
    }

    const novoBruxo = await BruxoModel.criar(req.body)
    
    res.status(201).json({
        mensagem: 'Bruxo criado com sucesso!',
        bruxo:novoBruxo
    })

    } catch (error) {
        res.status(500).json({
            erro: 'erro o criar bruxo',
            detalhes: error.message
        })
    }
}

export const deletar = async (req, res) => {
    try {
        const id = parseInt(req.params.id)

        const bruxoExiste = await BruxoModel.encontreUm(id);

        if(!bruxoExiste){
            return res.status(404).json({
                erro: 'Bruxo com esse id não encontrado',
                id: id
            })
        }

        await BruxoModel.deletar(id)

        res.status(200).json({
            message: 'Bruxo apagado com sucesso',
            bruxoRemovido: bruxoExiste
        })

    } catch (error) {
        res.status(500).json({
            erro: 'Erro ao apagar bruxo',
            detalhes: error.message
        })
        
    }
}

export const atualizar = async (req, res) => {
    try {
    
    const id = parseInt(req.params.id);
    const dados = req.body;

    const bruxoExiste = await BruxoModel.encontreUm(id);

    if(!bruxoExiste) {
        return res.status(404).json({
            erro: 'Esse bruxo não existe',
            id: id
        })
    }

    if (dados.casa) {
        const casasValidas = ['Grifinória', 'Sonserina', 'Corvinal', 'Lufa-Lufa'];
            if (!casasValidas.includes(dados.casa)) {
                return res.status(400).json({
                    erro: 'Casa inválida! O Chapéu Seletor só reconhece as 4 casas',
                    casasValidas
            });
        }
    }

    const bruxoAtualizado = await BruxoModel.atualizar(id, dados)

    return res.status(200).json({

    })

    } catch (error) {
        res.status(500).json({
            erro: 'Erro ao atualizar o bruxo',
            detalhes: error.message
        })
    }
}