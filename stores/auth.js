import { ref, computed } from 'vue'

const user = ref(null)
const token = ref(null)
const isInitialized = ref(false)

export const authStore = {
    user: user,
    token: token,
    isInitialized: isInitialized,
    
    isAuthenticated: computed(() => {
        // Only consider authenticated if both token and user exist AND we've initialized
        return isInitialized.value && !!token.value && !!user.value
    }),
    
    setAuth(userData, authToken) {
        user.value = userData
        token.value = authToken
        isInitialized.value = true
        localStorage.setItem('auth_token', authToken)
        localStorage.setItem('user_data', JSON.stringify(userData))
    },
    
    clearAuth() {
        user.value = null
        token.value = null
        isInitialized.value = true
        localStorage.removeItem('auth_token')
        localStorage.removeItem('user_data')
    },
    
    initAuth() {
        const storedToken = localStorage.getItem('auth_token')
        const storedUser = localStorage.getItem('user_data')
        
        if (storedToken && storedUser) {
            try {
                token.value = storedToken
                user.value = JSON.parse(storedUser)
            } catch (error) {
                console.error('Error parsing stored user data:', error)
                // Clear invalid data
                localStorage.removeItem('auth_token')
                localStorage.removeItem('user_data')
            }
        }
        
        // Mark as initialized regardless of whether we found stored data
        isInitialized.value = true
    }
}

// Initialize auth state on module load
authStore.initAuth()
