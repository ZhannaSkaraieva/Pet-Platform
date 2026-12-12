export const Card = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={`bg-white border border-[#E5E5E1] rounded-[24px] ${className}`}
  >
    {children}
  </div>
);
