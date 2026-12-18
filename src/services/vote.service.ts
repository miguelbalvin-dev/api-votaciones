import { AppDataSource } from "../config/data-source";
import { Vote } from "../entities/Vote.entity";
import { Voter } from "../entities/Voter.entity";
import { Candidate } from "../entities/Candidate.entity";
import { AppError } from "../utils/app-error";
import { CreateVoteInput } from "../schemas/vote.schema";

export const create = ({ voter_id, candidate_id }: CreateVoteInput) => {
    return AppDataSource.transaction(async (manager) => {
        const voter = await manager.findOneBy(Voter, { id: voter_id });
        if (!voter) throw new AppError(404, "Votante no encontrado");
        if (voter.has_voted) throw new AppError(409, "El votante ya votó");

        const candidate = await manager.findOneBy(Candidate, { id: candidate_id });
        if (!candidate) throw new AppError(404, "Candidato no encontrado");

        const vote = await manager.save(Vote, { voter_id, candidate_id });
        await manager.update(Voter, voter_id, { has_voted: true });
        await manager.increment(Candidate, { id: candidate_id }, "votes", 1);
        return vote;
    });
};

export const findAll = () => {
    return AppDataSource.getRepository(Vote).find();
};

export const getStatistics = async () => {
    const candidates = await AppDataSource.getRepository(Candidate).find({ order: { votes: "DESC" } });
    const votersWhoVoted = await AppDataSource.getRepository(Voter).countBy({ has_voted: true });
    const totalVotes = candidates.reduce((sum, c) => sum + c.votes, 0);

    return {
        candidates: candidates.map((c) => ({
            name: c.name,
            votes: c.votes,
            percentage: totalVotes ? Number(((c.votes / totalVotes) * 100).toFixed(2)) : 0,
        })),
        voters_who_voted: votersWhoVoted,
    };
};
