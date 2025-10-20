import { Note } from 'src/note/entities/note.entity';
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';

@Entity('authors')
export class Author {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100, unique: true })
  username: string;

  @Column({ length: 150 })
  email: string;

  @OneToMany(() => Note, (note) => note.author)
  notes: Note[];
}
