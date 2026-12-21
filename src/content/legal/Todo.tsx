/** Visible marker for information the operator still has to supply or confirm. */
export function Todo({ children }: { children: React.ReactNode }) {
  return <mark className="todo" data-todo="true">{children}</mark>;
}
