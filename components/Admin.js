import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { authStore } from '../stores/auth.js'

export default {
    name: "Admin",
    setup() {
        const router = useRouter()
        const user = ref(null)
        
        onMounted(() => {
            user.value = authStore.user.value
        })
        
        const logout = () => {
            authStore.clearAuth()
            router.push('/login')
        }

        return {
            user,
            logout
        }
    },
    template: `
        <v-app>
            <v-app-bar color="primary" dark>
                <v-app-bar-title>
                    <v-icon left>mdi-shield-account</v-icon>
                    Admin Dashboard
                </v-app-bar-title>
                
                <v-spacer></v-spacer>
                
                <v-menu>
                    <template v-slot:activator="{ props }">
                        <v-btn
                            icon
                            v-bind="props"
                        >
                            <v-icon>mdi-account-circle</v-icon>
                        </v-btn>
                    </template>
                    
                    <v-list>
                        <v-list-item>
                            <v-list-item-title>{{ user?.username }}</v-list-item-title>
                            <v-list-item-subtitle>{{ user?.email }}</v-list-item-subtitle>
                        </v-list-item>
                        <v-divider></v-divider>
                        <v-list-item @click="logout">
                            <v-list-item-title>
                                <v-icon left>mdi-logout</v-icon>
                                Logout
                            </v-list-item-title>
                        </v-list-item>
                    </v-list>
                </v-menu>
            </v-app-bar>
            
            <v-main>
                <v-container fluid>
                    <v-row>
                        <v-col cols="12">
                            <v-card class="pa-6">
                                <v-card-title class="text-h4 mb-4">
                                    <v-icon left color="success">mdi-check-circle</v-icon>
                                    Welcome to Admin Panel
                                </v-card-title>
                                
                                <v-card-text>
                                    <v-alert
                                        type="success"
                                        variant="tonal"
                                        class="mb-6"
                                    >
                                        <v-alert-title>Authentication Successful!</v-alert-title>
                                        You have successfully logged in and accessed the protected admin area.
                                    </v-alert>
                                    
                                    <v-row>
                                        <v-col cols="12" md="6">
                                            <v-card variant="outlined" class="pa-4">
                                                <v-card-title class="text-h6">
                                                    <v-icon left color="primary">mdi-account</v-icon>
                                                    User Information
                                                </v-card-title>
                                                <v-card-text>
                                                    <v-list>
                                                        <v-list-item>
                                                            <v-list-item-title>Username</v-list-item-title>
                                                            <v-list-item-subtitle>{{ user?.username }}</v-list-item-subtitle>
                                                        </v-list-item>
                                                        <v-list-item>
                                                            <v-list-item-title>Email</v-list-item-title>
                                                            <v-list-item-subtitle>{{ user?.email }}</v-list-item-subtitle>
                                                        </v-list-item>
                                                        <v-list-item>
                                                            <v-list-item-title>User ID</v-list-item-title>
                                                            <v-list-item-subtitle>{{ user?.id }}</v-list-item-subtitle>
                                                        </v-list-item>
                                                        <v-list-item>
                                                            <v-list-item-title>Created At</v-list-item-title>
                                                            <v-list-item-subtitle>{{ user?.created_at }}</v-list-item-subtitle>
                                                        </v-list-item>
                                                    </v-list>
                                                </v-card-text>
                                            </v-card>
                                        </v-col>
                                        
                                        <v-col cols="12" md="6">
                                            <v-card variant="outlined" class="pa-4">
                                                <v-card-title class="text-h6">
                                                    <v-icon left color="info">mdi-shield-check</v-icon>
                                                    Security Status
                                                </v-card-title>
                                                <v-card-text>
                                                    <v-list>
                                                        <v-list-item>
                                                            <v-list-item-title>
                                                                <v-icon left color="success">mdi-check</v-icon>
                                                                Authentication
                                                            </v-list-item-title>
                                                            <v-list-item-subtitle>Verified</v-list-item-subtitle>
                                                        </v-list-item>
                                                        <v-list-item>
                                                            <v-list-item-title>
                                                                <v-icon left color="success">mdi-check</v-icon>
                                                                Route Protection
                                                            </v-list-item-title>
                                                            <v-list-item-subtitle>Active</v-list-item-subtitle>
                                                        </v-list-item>
                                                        <v-list-item>
                                                            <v-list-item-title>
                                                                <v-icon left color="success">mdi-check</v-icon>
                                                                Session Management
                                                            </v-list-item-title>
                                                            <v-list-item-subtitle>Persistent</v-list-item-subtitle>
                                                        </v-list-item>
                                                    </v-list>
                                                </v-card-text>
                                            </v-card>
                                        </v-col>
                                    </v-row>
                                    
                                    <v-row class="mt-4">
                                        <v-col cols="12">
                                            <v-card variant="outlined" class="pa-4">
                                                <v-card-title class="text-h6">
                                                    <v-icon left color="warning">mdi-information</v-icon>
                                                    Features Implemented
                                                </v-card-title>
                                                <v-card-text>
                                                    <v-chip-group>
                                                        <v-chip color="primary" variant="tonal">
                                                            <v-icon left>mdi-router</v-icon>
                                                            Vue Router
                                                        </v-chip>
                                                        <v-chip color="success" variant="tonal">
                                                            <v-icon left>mdi-shield-lock</v-icon>
                                                            Route Guards
                                                        </v-chip>
                                                        <v-chip color="info" variant="tonal">
                                                            <v-icon left>mdi-api</v-icon>
                                                            API Integration
                                                        </v-chip>
                                                        <v-chip color="warning" variant="tonal">
                                                            <v-icon left>mdi-account-key</v-icon>
                                                            Authentication
                                                        </v-chip>
                                                        <v-chip color="secondary" variant="tonal">
                                                            <v-icon left>mdi-store</v-icon>
                                                            State Management
                                                        </v-chip>
                                                    </v-chip-group>
                                                </v-card-text>
                                            </v-card>
                                        </v-col>
                                    </v-row>
                                </v-card-text>
                            </v-card>
                        </v-col>
                    </v-row>
                </v-container>
            </v-main>
        </v-app>
    `
}
