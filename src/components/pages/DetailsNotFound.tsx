import { Link } from "react-router";
import { SearchX } from "lucide-react";

interface IProps {
  entity: string;
  backTo: string;
}

const DetailsNotFound = ({ entity, backTo }: IProps) => {
  return (
    <div className="flex flex-col items-center rounded-xl border border-[#E6DFD3] bg-white px-6 py-16 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F1ECE3]">
        <SearchX className="h-8 w-8 text-[#C8793B]" />
      </div>

      <h2 className="mt-5 text-xl font-semibold text-[#0B4F4A]">
        {entity} not found
      </h2>
      <p className="mt-2 max-w-sm text-sm text-[#6B7280]">
        This {entity.toLowerCase()} does not exist or may have been deleted.
      </p>

      <Link
        to={backTo}
        className="mt-6 inline-flex h-9 items-center rounded-lg bg-[#0B4F4A] px-4 text-sm font-medium text-white hover:bg-[#093f3b]"
      >
        Back to {entity.toLowerCase()}s
      </Link>
    </div>
  );
};

export default DetailsNotFound;
