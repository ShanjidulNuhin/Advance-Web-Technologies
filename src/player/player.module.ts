import { Module } from '@nestjs/common';
import { PlayerController } from './player.controller';
import { PlayerService } from './player.service';
import { PlayerEntity } from './player.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Profile } from './profile.entity';
import { Game } from './games.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PlayerEntity, Profile, Game])],
  controllers: [PlayerController],
  providers: [PlayerService],
  // FIX: Export PlayerService so AuthModule can use it to find users
  exports: [PlayerService], 
})
export class PlayerModule {}