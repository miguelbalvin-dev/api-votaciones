import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("candidates")
export class Candidate {

    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column({ type: "text", name: "name", nullable: false })
    name: string;

    @Column({ type: "text", name: "party", nullable: true })
    party: string | null;

    @Column({ type: "int", name: "votes", default: 0 })
    votes: number;
}
