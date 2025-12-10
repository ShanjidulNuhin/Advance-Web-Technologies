import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { OneToOne } from 'typeorm';
import { PlayerEntity } from './player.entity';

@Entity('Profile')
export class Profile {
    @PrimaryGeneratedColumn()
    id: number;
    @Column()
    name: string;
    @Column()
    age: number;
    @Column()
    bio: string;
    // player: any;

    @OneToOne(() => PlayerEntity, (player) => player.profile)
    player: PlayerEntity;

}