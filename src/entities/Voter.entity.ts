import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("voters")
export class Voter {

    @PrimaryGeneratedColumn("uuid")
    id: string

    @Column({ type: "text", name: "name", nullable: false })
    name: string

    @Column({ type: "text", name: "email", nullable: false, unique: true })
    email: string

    @Column({ type: "boolean", name: "has_voted", default: false })
    has_voted: boolean

}
