import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    FlatList,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    TouchableWithoutFeedback,
    Keyboard
} from 'react-native';
import { useSelector } from 'react-redux';
import { useAppDispatch } from '@/store';
import { chat } from '@/store/chatbotSlice';
import type { RootState, AppDispatch } from '@/store';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';

// Define the message type
interface ChatMessage {
    type: number;
    message: string;
}

const Chatbot = () => {
    const dispatch: AppDispatch = useAppDispatch();
    const loading = useSelector((state: RootState) => state.chatbot.loading);
    const error = useSelector((state: RootState) => state.chatbot.error);
    const chatLog = useSelector((state: RootState) => state.chatbot.chatLog);

    const [question, setQuestion] = useState('');

    const askQuestion = async () => {
        if (question.trim() === '') return;
        dispatch(chat(question));
        setQuestion('');
    };

    const renderMessage = ({ item, index }: { item: ChatMessage; index: number }) => {
        const isUser = item.type === 0;
        const isStacked = index > 0 && chatLog[index - 1].type === item.type;
        
        return (
            <View style={[
                styles.messageContainer,
                isUser ? styles.userContainer : styles.botContainer
            ]}>
                {!isStacked && (
                    <View style={styles.avatar}>
                        <Ionicons 
                            name={isUser ? "person" : "chatbubble"} 
                            size={16} 
                            color={isUser ? "#fff" : "#007AFF"} 
                        />
                    </View>
                )}
                <View style={[
                    styles.message,
                    isUser ? styles.user : styles.bot,
                    isStacked && styles.stacked
                ]}>
                    <Text style={styles.text}>{item.message}</Text>
                </View>
            </View>
        );
    };

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View style={styles.container}>
                {/* Gradient Background */}
                <LinearGradient
                    colors={['#007AFF', '#5856D6', '#AF52DE']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={StyleSheet.absoluteFill}
                />

                {/* Liquid Blobs */}
                <View style={styles.liquidBackground}>
                    <View style={[styles.liquidBlob, styles.liquidBlob1]} />
                    <View style={[styles.liquidBlob, styles.liquidBlob2]} />
                    <View style={[styles.liquidBlob, styles.liquidBlob3]} />
                </View>

                <View style={styles.header}>
                    <BlurView intensity={80} tint="light" style={styles.headerBlur}>
                        <View style={styles.headerContent}>
                            <Ionicons name="chatbubbles" size={28} color="#007AFF" />
                            <Text style={styles.headerTitle}>AI Assistant</Text>
                            <Text style={styles.headerSubtitle}>How can I help you today?</Text>
                        </View>
                    </BlurView>
                </View>

                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.chatContainer}
                >
                    <BlurView intensity={90} tint="light" style={StyleSheet.absoluteFill} />
                    
                    <FlatList
                        data={chatLog}
                        keyExtractor={(item, index) => index.toString()}
                        renderItem={renderMessage}
                        inverted
                        contentContainerStyle={styles.chatList}
                        showsVerticalScrollIndicator={false}
                    />

                    {error && (
                        <View style={styles.errorContainer}>
                            <Ionicons name="warning" size={16} color="#FF3B30" />
                            <Text style={styles.errorText}>{error}</Text>
                        </View>
                    )}

                    <View style={styles.inputContainer}>
                        <BlurView intensity={90} tint="light" style={StyleSheet.absoluteFill} />
                        <TextInput
                            style={styles.input}
                            placeholder="Type a message..."
                            placeholderTextColor="rgba(0,0,0,0.5)"
                            value={question}
                            onChangeText={setQuestion}
                            multiline
                            maxLength={500}
                        />
                        <TouchableOpacity
                            style={[styles.sendButton, loading && styles.sendButtonDisabled]}
                            onPress={askQuestion}
                            activeOpacity={0.7}
                            disabled={loading}
                        >
                            <Ionicons 
                                name={loading ? "time" : "send"} 
                                size={20} 
                                color="#fff" 
                            />
                        </TouchableOpacity>
                    </View>
                </KeyboardAvoidingView>
            </View>
        </TouchableWithoutFeedback>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    liquidBackground: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center',
    },
    liquidBlob: {
        position: 'absolute',
        opacity: 0.5,
        borderRadius: 150,
    },
    liquidBlob1: {
        width: 200,
        height: 200,
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        top: '10%',
        left: '5%',
    },
    liquidBlob2: {
        width: 300,
        height: 300,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        top: '60%',
        right: '10%',
    },
    liquidBlob3: {
        width: 250,
        height: 250,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        bottom: '15%',
        left: '15%',
    },
    header: {
        paddingTop: 60,
        paddingBottom: 15,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        overflow: 'hidden',
    },
    headerBlur: {
        padding: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerContent: {
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: '#000',
        marginTop: 10,
    },
    headerSubtitle: {
        fontSize: 16,
        color: 'rgba(0,0,0,0.6)',
        marginTop: 5,
    },
    chatContainer: {
        flex: 1,
        backgroundColor: 'rgba(255, 255, 255, 0.7)',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        overflow: 'hidden',
        marginTop: 10,
    },
    chatList: {
        padding: 16,
        paddingBottom: 80,
    },
    messageContainer: {
        flexDirection: 'row',
        marginVertical: 4,
        alignItems: 'flex-end',
    },
    userContainer: {
        justifyContent: 'flex-end',
    },
    botContainer: {
        justifyContent: 'flex-start',
    },
    avatar: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: 'rgba(0, 122, 255, 0.2)',
        alignItems: 'center',
        justifyContent: 'center',
        marginHorizontal: 8,
    },
    message: {
        maxWidth: '75%',
        padding: 14,
        borderRadius: 20,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
        elevation: 3,
    },
    user: {
        backgroundColor: '#007AFF',
        borderBottomRightRadius: 5,
    },
    bot: {
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        borderBottomLeftRadius: 5,
        borderWidth: 1,
        borderColor: 'rgba(0, 0, 0, 0.1)',
    },
    stacked: {
        marginTop: 2,
        borderRadius: 18,
    },
    text: {
        fontSize: 16,
        lineHeight: 22,
    },
    inputContainer: {
        flexDirection: 'row',
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        borderRadius: 25,
        margin: 16,
        paddingHorizontal: 15,
        paddingVertical: 8,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.3)',
        overflow: 'hidden',
        position: 'absolute',
        bottom: 10,
        left: 0,
        right: 0,
    },
    input: {
        flex: 1,
        color: '#000',
        fontSize: 16,
        padding: 10,
        maxHeight: 100,
    },
    sendButton: {
        backgroundColor: '#007AFF',
        width: 44,
        height: 44,
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: 10,
    },
    sendButtonDisabled: {
        backgroundColor: 'rgba(0, 122, 255, 0.5)',
    },
    errorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 59, 48, 0.1)',
        padding: 12,
        borderRadius: 12,
        marginHorizontal: 16,
        marginBottom: 80,
    },
    errorText: {
        color: '#FF3B30',
        marginLeft: 8,
        fontSize: 14,
        fontWeight: '500',
    },
});

export default Chatbot;