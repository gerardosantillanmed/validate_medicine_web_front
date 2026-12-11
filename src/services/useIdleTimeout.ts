
import { useCallback, useEffect, useRef } from "react";
import { supabase } from "./Supabase";

const IDLE_TIMEOUT = 10 * 60 * 1000;

export const useIdleTimeout = (isAuthenticated: boolean) => {
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const deadlineRef = useRef<number>(0);
    const expiredRef = useRef(false);

    const logout = useCallback(async () => {
        if (expiredRef.current) return;

        expiredRef.current = true;

        if (timerRef.current) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
        }

        await supabase.auth.signOut({ scope: "local" });
    }, []);

    useEffect(() => {
        if (!isAuthenticated) {
            expiredRef.current = false;
            return;
        }

        expiredRef.current = false;

        const clearTimer = () => {
            if (timerRef.current) {
                clearTimeout(timerRef.current);
                timerRef.current = null;
            }
        };

        const checkInactivity = () => {
            const remaining = deadlineRef.current - Date.now();

            clearTimer();

            if (remaining <= 0) {
                void logout();
                return;
            }

            timerRef.current = setTimeout(
                checkInactivity,
                remaining
            );
        };

        const resetTimer = () => {
            if (expiredRef.current) return;

            deadlineRef.current = Date.now() + IDLE_TIMEOUT;
            checkInactivity();
        };

        const handleVisibilityChange = () => {
            if (document.visibilityState === "visible") {
                checkInactivity();
            }
        };

        const activityEvents = [
            "mousedown",
            "keydown",
            "scroll",
            "touchstart",
            "click",
            "wheel",
        ];

        activityEvents.forEach((event) => {
            window.addEventListener(event, resetTimer, {
                passive: true,
            });
        });

        document.addEventListener(
            "visibilitychange",
            handleVisibilityChange
        );

        resetTimer();

        return () => {
            clearTimer();

            activityEvents.forEach((event) => {
                window.removeEventListener(event, resetTimer);
            });

            document.removeEventListener(
                "visibilitychange",
                handleVisibilityChange
            );
        };
    }, [isAuthenticated, logout]);
};
