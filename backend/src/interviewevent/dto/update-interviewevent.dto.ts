import { PartialType } from '@nestjs/mapped-types';
import { CreateIntervieweventDto } from './create-interviewevent.dto';

export class UpdateIntervieweventDto extends PartialType(CreateIntervieweventDto) {}
