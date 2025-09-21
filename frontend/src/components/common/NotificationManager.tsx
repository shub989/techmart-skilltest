import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Snackbar, Alert } from '@mui/material';
import { RootState } from '../../store/store';
import { removeNotification } from '../../store/slices/notificationSlice';

const NotificationManager: React.FC = () => {
  const dispatch = useDispatch();
  const { notifications } = useSelector((state: RootState) => state.notifications);

  useEffect(() => {
    // Auto-remove notifications after 6 seconds
    notifications.forEach((notification) => {
      setTimeout(() => {
        dispatch(removeNotification(notification.id));
      }, 6000);
    });
  }, [notifications, dispatch]);

  return (
    <>
      {notifications.map((notification, index) => (
        <Snackbar
          key={notification.id}
          open={true}
          anchorOrigin={{ 
            vertical: 'top', 
            horizontal: 'right' 
          }}
          style={{ 
            top: `${80 + index * 70}px` // Stack notifications
          }}
          onClose={() => dispatch(removeNotification(notification.id))}
        >
          <Alert
            onClose={() => dispatch(removeNotification(notification.id))}
            severity={notification.type}
            variant="filled"
            sx={{ width: '100%' }}
          >
            {notification.message}
          </Alert>
        </Snackbar>
      ))}
    </>
  );
};

export default NotificationManager;