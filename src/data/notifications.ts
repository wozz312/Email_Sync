import { Notification } from '../types';

export const notifications: Notification[] = [
  {
    id: '1',
    userId: '1',
    title: 'New match found',
    message: 'WattWorks Electrical seems to be a good match for your business needs.',
    read: false,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    type: 'match',
    actionUrl: '/discover'
  },
  {
    id: '2',
    userId: '1',
    title: 'Connection request',
    message: 'SecureForce Systems has sent you a connection request.',
    read: true,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    type: 'connection',
    actionUrl: '/connections'
  },
  {
    id: '3',
    userId: '1',
    title: 'Welcome to BusinessLink',
    message: 'Welcome to BusinessLink. Complete your profile to get started.',
    read: true,
    createdAt: new Date(Date.now() - 172800000).toISOString(),
    type: 'system',
    actionUrl: '/profile'
  }
];