import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { paths } from './paths';

import HomePage from "@/pages/HomePage"
import LoginPage from "@/pages/LoginPage"
import RegisterPage from "@/pages/RegisterPage"
import ResetPasswordPage from "@/pages/ResetPasswordPage"
import ForgotPasswordPage from "@/pages/ForgotPasswordPage"
import DashboardPage from "@/pages/DashboardPage"
import VerifyEmailPage from "@/pages/VerifyEmailPage"
import GuestRoute from './GuestRoute';
// import ProtectedRoute from './ProtectedRoute';
import TasksPage from '@/pages/TasksPage';
import ProjectsPage from '@/pages/ProjectsPage';


import AuthLayout from '@/layouts/AuthLayout';
import DashboardLayout from '@/layouts/DashboardLayout';
import OAuthCallbackPage from '@/pages/OAuthCallbackPage';

export default function AppRouter() {
    return (
    <BrowserRouter>
        <Routes>

            {/* public routes */}
            <Route path={paths.home} element={<HomePage />} />


            {/* Guest only — redirect to dashboard if already logged in */}
            <Route element={<GuestRoute />}>
                <Route element={<AuthLayout />} >
                    <Route path={paths.register} element={<RegisterPage />} />
                    <Route path={paths.login} element={<LoginPage />} />
                    <Route path={paths.verifyEmail} element={<VerifyEmailPage />} />
                    <Route path={paths.forgotPassword} element={<ForgotPasswordPage />} />
                    <Route path={paths.resetPassword} element={<ResetPasswordPage />} />
                    <Route path={paths.oauthCallback} element={<OAuthCallbackPage />} />
                </Route>
            </Route>

            {/* Protected — redirect to login if not authenticated */}
            {/* <Route element={<ProtectedRoute />}> */}
                <Route element={<DashboardLayout />}>
                    <Route path={paths.dashboard} element={<DashboardPage />} />
                    <Route path={paths.tasks} element={<TasksPage />} />
                    <Route path={paths.projects} element={<ProjectsPage />} />
                </Route>
            {/* </Route> */}
        </Routes>
    </BrowserRouter>
    )
}