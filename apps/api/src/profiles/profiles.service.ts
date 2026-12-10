import { Injectable } from '@nestjs/common';
import { UpdateProfileDto } from './dto/update-profile.dto.js';
import { Profile, UpdateProfile } from './entities/profile.entity.js';
import { ProfilesDataService } from './profiles.data-service.js';
import { Prisma } from '../generated/prisma/client.js';

@Injectable()
export class ProfilesService {
  constructor(private readonly profilesDataService: ProfilesDataService) {}

  async findProfileByUserId(userId: number): Promise<Profile> {
    const profile = await this.profilesDataService.findProfileByUserId(userId);
    if (!profile) {
      throw new Error(`Profile not found for userId: ${userId}`);
    }
    return profile;
    // return {
    //   id: profile.id,
    //   firstName: profile.firstName,
    //   lastName: profile.lastName,
    //   phone: profile.phone,
    //   country: profile.country,
    //   city: profile.city,
    //   address: profile.address,
    // };
  }

  async update(userId: number, data: UpdateProfile): Promise<Profile> {
    const profile = await this.profilesDataService.findProfileByUserId(userId);
    if (!profile) {
      throw new Error(`Profile not found for userId: ${userId}`);
    }
    return this.profilesDataService.update(profile.id, data);
  }
}
