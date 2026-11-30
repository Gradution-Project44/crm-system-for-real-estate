import { Link, useNavigate } from "react-router";
import { Button } from "@/components/UI/button";
import logo from "@/assets/mawtin-dark-logo.svg";

const PageNotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F6F3EE] px-6 text-center">
      <img src={logo} alt="Mawtin Estates" className="mb-10 h-10" />

      <svg
        width="96"
        height="96"
        viewBox="0 0 96 96"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M12 44 48 14l36 30"
          stroke="#0B4F4A"
          strokeWidth="5"
          strokeLinecap="square"
        />
        <path d="M22 40v40h52V40" stroke="#0B4F4A" strokeWidth="5" />
        <rect x="40" y="54" width="16" height="26" fill="#C8793B" />
      </svg>

      <h1 className="mt-6 text-7xl font-bold text-[#0B4F4A]">404</h1>
      <p className="mt-3 text-xl font-semibold text-[#1F2937]">
        Page not found
      </p>
      <p className="mt-2 max-w-md text-sm text-[#6B7280]">
        The page you are looking for does not exist or may have been moved.
      </p>

      <div className="mt-8 flex gap-3">
        <Button variant="brand-outline" onClick={() => navigate(-1)}>
          Go back
        </Button>
        <Link
          to="/"
          className="inline-flex h-9 items-center rounded-lg bg-[#0B4F4A] px-4 text-sm font-medium text-white hover:bg-[#093f3b]"
        >
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default PageNotFound;
