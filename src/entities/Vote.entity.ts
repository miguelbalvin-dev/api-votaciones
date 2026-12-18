import { Column, Entity, JoinColumn, ManyToOne, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Voter } from "./Voter.entity";
import { Candidate } from "./Candidate.entity";

@Entity("votes")
export class Vote {

    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column({ type: "uuid", name: "voter_id" })
    voter_id: string;

    @OneToOne(() => Voter, { nullable: false, onDelete: "CASCADE" })
    @JoinColumn({ name: "voter_id" })
    voter: Voter;

    @Column({ type: "uuid", name: "candidate_id" })
    candidate_id: string;

    @ManyToOne(() => Candidate, { nullable: false, onDelete: "RESTRICT" })
    @JoinColumn({ name: "candidate_id" })
    candidate: Candidate;

}
