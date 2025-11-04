import MenuNav from "../../organisms/MenuNav";
import { Outlet } from "react-router-dom";


export default function ResidentialTemplate() {
  return (
    <div className="flex min-h-screen">
      <MenuNav />
      <main className="flex-1 p-6 bg-gray-50">
        <Outlet />
      </main>
    </div>
  );
}
