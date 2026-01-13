import { supabase } from './supabase';
import { User } from '@/context/AppContext';

export const mapDBUserToUser = (dbUser: any, sessionEmail?: string): User => {
    return {
        id: dbUser.id,
        name: dbUser.name,
        email: sessionEmail || '', // Use email from auth session
        avatar: dbUser.avatar_url,
        streak: dbUser.streak,
        dailyGoal: dbUser.daily_goal_minutes,
        dailyProgress: dbUser.daily_progress_minutes,
        targetLanguage: dbUser.target_language,
        nativeLanguage: dbUser.native_language,
        aiCompanion: dbUser.ai_companion_name,
        speakingSpeed: dbUser.speaking_speed,
        textSize: dbUser.text_size,
        hapticFeedback: dbUser.haptic_feedback,
        notifications: dbUser.notifications_enabled,
        privacySettings: dbUser.privacy_settings,
        confidenceScore: dbUser.confidence_score,
        pronunciationScore: dbUser.pronunciation_score,
        fluencyScore: dbUser.fluency_score || 0,
        wordsLearned: dbUser.words_learned,
        age: dbUser.age,
        xp: dbUser.xp,
        level: dbUser.level,
        levelName: dbUser.level_name,
        avatarModel: dbUser.avatar_model,
        speakingTime: dbUser.total_speaking_time_minutes,
        isSpeaking: false,
        currentVoiceModel: dbUser.current_voice_model || dbUser.ai_companion_name,
        unlockedEmotes: [],
        onboardingCompleted: dbUser.onboarding_completed,
        learningGoal: dbUser.learning_goal,
        initialProficiencyLevel: dbUser.initial_proficiency_level,
        voicePitch: Number(dbUser.voice_pitch) || 1.0,
        voiceRate: Number(dbUser.voice_rate) || 1.0,
        isKidsMode: dbUser.is_kids_mode,
    };
};

export const mapUserToDBUser = (user: User): any => {
    return {
        id: user.id,
        name: user.name,
        // email: user.email, // Removed from public.users table
        avatar_url: user.avatar,
        streak: user.streak,
        daily_goal_minutes: user.dailyGoal,
        daily_progress_minutes: user.dailyProgress,
        target_language: user.targetLanguage,
        native_language: user.nativeLanguage,
        ai_companion_name: user.aiCompanion,
        speaking_speed: user.speakingSpeed,
        text_size: user.textSize,
        haptic_feedback: user.hapticFeedback,
        notifications_enabled: user.notifications,
        privacy_settings: user.privacySettings,
        confidence_score: user.confidenceScore,
        pronunciation_score: user.pronunciationScore,
        fluency_score: user.fluencyScore,
        words_learned: user.wordsLearned,
        age: user.age,
        xp: user.xp,
        level: user.level,
        level_name: user.levelName,
        avatar_model: user.avatarModel,
        total_speaking_time_minutes: user.speakingTime,
        current_voice_model: user.currentVoiceModel,
        onboarding_completed: user.onboardingCompleted,
        learning_goal: user.learningGoal,
        initial_proficiency_level: user.initialProficiencyLevel,
        voice_pitch: user.voicePitch,
        voice_rate: user.voiceRate,
        is_kids_mode: user.isKidsMode,
    };
};

export const fetchUserProfile = async (userId: string): Promise<User | null> => {
    const { data: { session } } = await supabase.auth.getSession();
    const sessionEmail = session?.user?.email;

    const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single();

    if (error || !data) {
        console.error('Error fetching user profile:', error);
        return null;
    }

    return mapDBUserToUser(data, sessionEmail);
};

export const syncUserProfile = async (user: User): Promise<boolean> => {
    const dbUser = mapUserToDBUser(user);
    const { error } = await supabase
        .from('users')
        .upsert(dbUser);

    if (error) {
        console.error('Error syncing user profile:', error);
        return false;
    }
    return true;
};
