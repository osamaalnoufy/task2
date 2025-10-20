import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateNoteDto } from './dto/create-note.dto';
import { Note } from './entities/note.entity';
import { Author } from 'src/author/entities/author.entity';

@Injectable()
export class NoteService {
  constructor(
    @InjectRepository(Note)
    private readonly noteRepository: Repository<Note>,
    @InjectRepository(Author)
    private readonly authorRepository: Repository<Author>,
  ) {}

  async addNote(createNoteDto: CreateNoteDto): Promise<Note> {
    const author = await this.authorRepository.findOne({
      where: { id: createNoteDto.authorId },
    });
    if (!author) {
      throw new NotFoundException('The author does not exist.');
    }

    const newNote = this.noteRepository.create(createNoteDto);
    newNote.author = author;
    await this.noteRepository.save(newNote);
    return newNote;
  }

  async listAllNotes(): Promise<Note[]> {
    return this.noteRepository.find({
      relations: ['author'],
      order: { createdAt: 'DESC' },
    });
  }

  async retrieveNoteById(id: string): Promise<Note> {
    const note = await this.noteRepository.findOne({
      where: { id },
      relations: ['author'],
    });

    if (!note) {
      throw new NotFoundException(`The note with ID ${id} does not exist.`);
    }
    return note;
  }

  async deleteNote(id: string): Promise<{ message: string }> {
    const result = await this.noteRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`The note with ID ${id} does not exist.`);
    }
    return { message: `Note with ID ${id} has been deleted successfully.` };
  }
}
