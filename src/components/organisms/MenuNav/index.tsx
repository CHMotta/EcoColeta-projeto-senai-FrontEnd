import { useState } from 'react'
import { LogOut, Home, List } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function MenuNav() {
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const perfil = user?.profile || "residencial";

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    }

    const links = 
    perfil === "coletor" 
    ? [
        { name: "Solicitações", path: "/solicitacoes", icon: <List size= {18} /> },
        { name: "Logout", action: handleLogout, icon: <LogOut size={18} /> },
      ]
    : [
        { name: "Minhas Solicitações", path: "/minhas-solicitacoes", icon: <Home size={18} /> },
        { name: "Logout", action: handleLogout, icon: <LogOut size={18} /> },
      ];
      
    return (
        <nav className="bg-white shadow-md w-full md:w-64 md:h-screen fixed md:static flex flex-col z-20">
        {/* Mobile header */}
        <div className="flex justify-between items-center p-4 border-b md:hidden">
            <h2 className="text-lg font-semibold">Menu</h2>
            <button onClick={() => setOpen(!open)} className="text-gray-600">
            <List size={24} />
            </button>
        </div>

        {/* Links */}
        <ul
            className={`flex-col p-4 space-y-2 md:flex ${
            open ? "flex bg-white absolute top-12 left-0 w-full" : "hidden md:flex"
            }`}
        >
            {links.map((link, index) => (
            <li
                key={index}
                onClick={() => {
                if (link.action) link.action();
                else navigate(link.path || "/");
                setOpen(false);
                }}
                className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
            >
                {link.icon}
                <span>{link.name}</span>
            </li>
            ))}
        </ul>
        </nav>
    );
    }