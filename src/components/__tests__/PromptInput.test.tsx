import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { PromptInput } from '../PromptInput';

describe('PromptInput', () => {
  const mockOnChange = jest.fn();

  beforeEach(() => {
    mockOnChange.mockClear();
  });

  it('should render with default placeholder', () => {
    render(<PromptInput value="" onChange={mockOnChange} />);

    expect(
      screen.getByPlaceholderText(/Describe how you want to transform/)
    ).toBeInTheDocument();
  });

  it('should render with custom placeholder', () => {
    const customPlaceholder = 'Custom placeholder text';
    render(
      <PromptInput
        value=""
        onChange={mockOnChange}
        placeholder={customPlaceholder}
      />
    );

    expect(screen.getByPlaceholderText(customPlaceholder)).toBeInTheDocument();
  });

  it('should display the current value', () => {
    const testValue = 'Test prompt value';
    render(<PromptInput value={testValue} onChange={mockOnChange} />);

    expect(screen.getByDisplayValue(testValue)).toBeInTheDocument();
  });

  it('should call onChange when text is entered', async () => {
    const user = userEvent.setup();
    render(<PromptInput value="" onChange={mockOnChange} />);

    const textarea = screen.getByRole('textbox');
    await user.type(textarea, 'New text');

    expect(mockOnChange).toHaveBeenCalledWith('N');
    expect(mockOnChange).toHaveBeenCalledWith('e');
    // ... and so on for each character
  });

  it('should be disabled when disabled prop is true', () => {
    render(<PromptInput value="" onChange={mockOnChange} disabled={true} />);

    const textarea = screen.getByRole('textbox');
    expect(textarea).toBeDisabled();
  });

  it('should have proper accessibility attributes', () => {
    render(<PromptInput value="" onChange={mockOnChange} />);

    const textarea = screen.getByRole('textbox');
    expect(textarea).toHaveAttribute('aria-describedby', 'prompt-description');

    const label = screen.getByText('Prompt');
    expect(label).toBeInTheDocument();

    const description = screen.getByText(/Be specific about the style/);
    expect(description).toHaveAttribute('id', 'prompt-description');
  });
});
