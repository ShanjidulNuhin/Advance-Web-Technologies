import { Entity, Column, PrimaryGeneratedColumn, JoinColumn, OneToOne, OneToMany, ManyToOne } from 'typeorm';
import { Profile } from './profile.entity';
import { Game } from './games.entity';

@Entity("Players")
export class PlayerEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ name: "User_Name", type: "varchar", length: 100, unique: true })
    name: string;

    @Column({ type: "varchar", length: 150 })
    fullName: string;

    @Column({ name: "is_Active", type: "boolean", default: false })
    isActive: boolean;

    @Column()
    password: string;

    // @OneToOne(() => Profile, { cascade: true }) 
    // @JoinColumn()
    // profile: Profile;
    @OneToOne(() => Profile, (profile) => profile.player, {
        cascade: true,
        onDelete: 'CASCADE',
    })
    @JoinColumn()
    profile: Profile;


    // @OneToMany(() => Game, game => game.player, { cascade: true })
    // games: Game[];
    // game: any;

    @ManyToOne(() => Game, (game) => game.players)
    game: Game;

}