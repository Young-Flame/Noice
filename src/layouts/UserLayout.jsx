import { Outlet } from 'react-router-dom';
import UserSidebar from '../components/sidebars/UserSidebar';

export default function UserLayout() {
    return (
        <div className="flex">
            <UserSidebar />
            <main className="flex-1 p-6">
                <Outlet />
            </main>
        </div>
    )
}
