import * as model from '../models/movieModel.js';

export const getAll = async (req, res) => {
    try {
        const movies = await model.findAll(req.query);

        if (!movies || movies.length === 0) {
            return res.status(200).json({
                message: 'Nenhum registro encontrado.',
            });
        }
        res.json(movies);
    } catch (error) {
        console.error('Erro ao buscar:', error);
        res.status(500).json({
            error: 'Erro ao buscar registros'
        });
    }
};

export const create = async (req, res) => {
    try {
        const { title, description, duration, genre, rating } = req.body;

        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                error: 'Corpo da requisição vazio. Envie os dados do filme!',
            });
        }

        if (rating !== undefined && exists.genre === 'Terror' && parseFloat(rating) > 8) {
            return res.status(400).json({
                error: 'Filmes do gênero Terror não podem ter nota maior que 8.',
            });
        }

        if (!title || typeof title !== 'string' || title.trim().length < 3) {
            return res.status(400).json({
                error: 'O título é obrigatório e deve ter pelo menos 3 caracteres.'
            });
        }

        if (!description || typeof description !== 'string' || description.trim().length < 10) {
            return res.status(400).json({
                error: 'A descrição é obrigatória e deve ter pelo menos 10 caracteres.'
            });
        }

        const dur = parseInt(duration);
        if (isNaN(dur) || dur <= 0) {
            return res.status(400).json({
                error: 'A duração deve ser um número inteiro positivo.'
            });
        }

        if (dur > 300) {
            return res.status(400).json({
                error: 'Filmes com duração superior a 300 minutos não podem ser cadastrados.',
            });
        }

        const allowedGenres = [
            'Ação',
            'Drama',
            'Comédia',
            'Terror',
            'Romance',
            'Animação',
            'Ficção Científica',
            'Suspense',
        ];
        if (!genre || !allowedGenres.includes(genre)) {
            return res.status(400).json({
                    error: `O gênero deve ser um dos valores: ${allowedGenres.join(', ')}.`
                });
        }

        const rate = parseFloat(rating);
        if (isNaN(rate) || rate < 0 || rate > 10) {
            return res.status(400).json({
                error: 'A nota (rating) deve estar entre 0 e 10.'
            });
        }

        const exists = await model.findByTitle(title);
        if (exists) {
            return res.status(409).json({
                error: 'Já existe um filme com este título.'
            });
        }

        const lastMovie = await model.findLast();
        let nextId = lastMovie ? lastMovie.id + 1 : 1;

        const data = await model.create({
            id: nextId,
            title,
            description,
            duration: parseInt(duration),
            genre,
            rating: parseFloat(rating),
            available: true,
        });

        res.status(201).json({
            message: 'Filme cadastrado com sucesso!',
            data,
        });
    } catch (error) {
        console.error('Erro ao criar:', error);
        res.status(500).json({
            error: 'Erro interno no servidor ao salvar o filme.'
        });
    }
};

export const getById = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) {
            return res.status(400).json({
                error: 'O ID enviado não é um número válido.'
            });
        }

        const data = await model.findById(id);
        if (!data) {
            return res.status(404).json({
                error: 'Filme não encontrado.'
            });
        }
        res.json({ data });
    } catch (error) {
        console.error('Erro ao buscar:', error);
        res.status(500).json({ error: 'Erro ao buscar filme' });
    }
};

export const update = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) {
            return res.status(400).json({ error: 'ID inválido.' });
        }

        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                error: 'Corpo da requisição vazio. Envie os dados do filme!',
            });
        }

        const exists = await model.findById(id);
        if (!exists) {
            return res.status(404).json({
                error: 'Filme não encontrado para atualizar.'
            });
        }

        if (exists.available === false) {
            return res.status(400).json({
                error: 'Filmes com available = false não podem ser atualizados.',
            });
        }

        const { title, description, duration, genre, rating, available } = req.body;

        if (title && typeof title === 'string' && title.trim().length < 3) {
            return res.status(400).json({
                error: 'O título deve ter pelo menos 3 caracteres.',
            });
        }

        if (rating !== undefined && exists.genre === 'Terror' && parseFloat(rating) > 8) {
            return res.status(400).json({
                error: 'Filmes do gênero Terror não podem ter nota maior que 8.',
            });
        }

        if (description && typeof description === 'string' && description.trim().length < 10) {
            return res.status(400).json({
                error: 'A descrição deve ter pelo menos 10 caracteres.',
            });
        }

        if (duration !== undefined) {
            const dur = parseInt(duration);
            if (isNaN(dur) || dur <= 0) {
                return res
                    .status(400)
                    .json({ error: 'A duração deve ser um número inteiro positivo.' });
            }
            if (dur > 300) {
                return res.status(400).json({
                    error: 'Filmes com duração superior a 300 minutos não podem ser cadastrados.',
                });
            }
        }

        const allowedGenres = [
            'Ação',
            'Drama',
            'Comédia',
            'Terror',
            'Romance',
            'Animação',
            'Ficção Científica',
            'Suspense',
        ];

        if (genre && !allowedGenres.includes(genre)) {
            return res.status(400).json({
                error: `O gênero deve ser um dos valores: ${allowedGenres.join(', ')}.`
            });
        }

        if (rating !== undefined) {
            const rate = parseFloat(rating);
            if (isNaN(rate) || rate < 0 || rate > 10) {
                return res.status(400).json({
                error: 'A nota (rating) deve estar entre 0 e 10.'
                });
            }
        }

        if (title) {
            const other = await model.findByTitle(title);
            if (other && other.id !== parseInt(id)) {
                return res.status(409).json({
                    error: 'Já existe outro filme com esse título.'
                });
            }
        }

        const data = await model.update(id, {
            title,
            description,
            duration,
            genre,
            rating,
            available,
        });

        res.json({
            message: `Filme "${data.title}" atualizado com sucesso!`,
            data,
        });
    } catch (error) {
        console.error('Erro ao atualizar:', error);
        res.status(500).json({
            error: 'Erro interno no servidor ao atualizar o filme.'
        });
    }
};

export const remove = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) {
            return res.status(400).json({
                error: 'ID inválido.'
            });
        }

        const oneYearAgo = new Date();
        oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
        if (new Date(exists.createdAt) < oneYearAgo) {
            return res.status(400).json({
                error: 'Filmes cadastrados há mais de 1 ano não podem ser excluídos.',
            });
        }

        const exists = await model.findById(id);
        if (!exists) {
            return res.status(404).json({
                error: 'Filme não encontrado para deletar.'
            });
        }

        if (exists.rating >= 9) {
            return res.status(400).json({
                error: 'Filmes com rating ≥ 9 não podem ser deletados.'
            });
        }

        await model.remove(id);

        res.json({
            message: `Filme "${exists.title}" deletado com sucesso!`,
            deleted: exists,
        });
    } catch (error) {
        console.error('Erro ao deletar:', error);
        res.status(500).json({ error: 'Erro interno no servidor ao deletar filme.' });
    }
};
