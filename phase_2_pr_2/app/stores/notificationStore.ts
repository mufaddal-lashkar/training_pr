import { create } from "zustand";

export interface Notification {
    id: string;
    message: string;
    createdAt: string;
    read: boolean;
}

interface NotificationStore {
    notifications: Notification[];
    isLoading: boolean;
    error: string | null;

    fetchNotifications: () => Promise<void>;
    markRead: (id: string) => Promise<void>;
    markAllRead: () => Promise<void>;
    dismiss: (id: string) => Promise<void>;
    clearError: () => void;
}

export const useNotificationStore = create<NotificationStore>(
    (set, get) => ({
        notifications: [],
        isLoading: false,
        error: null,

        
        fetchNotifications: async () => {
            if (get().isLoading) return;
            
            set({ isLoading: true, error: null });
            
            try {
                // Fake API simulation
                await new Promise((res) => setTimeout(res, 1000));
                
                const mockData: Notification[] = [
                    {
                        id: "1",
                        message: "New message received",
                        createdAt: new Date().toISOString(),
                        read: false,
                    },
                    {
                        id: "2",
                        message: "Server maintenance tonight",
                        createdAt: new Date().toISOString(),
                        read: false,
                    },
                ];
                
                set({ notifications: mockData, isLoading: false });
            } catch (err: any) {
                set({ error: "Failed to fetch notifications", isLoading: false });
            }
        },
        
        markRead: async (id) => {
            // saving previous notification
            const previousNotifications = [...get().notifications]
            
            // api call (simulation)
            try {
                await new Promise((res) => setTimeout(res, 300));
                
                // updating state
                set((state) => ({
                    notifications: state.notifications.map((n) =>
                        n.id === id ? { ...n, read: true } : n
                ),
            }));
            
        } catch (error) {
            // sending previous notification in store if failed api
            set({ notifications: previousNotifications })
                console.error("Failed to mark as read:", error);
            }
        },
        
        markAllRead: async() => {
            const previousNotifications = [...get().notifications]
            try {
                await new Promise((res) => setTimeout(res, 300));
                set((state) => ({
                    notifications: state.notifications.map((n) => ({
                        ...n,
                        read: true,
                    })),
                }));    
            } catch (error) {
                set({ notifications: previousNotifications })
                console.error("Failed to mark all notifications as read:", error);
            }
        },
        
        dismiss: async(id) => {
            const previousNotifications = [...get().notifications]
            try {
                await new Promise((res) => setTimeout(res, 300));
                set((state) => ({
                    notifications: state.notifications.filter((n) => n.id !== id),
                }));
            } catch (error) {
                set({ notifications: previousNotifications })
                console.error("Failed to dismiss notification:", error);
            }
        },
        
        clearError: () => set({ error: null })
    })
);
