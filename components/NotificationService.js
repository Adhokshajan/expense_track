import { useEffect } from 'react';
import { requestNotificationPermissions } from '../utils/notifications';

const NotificationService = ({ children }) => {
  useEffect(() => {
    // Request notification permissions when app starts
    const initializeNotifications = async () => {
      await requestNotificationPermissions();
    };

    initializeNotifications();
  }, []);

  return children;
};

export default NotificationService;
