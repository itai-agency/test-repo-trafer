import { create } from 'zustand';

interface BlogInteraction {
  postId: string;
  views: number;
  likes: number;
  comments: number;
}

interface BlogInteractionStore {
  interactions: Map<string, BlogInteraction>;
  getInteraction: (postId: string) => BlogInteraction;
  incrementViews: (postId: string) => void;
  incrementLikes: (postId: string) => void;
  incrementComments: (postId: string) => void;
  toggleLike: (postId: string) => boolean;
}

export const useBlogInteractionStore = create<BlogInteractionStore>((set, get) => ({
  interactions: new Map(),

  getInteraction: (postId: string) => {
    const state = get();
    if (!state.interactions.has(postId)) {
      state.interactions.set(postId, {
        postId,
        views: 0,
        likes: 0,
        comments: 0,
      });
    }
    return state.interactions.get(postId)!;
  },

  incrementViews: (postId: string) => {
    set((state) => {
      const newMap = new Map(state.interactions);
      const interaction = newMap.get(postId) || {
        postId,
        views: 0,
        likes: 0,
        comments: 0,
      };
      interaction.views += 1;
      newMap.set(postId, interaction);
      return { interactions: newMap };
    });
  },

  incrementLikes: (postId: string) => {
    set((state) => {
      const newMap = new Map(state.interactions);
      const interaction = newMap.get(postId) || {
        postId,
        views: 0,
        likes: 0,
        comments: 0,
      };
      interaction.likes += 1;
      newMap.set(postId, interaction);
      return { interactions: newMap };
    });
  },

  incrementComments: (postId: string) => {
    set((state) => {
      const newMap = new Map(state.interactions);
      const interaction = newMap.get(postId) || {
        postId,
        views: 0,
        likes: 0,
        comments: 0,
      };
      interaction.comments += 1;
      newMap.set(postId, interaction);
      return { interactions: newMap };
    });
  },

  toggleLike: (postId: string) => {
    const state = get();
    const interaction = state.getInteraction(postId);
    
    // Check if already liked (simple check - in real app would use localStorage or backend)
    const liked = (interaction.likes || 0) > 0;
    
    if (!liked) {
      state.incrementLikes(postId);
      return true;
    }
    
    return false;
  },
}));
