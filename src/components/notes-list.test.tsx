import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@/test/utils';
import { NoteCard } from './note-card';
import { Note } from '@/types/note';

// Mock note data
const mockNote: Note = {
  id: 1,
  content: "# Test Note\n\nThis is a test note content.",
  type: 1,
  isArchived: false,
  isRecycle: false,
  createdAt: "2024-01-01T00:00:00Z",
  updatedAt: "2024-01-01T00:00:00Z",
  tags: []
};

describe('NoteCard Edit Functionality', () => {
  it('should call onEdit when edit button is clicked', () => {
    const mockOnEdit = vi.fn();

    render(
      <NoteCard
        note={mockNote}
        onEdit={mockOnEdit}
      />
    );

    // Find and click the edit button
    const editButton = screen.getByTitle('编辑');
    fireEvent.click(editButton);

    // Verify onEdit was called with the correct note
    expect(mockOnEdit).toHaveBeenCalledWith(mockNote);
  });

  it('should not render edit button when onEdit is not provided', () => {
    render(
      <NoteCard
        note={mockNote}
        // onEdit not provided
      />
    );

    // Edit button should not be present
    expect(screen.queryByTitle('编辑')).not.toBeInTheDocument();
  });

  it('should render edit button when onEdit is provided', () => {
    const mockOnEdit = vi.fn();

    render(
      <NoteCard
        note={mockNote}
        onEdit={mockOnEdit}
      />
    );

    // Edit button should be present
    expect(screen.getByTitle('编辑')).toBeInTheDocument();
  });
});
