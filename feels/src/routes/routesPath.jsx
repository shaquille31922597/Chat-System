import {Routes, Route} from 'react-router-dom';

import HomePage from '../pages/home/home';
import ProfilePage from '../pages/profile/profile';
import SettingsPage from '../pages/settings/settings';

const RoutesPath=()=> {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/Profile" element={<ProfilePage />} />
            <Route path="/Settings" element={<SettingsPage />} />
        </Routes>
    )
}
 export default RoutesPath;