import UsersHeaders from "../panels/UsersHeaders";
import UsersSummaryPanel from "../panels/UsersSummaryPanel";
import UsersFilters from "../panels/UsersFilters";
import UserCardPanel from "../panels/UserCardPanel";
import { useUsers } from "../hooks/useUsers";

const UsersPage = () => {
    const {
        users,
        filteredUsers,
        search,
        setSearch,
        roleFilter,
        setRoleFilter,
        isLoading,
        error,
    } = useUsers();

    return(
        <div className="space-y-6">
            <UsersHeaders />
            <UsersSummaryPanel
                totalUsers={users.length}
                activeUsers={users.filter((user) => user.isActive).length}
                shopUsers={users.filter((user) => user.role === "shop_user").length}
            />
            <UsersFilters
                search={search}
                onSearchChange={setSearch}
                activeRole={roleFilter}
                onRoleChange={setRoleFilter}
            />

            {error && (
                <div className="bg-red-950/30 border border-red-500/20 rounded-2xl px-5 py-4 text-sm text-red-200">
                    {error}
                </div>
            )}

            {isLoading ? (
                <div className="bg-[#141414] border border-white/5 rounded-2xl p-10 text-center text-white/40">
                    Loading users...
                </div>
            ) : (
                <UserCardPanel users={filteredUsers} />
            )}
        </div>
    )
}

export default UsersPage;