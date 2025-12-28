'use client';
import { ReactNode } from 'react';
import UserDataProvider from './UserDataProvider';

const UserProvider = ({ children }: { children: ReactNode }) => {
    return <UserDataProvider>{children}</UserDataProvider>;
};

export default UserProvider;
