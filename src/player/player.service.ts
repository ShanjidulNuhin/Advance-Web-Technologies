import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PlayerDto, UpdatePlayerDto } from './player.dto';
import { PlayerEntity } from './player.entity';
import { Repository, Like } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Profile } from './profile.entity';
import { Game } from './games.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class PlayerService {
  playerRepository: any;
  
  constructor(
    @InjectRepository(PlayerEntity)
    private playersRepository: Repository<PlayerEntity>,
    
    @InjectRepository(Profile)
    private profileRepository: Repository<Profile>,

    @InjectRepository(Game)
    private gameRepository: Repository<Game>,
  ) { }

  private async hashPassword(password: string): Promise<string> {
    const salt = await bcrypt.genSalt();
    return await bcrypt.hash(password, salt);
  }

  // --- CREATE (Basic) ---
  async createPlayer(data: PlayerDto) {
    const hashedPassword = await this.hashPassword(data.password);
    const player = this.playersRepository.create({ ...data, password: hashedPassword });
    try {
        await this.playersRepository.save(player);
        const { password, ...result } = player;
        return { message: 'Player created', data: result };
    } catch (error) {
        throw new BadRequestException('Username might already exist.');
    }
  }

  // --- CREATE (MASTER: Player + Profile + Game) ---
  async createAllInOne(data: any) {
    // 1. Prepare Profile
    const profile = this.profileRepository.create({
      name: data.name, 
      age: data.age,
      bio: data.bio
    });

    // 2. Prepare Game
    const game = this.gameRepository.create({
      title: data.title,
      category: data.category
    });

    // 3. Hash Password
    const hashedPassword = await this.hashPassword(data.password);
    
    // 4. Create Player (Cascading will save Profile and Game automatically)
    // const player = this.playersRepository.create({
    //   name: data.name,
    //   fullName: data.fullName,
    //   password: hashedPassword,
    //   profile: profile,
    //   games: [game] // Must be an array for OneToMany
    // });

    // 4. Create Player (Cascading will save Profile and Game automatically)
    const player = this.playersRepository.create({
      name: data.name,
      fullName: data.fullName,
      password: hashedPassword,
      profile: profile,
      game: game // <--- Fixed: Use 'game' and pass the single object
    });

    // 5. Save with Error Handling (FIX FOR 500 ERROR)
    try {
        await this.playersRepository.save(player);
        const { password, ...result } = player;
        return { message: 'Full Player created successfully', data: result };
    } catch (error) {
        // Log the error to see it in terminal
        console.log("Registration Error:", error);
        
        // Check for duplicate username error (Postgres code 23505)
        if (error.code === '23505') { 
            throw new BadRequestException(`Username "${data.name}" already exists. Please choose another one.`);
        }
        throw new BadRequestException('Error creating player. Please check your data.');
    }
  }

  // --- READ ---
  async getAllPlayers() {
    return this.playersRepository.find({ relations: ['profile', 'game'] });
  }

  async getPlayerById(id: number) {
    const player = await this.playersRepository.findOne({ where: { id }, relations: ['profile', 'game'] });
    if (!player) throw new NotFoundException(`Player with ID ${id} not found`);
    return player;
  }

  async searchByfullName(name: string) {
    return this.playersRepository.find({
      where: { name: Like(`%${name}%`) },
      relations: ['profile', 'game']
    });
  }

  async getUserByUsername(name: string) {
    const player = await this.playersRepository.findOne({ where: { name } });
    if (!player) throw new NotFoundException('User not found');
    return { message: 'User found', data: player };
  }

  // --- DELETE ---
  // async deletePlayer(id: number) {
  //   const player = await this.playersRepository.findOne({ where: { id }, relations: ['profile', 'games'] });
  //   if (!player) throw new NotFoundException(`Player with ID ${id} not found`);
    
  //   await this.playersRepository.remove(player);
  //   return { message: `Player with ID ${id} deleted` };
  // }

async deletePlayer(id: number) {
    // FIX: Use 'playersRepository' (plural) not 'playerRepository'
    return await this.playersRepository.delete(id); 
  }


  // --- UPDATE ---
  async updatePlayer(id: number, data: any) {
    const player = await this.playersRepository.findOne({ where: { id } });
    if(!player) throw new NotFoundException('Player not found');
    
    // Hash password if updating
    if (data.password) {
        data.password = await this.hashPassword(data.password);
    }

    await this.playersRepository.update(id, data);
    return this.getPlayerById(id);
  }

  async patchPlayer(id: number, data: any) {
    return this.updatePlayer(id, data);
  }

  // Wrappers
  async createPlayerWithProfile(data: any) { return this.createAllInOne(data); }
  async createPlayerWithGame(data: any) { return this.createAllInOne(data); }
}