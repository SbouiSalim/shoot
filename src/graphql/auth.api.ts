import { gql } from '@apollo/client';

//----------------------------Sign Up------------------------
gql`
    mutation signUp($input: PlayerSignUpInput!) {
        playerSignUp(playerSignUpInput: $input) {
            next_step
            token
            refresh_token
            email
        }
    }
`;

//----------------------------Validate OTP------------------------
gql`
    mutation validateOtp($input: OtpValidationInput!) {
        validateOtp(otpValidationInput: $input) {
            next_step
            token
            refresh_token
            email
        }
    }
`;

//----------------------------Sign In Email------------------------
gql`
    mutation signInEmail($input: SignInEmailInput!) {
        signInEmail(signInEmailInput: $input) {
            next_step
            token
            refresh_token
            email
        }
    }
`;

//----------------------------Sign In User Name------------------------
gql`
    mutation signInUserName($input: SignInUserNameInput!) {
        signInUserName(signInUserNameInput: $input) {
            next_step
            token
            refresh_token
            email
        }
    }
`;

//----------------------------resend OTP------------------------
gql`
    mutation reSendOtp {
        reSendOtp {
            next_step
            token
            refresh_token
            email
        }
    }
`;
//----------------------------Forgot Password By Email------------------------

gql`
    mutation forgotPasswordByEmail($input: ForgotPasswordByEmailInput!) {
        forgotPasswordByEmail(forgotPasswordByEmailInput: $input) {
            next_step
            token
            refresh_token
            email
        }
    }
`;

//----------------------------Forgot Password By User Name------------------------
gql`
    mutation forgotPasswordByUserName($input: ForgotPasswordByUserNameInput!) {
        forgotPasswordByUserName(forgotPasswordByUserNameInput: $input) {
            next_step
            token
            refresh_token
            email
        }
    }
`;
//----------------------------Forgot Password By Email------------------------
gql`
    mutation forgotPasswordByEmail($input: ForgotPasswordByEmailInput!) {
        forgotPasswordByEmail(forgotPasswordByEmailInput: $input) {
            next_step
            token
            refresh_token
            email
        }
    }
`;

//----------------------------Update Password------------------------
gql`
    mutation updatePassword($input: UpdatePasswordInput!) {
        updatePassword(updatePasswordInput: $input) {
            next_step
            token
            refresh_token
            email
        }
    }
`;

//----------------------------Reset Password------------------------
gql`
    mutation resendOtp {
        reSendOtp {
            next_step
            token
            refresh_token
            email
        }
    }
`;

gql`
    mutation resetPassword($input: ResetPasswordInput!) {
        resetPassword(resetPasswordInput: $input) {
            next_step
            token
            refresh_token
            email
        }
    }
`;

//----------------------------Refresh Token------------------------

gql`
    mutation refreshToken($input: RefreshTokenInput!) {
        refreshToken(refreshTokenInput: $input) {
            next_step
            token
            refresh_token
            email
        }
    }
`;

//--------------------------SignIn with google----------------------
gql`
    mutation SignInGoogle($signInGoogleInput: SignInGoogleInput!) {
        signInGoogle(signInGoogleInput: $signInGoogleInput) {
            email
            next_step
            refresh_token
            token
            __typename
        }
    }
`;
