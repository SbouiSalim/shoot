import { Route, Routes } from 'react-router-dom';

import PageNotFound from '@/layouts/page-not-found/pageNotFound';
import Auth from '@/pages/auth/auth';
import EmailVerified from '@/pages/auth/email-verified';
import ForgotPassword from '@/pages/auth/forgot-password';
import AuthSecondaryLayout from '@/pages/auth/layout';
import OtpPage from '@/pages/auth/otp';
import ResetPassword from '@/pages/auth/reset-password';
import SignIn from '@/pages/auth/signin';
import SignUp from '@/pages/auth/signup';

export const AuthRoutes = () => {
    return (
        <Routes>
            <Route element={<Auth />}>
                <Route index element={<SignIn />} />
                <Route path="signup" element={<SignUp />} />
            </Route>
            <Route path="/" element={<AuthSecondaryLayout />}>
                <Route path="otp-verification" element={<OtpPage />} />
                <Route path="reset-password" element={<ResetPassword />} />
                <Route path="forgot-password" element={<ForgotPassword />} />
                <Route path="email-verified" element={<EmailVerified />} />
            </Route>
            <Route path="*" element={<PageNotFound />} />
        </Routes>
    );
};
