import { Head, Link, useForm } from '@inertiajs/react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function Contact() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        post('/contact', {
            onSuccess: () => {
                toast.success('Email envoyé !', {
                    description: "Votre message a été envoyé.",
                });
                setData({
                    name: '',
                    email: '',
                    subject: '',
                    message: '',
                });
            },
            onError: () => {
                toast.error('Erreur', {
                    description: 'Échec de l\'envoi du message. Veuillez réessayer.',
                });
            },
        });
    };

    return (
        <>
            <Head title="Contact" />
            <div className="min-h-screen bg-white">
                {/* Navigation Menu */}
                <nav className="border-b border-gray-200">
                    <div className="mx-auto max-w-7xl px-6 py-4 lg:px-8">
                        <div className="flex items-center gap-8">
                            <Link
                                href="/"
                                className="text-sm font-medium text-gray-600 hover:text-gray-900"
                            >
                                Accueil
                            </Link>
                            <Link
                                href="/excursions"
                                className="text-sm font-medium text-gray-600 hover:text-gray-900"
                            >
                                Réservations
                            </Link>
                            <Link
                                href="/my-bookings"
                                className="text-sm font-medium text-gray-600 hover:text-gray-900"
                            >
                                Mes Réservations
                            </Link>
                            <Link
                                href="/contact"
                                className="text-sm font-medium text-gray-900 border-b-2 border-indigo-600 pb-1"
                            >
                                Contact
                            </Link>
                        </div>
                    </div>
                </nav>

                <main className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
                    <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
                        {/* Contact Information */}
                        <div>
                            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
                                Contactez-nous
                            </h1>
                            <p className="mt-6 text-lg text-gray-600">
                                Vous avez des questions sur nos excursions ? Nous serions ravis de vous entendre.
                                Envoyez-nous un message et nous vous répondrons dans les plus brefs délais.
                            </p>

                            <div className="mt-12 space-y-8">
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-900">Email</h3>
                                    <p className="mt-2 text-base text-gray-600">
                                        chourou.amen@gmail.com
                                    </p>
                                </div>
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-900">Téléphone</h3>
                                    <p className="mt-2 text-base text-gray-600">
                                        +216 25-123-456
                                    </p>
                                </div>
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-900">Adresse</h3>
                                    <p className="mt-2 text-base text-gray-600">
                                        123 Rue Adventure
                                        <br />
                                        Djerba, Midoun 12345
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div>
                            <Card>
                                <CardHeader>
                                    <CardTitle>Envoyez-nous un message</CardTitle>
                                    <CardDescription>
                                        Remplissez le formulaire ci-dessous et nous vous répondrons bientôt.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <div>
                                            <Label
                                                htmlFor="name"
                                                className="block text-sm font-medium text-gray-900"
                                            >
                                                Nom
                                            </Label>
                                            <Input
                                                id="name"
                                                type="text"
                                                value={data.name}
                                                onChange={(e) => setData('name', e.target.value)}
                                                placeholder="Votre nom"
                                                className="mt-2"
                                            />
                                            {errors.name && (
                                                <p className="mt-1 text-sm text-red-600">
                                                    {errors.name}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <Label
                                                htmlFor="email"
                                                className="block text-sm font-medium text-gray-900"
                                            >
                                                Email
                                            </Label>
                                            <Input
                                                id="email"
                                                type="email"
                                                value={data.email}
                                                onChange={(e) => setData('email', e.target.value)}
                                                placeholder="votre@email.com"
                                                className="mt-2"
                                            />
                                            {errors.email && (
                                                <p className="mt-1 text-sm text-red-600">
                                                    {errors.email}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <Label
                                                htmlFor="subject"
                                                className="block text-sm font-medium text-gray-900"
                                            >
                                                Sujet
                                            </Label>
                                            <Input
                                                id="subject"
                                                type="text"
                                                value={data.subject}
                                                onChange={(e) => setData('subject', e.target.value)}
                                                placeholder="De quoi s'agit-il ?"
                                                className="mt-2"
                                            />
                                            {errors.subject && (
                                                <p className="mt-1 text-sm text-red-600">
                                                    {errors.subject}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <Label
                                                htmlFor="message"
                                                className="block text-sm font-medium text-gray-900"
                                            >
                                                Message
                                            </Label>
                                            <textarea
                                                id="message"
                                                value={data.message}
                                                onChange={(e) => setData('message', e.target.value)}
                                                placeholder="Votre message ici..."
                                                rows={6}
                                                className="mt-2 block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                                            />
                                            {errors.message && (
                                                <p className="mt-1 text-sm text-red-600">
                                                    {errors.message}
                                                </p>
                                            )}
                                        </div>

                                        <Button type="submit" disabled={processing} className="w-full">
                                            {processing ? 'Envoi...' : 'Envoyer le message'}
                                        </Button>
                                    </form>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
}
