import { Head, Link, useForm, usePage, router } from '@inertiajs/react';
import { Heart, Star, Users, Globe, Calendar, LogOut, LayoutGrid } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useInitials } from '@/hooks/use-initials';
import type { SharedData } from '@/types';

interface Product {
    id: number;
    name: string;
    price: string;
    description: string;
    date: string;
    nombre_de_participants: number;
    langue: string;
    image_path: string | null;
}

interface Props {
    products: Product[];
}

export default function Excursions({ products }: Props) {
    const { auth } = usePage<SharedData>().props;
    const getInitials = useInitials();
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        product_id: '',
        number_of_participants: 1,
        booking_date: '',
        notes: '',
    });

    const handleProductClick = (product: Product) => {
        if (!auth.user) {
            router.get('/login');
            return;
        }
        setSelectedProduct(product);
        setData({
            ...data,
            product_id: product.id.toString(),
            booking_date: product.date,
        });
        setIsModalOpen(true);
    };

    const handleBookNow = (e: React.FormEvent) => {
        e.preventDefault();

        if (!data.booking_date || !data.number_of_participants) {
            alert('Veuillez remplir tous les champs');
            return;
        }

        post('/bookings', {
            onSuccess: () => {
                toast.success('Réservation confirmée!', {
                    description: 'Votre excursion a été réservée avec succès.',
                });
                setIsModalOpen(false);
                setSelectedProduct(null);
                setData({
                    product_id: '',
                    number_of_participants: 1,
                    booking_date: '',
                    notes: '',
                });
            },
            onError: (errors) => {
                console.error('Booking error:', errors);
                toast.error('Erreur', {
                    description: 'Une erreur est survenue lors de la réservation.',
                });
            },
        });
    };

    return (
        <>
            <Head title="Excursions" />
            <div className="min-h-screen bg-white">
                {/* Navigation Menu */}
                <nav className="border-b border-gray-200">
                    <div className="mx-auto max-w-7xl px-6 py-4 lg:px-8">
                        <div className="flex items-center justify-between gap-8">
                            <div className="flex items-center gap-8">
                                <Link href="/" className="text-sm font-medium text-gray-600 hover:text-gray-900">Accueil</Link>
                                <Link href="/excursions" className="text-sm font-medium text-gray-900 border-b-2 border-indigo-600 pb-1">Réservations</Link>
                                <Link href="/my-bookings" className="text-sm font-medium text-gray-600 hover:text-gray-900">Mes Réservations</Link>
                                <Link href="/contact" className="text-sm font-medium text-gray-600 hover:text-gray-900">Contact</Link>
                            </div>
                        </div>
                    </div>
                </nav>
                <main className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
                    <div className="flex items-start justify-between gap-6">
                        <div className="max-w-2xl">
                            <p className="text-base/7 font-semibold text-indigo-600">Excursions</p>
                            <h1 className="mt-2 text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
                                Planifiez votre prochaine aventure
                            </h1>
                            <p className="mt-6 text-lg/8 text-gray-600">
                                Des experiences soignees, des guides locaux et des prix transparents. Reservez en quelques minutes.
                            </p>
                        </div>
                        <div className="hidden sm:flex items-center gap-3">
                            {auth.user ? (
                                <>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <button className="flex items-center gap-2 rounded-full border border-gray-200 px-3 py-1.5 hover:bg-gray-50 transition-colors">
                                                <Avatar className="size-7 overflow-hidden rounded-full">
                                                    <AvatarImage
                                                        src={auth.user.avatar}
                                                        alt={auth.user.name}
                                                    />
                                                    <AvatarFallback className="rounded-full bg-gray-100 text-gray-700">
                                                        {getInitials(auth.user.name)}
                                                    </AvatarFallback>
                                                </Avatar>
                                                <div className="text-sm leading-tight">
                                                    <p className="font-medium text-gray-900">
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
                                    <Link href="/my-bookings">
                                        <Button variant="outline">Mes reservations</Button>
                                    </Link>
                                </>
                            ) : (
                                <Link href="/login">
                                    <Button variant="outline">Se connecter</Button>
                                </Link>
                            )}
                        </div>
                    </div>

                    {products.length === 0 ? (
                        <div className="text-center py-16">
                            <p className="text-gray-500 text-lg">Aucune excursion disponible pour le moment.</p>
                        </div>
                    ) : (
                        <div className="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 border-t border-gray-200 pt-10 sm:mt-16 sm:pt-16 lg:mx-0 lg:max-w-none lg:grid-cols-3">
                            {products.map((product) => (
                                <article
                                    key={product.id}
                                    className="flex flex-col items-start justify-between group cursor-pointer"
                                    onClick={() => handleProductClick(product)}
                                >
                                    <div className="relative w-full">
                                        {product.image_path ? (
                                            <img
                                                src={`/storage/${product.image_path}`}
                                                alt={product.name}
                                                className="aspect-4/3 w-full rounded-2xl object-cover shadow-sm transition-transform duration-300 group-hover:scale-[1.02]"
                                            />
                                        ) : (
                                            <div className="aspect-4/3 w-full rounded-2xl bg-linear-to-br from-blue-400 to-blue-600 flex items-center justify-center shadow-sm">
                                                <span className="text-white text-5xl">🏝️</span>
                                            </div>
                                        )}
                                        <button
                                            className="absolute top-3 right-3 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center hover:bg-white hover:scale-110 transition-all shadow-md"
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            <Heart className="w-5 h-5 text-gray-600 hover:text-red-500" />
                                        </button>
                                    </div>

                                    <div className="max-w-xl">
                                        <div className="mt-6 flex items-center gap-x-4 text-xs">
                                            <time className="text-gray-500">{product.date}</time>
                                            <Badge variant="secondary" className="text-indigo-700 bg-indigo-50">
                                                Excursion
                                            </Badge>
                                        </div>
                                        <div className="group relative">
                                            <h3 className="mt-3 text-lg/6 font-semibold text-gray-900 group-hover:text-indigo-600">
                                                {product.name}
                                            </h3>
                                            <p className="mt-3 line-clamp-3 text-sm/6 text-gray-600">
                                                {product.description}
                                            </p>
                                        </div>
                                        <div className="mt-6 flex items-center gap-x-4 text-sm text-gray-600">
                                            {product.nombre_de_participants && (
                                                <span className="flex items-center gap-1">
                                                    <Users className="w-4 h-4" />
                                                    {product.nombre_de_participants} pers.
                                                </span>
                                            )}
                                            {product.langue && (
                                                <span className="flex items-center gap-1">
                                                    <Globe className="w-4 h-4" />
                                                    {product.langue}
                                                </span>
                                            )}
                                        </div>
                                        <div className="mt-4 flex items-center justify-between">
                                            <div className="flex items-center gap-1">
                                                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                                <span className="font-medium text-gray-900">4.8</span>
                                                <span className="text-gray-500 text-sm">(120)</span>
                                            </div>
                                            <div className="text-right">
                                                <span className="text-lg font-bold text-indigo-600">{product.price} DT</span>
                                                <span className="text-sm text-gray-500"> / personne</span>
                                            </div>
                                        </div>
                                        <div className="mt-6 w-full">
                                            <Button
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    handleProductClick(product);
                                                }}
                                                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white"
                                            >
                                                Réserver maintenant
                                            </Button>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </main>

                {/* Footer */}
                <footer className="bg-white border-t">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-gray-500">
                        © 2026 Excursions. Tous droits réservés.
                    </div>
                </footer>

                {/* Product Details Modal */}
                <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                    <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                        {selectedProduct && (
                            <>
                                <DialogHeader>
                                    <DialogTitle className="text-2xl">{selectedProduct.name}</DialogTitle>
                                    <DialogDescription>
                                        Découvrez tous les détails de cette excursion
                                    </DialogDescription>
                                </DialogHeader>

                                <div className="space-y-4">
                                    {/* Image */}
                                    {selectedProduct.image_path ? (
                                        <div className="relative aspect-video overflow-hidden rounded-lg">
                                            <img
                                                src={`/storage/${selectedProduct.image_path}`}
                                                alt={selectedProduct.name}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    ) : (
                                        <div className="relative aspect-video bg-linear-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
                                            <span className="text-white text-6xl">🏝️</span>
                                        </div>
                                    )}

                                    {/* Description */}
                                    <div>
                                        <h3 className="font-semibold text-lg mb-2">Description</h3>
                                        <p className="text-gray-600">{selectedProduct.description}</p>
                                    </div>

                                    {/* Details Grid */}
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="flex items-center gap-2 text-gray-700">
                                            <Calendar className="w-5 h-5 text-blue-600" />
                                            <div>
                                                <p className="text-sm text-gray-500">Date</p>
                                                <p className="font-medium">{selectedProduct.date}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2 text-gray-700">
                                            <Users className="w-5 h-5 text-blue-600" />
                                            <div>
                                                <p className="text-sm text-gray-500">Participants</p>
                                                <p className="font-medium">{selectedProduct.nombre_de_participants} personnes</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2 text-gray-700">
                                            <Globe className="w-5 h-5 text-blue-600" />
                                            <div>
                                                <p className="text-sm text-gray-500">Langue</p>
                                                <p className="font-medium">{selectedProduct.langue}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2 text-gray-700">
                                            <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                                            <div>
                                                <p className="text-sm text-gray-500">Note</p>
                                                <p className="font-medium">4.8/5 (120 avis)</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Price */}
                                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-sm text-gray-600">Prix par personne</p>
                                                <p className="text-3xl font-bold text-blue-600">{selectedProduct.price} DT</p>
                                            </div>
                                            <Badge variant="secondary" className="text-blue-700 bg-blue-100">
                                                Meilleur prix
                                            </Badge>
                                        </div>
                                    </div>

                                    {/* Booking Form */}
                                    <form onSubmit={handleBookNow} className="space-y-4 border-t pt-4">
                                        {Object.keys(errors).length > 0 && (
                                            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                                                {Object.entries(errors).map(([key, message]) => (
                                                    <p key={key} className="text-red-600 text-sm">{String(message)}</p>
                                                ))}
                                            </div>
                                        )}
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="number_of_participants">Nombre de participants</Label>
                                                <Input
                                                    id="number_of_participants"
                                                    type="number"
                                                    min="1"
                                                    value={data.number_of_participants}
                                                    onChange={(e) => setData('number_of_participants', parseInt(e.target.value) || 1)}
                                                    className="w-full"
                                                />
                                                {errors.number_of_participants && (
                                                    <p className="text-red-500 text-sm">{errors.number_of_participants}</p>
                                                )}
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="booking_date">Date de réservation</Label>
                                                <Input
                                                    id="booking_date"
                                                    type="date"
                                                    value={data.booking_date}
                                                    onChange={(e) => setData('booking_date', e.target.value)}
                                                    className="w-full"
                                                    min={new Date().toISOString().split('T')[0]}
                                                />
                                                {errors.booking_date && (
                                                    <p className="text-red-500 text-sm">{errors.booking_date}</p>
                                                )}
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="notes">Notes supplémentaires (optionnel)</Label>
                                            <input
                                                id="notes"
                                                type="text"
                                                placeholder="Remarques spéciales..."
                                                value={data.notes}
                                                onChange={(e) => setData('notes', e.target.value)}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                            />
                                        </div>

                                        <div className="bg-gray-100 p-3 rounded-lg">
                                            <div className="flex justify-between items-center">
                                                <span>Total estimé:</span>
                                                <span className="text-lg font-bold text-blue-600">
                                                    {(parseFloat(selectedProduct.price) * data.number_of_participants).toFixed(2)} DT
                                                </span>
                                            </div>
                                        </div>

                                        <DialogFooter className="gap-2 justify-between! border-t pt-4">
                                            <Button
                                                type="button"
                                                variant="outline"
                                                onClick={() => setIsModalOpen(false)}
                                                disabled={processing}
                                            >
                                                Annuler
                                            </Button>
                                            <Button
                                                type="submit"
                                                className="bg-blue-600 hover:bg-blue-700"
                                                disabled={processing}
                                            >
                                                {processing ? 'Réservation en cours...' : 'Réserver maintenant'}
                                            </Button>
                                        </DialogFooter>
                                    </form>
                                </div>
                            </>
                        )}
                    </DialogContent>
                </Dialog>
            </div>
        </>
    );
}
