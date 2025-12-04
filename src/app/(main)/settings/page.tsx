'use client';

import { useAuth, useUser } from "@/firebase";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useRouter } from "next/navigation";

export default function SettingsPage() {
    const { user } = useUser();
    const auth = useAuth();
    const router = useRouter();

    const handleLogout = async () => {
        await auth.signOut();
        router.push('/login');
    };

    return (
        <div className="p-4 md:p-8 space-y-8">
            <header>
                <h1 className="text-3xl font-bold">Settings</h1>
                <p className="text-muted-foreground">
                    Manage your account settings.
                </p>
            </header>

            <Card>
                <CardHeader>
                    <CardTitle>Account</CardTitle>
                    <CardDescription>
                        This is your account information.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <p className="font-medium">Email</p>
                        <p className="text-muted-foreground">{user?.email}</p>
                    </div>
                     <div>
                        <p className="font-medium">Display Name</p>
                        <p className="text-muted-foreground">{user?.displayName || 'Not set'}</p>
                    </div>
                    <Button variant="destructive" onClick={handleLogout}>Log out</Button>
                </CardContent>
            </Card>
        </div>
    );
}
