import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import React, { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { TaskProvider } from '@/hooks/use-tasks';

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

function RootLayoutNav() {
	return (
		<Stack screenOptions={{ headerBackTitle: 'Back' }}>
			<Stack.Screen name="index" options={{ headerShown: false }} />
			<Stack.Screen
				name="add-task"
				options={{
					presentation: 'modal',
					headerShown: true,
				}}
			/>
		</Stack>
	);
}

export default function RootLayout() {
	useEffect(() => {
		SplashScreen.hideAsync();
	}, []);

	return (
		<QueryClientProvider client={queryClient}>
			<TaskProvider>
				<GestureHandlerRootView style={{ flex: 1 }}>
					<RootLayoutNav />
				</GestureHandlerRootView>
			</TaskProvider>
		</QueryClientProvider>
	);
}
