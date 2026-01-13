function Container({
  children,
  class: style,
}: {
  children: React.ReactNode;
  class?: string;
}) {
  return <div className={`p-3 sm:p-4 lg:p-4 ${style}`}>{children} </div>;
}

export default Container;
