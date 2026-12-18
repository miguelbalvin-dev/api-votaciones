import { ILike } from "typeorm";
import { AppDataSource } from "../config/data-source";
import { Voter } from "../entities/Voter.entity";
import { Candidate } from "../entities/Candidate.entity";
import { Vote } from "../entities/Vote.entity";
import { AppError } from "../utils/app-error";
import { CreateVoterInput, ListVotersQuery } from "../schemas/voter.schema";
import { paginate } from "../schemas/pagination.schema";

const voterRepository = () => AppDataSource.getRepository(Voter);

export const create = async (input: CreateVoterInput) => {
    const isCandidate = await AppDataSource.getRepository(Candidate).existsBy({ name: input.name });
    if (isCandidate) throw new AppError(409, "Esta persona ya está registrada como candidato");

    const emailTaken = await voterRepository().existsBy({ email: input.email });
    if (emailTaken) throw new AppError(409, "El email ya está registrado");

    return voterRepository().save(input);
};

export const findAll = async ({ page, limit, name, has_voted }: ListVotersQuery) => {
    const [voters, total] = await voterRepository().findAndCount({
        where: {
            ...(name && { name: ILike(`%${name}%`) }),
            ...(has_voted !== undefined && { has_voted }),
        },
        order: { name: "ASC" },
        skip: (page - 1) * limit,
        take: limit,
    });

    return paginate(voters, total, page, limit);
};

export const findById = async (id: string) => {
    const voter = await voterRepository().findOneBy({ id });
    if (!voter) throw new AppError(404, "Votante no encontrado");
    return voter;
};

export const remove = async (id: string) => {
    const voter = await findById(id);

    await AppDataSource.transaction(async (manager) => {
        const vote = await manager.findOneBy(Vote, { voter_id: voter.id });
        if (vote) await manager.decrement(Candidate, { id: vote.candidate_id }, "votes", 1);
        await manager.delete(Voter, voter.id);
    });
};
