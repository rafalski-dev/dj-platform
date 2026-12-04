type NewsletterSuccessProps = {
  message: string;
};

export function NewsletterSuccess({ message }: NewsletterSuccessProps) {
  return (
    <div
      role="status"
      className="border-success/15 bg-success/5 text-success/80 w-full max-w-130 rounded-xl border p-4.5 text-center"
    >
      {message}
    </div>
  );
}
