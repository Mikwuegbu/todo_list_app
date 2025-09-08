import { Search, X } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';

interface SearchBarProps {
	value: string;
	onChangeText: (text: string) => void;
	placeholder?: string;
}

export function SearchBar({
	value,
	onChangeText,
	placeholder = 'Search tasks...',
}: SearchBarProps) {
	return (
		<View style={styles.container}>
			<Search size={20} color="#8E8E93" style={styles.searchIcon} />
			<TextInput
				style={styles.input}
				value={value}
				onChangeText={onChangeText}
				placeholder={placeholder}
				placeholderTextColor="#C7C7CC"
				returnKeyType="search"
			/>
			{value.length > 0 && (
				<TouchableOpacity
					style={styles.clearButton}
					onPress={() => onChangeText('')}
					activeOpacity={0.7}
				>
					<X size={20} color="#8E8E93" />
				</TouchableOpacity>
			)}
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flexDirection: 'row',
		alignItems: 'center',
		backgroundColor: '#F2F2F7',
		borderRadius: 10,
		marginHorizontal: 16,
		marginVertical: 8,
		paddingHorizontal: 12,
		height: 44,
	},
	searchIcon: {
		marginRight: 8,
	},
	input: {
		flex: 1,
		fontSize: 16,
		color: '#000000',
	},
	clearButton: {
		padding: 4,
	},
});
