import { Controller, Get, Post, Body, Patch, Param, Delete, Req, UseGuards, Res, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { AcessTokenGuard } from 'src/common/guards/AcessTokenGuard.guard';
import { RefreshTokenGuard } from 'src/common/guards/RefreshTokenGuard.guard';
import { error } from 'console';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signin')
  signin(@Body() data: CreateAuthDto) {
    return this.authService.signIn(data);
  }
  @UseGuards(AcessTokenGuard)
  @Get('logout')
  logout (@Req() req: any){
    this.authService.logout(req.user[ 'sub'])
  }
  @UseGuards(RefreshTokenGuard)
  @Get('refresh')
  refreshTokens(@Req() req: any){
    const userId= req.user['sub'];
    const refreshToken = req.user['refreshToken'];
    return this.authService.refreshTokens(userId, refreshToken);
  }
  @Post('forget-password')
  async forgetPassword (@Res() response ,@Body() createAuth: CreateAuthDto){
    try{
      const update=await this.authService.ForgetLogin(createAuth.email)
      return response.status(HttpStatus.OK).json({
        message:'login forget',
        data:update
      })
    }
    catch(error){
      return response.status(HttpStatus.BAD_REQUEST).json({
        message:'login not forget'+error
      })
    

  }
  
  }
  @Post('reset/:token')
    async resetPassword(@Res() response,@Param('token') newToken:string,@Body("newPassword") newPassword:string )
    {
      try {
        const resetPass=await this.authService.Reset(newToken,newPassword)
        return response.status(HttpStatus.OK).json(resetPass)
      } catch (error) {
        return response.status(HttpStatus.BAD_REQUEST).json({
          message:"error"+error})
      }
    }











  /*@Get(':id')
  findOne(@Param('id') id: string) {
    return this.authService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAuthDto: UpdateAuthDto) {
    return this.authService.update(+id, updateAuthDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.authService.remove(+id); }*/
 
}
