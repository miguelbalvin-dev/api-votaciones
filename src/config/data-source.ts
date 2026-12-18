import "reflect-metadata";
import { DataSource } from "typeorm";
import { env } from "./env";
import { Voter } from "../entities/Voter.entity";
import { Candidate } from "../entities/Candidate.entity";
import { Vote } from "../entities/Vote.entity";

export const AppDataSource = new DataSource({
    type: "postgres",
    url: env.DATABASE_URL,
    synchronize: true,
    entities: [Voter, Candidate, Vote],
});
