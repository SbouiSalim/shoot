import { BrowserRouter } from 'react-router-dom';

import '@/styles/global.css';

import { AuthProvider } from '@/context';
import { ThemeProvider } from '@/context';
import { ApolloProvider } from '@apollo/client';
import { GoogleOAuthProvider } from '@react-oauth/google';

import App from './App.tsx';
import { client } from './graphql/apolloClient.ts';
import { GOOGLE_OAUTH_CLIENT_ID } from './utils/constants.ts';
import './utils/i18n.ts';

import ReactDOM from 'react-dom/client';

ReactDOM.createRoot(document.getElementById('root')!).render(
    <ApolloProvider client={client}>
        <GoogleOAuthProvider clientId={GOOGLE_OAUTH_CLIENT_ID}>
            <ThemeProvider>
                <BrowserRouter>
                    <AuthProvider>
                        <App />
                    </AuthProvider>
                </BrowserRouter>
            </ThemeProvider>
        </GoogleOAuthProvider>
    </ApolloProvider>,
);
