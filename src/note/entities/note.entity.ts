import { Author } from 'src/author/entities/author.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  JoinColumn,
} from 'typeorm';

@Entity('notes')
@Index(['title', 'author'])
export class Note {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 255 })
  title: string;

  @Column('text')
  content: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  @ManyToOne(() => Author, (author) => author.notes, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'authorId' })
  author: Author;

  @Column()
  @Index()
  authorId: number;
}
