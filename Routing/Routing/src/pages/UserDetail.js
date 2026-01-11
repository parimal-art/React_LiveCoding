import { useParams } from "react-router-dom";

function UserDetail() {
  const { id } = useParams();

  return (
    <div>
      <h1>User ID: {id}</h1>
    </div>
  );
}

export default UserDetail;
