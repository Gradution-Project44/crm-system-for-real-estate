import type { ReactNode } from "react";

interface IProps {
  title: string;
  description?: string;
  children?: ReactNode;
}

const PageDetailsHeader = ({ title, description, children }: IProps) => {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="m-0 text-2xl pb-1.5 font-bold text-[#0a3e3b]">
          {title}
        </h1>
        {description && <p className="mt-1 text-[#52625F]">{description}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
};

export default PageDetailsHeader;
