import { Head, router, usePage, Link } from '@inertiajs/react';
import { Trash2, CheckCircle, Clock, XCircle, LogOut, LayoutGrid } from 'lucide-react';
import { toast } from 'sonner';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useInitials } from '@/hooks/use-initials';
import type { SharedData } from '@/types';

interface Booking {
    id: number;
    product: {
        id: number;
        name: string;
        price: string;
    };
    number_of_participants: number;
    booking_date: string;
    status: 'pending' | 'confirmed' | 'cancelled';
    total_price: string;
    notes: string | null;
    created_at: string;
}

interface Props {
    bookings: Booking[];
}

export default function MyBookings({ bookings }: Props) {
    const { auth } = usePage<SharedData>().props;
    const getInitials = useInitials();
    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'confirmed':
                return <Badge className="bg-green-100 text-green-800"><CheckCircle className="w-4 h-4 mr-1" /> Confirmée</Badge>;
            case 'pending':
                return <Badge className="bg-yellow-100 text-yellow-800"><Clock className="w-4 h-4 mr-1" /> En attente</Badge>;
            case 'cancelled':
                return <Badge className="bg-red-100 text-red-800"><XCircle className="w-4 h-4 mr-1" /> Annulée</Badge>;
            default:
                return <Badge>{status}</Badge>;
        }
    };

    const handleCancel = (bookingId: number) => {
        if (confirm('Êtes-vous sûr de vouloir annuler cette réservation?')) {
            router.delete(`/bookings/${bookingId}`, {
                onSuccess: () => {
                    toast.success('Réservation annulée', {
                        description: 'Votre réservation a été annulée avec succès.',
                    });
                },
                onError: () => {
                    toast.error('Erreur', {
                        description: 'Une erreur est survenue lors de l\'annulation.',
                    });
                },
            });
        }
    };

    return (
        <>
            <Head title="Mes réservations" />
            <div className="min-h-screen bg-gray-50">
                {/* Navigation Menu */}
                <nav className="border-b border-gray-200 bg-white">
                    <div className="mx-auto max-w-4xl px-4 py-4">
                        <div className="flex items-center justify-between gap-8">
                            <div className="flex items-center gap-8">
                                <Link href="/" className="text-sm font-medium text-gray-600 hover:text-gray-900">Accueil</Link>
                                <Link href="/excursions" className="text-sm font-medium text-gray-600 hover:text-gray-900">Réservations</Link>
                                <Link href="/my-bookings" className="text-sm font-medium text-gray-900 border-b-2 border-indigo-600 pb-1">Mes Réservations</Link>
                                <Link href="/contact" className="text-sm font-medium text-gray-600 hover:text-gray-900">Contact</Link>
                            </div>
                        </div>
                    </div>
                </nav>
                <div className="max-w-4xl mx-auto px-4 py-8">
                    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">Mes réservations</h1>
                            <p className="text-gray-600 mt-2">Consultez et gérez vos réservations d'excursions</p>
                        </div>
                        {auth.user && (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <button className="flex items-center gap-2 rounded-full border border-gray-200 px-3 py-1.5 hover:bg-gray-50 transition-colors">
                                        <Avatar className="size-8 overflow-hidden rounded-full">
                                            <AvatarImage
                                                src={auth.user.avatar}
                                                alt={auth.user.name}
                                            />
                                            <AvatarFallback className="rounded-full bg-gray-100 text-gray-700">
                                                {getInitials(auth.user.name)}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="text-left leading-tight">
                                            <p className="text-sm font-semibold text-gray-900">
                                                {auth.user.name}
                                            </p>
                                            <p className="text-xs text-gray-500 capitalize">
                                                {String(auth.user.role ?? 'user')}
                                            </p>
                                        </div>
                                    </button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-48">
                                    {auth.user?.role === 'admin' && (
                                        <DropdownMenuItem
                                            onClick={() => router.get('/dashboard')}
                                            className="cursor-pointer"
                                        >
                                            <LayoutGrid className="w-4 h-4 mr-2" />
                                            Dashboard
                                        </DropdownMenuItem>
                                    )}
                                    <DropdownMenuItem
                                        onClick={() => router.post('/logout')}
                                        className="text-red-600 cursor-pointer"
                                    >
                                        <LogOut className="w-4 h-4 mr-2" />
                                        Déconnexion
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        )}
                    </div>

                    {bookings.length === 0 ? (
                        <Card>
                            <CardContent className="pt-10 text-center">
                                <p className="text-gray-500 text-lg mb-4">Vous n'avez pas encore de réservations</p>
                                <Button onClick={() => router.get('/excursions')}>
                                    Parcourir les excursions
                                </Button>
                            </CardContent>
                        </Card>
                    ) : (
                        <div className="space-y-4">
                            {bookings.map((booking) => (
                                <Card key={booking.id} className="hover:shadow-md transition-shadow">
                                    <CardContent className="pt-6">
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                            <div>
                                                <p className="text-xs text-gray-500 uppercase tracking-wide">Excursion</p>
                                                <p className="font-semibold text-lg">{booking.product.name}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-500 uppercase tracking-wide">Date & Participants</p>
                                                <p className="font-semibold">{new Date(booking.booking_date).toLocaleDateString('fr-FR')}</p>
                                                <p className="text-sm text-gray-600">{booking.number_of_participants} participant(s)</p>
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-500 uppercase tracking-wide">Prix Total</p>
                                                <p className="font-semibold text-lg text-blue-600">{booking.total_price} DT</p>
                                                <div className="mt-1">
                                                    {getStatusBadge(booking.status)}
                                                </div>
                                            </div>
                                        </div>

                                        {booking.notes && (
                                            <div className="mb-4 p-2 bg-gray-50 rounded text-sm text-gray-700">
                                                <p className="font-semibold mb-1">Vos notes:</p>
                                                <p>{booking.notes}</p>
                                            </div>
                                        )}

                                        <div className="flex gap-2 justify-end border-t pt-4">
                                            {booking.status === 'pending' && (
                                                <Button
                                                    size="sm"
                                                    variant="destructive"
                                                    onClick={() => handleCancel(booking.id)}
                                                >
                                                    <Trash2 className="w-4 h-4 mr-1" />
                                                    Annuler la réservation
                                                </Button>
                                            )}
                                            {booking.status !== 'pending' && (
                                                <span className="text-sm text-gray-500 py-2">
                                                    {booking.status === 'confirmed'
                                                        ? 'Votre réservation est confirmée'
                                                        : 'Réservation annulée'}
                                                </span>
                                            )}
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
