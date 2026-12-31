import React from 'react';
import { FcGoogle } from 'react-icons/fc';

const API_URL = process.env.REACT_APP_API_URL;

const linkClasses =
  'flex items-center justify-center gap-3 border border-[#8c8c8c] bg-white p-3 text-[15px] text-[#1f1f1f] hover:bg-[#eee]';

export default function SocialButtons() {
  return (
    <div className="flex flex-col gap-3">
      <a href={`${API_URL}/auth/google`} className={linkClasses}>
        <FcGoogle size={20} aria-hidden="true" />
        Fazer login com o Google
      </a>

      <a href={`${API_URL}/auth/microsoft`} className={linkClasses}>
        <svg width="20" height="20" viewBox="0 0 21 21" aria-hidden="true">
          <rect x="1" y="1" width="9" height="9" fill="#f25022" />
          <rect x="11" y="1" width="9" height="9" fill="#7fba00" />
          <rect x="1" y="11" width="9" height="9" fill="#00a4ef" />
          <rect x="11" y="11" width="9" height="9" fill="#ffb900" />
        </svg>
        Fazer login com a Microsoft
      </a>
    </div>
  );
}
