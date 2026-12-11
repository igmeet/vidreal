import { Link } from "react-router";
import { HomeIcon, SearchXIcon, ShipWheelIcon } from "lucide-react";

const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-base-100 flex items-center justify-center p-4">
      <div className="text-center space-y-6 max-w-md">
        <div className="flex items-center justify-center gap-2.5">
          <ShipWheelIcon className="size-9 text-primary" />
          <span className="text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider">
            VidREAL
          </span>
        </div>

        <div className="flex justify-center">
          <SearchXIcon className="size-20 text-primary opacity-60" />
        </div>

        <div>
          <h1 className="text-6xl font-bold tracking-tight">404</h1>
          <p className="text-lg opacity-70 mt-2">
            Oops! This page doesn't exist — maybe it's still learning its languages.
          </p>
        </div>

        <Link to="/" className="btn btn-primary">
          <HomeIcon className="size-4 mr-2" />
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
