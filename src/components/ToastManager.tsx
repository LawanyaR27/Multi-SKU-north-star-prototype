import { SuccessToast } from "./SuccessToast";

export interface ToastData {
  id: string;
  title: string;
  description: string;
  type: 'success';
}

interface ToastManagerProps {
  toasts: ToastData[];
  onCloseToast: (id: string) => void;
}

export function ToastManager({ toasts, onCloseToast }: ToastManagerProps) {
  return (
    <div className="fixed bottom-6 right-6 z-50 space-y-3 pointer-events-none">
      {toasts.map((toast, index) => (
        <div 
          key={toast.id} 
          className="pointer-events-auto"
          style={{
            transform: `translateY(${index * -10}px)`,
            zIndex: 50 - index
          }}
        >
          {toast.type === 'success' && (
            <SuccessToast
              title={toast.title}
              description={toast.description}
              isVisible={true}
              onClose={() => onCloseToast(toast.id)}
            />
          )}
        </div>
      ))}
    </div>
  );
}