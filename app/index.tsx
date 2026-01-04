import { useCallback, useEffect, useState } from "react";
import { Text, View, FlatList, StyleSheet, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type User = {
    id: number;
    firstName: string;
    image: string;
    gender: string;
    age: number;
}

export default function App() {

    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [refreshing, setRefreshing] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const fetchUsers = useCallback(async ()=> {
        // if (!refreshing) setLoading(true);
        setError(null);
        try {
            const response = await fetch('https://dummyjson.com/users');
            if (!response.ok) {
                throw new Error("Failed to fetch users");
            }
            const data = await response.json();
            const users = data.users;
            // console.log(users);
            setUsers(users);
        } catch (error) {
            setError("Error while fetching users");
        }finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [])

    useEffect(()=> {
        setLoading(true);
        fetchUsers();
    }, [fetchUsers]);

    const renderUser = useCallback(({ item }: { item: User }) => {
        // console.log(item.age);
        return (
            <View style={styles.userCard}>
                <Image source={{ uri: item.image }} style={styles.userImage} />
                <View>
                    <Text style={styles.userName}>{item.firstName}</Text>
                    <Text style={styles.userSubText}>{item.age +" "+ item.gender.charAt(0).toUpperCase()}</Text>
                </View>
            </View>
        )
    }, [])

    const handleRefresh = useCallback(() => {
        setRefreshing(true);
        fetchUsers();
    }, [fetchUsers])
    

    if (loading) {
        return (
            <View style={styles.center}>
                <Text>Loading...</Text>
            </View>
        )
    }

    if (error) {
        return (
            <View style={styles.center}>
                <Text style={styles.errorText}>{error}</Text>
            </View>
        )
    }

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.headingText}>All Users</Text>
            <FlatList
                data={users}
                renderItem={renderUser}
                keyExtractor={(item) => item.id.toString()}
                refreshing={refreshing}
                onRefresh={handleRefresh}
                ListEmptyComponent={<Text style={styles.emptyText}>No users found</Text>}
            />
        </SafeAreaView>
    )

}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: '100%',
        backgroundColor: '#fff',
        paddingHorizontal: 20,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headingText: {
        fontSize: 20,
        fontWeight: "bold",
        marginVertical: 12,
        textAlign: "center",
    },
    errorText: {
        color: 'red',
        fontSize: 20,
    },
    emptyText: {
        textAlign: "center",
        marginTop: 40,
        color: "#888",
    },
    userCard: {
        padding: 8,
        borderWidth: 1,
        borderColor: "#e5e5e5",
        flexDirection: 'row',
        borderRadius: 8,
        gap: 8,
        marginBottom: 8,
    },
    userImage: {
        width: 50,
        height: 50,
    },
    userName: {
        fontSize: 16,
        fontWeight: "500",
    },
    userSubText: {
        fontSize: 14,
        color: "#666",
        marginTop: 2,
    },
})

