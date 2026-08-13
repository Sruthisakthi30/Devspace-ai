import React from 'react';
import { useNotifications } from '../context/NotificationContext';
import { CheckCircle, AlertTriangle, Info, XCircle } from 'lucide-react';

export default function Toast() {
  const { toasts } = useNotifications();

  if (toasts.length === 0) return null;

  return (
    <div className="toast-container">
      {toasts.map((toast) => {
        let icon = <Info size={18} style={{ color: 'var(--info)' }} />;
        if (toast.type === 'success') icon = <CheckCircle size={18} style={{ color: 'var(--success)' }} />;
        if (toast.type === 'warning') icon = <AlertTriangle size={18} style={{ color: 'var(--warning)' }} />;
        if (toast.type === 'danger') icon = <XCircle size={18} style={{ color: 'var(--danger)' }} />;

        return (
          <div key={toast.id} className="toast">
            {icon}
            <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>{toast.message}</span>
          </div>
        );
      })}
    </div>
  );
}
