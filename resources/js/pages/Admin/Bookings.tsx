import { Head, router, usePage } from '@inertiajs/react';
import { Trash2, CheckCircle, Clock, XCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import type { SharedData } from '@/types';

interface Booking {
    id: number;
    user: {
        id: number;
        name: string;
        email: string;
    };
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
    bookings: {
        data: Booking[];
        current_page: number;
        last_page: number;
    };
}

export default function AdminBookings({ bookings }: Props) {
    const { auth } = usePage<SharedData>().props;

    if (!auth.user?.role || auth.user.role !== 'admin') {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold">Accès refusé</h1>
                    <p className="text-gray-600">Vous n'avez pas accès à cette page</p>
                </div>
            </div>
        );
    }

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

    const handleStatusChange = (bookingId: number, newStatus: 'pending' | 'confirmed' | 'cancelled') => {
        router.patch(`/admin/bookings/${bookingId}/status`, { status: newStatus });
    };

    const handleCancel = (bookingId: number) => {
        if (confirm('Êtes-vous sûr de vouloir annuler cette réservation?')) {
            router.delete(`/admin/bookings/${bookingId}`);
        }
    };

    return (
        <>
            <Head title="Gestion des réservations" />
            <div className="min-h-screen bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 py-8">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900">Gestion des réservations</h1>
                        <p className="text-gray-600 mt-2">Gérez toutes les réservations de vos clients</p>
                    </div>

                    {bookings.data.length === 0 ? (
                        <Card>
                            <CardContent className="pt-10 text-center">
                                <p className="text-gray-500 text-lg">Aucune réservation pour le moment</p>
                            </CardContent>
                        </Card>
                    ) : (
                        <div className="space-y-4">
                            {bookings.data.map((booking) => (
                                <Card key={booking.id} className="hover:shadow-md transition-shadow">
                                    <CardContent className="pt-6">
                                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                                            <div>
                                                <p className="text-xs text-gray-500 uppercase tracking-wide">Client</p>
                                                <p className="font-semibold">{booking.user.name}</p>
                                                <p className="text-sm text-gray-600">{booking.user.email}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-500 uppercase tracking-wide">Excursion</p>
                                                <p className="font-semibold">{booking.product.name}</p>
                                                <p className="text-sm text-gray-600">{booking.number_of_participants} participant(s)</p>
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-500 uppercase tracking-wide">Date & Prix</p>
                                                <p className="font-semibold">{new Date(booking.booking_date).toLocaleDateString('fr-FR')}</p>
                                                <p className="text-sm text-blue-600 font-medium">{booking.total_price} DT</p>
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-500 uppercase tracking-wide">Statut</p>
                                                <div className="mt-1">
                                                    {getStatusBadge(booking.status)}
                                                </div>
                                            </div>
                                        </div>

                                        {booking.notes && (
                                            <div className="mb-4 p-2 bg-gray-50 rounded text-sm text-gray-700">
                                                <p className="font-semibold mb-1">Notes:</p>
                                                <p>{booking.notes}</p>
                                            </div>
                                        )}

                                        <div className="flex gap-2 justify-end border-t pt-4">
                                            {booking.status !== 'confirmed' && (
                                                <Button
                                                    size="sm"
                                                    className="bg-green-600 hover:bg-green-700"
                                                    onClick={() => handleStatusChange(booking.id, 'confirmed')}
                                                >
                                                    Confirmer
                                                </Button>
                                            )}
                                            {booking.status !== 'pending' && (
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={() => handleStatusChange(booking.id, 'pending')}
                                                >
                                                    Marquer en attente
                                                </Button>
                                            )}
                                            <Button
                                                size="sm"
                                                variant="destructive"
                                                onClick={() => handleCancel(booking.id)}
                                            >
                                                <Trash2 className="w-4 h-4 mr-1" />
                                                Annuler
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}

                    {bookings.last_page > 1 && (
                        <div className="mt-6 flex justify-center gap-2">
                            {Array.from({ length: bookings.last_page }, (_, i) => i + 1).map((page) => (
                                <Button
                                    key={page}
                                    variant={page === bookings.current_page ? 'default' : 'outline'}
                                    onClick={() => router.get(`/admin/bookings?page=${page}`)}
                                >
                                    {page}
                                </Button>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
