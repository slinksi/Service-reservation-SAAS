import { Head, router, Link } from '@inertiajs/react';
import { Trash2, CheckCircle, Clock, XCircle, Users, Package, DollarSign } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import type { BreadcrumbItem } from '@/types';

interface AdminBooking {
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
        data: AdminBooking[];
        current_page: number;
        last_page: number;
    };
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

export default function Dashboard({ bookings }: Props) {
    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'confirmed':
                return (
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                        <CheckCircle className="w-4 h-4 mr-1" /> Confirmée
                    </Badge>
                );
            case 'pending':
                return (
                    <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
                        <Clock className="w-4 h-4 mr-1" /> En attente
                    </Badge>
                );
            case 'cancelled':
                return (
                    <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
                        <XCircle className="w-4 h-4 mr-1" /> Annulée
                    </Badge>
                );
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

    const getStats = () => {
        if (!bookings?.data) return { total: 0, pending: 0, confirmed: 0, revenue: 0 };

        return bookings.data.reduce(
            (acc, booking) => {
                acc.total++;
                if (booking.status === 'pending') acc.pending++;
                if (booking.status === 'confirmed') acc.confirmed++;
                if (booking.status === 'confirmed') acc.revenue += parseFloat(booking.total_price);
                return acc;
            },
            { total: 0, pending: 0, confirmed: 0, revenue: 0 }
        );
    };

    const stats = getStats();

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard - Admin" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                {/* Admin Stats Cards */}
                        <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                            <Card className="hover:shadow-md transition-shadow">
                                <CardContent className="pt-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-muted-foreground">Total Réservations</p>
                                            <h3 className="text-2xl font-bold mt-1">{stats.total}</h3>
                                        </div>
                                        <Package className="h-8 w-8 text-blue-600" />
                                    </div>
                                </CardContent>
                            </Card>
                            <Card className="hover:shadow-md transition-shadow">
                                <CardContent className="pt-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-muted-foreground">En Attente</p>
                                            <h3 className="text-2xl font-bold mt-1">{stats.pending}</h3>
                                        </div>
                                        <Clock className="h-8 w-8 text-yellow-600" />
                                    </div>
                                </CardContent>
                            </Card>
                            <Card className="hover:shadow-md transition-shadow">
                                <CardContent className="pt-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-muted-foreground">Revenus Confirmés</p>
                                            <h3 className="text-2xl font-bold mt-1">{stats.revenue.toFixed(2)} DT</h3>
                                        </div>
                                        <DollarSign className="h-8 w-8 text-green-600" />
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Bookings List */}
                        <div className="flex-1">
                            <div className="mb-6">
                                <h2 className="text-2xl font-bold">Gestion des Réservations</h2>
                                <p className="text-muted-foreground mt-1">Gérez toutes les réservations de vos clients</p>
                            </div>

                            {bookings.data.length === 0 ? (
                                <Card>
                                    <CardContent className="pt-10 text-center">
                                        <p className="text-muted-foreground text-lg">Aucune réservation pour le moment</p>
                                    </CardContent>
                                </Card>
                            ) : (
                                <div className="space-y-4">
                                    {bookings.data.map((booking) => (
                                        <Card key={booking.id} className="hover:shadow-md transition-shadow">
                                            <CardContent className="pt-6">
                                                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                                                    <div>
                                                        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                                                            <Users className="inline w-3 h-3 mr-1" />
                                                            Client
                                                        </p>
                                                        <p className="font-semibold">{booking.user.name}</p>
                                                        <p className="text-sm text-muted-foreground">{booking.user.email}</p>
                                                        <p className="text-xs text-muted-foreground mt-1">ID: {booking.user.id}</p>
                                                    </div>
                                                    <div>
                                                        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                                                            Excursion
                                                        </p>
                                                        <p className="font-semibold">{booking.product.name}</p>
                                                        <p className="text-sm text-muted-foreground">
                                                            {booking.number_of_participants} participant(s)
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                                                            Date & Prix
                                                        </p>
                                                        <p className="font-semibold">
                                                            {new Date(booking.booking_date).toLocaleDateString('fr-FR')}
                                                        </p>
                                                        <p className="text-sm text-blue-600 font-medium dark:text-blue-400">
                                                            {booking.total_price} DT
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                                                            Statut
                                                        </p>
                                                        <div className="mt-1">{getStatusBadge(booking.status)}</div>
                                                    </div>
                                                </div>

                                                {booking.notes && (
                                                    <div className="mb-4 p-3 bg-muted rounded-lg text-sm">
                                                        <p className="font-semibold mb-1">Notes du client:</p>
                                                        <p className="text-muted-foreground">{booking.notes}</p>
                                                    </div>
                                                )}

                                                <div className="flex gap-2 justify-end border-t pt-4">
                                                    {booking.status !== 'confirmed' && (
                                                        <Button
                                                            size="sm"
                                                            className="bg-green-600 hover:bg-green-700"
                                                            onClick={() => handleStatusChange(booking.id, 'confirmed')}
                                                        >
                                                            <CheckCircle className="w-4 h-4 mr-1" />
                                                            Confirmer
                                                        </Button>
                                                    )}
                                                    {booking.status !== 'pending' && (
                                                        <Button
                                                            size="sm"
                                                            variant="outline"
                                                            onClick={() => handleStatusChange(booking.id, 'pending')}
                                                        >
                                                            <Clock className="w-4 h-4 mr-1" />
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

                            {/* Pagination */}
                            {bookings.last_page > 1 && (
                                <div className="mt-6 flex justify-center gap-2">
                                    {Array.from({ length: bookings.last_page }, (_, i) => i + 1).map((page) => (
                                        <Button
                                            key={page}
                                            variant={page === bookings.current_page ? 'default' : 'outline'}
                                            onClick={() => router.get(`/dashboard?page=${page}`)}
                                        >
                                            {page}
                                        </Button>
                                    ))}
                                </div>
                            )}
                        </div>
            </div>
        </AppLayout>
    );
}
