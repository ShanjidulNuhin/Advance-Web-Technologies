import { Controller, Post, Body, Get, Delete, Param, Put, Patch, ParseIntPipe, UseGuards } from '@nestjs/common';
import { PlayerService } from './player.service';
import { PlayerDto, UpdatePlayerDto } from './player.dto';
import { AuthGuard } from '@nestjs/passport'; // Import AuthGuard


@Controller('players')
export class PlayerController {
  constructor(private readonly playerService: PlayerService) {}

  // --- PUBLIC ROUTES (No Guard) ---

  // Signup - Anyone should be able to create an account
  @Post()
  create(@Body() body: PlayerDto){
    return this.playerService.createPlayer(body);
  }

  // --- PROTECTED ROUTES (Requires Login Token) ---

  // @UseGuards(AuthGuard('jwt')) // Protect this route
  @Get()
  getAll(){
    return this.playerService.getAllPlayers();
  }

  // @UseGuards(AuthGuard('jwt'))
  // @Delete(':id') // CHANGED: Added ':id' to capture it from URL
  // deletePlayer(@Param('id', ParseIntPipe) id: number) { // CHANGED: Use @Param instead of @Body
  //   return this.playerService.deletePlayer(id);
  // }

@Delete(':id')
deletePlayer(@Param('id') id: number) {
  return this.playerService.deletePlayer(id);
}


  @UseGuards(AuthGuard('jwt')) // Protect this route
  @Get(':name')
  searchPlayer(@Param('name') name: string){
    return this.playerService.searchByfullName(name);
  }

   @Get(':name')
  searchPlayerName(@Param('name') name: string){
    return this.playerService.searchByfullName(name);
  }

  @UseGuards(AuthGuard('jwt')) // Protect this route
  @Put(':id')
  updatePlayer(@Param('id', ParseIntPipe) id: number, @Body() body: UpdatePlayerDto) {
    return this.playerService.updatePlayer(id, body);
  }

  @UseGuards(AuthGuard('jwt')) // Protect this route
  @Patch(':id')
  patchPlayer(@Param('id', ParseIntPipe) id: number, @Body() body: UpdatePlayerDto) {
    return this.playerService.patchPlayer(id, body);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post('with-profile')
  createPlayerWithProfile(@Body() body: any) {
    return this.playerService.createPlayerWithProfile(body);
  }
  
  @UseGuards(AuthGuard('jwt'))
  @Post('with-game')
  createPlayerWithGame(@Body() body: any) {
    return this.playerService.createPlayerWithGame(body);
  }

  // ... inside PlayerController class ...

  // @UseGuards(AuthGuard('jwt'))
  @Post('full-register')
  createFull(@Body() body: any) {
    return this.playerService.createAllInOne(body);
  }
// ... other imports ...

// ... inside PlayerController class ...


}