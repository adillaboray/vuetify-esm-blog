import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { authStore } from '../stores/auth.js'

export default {
    name: "Login",
    setup() {
        const router = useRouter()
        const username = ref('')
        const password = ref('')
        const showPassword = ref(false)
        const loading = ref(false)
        const error = ref('')
        
        const usernameRules = [
            v => !!v || 'Username is required',
            v => v.length >= 3 || 'Username must be at least 3 characters'
        ]
        
        const passwordRules = [
            v => !!v || 'Password is required',
            v => v.length >= 6 || 'Password must be at least 6 characters'
        ]

        const login = async () => {
            if (!username.value || !password.value) return
            
            loading.value = true
            error.value = ''
            
            try {
                const response = await fetch('http://localhost:8100/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        username: username.value,
                        password: password.value
                    })
                })
                
                const data = await response.json()
                
                if (response.ok && data.message === 'Login successful') {
                    // Store authentication data
                    authStore.setAuth(data.user, 'demo_token_' + Date.now())
                    
                    // Redirect to admin page
                    router.push('/admin')
                } else {
                    error.value = data.error || 'Login failed'
                }
            } catch (err) {
                error.value = 'Network error. Please check your connection.'
                console.error('Login error:', err)
            } finally {
                loading.value = false
            }
        }

        return {
            username,
            password,
            showPassword,
            loading,
            error,
            usernameRules,
            passwordRules,
            login
        }
    },
    template: `
        <v-app>
            <v-main>
                <v-container fluid class="fill-height">
                    <v-row align="center" justify="center" class="fill-height">
                        <v-col cols="12" sm="8" md="6" lg="4" xl="3">
                            <v-card class="elevation-12 login-card" rounded="xl">
                                <v-card-title class="text-center pa-8">
                                    <v-icon size="48" color="primary" class="mb-4">mdi-account-circle</v-icon>
                                    <h2 class="text-h4 font-weight-bold text-primary">Welcome Back</h2>
                                    <p class="text-body-1 text-medium-emphasis mt-2">Sign in to your account</p>
                                </v-card-title>
                                
                                <v-card-text class="pa-8 pt-0">
                                    <v-alert
                                        v-if="error"
                                        type="error"
                                        variant="tonal"
                                        class="mb-4"
                                        closable
                                        @click:close="error = ''"
                                    >
                                        {{ error }}
                                    </v-alert>
                                    
                                    <v-form @submit.prevent="login">
                                        <v-text-field
                                            v-model="username"
                                            :rules="usernameRules"
                                            label="Username"
                                            type="text"
                                            prepend-inner-icon="mdi-account"
                                            variant="outlined"
                                            color="primary"
                                            class="mb-4"
                                            required
                                            autocomplete="username"
                                        ></v-text-field>
                                        
                                        <v-text-field
                                            v-model="password"
                                            :rules="passwordRules"
                                            :type="showPassword ? 'text' : 'password'"
                                            label="Password"
                                            prepend-inner-icon="mdi-lock"
                                            :append-inner-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                                            @click:append-inner="showPassword = !showPassword"
                                            variant="outlined"
                                            color="primary"
                                            class="mb-6"
                                            required
                                            autocomplete="current-password"
                                        ></v-text-field>
                                        
                                        <v-btn
                                            type="submit"
                                            color="primary"
                                            size="large"
                                            block
                                            :loading="loading"
                                            class="text-none font-weight-bold"
                                            elevation="2"
                                        >
                                            <v-icon left>mdi-login</v-icon>
                                            Sign In
                                        </v-btn>
                                    </v-form>
                                </v-card-text>
                                
                                <v-divider></v-divider>
                                
                                <v-card-actions class="pa-8">
                                    <v-row>
                                        <v-col cols="12" class="text-center">
                                            <p class="text-body-2 text-medium-emphasis mb-4">
                                                Don't have an account?
                                            </p>
                                            <v-btn
                                                variant="outlined"
                                                color="primary"
                                                size="large"
                                                block
                                                class="text-none"
                                                disabled
                                            >
                                                <v-icon left>mdi-account-plus</v-icon>
                                                Create Account
                                            </v-btn>
                                        </v-col>
                                    </v-row>
                                </v-card-actions>
                            </v-card>
                        </v-col>
                    </v-row>
                </v-container>
            </v-main>
        </v-app>
    `
}