import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ParseObjectIdPipe } from '../common/pipes/parse-object-id.pipe';
import { AddMemberDto } from './dto/add-member.dto';
import { CreateCommunityDto } from './dto/create-community.dto';
import { CommunitiesService } from './communities.service';

@Controller('api/communities')
export class CommunitiesController {
  constructor(private readonly communitiesService: CommunitiesService) {}

  @Get()
  findAll(@Query('search') search?: string) {
    return this.communitiesService.findAll(search);
  }

  @Get(':id')
  findOne(@Param('id', ParseObjectIdPipe) id: string) {
    return this.communitiesService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateCommunityDto) {
    return this.communitiesService.create(dto);
  }

  @Post(':id/members')
  addMember(
    @Param('id', ParseObjectIdPipe) id: string,
    @Body() dto: AddMemberDto,
  ) {
    return this.communitiesService.addMember(id, dto);
  }
}
