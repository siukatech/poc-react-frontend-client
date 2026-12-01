import { useEffect, useState, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
// import { doAuthToken, getAuthLoginUrl } from '../services/LoginService';
// import { axiosService } from 'poc-react-frontend-core/axios';
import { useAppDispatch } from 'poc-react-frontend-core/layout';
import { useAuthContext, bindAuth } from 'poc-react-frontend-core/auth';
import type { User } from 'poc-react-frontend-core/auth';
import { useServiceConfig } from 'poc-react-frontend-core/app';

const Redirect = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { loginService } = useServiceConfig();

  // This cannot be called because that generates a new codeVerifier and makes the verification failure (new codeVerifier against old codeChallenge)
  // const authLoginUrl = getAuthLoginUrl();

  // http://localhost:3000/redirect?error=invalid_scope&error_description=Invalid+scopes%3A+openid%2Cprofile%2Cemail
  const code = searchParams?.get('code');
  const error = searchParams?.get('error');
  const errorDescription = searchParams?.get('error_description');
  console.debug(
    'Redirect - searchParams - code: [' +
      code +
      '], error: [' +
      error +
      '], errorDescription: [' +
      errorDescription +
      ']'
  );

  const [authCode, setAuthCode] = useState<null | String>(() => {
    // return code;
    return null;
  });
  const exchangedCodeRef = useRef<null | String>(null);
  const [user, setUser] = useState<null | User>(null);

  const authContext = useAuthContext();
  const dispatch = useAppDispatch();

  useEffect(
    () => {
      // if (code == null) return;
      // if (exchangedCodeRef.current === code) return;
      // exchangedCodeRef.current = code;
      let cancelled = false;
      if (authCode == null && code != null) {
        const fetchToken = async () => {
          try {
            const user = await loginService.doAuthToken(code);
            if (cancelled) return;
            // setUser(user);

            dispatch(bindAuth({ user: user }));
            authContext.postLogin(user);
            setAuthCode(code);
          }
          catch (e) {
            if (!cancelled) {
              // exchangedCodeRef.current = null;
              setAuthCode(null);
            }
            throw e;
          }
        };
        fetchToken();
      }
    }
    //// , [authCode]
    // , []
    , [code]
  );

  // if (user != null) {
  //   navigate('/');
  // }

  return (
    <>
      {error == null && (
        <>
          <p>
            Redirecting... code: [{code}], error: [{error}]
          </p>
          {/* <a href={authLoginUrl}>Click here</a> */}
        </>
      )}
      {error != null && <p>{errorDescription}</p>}
    </>
  );
};

export default Redirect;

