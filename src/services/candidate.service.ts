import { ILike } from "typeorm";
import { AppDataSource } from "../config/data-source";
import { Candidate } from "../entities/Candidate.entity";
import { Voter } from "../entities/Voter.entity";
import { AppError } from "../utils/app-error";
import { CreateCandidateInput, ListCandidatesQuery } from "../schemas/candidate.schema";
import { paginate } from "../schemas/pagination.schema";

const candidateRepository = () => AppDataSource.getRepository(Candidate);

export const create = async (input: CreateCandidateInput) => {
    const isVoter = await AppDataSource.getRepository(Voter).existsBy({ name: input.name });
    if (isVoter) throw new AppError(409, "Esta persona ya está registrada como votante");

    return candidateRepository().save(input);
};

export const findAll = async ({ page, limit, name, party }: ListCandidatesQuery) => {
    const [candidates, total] = await candidateRepository().findAndCount({
        where: {
            ...(name && { name: ILike(`%${name}%`) }),
            ...(party && { party: ILike(`%${party}%`) }),
        },
        order: { name: "ASC" },
        skip: (page - 1) * limit,
        take: limit,
    });

    return paginate(candidates, total, page, limit);
};

export const findById = async (id: string) => {
    const candidate = await candidateRepository().findOneBy({ id });
    if (!candidate) throw new AppError(404, "Candidato no encontrado");
    return candidate;
};

export const remove = async (id: string) => {
    const candidate = await findById(id);
    if (candidate.votes > 0) throw new AppError(409, "No se puede eliminar un candidato con votos");

    await candidateRepository().delete(id);
};
