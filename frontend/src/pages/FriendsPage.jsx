import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import { SearchIcon, UserPlusIcon, UsersIcon } from "lucide-react";

import { getUserFriends } from "../lib/api";
import FriendCard from "../components/FriendCard";
import NoFriendsFound from "../components/NoFriendsFound";

const FriendsPage = () => {
  const [search, setSearch] = useState("");

  const { data: friends = [], isLoading } = useQuery({
    queryKey: ["friends"],
    queryFn: getUserFriends,
  });

  const filteredFriends = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return friends;
    return friends.filter(
      (f) =>
        f.fullName?.toLowerCase().includes(q) ||
        f.nativeLanguage?.toLowerCase().includes(q) ||
        f.learningLanguage?.toLowerCase().includes(q) ||
        f.location?.toLowerCase().includes(q)
    );
  }, [friends, search]);

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="container mx-auto space-y-6">
        {/* HEADER */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <UsersIcon className="size-8 text-primary" />
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">My Friends</h2>
              <p className="text-sm opacity-70">
                {friends.length} {friends.length === 1 ? "connection" : "connections"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            {/* SEARCH */}
            <label className="input input-bordered flex items-center gap-2 w-full sm:w-64">
              <SearchIcon className="size-4 opacity-60" />
              <input
                type="text"
                placeholder="Search friends..."
                className="grow"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </label>

            <Link to="/notifications" className="btn btn-primary btn-sm sm:btn-md whitespace-nowrap">
              <UserPlusIcon className="size-4 mr-1" />
              Requests
            </Link>
          </div>
        </div>

        {/* FRIENDS GRID */}
        {isLoading ? (
          <div className="flex justify-center py-12">
            <span className="loading loading-spinner loading-lg" />
          </div>
        ) : friends.length === 0 ? (
          <NoFriendsFound />
        ) : filteredFriends.length === 0 ? (
          <div className="card bg-base-200 p-6 text-center">
            <h3 className="font-semibold text-lg mb-2">No friends match "{search}"</h3>
            <p className="text-base-content opacity-70">Try a different name or language.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredFriends.map((friend) => (
              <FriendCard key={friend._id} friend={friend} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FriendsPage;
