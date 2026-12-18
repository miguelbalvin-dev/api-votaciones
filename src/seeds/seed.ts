import "reflect-metadata";
import { fakerES as faker } from "@faker-js/faker";
import { AppDataSource } from "../config/data-source";
import * as voterService from "../services/voter.service";
import * as candidateService from "../services/candidate.service";
import * as voteService from "../services/vote.service";

const parties = ["Partido Liberal", "Partido Conservador", "Alianza Verde", "Polo Democrático", "Cambio Radical"];

const seed = async () => {
    await AppDataSource.initialize();
    await AppDataSource.query("TRUNCATE TABLE votes, voters, candidates");

    const candidates = [];
    for (const party of parties) {
        candidates.push(await candidateService.create({ name: faker.person.fullName(), party }));
    }

    const voters = [];
    while (voters.length < 50) {
        const firstName = faker.person.firstName();
        const lastName = faker.person.lastName();
        try {
            voters.push(await voterService.create({
                name: `${firstName} ${lastName}`,
                email: faker.internet.email({ firstName, lastName }),
            }));
        } catch {}
    }

    for (const voter of voters.slice(0, 35)) {
        const candidate = faker.helpers.arrayElement(candidates);
        await voteService.create({ voter_id: voter.id, candidate_id: candidate.id });
    }

    console.log("Seed completado");
    await AppDataSource.destroy();
};

seed();
