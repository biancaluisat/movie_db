import prisma from '../utils/prismaClient.js';

export const create = async (data) => {
    return await prisma.movie.create({ data });
};

export const findByTitle = async (title) => {
    return await prisma.movie.findFirst({
        where: { title },
    });
};

export const findAll = async (filters = {}) => {
    const { title, description, genre, available } = filters;
    const where = {};

    if (title) {
        where.title = {
            contains: title,
            mode: 'insensitive',
        };
    }

    if (description) {
        where.description = {
            contains: description,
            mode: 'insensitive',
        };
    }

    if (genre) {
        where.genre = genre;
    }

    if (available !== undefined) {
        where.available = available === 'true' || available === true;
    }

    return await prisma.movie.findMany({
        where,
        orderBy: { createdAt: 'desc' },
    });
};

export const findById = async (id) => {
    return await prisma.movie.findUnique({
        where: { id: parseInt(id) },
    });
};

export const update = async (id, data) => {
    return await prisma.movie.update({
        where: { id: parseInt(id) },
        data,
    });
};

export const remove = async (id) => {
    return await prisma.movie.delete({
        where: { id: parseInt(id) },
    });
};

export const findLast = async () => {
    return await prisma.movie.findFirst({
        orderBy: { id: 'desc' },
    });
};
