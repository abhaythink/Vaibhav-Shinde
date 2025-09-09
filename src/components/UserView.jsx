import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchUsers } from "../feature/user/userSlice";

function UserView() {
  const userState = useSelector((state) => state.user);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  if (userState.loading) return <h2>Loading...</h2>;
  if (userState.error) return <h2>Error: {userState.error}</h2>;

  return (
    <div>
      <h2>User List</h2>
      <ul>
        {userState.users.map((id) => (
          <li key={id}>{id}</li>
        ))}
      </ul>
    </div>
  );
}

export default UserView;
