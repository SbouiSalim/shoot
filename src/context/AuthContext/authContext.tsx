/* eslint-disable react-refresh/only-export-components */

/* eslint-disable @typescript-eslint/no-explicit-any */
import {
    createContext,
    useCallback,
    useEffect,
    useLayoutEffect,
    useState,
} from 'react';

import { useLocation, useNavigate } from 'react-router-dom';

import Splash from '@/components/ui/splash';
import {
    useGetMyProfileLazyQuery,
    useRefreshTokenMutation,
    useSwitchStadiumMutation,
} from '@/graphql/types';
import { getErrorMessage } from '@/helpers';
import { ApolloError } from '@apollo/client';

import {
    AuthContextType,
    AuthProviderProps,
    AuthResponse,
    UserProps,
} from './authContext.types';

import { toast } from 'sonner';

export const AuthContext = createContext<AuthContextType>(null!);

const DebugMod = false;
const debug = (...args: unknown[]): void => {
    DebugMod && console.info(...args);
};

export function AuthProvider({ children }: AuthProviderProps) {
    //Destructure
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const [adminView, setAdminView] = useState<boolean>(
        !!localStorage.getItem('AdminView'),
    );

    // useState
    const [User, setUser] = useState<UserProps>();
    const [Loading, setLoading] = useState<boolean>(true);

    // Mutations
    const [SwitchProfileMutitaion] = useSwitchStadiumMutation();
    const [RefreshTokenMutate] = useRefreshTokenMutation();
    //Queries
    const [MyProfileQuery] = useGetMyProfileLazyQuery({
        variables: {
            turfFindOptionsInput: {
                filterOption: { field: 'status', values: ['ACTIVE'] },
            },
        },
    });

    const switchAdminView = () => {
        const AdminView = localStorage.getItem('AdminView');
        if (!AdminView && User?.is_admin) {
            localStorage.setItem('AdminView', 'true');
            setAdminView(true);
            navigate('/', { replace: true });
        } else if (AdminView) {
            localStorage.removeItem('AdminView');
            setAdminView(false);
            navigate('/', { replace: true });
        } else if (!AdminView && !User?.is_admin) {
            toast.error('You are not admin');
        }
    };

    // __________________________________Save Tokens________________________________
    const handleNextStep = async (
        { token, refresh_token, next_step }: AuthResponse,
        state?: Record<string, any>,
    ) => {
        token && localStorage.setItem('Access_Token', token || '');
        refresh_token &&
            localStorage.setItem('Refresh_Token', refresh_token || '');
        debug('Token Saved');
        if (
            next_step === 'TWO_FACTOR_AUTH' ||
            next_step === 'RESET_PASSWOD' ||
            next_step === 'EMAIL_VALIDATION'
        ) {
            navigate('/auth/otp-verification', {
                replace: true,
                state: { step: next_step, ...state },
            });
        }
        if (next_step === 'RESET_PASSWOD_FINISH') {
            navigate('/auth/reset-password', {
                state: { step: next_step },
            });
        }
        if (next_step === 'PASS') {
            await RefetchProfile();
        }
    };

    // ___________________________________Sign Out__________________________________
    const SignOut = () => {
        setLoading(true);
        localStorage.clear();
        setUser(null);
        setAdminView(false);
        setLoading(false);
        navigate('/auth', { replace: true });
    };
    // ___________________________Validate Refresh Token____________________________
    const ValidateRefreshToken = useCallback(async () => {
        const refresh_token = localStorage.getItem('Refresh_Token');
        if (refresh_token) {
            debug('Trying To refresh token ');
            await RefreshTokenMutate({
                errorPolicy: 'none',
                variables: { input: { refresh_token } },
                onCompleted: async (data) => {
                    debug('Saving Token');
                    await handleNextStep(data.refreshToken);
                },
                onError: () => {
                    setUser(null);
                    localStorage.clear();
                    setLoading(false);
                },
            });
        } else {
            debug('No refresh token found ');
            setUser(null);
            setLoading(false);
            localStorage.clear();
        }
    }, [RefreshTokenMutate]);
    // __________________________________Refetch Profile____________________________________
    const RefetchProfile = useCallback(async () => {
        await MyProfileQuery({
            fetchPolicy: 'network-only',
            onCompleted: (data) => {
                debug('user fetched correctly');
                setUser(data?.getMyProfile);
                setLoading(false);
            },
            onError: async (error: ApolloError) => {
                if (
                    error.graphQLErrors.some(
                        (item) => item?.extensions?.errorCode === '401.254774',
                    )
                ) {
                    debug(
                        'couldnt fetch the user because of unauthorized error,revalidating token',
                        error,
                    );
                    await ValidateRefreshToken();
                } else {
                    debug(
                        'couldnt fetch the user because of unknown error',
                        error?.message,
                    );
                    setUser(null);
                    setLoading(false);
                }
            },
        });
    }, [MyProfileQuery, ValidateRefreshToken]);

    // ________________________________Validate Token_______________________________
    const validateToken = useCallback(async () => {
        const Token = localStorage.getItem('Access_Token');
        if (Token) {
            debug('Token exist trying to fetch the profile ');
            await RefetchProfile();
        } else {
            setUser(null);
            localStorage.clear();
            setLoading(false);
        }
    }, [RefetchProfile]);

    // ____________________________________Switch Profile_________________________________
    const swicthProfile = async (
        id: string,
        onError?: (error?: ApolloError) => void,
    ) => {
        const RefreshToken = localStorage.getItem('Refresh_Token');
        if (RefreshToken) {
            await SwitchProfileMutitaion({
                variables: {
                    input: {
                        refresh_token: RefreshToken,
                        stadium_id: id,
                    },
                },
                onCompleted: async (data) => {
                    await handleNextStep(data.switchStadium);
                },
                onError: (error) => {
                    onError?.(error);
                    setLoading(false);
                    getErrorMessage(error);
                },
            });
        } else {
            toast.error('something went wrong');
        }
    };
    // ____________________________________Optimize Loading_________________________________
    useLayoutEffect(() => {
        debug('useLayoutEffect Started');
        const Token = localStorage.getItem('Access_Token');
        if (!Token && pathname.includes('/auth')) {
            setLoading(false);
        }
    }, []);
    // ____________________________________Start Up_________________________________
    useEffect(() => {
        debug('useEffect Started');
        const Token = localStorage.getItem('Access_Token');
        if (Token) {
            debug('Token exist going to validate it ');
            validateToken();
        } else if (!pathname.includes('/auth')) {
            navigate('/auth', { replace: true });
            setUser(null);
            debug('Token doesnt exist and path is main going to auth instead ');
            setLoading(false);
        }
    }, []);
    // ____________________________________auto activate stadium_________________________________
    useEffect(() => {
        if (
            User?.stadiums.data.some((std) => std.status === 'ACTIVE') &&
            User?.stadiums.data?.[0]?.stadium_id &&
            !User?.currentStadium?.stadium_id
        ) {
            swicthProfile(User?.stadiums.data?.[0]?.stadium_id);
        }
    }, [User]);
    // ____________________________________Auto Navigation_________________________________
    useEffect(() => {
        debug('useEffect2 Started');
        if (typeof User === 'undefined') return;
        debug('user is not undefined');
        if (pathname.includes('/auth') && User) {
            debug('path includes auth and the user exist redirecting to main');
            navigate('/', { replace: true });
        } else if (!pathname.includes('/auth') && !User) {
            debug('path is main and the user doesnt exist redirecting to auth');
            navigate('/auth', { replace: true });
        }
    }, [User, pathname]);

    const authContextValue: AuthContextType = {
        User,
        Loading,
        validateToken,
        adminView,
        switchAdminView,
        setLoading,
        handleNextStep,
        swicthProfile,
        SignOut,
        RefetchProfile,
    };
    return (
        <AuthContext.Provider value={authContextValue}>
            {Loading ? <Splash /> : children}
        </AuthContext.Provider>
    );
}
