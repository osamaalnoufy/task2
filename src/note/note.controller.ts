import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  HttpCode,
  ParseUUIDPipe,
} from '@nestjs/common';
import { CreateNoteDto } from './dto/create-note.dto';
import { Note } from './entities/note.entity';
import { NoteService } from './note.service';

@Controller('notes')
export class NoteController {
  constructor(private readonly noteService: NoteService) {}

  @Post()
  async addNote(@Body() createNoteDto: CreateNoteDto): Promise<Note> {
    return await this.noteService.addNote(createNoteDto);
  }

  @Get()
  async listAllNotes(): Promise<Note[]> {
    return this.noteService.listAllNotes();
  }

  @Get(':id')
  async retrieveNoteById(
    @Param('id', new ParseUUIDPipe()) id: string,
  ): Promise<Note> {
    return this.noteService.retrieveNoteById(id);
  }

  @Delete(':id')
  @HttpCode(200)
  async deleteNote(
    @Param('id', new ParseUUIDPipe()) id: string,
  ): Promise<{ message: string }> {
    return this.noteService.deleteNote(id);
  }
}
