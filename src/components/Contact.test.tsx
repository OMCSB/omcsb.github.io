import emailjs from '@emailjs/browser';
import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Contact } from './Contact';

vi.mock('@emailjs/browser', () => ({ default: { send: vi.fn() } }));

describe('contact section', () => {
  beforeEach(() => {
    vi.mocked(emailjs.send).mockReset();
  });

  const submit = () => {
    render(<Contact />);
    fireEvent.change(screen.getByLabelText(/^name/i), { target: { value: 'Test Visitor' } });
    fireEvent.change(screen.getByLabelText(/^email/i), { target: { value: 'visitor@example.com' } });
    fireEvent.change(screen.getByLabelText(/^message/i), { target: { value: 'A message long enough to send.' } });
    fireEvent.click(screen.getByRole('button', { name: /send message/i }));
  };

  it('reports success only after the message is accepted', async () => {
    let accept!: () => void;
    vi.mocked(emailjs.send).mockReturnValue(
      new Promise((resolve) => {
        accept = () => resolve({ status: 200, text: 'OK' });
      }),
    );

    submit();

    expect(screen.queryByText(/sent successfully/i)).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sending/i })).toBeDisabled();
    accept();
    expect(await screen.findByText(/sent successfully/i)).toBeInTheDocument();
  });

  it('reports a failed send and keeps what the visitor typed', async () => {
    vi.mocked(emailjs.send).mockRejectedValue(new Error('rejected'));

    submit();

    expect(await screen.findByText(/failed to send/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^name/i)).toHaveValue('Test Visitor');
  });

  it('links the shown email address to that address', () => {
    render(<Contact />);

    expect(screen.getByRole('link', { name: 'gareth.yauwira@gmail.com' })).toHaveAttribute(
      'href',
      'mailto:gareth.yauwira@gmail.com',
    );
  });

  it("shows where Gareth works from and no phone number", () => {
    const { container } = render(<Contact />);

    expect(screen.getByText("Remote · Indonesian")).toBeInTheDocument();
    expect(
      screen.getByText("Currently available for freelance projects and full-time opportunities."),
    ).toBeInTheDocument();
    expect(container.querySelector('a[href^="tel:"]')).toBeNull();
    expect(container).not.toHaveTextContent(/24 hours/i);
  });

  it("keeps icons visible and the email link easy to tap", () => {
    const { container } = render(<Contact />);

    // The secondary colour is a surface colour, so icons drawn with it disappear.
    expect(container.querySelector(".text-secondary")).toBeNull();
    expect(screen.getByRole("link", { name: "gareth.yauwira@gmail.com" })).toHaveClass("min-h-11");
  });
});
