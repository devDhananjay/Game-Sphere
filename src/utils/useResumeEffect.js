import { useEffect, useState } from 'react';
import { AppState } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export function useResumeEffect(callback) {
    const navigation = useNavigation();
    const [isResumed, setIsResumed] = useState(true);

    useEffect(() => {
        const handleAppStateChange = (nextAppState) => {
            if (AppState.currentState === 'active' && nextAppState === 'active') {
                setIsResumed(true);
            }
        };

        const focusListener = navigation.addListener('focus', () => {
            if (!isResumed) {
                callback();
            }
        });

        AppState.addEventListener('change', handleAppStateChange);

        return () => {
            focusListener();
            AppState.removeEventListener('change', handleAppStateChange);
        };
    }, [navigation, isResumed, callback]);

    return isResumed;
}