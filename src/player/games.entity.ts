import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, ManyToMany, OneToMany } from 'typeorm';
import { PlayerEntity } from './player.entity';

@Entity('Game')
export class Game {
    @PrimaryGeneratedColumn()
    id: number;
    @Column()
    title: string;
    @Column()
    category: string;

    // @ManyToOne(() => PlayerEntity, player => player.games)
    // player: PlayerEntity;

    @OneToMany(() => PlayerEntity, (player) => player.game, {
  cascade: true,
  onDelete: 'CASCADE'
})
players: PlayerEntity[];

}