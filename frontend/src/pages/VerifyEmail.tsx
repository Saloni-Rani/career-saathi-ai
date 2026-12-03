import API_BASE_URL from '../api';

import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

function VerifyEmail() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const requestStarted = useRef(false);

  const [message, setMessage] = useState('Verifying your email...');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!token) {
      setMessage('Verification token is missing.');
      return;
    }

    if (requestStarted.current) return;
    requestStarted.current = true;

    const verifyEmail = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/auth/verify-email?token=${encodeURIComponent(token)}`
        );

        const data = await response.json();

        setMessage(data.message);

        if (response.ok) {
          setSuccess(true);
        }
      } catch {
        setMessage('Unable to connect to the server. Please try again.');
      }
    };

    verifyEmail();
  }, [token]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-5">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xl">
        <h1 className="text-2xl font-bold text-slate-900">
          Email Verification
        </h1>

        <p className="mt-4 text-slate-600">{message}</p>

        {success && (
          <Link
            to="/login"
            className="mt-6 inline-block rounded-lg bg-teal-700 px-6 py-3 font-semibold text-white hover:bg-teal-800"
          >
            Go to Login
          </Link>
        )}
      </div>
    </div>
  );
}

export default VerifyEmail;
