import { StoryReward } from './types';

/**
 * Reward system for Kids Story Mode
 * Unlocks cosmetics and emotes based on story completion
 */
export class RewardSystem {
    private static readonly REWARDS: StoryReward[] = [
        // Hats
        { id: 'hat_party', type: 'hat', name: 'Party Hat', icon: '🎩', unlockCondition: 'complete_story' },
        { id: 'hat_crown', type: 'hat', name: 'Crown', icon: '👑', unlockCondition: 'streak_3' },
        { id: 'hat_cap', type: 'hat', name: 'Baseball Cap', icon: '🧢', unlockCondition: 'complete_story' },

        // Dresses/Outfits
        { id: 'dress_princess', type: 'dress', name: 'Princess Dress', icon: '👗', unlockCondition: 'perfect_scene' },
        { id: 'dress_superhero', type: 'dress', name: 'Superhero Cape', icon: '🦸', unlockCondition: 'streak_3' },

        // Emotes
        { id: 'emote_dance', type: 'emote', name: 'Happy Dance', icon: '💃', unlockCondition: 'complete_story' },
        { id: 'emote_clap', type: 'emote', name: 'Clapping', icon: '👏', unlockCondition: 'perfect_scene' },
        { id: 'emote_star', type: 'emote', name: 'Star Jump', icon: '⭐', unlockCondition: 'streak_3' },

        // Pets
        { id: 'pet_cat', type: 'pet', name: 'Fluffy Cat', icon: '🐱', unlockCondition: 'complete_story' },
        { id: 'pet_dog', type: 'pet', name: 'Happy Dog', icon: '🐶', unlockCondition: 'streak_3' },
        { id: 'pet_bird', type: 'pet', name: 'Singing Bird', icon: '🐦', unlockCondition: 'perfect_scene' },

        // Accessories
        { id: 'acc_glasses', type: 'accessory', name: 'Cool Glasses', icon: '😎', unlockCondition: 'complete_story' },
        { id: 'acc_bow', type: 'accessory', name: 'Ribbon Bow', icon: '🎀', unlockCondition: 'perfect_scene' },
    ];

    /**
     * Get reward for completing a story
     */
    static getRewardForCompletion(condition: StoryReward['unlockCondition']): StoryReward | null {
        const availableRewards = this.REWARDS.filter(r => r.unlockCondition === condition);
        if (availableRewards.length === 0) return null;

        // Random reward from available
        return availableRewards[Math.floor(Math.random() * availableRewards.length)];
    }

    /**
     * Get all unlocked rewards for a user
     */
    static getUnlockedRewards(): StoryReward[] {
        if (typeof window === 'undefined') return [];

        const unlockedIds = JSON.parse(localStorage.getItem('unlocked-rewards') || '[]');
        return this.REWARDS.filter(r => unlockedIds.includes(r.id));
    }

    /**
     * Unlock a reward
     */
    static unlockReward(rewardId: string): void {
        if (typeof window === 'undefined') return;

        const unlocked = JSON.parse(localStorage.getItem('unlocked-rewards') || '[]');
        if (!unlocked.includes(rewardId)) {
            unlocked.push(rewardId);
            localStorage.setItem('unlocked-rewards', JSON.stringify(unlocked));
        }
    }

    /**
     * Check if user has reward
     */
    static hasReward(rewardId: string): boolean {
        if (typeof window === 'undefined') return false;

        const unlocked = JSON.parse(localStorage.getItem('unlocked-rewards') || '[]');
        return unlocked.includes(rewardId);
    }

    /**
     * Get all available rewards
     */
    static getAllRewards(): StoryReward[] {
        return this.REWARDS;
    }

    /**
     * Get rewards by type
     */
    static getRewardsByType(type: StoryReward['type']): StoryReward[] {
        return this.REWARDS.filter(r => r.type === type);
    }
}
