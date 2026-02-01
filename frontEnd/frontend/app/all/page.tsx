"use client";
import { useDeletUser } from "@/hooks/useDeleteUser";
import { useAllUsers } from "@/hooks/useAllUser";
import { userDataType } from "@/lib/API";
import { useContext } from "react";
import { ThemeContext } from "@/context/themeContext";
import { useTheme } from "@/hooks/useTheme";
import { useThemeDispatch } from "@/hooks/useThemeDispatch";
export default function All() {
  const theme = useTheme();
  const setTheme = useThemeDispatch();
  const { data, isLoading, isError, isFetching, error } = useAllUsers();

  const { mutate: deletUser, isPending } = useDeletUser();

  const handleDelete = (id: number) => {
    if (window.confirm("would you like to delete this user?")) {
      deletUser(id);
    }
  };

  if (isFetching) {
    return <p>...Loading</p>;
  }
  if (isError) {
    return <p>{(error as Error).message}</p>;
  }

  return (
    <div
      className={
        theme === "dark" ? "bg-black text-white" : "bg-white text-black"
      }
    >
      <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
        toggle Theme
      </button>
      <div className="bg-blue-300">this is the Home page which takes users</div>
      <table className="min-w-full table-auto border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-300 px-4 py-2 text-left">Name</th>
            <th className="border border-gray-300 px-4 py-2 text-left">
              Email
            </th>
            <th className="border border-gray-300 px-4 py-2 text-left">Age</th>
            <th className="border border-gray-300 px-4 py-2 text-left">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {data?.data.map((user: userDataType) => (
            <tr key={user.id} className="hover:bg-gray-100">
              <td className="border border-gray-300 px-4 py-2">{user.name}</td>
              <td className="border border-gray-300 px-4 py-2">{user.email}</td>
              <td className="border border-gray-300 px-4 py-2">{user.age}</td>
              <td>
                <button
                  className="border border-gray-300 px-4 py-2"
                  onClick={() => {
                    handleDelete(user.id);
                  }}
                >
                  delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
