import { Outlet } from "react-router-dom";

const AuthLayout = () => {
  return (
    <div className="container mx-auto px-4">
      <div>
        <div>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
