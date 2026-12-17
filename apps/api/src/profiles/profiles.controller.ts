import { Controller, Get, Body, Patch, ParseIntPipe } from '@nestjs/common';
import { ProfilesService } from './profiles.service.js';
import { UpdateProfileDto } from './dto/update-profile.dto.js';
import { CurrentUser } from '@nestjs/authentication';
import { ApiBearerAuth } from '@nestjs/swagger';
@ApiBearerAuth()
@Controller('profiles')
export class ProfilesController {
  constructor(private readonly profilesService: ProfilesService) {}

  @Get('me')
  getMyProfile(@CurrentUser('id', ParseIntPipe) userId: number) {
    return this.profilesService.findProfileByUserId(userId);
  }

  @Patch('me')
  editMyProfile(
    @CurrentUser('id', ParseIntPipe) userId: number,
    @Body() updateProfileDto: UpdateProfileDto,
  ) {
    return this.profilesService.update(userId, updateProfileDto);
  }
}
